import { BinaryEngine } from './binaryEngine'
import type { GridReply, GridRequest } from './gridClient'

type Engine = {
  props: Record<string, unknown>
  src: ImageBitmap | null
  gridKey: string
  prepare(): void
  ensureGrid(): void
  exportGrid(): NonNullable<GridReply['grid']>
}

// Avoid mixing DOM and WebWorker global lib declarations in the app's tsconfig.
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<GridRequest>) => void) | null
  postMessage: (message: GridReply, transfer: Transferable[]) => void
}

// The subject mask depends only on the photo and its background tolerance; the grid on everything else.
const prepared = new Map<string, Promise<Engine>>()

const prepare = (src: string, bgTol: unknown) => {
  const key = `${src}|${bgTol}`
  let engine = prepared.get(key)
  if (!engine) {
    engine = fetch(src)
      .then(response => response.blob())
      .then(blob => createImageBitmap(blob))
      .then(bitmap => {
        const instance = new BinaryEngine() as unknown as Engine
        instance.props = { bgTol }
        instance.src = bitmap
        instance.prepare()
        return instance
      })
    engine.catch(() => prepared.delete(key))
    prepared.set(key, engine)
  }
  return engine
}

scope.onmessage = async ({ data: { id, props } }) => {
  try {
    const engine = await prepare(String(props.src), props.bgTol)
    engine.props = props
    engine.gridKey = ''
    engine.ensureGrid()
    const grid = engine.exportGrid()
    scope.postMessage({ id, grid }, [grid.lum.buffer, grid.appear.buffer, grid.alpha.buffer])
  } catch {
    scope.postMessage({ id }, [])
  }
}
