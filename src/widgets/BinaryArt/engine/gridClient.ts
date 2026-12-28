export type EngineGrid = {
  gridKey: string
  cols: number
  rows: number
  chars: Uint8Array
  nextT: Float32Array
  lum: Float32Array
  appear: Float32Array
  alpha: Float32Array
  particles: Record<string, number>[]
  minR: number
  maxR: number
}
export type GridRequest = { id: number; props: Record<string, unknown> }
export type GridReply = { id: number; grid?: EngineGrid }

let worker: Worker | null | undefined
let nextId = 0
const pending = new Map<number, (grid: EngineGrid | null) => void>()
// Same illustration at the same size: computed once per page session, also across client navigations.
const cache = new Map<string, Promise<EngineGrid | null>>()

function getWorker() {
  if (worker !== undefined) return worker
  worker = null
  if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') return worker
  try {
    worker = new Worker(new URL('./grid.worker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = ({ data }: MessageEvent<GridReply>) => {
      pending.get(data.id)?.(data.grid ?? null)
      pending.delete(data.id)
    }
    worker.onerror = event => {
      event.preventDefault()
      pending.forEach(resolve => resolve(null))
      pending.clear()
      worker?.terminate()
      worker = null
    }
  } catch {
    worker = null
  }
  return worker
}

/**
 * Subject mask and digit grid of an illustration, computed off the main thread.
 * Resolves to `null` where workers cannot draw (the engine then prepares on the main thread).
 */
export function requestGrid(props: Record<string, unknown>): Promise<EngineGrid | null> {
  const key = JSON.stringify(props)
  let grid = cache.get(key)
  if (!grid) {
    const target = getWorker()
    if (!target) return Promise.resolve(null)
    const id = nextId++
    grid = new Promise<EngineGrid | null>(resolve => pending.set(id, resolve))
    grid.then(result => { if (!result) cache.delete(key) })
    cache.set(key, grid)
    target.postMessage({ id, props: { ...props, src: new URL(String(props.src), window.location.href).href } } satisfies GridRequest)
  }
  // Digits and particles change while drawing; the tone fields are only read.
  return grid.then(result => result && {
    ...result,
    chars: result.chars.slice(),
    nextT: result.nextT.slice(),
    particles: result.particles.map(particle => ({ ...particle })),
  })
}
