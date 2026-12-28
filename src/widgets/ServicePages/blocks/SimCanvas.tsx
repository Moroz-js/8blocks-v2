'use client'

import { useEffect, useRef } from 'react'
import { subscribe } from '@/widgets/BinaryArt/ticker'

export type SimChartKind = 'mc' | 'de' | 'cad' | 'mach'

export interface MachLabels {
  emission: string
  treasury: string
  users: string
  staking: string
  market: string
  rate: string
}

const GREY = 'rgb(112,113,114)'
const TAU = Math.PI * 2
const LV = 28
const BGL = 12
const CW = 3.2
const CH = 4

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

function hash3(a: number, b: number, c: number) {
  let h = (a * 374761393 + b * 668265263 + c * 2246822519) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function clamp(v: number, a: number, b: number) {
  return v < a ? a : v > b ? b : v
}

function easeIO(t: number) {
  const c = clamp(t, 0, 1)
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2
}

function rampRGB(pv: number): [number, number, number] {
  if (pv < 0.6) {
    const q1 = Math.pow(pv / 0.6, 1.4)
    return [22 + 180 * q1, 0, 10 + 80 * q1]
  }
  const q2 = Math.pow((pv - 0.6) / 0.4, 1.2)
  return [202 + 53 * q2, 190 * q2, 90 + 135 * q2]
}

function ramp(pv: number, a = 1) {
  const c = rampRGB(pv)
  return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`
}

const PAL: string[] = Array.from({ length: LV + 1 }, (_, i) => ramp(i / LV, Number((0.5 + (0.5 * i) / LV).toFixed(3))))
const BGP: string[] = Array.from({ length: BGL + 1 }, (_, i) => `rgba(202,0,90,${((0.3 * i) / BGL).toFixed(3)})`)

/* ============================================================================
 * HERO CANVAS — discrete-event binary 3D timeline (ported from sim-methods.js)
 * ============================================================================ */

function greyShade(v: number) {
  const c = Math.round(clamp(v, 0, 1) * 255)
  return `rgb(${c},${c},${c})`
}

function pinkShade(v: number) {
  const c = clamp(v, 0, 1)
  return `rgb(${Math.round(255 * c)},${Math.round(8 * c)},${Math.round(120 * c)})`
}

class Iso {
  cx: number
  cy: number
  c: number
  ex: [number, number]
  ey: [number, number]

  constructor(cx: number, cy: number, k: number, ex: [number, number], ey: [number, number]) {
    this.cx = cx
    this.cy = cy
    this.c = k
    this.ex = ex
    this.ey = ey
  }

  p(x: number, y: number, z: number): [number, number] {
    return [this.cx + (x * this.ex[0] + y * this.ey[0]) * this.c, this.cy + (x * this.ex[1] + y * this.ey[1] - z) * this.c]
  }

  fit(b: readonly number[], W: number, H: number, m: number) {
    this.c = 1
    this.cx = 0
    this.cy = 0
    let mnx = 1e9
    let mny = 1e9
    let mxx = -1e9
    let mxy = -1e9
    for (let i = 0; i < 8; i++) {
      const q = this.p(b[i & 1 ? 1 : 0], b[i & 2 ? 3 : 2], b[i & 4 ? 5 : 4])
      mnx = Math.min(mnx, q[0])
      mxx = Math.max(mxx, q[0])
      mny = Math.min(mny, q[1])
      mxy = Math.max(mxy, q[1])
    }
    const k = Math.min((W - 2 * m) / (mxx - mnx), (H - 2 * m) / (mxy - mny))
    this.c = k
    this.cx = W / 2 - ((mnx + mxx) / 2) * k
    this.cy = H / 2 - ((mny + mxy) / 2) * k
    return this
  }
}

const OUT = 0.9

function poly(g: CanvasRenderingContext2D, pts: [number, number][], fill: string | CanvasGradient) {
  g.beginPath()
  g.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1])
  g.closePath()
  g.fillStyle = fill
  g.fill()
}

function isoBox(
  g: CanvasRenderingContext2D,
  iso: Iso,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  v: number,
  tint: 'w' | 'p',
) {
  const P = (a: number, b: number, c: number) => iso.p(a, b, c)
  const col = tint === 'p' ? pinkShade : greyShade
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)]
  const left = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)]
  const right = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)]
  const gl = g.createLinearGradient(0, P(x, y + d, z + h)[1], 0, P(x, y + d, z)[1] + 0.01)
  gl.addColorStop(0, col(v * 0.62))
  gl.addColorStop(1, col(v * 0.34))
  const gr = g.createLinearGradient(0, P(x + w, y, z + h)[1], 0, P(x + w, y, z)[1] + 0.01)
  gr.addColorStop(0, col(v * 0.42))
  gr.addColorStop(1, col(v * 0.2))
  poly(g, left, gl)
  poly(g, right, gr)
  poly(g, top, col(v))
  g.strokeStyle = '#000'
  g.lineWidth = OUT
  g.lineJoin = 'miter'
  for (const f of [left, right, top]) {
    g.beginPath()
    g.moveTo(f[0][0], f[0][1])
    for (let i = 1; i < f.length; i++) g.lineTo(f[i][0], f[i][1])
    g.closePath()
    g.stroke()
  }
  g.strokeStyle = col(Math.min(1, v * 1.15))
  g.lineWidth = 0.5
  g.beginPath()
  g.moveTo(top[3][0], top[3][1])
  g.lineTo(top[2][0], top[2][1])
  g.lineTo(top[1][0], top[1][1])
  g.stroke()
}

function line3(g: CanvasRenderingContext2D, iso: Iso, pts: [number, number, number][], w: number, col: string) {
  g.lineWidth = w + OUT * 1.6
  g.lineCap = 'round'
  g.lineJoin = 'round'
  g.strokeStyle = '#000'
  g.beginPath()
  for (let h = 0; h < pts.length; h++) {
    const hq = iso.p(pts[h][0], pts[h][1], pts[h][2])
    if (h) g.lineTo(hq[0], hq[1])
    else g.moveTo(hq[0], hq[1])
  }
  g.stroke()
  g.lineWidth = w
  g.strokeStyle = col
  g.beginPath()
  for (let i = 0; i < pts.length; i++) {
    const q = iso.p(pts[i][0], pts[i][1], pts[i][2])
    if (i) g.lineTo(q[0], q[1])
    else g.moveTo(q[0], q[1])
  }
  g.stroke()
}

function makeHeroSceneDE(W: number, H: number) {
  const SB = [0, 12, 2.4, 5.4, 0, 7.4]
  const iso = new Iso(0, 0, 1, [1, 0.12], [-0.5, 0.3]).fit(SB, W, H, 3)
  const T = 11
  const ev: { x: number; h: number; k: 'u' | 'e' | 'b' }[] = [
    { x: 0.7, h: 3.6, k: 'u' },
    { x: 1.7, h: 2, k: 'e' },
    { x: 2.7, h: 1.4, k: 'b' },
    { x: 3.7, h: 2.6, k: 'e' },
    { x: 4.8, h: 5, k: 'u' },
    { x: 5.8, h: 1.8, k: 'e' },
    { x: 6.8, h: 1.2, k: 'b' },
    { x: 7.8, h: 2.4, k: 'e' },
    { x: 8.9, h: 4.2, k: 'u' },
    { x: 9.9, h: 1.6, k: 'b' },
    { x: 11, h: 2.8, k: 'e' },
  ]
  const full: [number, number, number][] = [[0, 2.7, 4.4]]
  let fl = 4.4
  for (const item of ev) {
    full.push([item.x, 2.7, fl])
    fl += item.k === 'b' ? -0.5 : item.k === 'u' ? 0.6 : 0.25
    full.push([item.x, 2.7, fl])
  }
  full.push([12, 2.7, fl])

  return (g: CanvasRenderingContext2D, t: number) => {
    const c = t % T
    const cur = -0.3 + easeIO((c - 0.4) / 7.4) * 12.6
    // Floor & wall grids
    g.lineWidth = 0.45
    for (let x = SB[0]; x <= SB[1] + 1e-6; x += 1) {
      const a = iso.p(x, SB[2], 0)
      const b = iso.p(x, SB[3], 0)
      const lg = g.createLinearGradient(a[0], a[1], b[0] + 0.01, b[1] + 0.01)
      lg.addColorStop(0, greyShade(0.036))
      lg.addColorStop(1, greyShade(0.12))
      g.strokeStyle = lg
      g.beginPath()
      g.moveTo(a[0], a[1])
      g.lineTo(b[0], b[1])
      g.stroke()
    }
    for (let y = SB[2]; y <= SB[3] + 1e-6; y += 1) {
      const a = iso.p(SB[0], y, 0)
      const b = iso.p(SB[1], y, 0)
      const f = 0.3 + (0.7 * (y - SB[2])) / (SB[3] - SB[2])
      g.strokeStyle = greyShade(0.12 * f)
      g.beginPath()
      g.moveTo(a[0], a[1])
      g.lineTo(b[0], b[1])
      g.stroke()
    }
    g.lineWidth = 0.4
    for (let x = SB[0]; x <= SB[1] + 1e-6; x += 1) {
      const a = iso.p(x, SB[2], 0)
      const b = iso.p(x, SB[2], SB[5])
      const lg = g.createLinearGradient(a[0], a[1], b[0] + 0.01, b[1] + 0.01)
      lg.addColorStop(0, greyShade(0.1))
      lg.addColorStop(1, greyShade(0.025))
      g.strokeStyle = lg
      g.beginPath()
      g.moveTo(a[0], a[1])
      g.lineTo(b[0], b[1])
      g.stroke()
    }
    for (let z = 0; z <= SB[5] + 1e-6; z += 1) {
      const a = iso.p(SB[0], SB[2], z)
      const b = iso.p(SB[1], SB[2], z)
      g.strokeStyle = greyShade(0.1 * (1 - (0.75 * z) / SB[5]))
      g.beginPath()
      g.moveTo(a[0], a[1])
      g.lineTo(b[0], b[1])
      g.stroke()
    }

    isoBox(g, iso, 0, 4, 0, 12, 1.2, 0.35, 0.6, 'w')
    line3(g, iso, full, 0.1 * iso.c, greyShade(0.3))
    let lvl = 4.4
    const pts: [number, number, number][] = [[0, 2.7, lvl]]
    for (const item of ev) {
      if (item.x > cur) break
      pts.push([item.x, 2.7, lvl])
      lvl += item.k === 'b' ? -0.5 : item.k === 'u' ? 0.6 : 0.25
      pts.push([item.x, 2.7, lvl])
    }
    pts.push([clamp(cur, 0, 12), 2.7, lvl])
    if (cur > 0) line3(g, iso, pts, 0.14 * iso.c, greyShade(0.9))

    for (const E of ev) {
      const age = cur - E.x
      let h: number
      let a: number
      let col: 'w' | 'p'
      if (age < 0) {
        h = E.h * easeIO((E.x - cur) / 1.1)
        a = 0.6
        col = E.k === 'b' ? 'p' : 'w'
      } else {
        const hot = clamp(1 - age / 2.4, 0, 1)
        h = E.h * easeIO(age / 1.6)
        a = 0.75 + 0.25 * hot
        col = hot > 0.15 || E.k === 'b' ? 'p' : 'w'
      }
      if (h < 0.05) continue
      isoBox(g, iso, E.x - 0.3, 4.3, 0.35, 0.6, 0.6, h, a, col)
    }

    if (cur > 0 && cur < 12) {
      const q1 = iso.p(cur - 0.5, 2.4, 0)
      const q2 = iso.p(cur - 0.5, 5.4, 0)
      const q3 = iso.p(cur, 5.4, 0)
      const q4 = iso.p(cur, 2.4, 0)
      const gg = g.createLinearGradient(q1[0], 0, q4[0] + 0.01, 0)
      gg.addColorStop(0, pinkShade(0))
      gg.addColorStop(1, pinkShade(0.35))
      poly(g, [q1, q2, q3, q4], gg)
      line3(
        g,
        iso,
        [
          [cur, 2.4, 0],
          [cur, 5.4, 0],
        ],
        0.12 * iso.c,
        pinkShade(0.95),
      )
    }
  }
}

export function SimHeroCanvas({ className, ariaLabel }: { className?: string; ariaLabel: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const off = document.createElement('canvas')
    const g = off.getContext('2d', { willReadFrequently: true })
    if (!g) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let W = 0
    let H = 0
    let cols = 0
    let rows = 0
    let visible = false
    let unsub: (() => void) | null = null
    let scene: ((g: CanvasRenderingContext2D, t: number) => void) | null = null
    let digPh = new Float32Array(0)
    let digK = new Int32Array(0)
    let digA = new Uint8Array(0)
    let digB = new Uint8Array(0)
    let nz = new Float32Array(0)
    let glow: HTMLCanvasElement | null = null
    const B: [number[], number[]][] = Array.from({ length: LV + 1 }, () => [[], []])
    const BB2: [number[], number[]][] = Array.from({ length: BGL + 1 }, () => [[], []])
    const gw = Math.max(2, CW * 0.62)
    const gh = Math.max(3, CH * 0.72)
    const sw = Math.max(1, CW * 0.22)
    const ox0 = (CW - gw) / 2
    const oy0 = (CH - gh) / 2
    const ox1 = ox0 + (gw - sw) / 2
    const seed = 2.4

    const flush = (list: [number[], number[]][], pal: string[]) => {
      for (let i = 0; i < list.length; i++) {
        const [zs, os] = list[i]
        if (!zs.length && !os.length) continue
        ctx.fillStyle = pal[i]
        ctx.beginPath()
        for (let j = 0; j < os.length; j += 2) ctx.rect(os[j] + ox1, os[j + 1] + oy0, sw, gh)
        for (let k = 0; k < zs.length; k += 2) {
          const x0 = zs[k] + ox0
          const y0 = zs[k + 1] + oy0
          ctx.rect(x0, y0, gw, gh)
          ctx.rect(x0 + sw, y0 + sw, gw - 2 * sw, gh - 2 * sw)
        }
        ctx.fill('evenodd')
        zs.length = 0
        os.length = 0
      }
    }

    const put = (list: [number[], number[]][], lv: number, d0: number, d1: number, mix: number, x: number, y: number) => {
      if (d0 === d1 || mix === 0) {
        list[lv][d0].push(x, y)
        return
      }
      const l1 = Math.round(lv * (1 - mix))
      const l2 = Math.round(lv * mix)
      if (l1) list[l1][d0].push(x, y)
      if (l2) list[l2][d1].push(x, y)
    }

    const draw = (tSec: number) => {
      if (!scene || !W || !H || !glow) return
      const t = tSec + seed
      g.setTransform(1, 0, 0, CW / CH, 0, 0)
      g.globalAlpha = 1
      g.fillStyle = '#000'
      g.fillRect(0, 0, cols, (rows * CH) / CW)
      scene(g, t)
      const d = g.getImageData(0, 0, cols, rows).data
      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(glow, 0, 0, W, H)
      const tf = t * 0.26
      const tw = t * 1.5
      const tb = t * 0.25
      for (let gy = 0, k = 0; gy < rows; gy++) {
        const v0 = gy * CH
        for (let gx = 0; gx < cols; gx++, k++) {
          const u0 = gx * CW
          const R = d[k * 4]
          const G2 = d[k * 4 + 1]
          const Bc = d[k * 4 + 2]
          const m = R > G2 ? (R > Bc ? R : Bc) : G2 > Bc ? G2 : Bc
          const ph = tf + digPh[k]
          const kk = Math.floor(ph)
          const f = ph - kk
          if (kk !== digK[k]) {
            digK[k] = kk
            digA[k] = hash3(gx, gy, kk * 7) < 0.5 ? 0 : 1
            digB[k] = hash3(gx, gy, kk * 7 + 7) < 0.5 ? 0 : 1
          }
          let mix = f < 0.65 ? 0 : (f - 0.65) / 0.35
          mix = mix * mix * (3 - 2 * mix)
          if (m < 8) {
            const field =
              0.5 +
              0.5 *
                Math.sin(u0 * 0.006 + tb + 0.8 * Math.sin(v0 * 0.004 - tb * 0.6)) *
                (0.5 + 0.5 * Math.cos(u0 * 0.002 + v0 * 0.005 - tb * 0.8))
            const edge = Math.min(1, Math.min(gx, cols - 1 - gx, gy * 1.25, (rows - 1 - gy) * 1.25) / 10)
            if (nz[k] < (0.07 + 0.06 * field) * edge * edge) {
              put(BB2, Math.min(BGL, Math.round(((0.06 + 0.05 * field) / 0.3) * BGL)), digA[k], digB[k], mix, u0, v0)
            }
            continue
          }
          const sP = Math.sin(u0 * 0.045 + 0.6 * Math.sin(v0 * 0.02 + tw * 0.7) - tw * 2.2)
          const sQ = Math.sin(u0 * 0.012 + tw * 0.9 + v0 * 0.006)
          const shm = 0.5 + 0.5 * sP * (0.6 + 0.4 * sQ)
          let lum = Math.pow(m / 255, 0.75) * 1.05 * (0.7 + 0.8 * Math.pow(shm, 1.6))
          if (m < 26) lum *= (m - 8) / 18
          if (lum < 0.05) continue
          put(B, Math.round(Math.min(1, lum / 1.15) * LV), digA[k], digB[k], mix, u0, v0)
        }
      }
      flush(BB2, BGP)
      flush(B, PAL)
    }

    const sync = () => {
      const active = visible && !!scene && !motion.matches
      if (active && !unsub) unsub = subscribe((t) => draw(t / 1000))
      if (!active && unsub) {
        unsub()
        unsub = null
      }
      if (visible && scene && motion.matches) draw(5.1)
    }

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const nw = cv.clientWidth
      const nh = cv.clientHeight
      if (!nw || !nh) return
      W = nw
      H = nh
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.max(1, Math.floor(W / CW))
      rows = Math.max(1, Math.floor(H / CH))
      off.width = cols
      off.height = rows
      scene = makeHeroSceneDE(cols, (rows * CH) / CW)
      const N = cols * rows
      digPh = new Float32Array(N)
      digK = new Int32Array(N).fill(-1)
      digA = new Uint8Array(N)
      digB = new Uint8Array(N)
      nz = new Float32Array(N)
      for (let k = 0; k < N; k++) {
        digPh[k] = hash3(k % cols, (k / cols) | 0, 0)
        nz[k] = hash3(k % cols, (k / cols) | 0, 5)
      }
      glow = document.createElement('canvas')
      glow.width = Math.max(1, Math.round(W / 2))
      glow.height = Math.max(1, Math.round(H / 2))
      const gc = glow.getContext('2d')
      if (gc) {
        const gR = Math.min(glow.width * 0.45, glow.height * 0.48)
        const rg = gc.createRadialGradient(glow.width * 0.5, glow.height * 0.5, 0, glow.width * 0.5, glow.height * 0.5, gR)
        rg.addColorStop(0, 'rgba(255,0,132,0.12)')
        rg.addColorStop(0.5, 'rgba(255,0,132,0.05)')
        rg.addColorStop(1, 'rgba(255,0,132,0)')
        gc.fillStyle = rg
        gc.fillRect(0, 0, glow.width, glow.height)
      }
      draw(motion.matches ? 5.1 : 0)
      sync()
    }

    const ro = new ResizeObserver(build)
    ro.observe(cv)
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !W) build()
        sync()
      },
      { rootMargin: '150px' },
    )
    io.observe(cv)
    motion.addEventListener('change', sync)
    return () => {
      unsub?.()
      ro.disconnect()
      io.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [])

  return <canvas ref={ref} role="img" aria-label={ariaLabel} className={className} />
}

/* ============================================================================
 * METHOD CARD CHARTS (ported from sim-charts.js)
 * ============================================================================ */

function noiseSet(r: () => number, n: number) {
  const out: [number, number, number][] = []
  for (let i = 0; i < n; i++) out.push([r() * TAU, r() * TAU, r() * TAU])
  return (i: number, t: number) => {
    const p = out[i % out.length]
    return 0.55 * Math.sin(t * 0.31 + p[0]) + 0.3 * Math.sin(t * 0.53 + p[1]) + 0.15 * Math.sin(t * 0.97 + p[2])
  }
}

function brandLine(g: CanvasRenderingContext2D, x0: number, x1: number) {
  const gr = g.createLinearGradient(x0, 0, x1, 0)
  gr.addColorStop(0, ramp(0.45))
  gr.addColorStop(0.55, ramp(0.6))
  gr.addColorStop(0.85, ramp(1))
  gr.addColorStop(1, ramp(0.6))
  return gr
}

function drawGrid(g: CanvasRenderingContext2D, b: { l: number; r: number; t: number; b: number }, n: number) {
  g.strokeStyle = 'rgba(255,190,225,.06)'
  g.lineWidth = 1
  for (let i = 0; i < n; i++) {
    const y = Math.round(b.t + ((b.b - b.t) * i) / n) + 0.5
    g.beginPath()
    g.moveTo(b.l, y)
    g.lineTo(b.r, y)
    g.stroke()
  }
  g.strokeStyle = 'rgba(255,190,225,.12)'
  g.beginPath()
  g.moveTo(b.l, Math.round(b.b) + 0.5)
  g.lineTo(b.r, Math.round(b.b) + 0.5)
  g.stroke()
}

function xlabels(g: CanvasRenderingContext2D, b: { l: number; r: number; t: number; b: number }, labels: string[]) {
  g.font = '500 10px Manrope, sans-serif'
  g.textBaseline = 'top'
  g.fillStyle = GREY
  for (let i = 0; i < labels.length; i++) {
    const x = b.l + ((b.r - b.l) * i) / (labels.length - 1)
    g.textAlign = i === 0 ? 'left' : i === labels.length - 1 ? 'right' : 'center'
    g.fillText(labels[i], x, b.b + 6)
  }
}

function polyline(g: CanvasRenderingContext2D, xs: number[], ys: number[]) {
  g.beginPath()
  for (let i = 0; i < xs.length; i++) {
    if (i === 0) g.moveTo(xs[i], ys[i])
    else g.lineTo(xs[i], ys[i])
  }
}

function brandBar(g: CanvasRenderingContext2D, top: number, bot: number) {
  const gr = g.createLinearGradient(0, top, 0, bot)
  gr.addColorStop(0, ramp(1))
  gr.addColorStop(0.35, ramp(0.6))
  gr.addColorStop(1, ramp(0.3))
  return gr
}

function areaGrad(g: CanvasRenderingContext2D, top: number, bot: number, a: number) {
  const gr = g.createLinearGradient(0, top, 0, bot)
  gr.addColorStop(0, ramp(0.6, a * 0.8))
  gr.addColorStop(0.5, ramp(0.3, a * 0.5))
  gr.addColorStop(1, ramp(0, 0))
  return gr
}

function mv(v: number) {
  return `rgba(255,0,0,${Math.max(0, Math.min(1, v))})`
}

function mgrad(g: CanvasRenderingContext2D, y0: number, y1: number, v0: number, v1: number) {
  const gr = g.createLinearGradient(0, y0, 0, y1)
  gr.addColorStop(0, mv(v0))
  gr.addColorStop(1, mv(v1))
  return gr
}

function mglow(g: CanvasRenderingContext2D, W: number, H: number) {
  g.save()
  g.translate(W / 2, H / 2)
  g.scale(1, H / W)
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, W / 2)
  gr.addColorStop(0, 'rgba(0,0,255,1)')
  gr.addColorStop(0.65, 'rgba(0,0,255,.45)')
  gr.addColorStop(1, 'rgba(0,0,255,0)')
  g.fillStyle = gr
  g.beginPath()
  g.arc(0, 0, W / 2, 0, TAU)
  g.fill()
  g.restore()
}

type Layer = 'mask' | 'fill' | 'line'
type ChartFn = (g: CanvasRenderingContext2D, W: number, H: number, t: number, L: Layer) => void

function chartMC(): ChartFn {
  const M = 36
  const K = 10
  const nz = noiseSet(rng(5), K * 8 + 4)
  const DRIFT = 0.022
  const VOL = 0.085
  const shocks = (m: number) => {
    let s = 0
    for (let u = 6; u <= 24; u += 6) {
      if (m >= u) {
        const q = Math.min(1, (m - u) / 2.2)
        s += 0.1 * q * q * (3 - 2 * q)
      }
    }
    return s
  }
  const p50 = (m: number) => DRIFT * m - shocks(m)
  const spread = (m: number) => 1.645 * VOL * Math.sqrt(m)
  const path = (k: number, m: number, t: number) => {
    const f = m / M
    return (
      p50(m) +
      spread(m) *
        1.5 *
        (0.5 * nz(k * 8, t * 0.5 + f * 4) + 0.3 * nz(k * 8 + 1, t * 0.5 + f * 13) + 0.2 * nz(k * 8 + 2, t * 0.5 + f * 31))
    )
  }
  const lo = Math.min(p50(M) - spread(M) * 1.1, -spread(12))
  const hi = Math.max(DRIFT * M, p50(M) + spread(M)) * 1.06

  return (g, W, H, t, L) => {
    const b = { l: 0, r: W, t: 4, b: H - 18 }
    const N = 72
    const X = (m: number) => b.l + ((b.r - b.l) * m) / M
    const Y = (v: number) => b.b - ((b.b - b.t) * (v - lo)) / (hi - lo)
    const xs = Array.from({ length: N + 1 }, (_, i) => X((M * i) / N))
    if (L === 'fill') return
    if (L === 'mask') {
      const br = 1 + 0.04 * nz(K * 8 + 2, t * 0.4)
      const up: number[] = []
      const dn: number[] = []
      for (let i = 0; i <= N; i++) {
        const m = (M * i) / N
        up.push(Y(p50(m) + spread(m) * br))
        dn.push(Y(p50(m) - spread(m) * br))
      }
      g.fillStyle = mgrad(g, Math.min(...up), Math.max(...dn), 0.85, 0.3)
      g.beginPath()
      for (let i = 0; i <= N; i++) {
        if (i === 0) g.moveTo(xs[i], up[i])
        else g.lineTo(xs[i], up[i])
      }
      for (let i = N; i >= 0; i--) g.lineTo(xs[i], dn[i])
      g.closePath()
      g.fill()
      return
    }
    drawGrid(g, b, 4)
    xlabels(g, b, ['M0', 'M12', 'M24', 'M36'])
    g.lineWidth = 1
    g.strokeStyle = 'rgba(255,190,225,.22)'
    for (let k = 0; k < K; k++) {
      const ys = Array.from({ length: N + 1 }, (_, i) => Y(path(k, (M * i) / N, t)))
      polyline(g, xs, ys)
      g.stroke()
    }
    g.strokeStyle = 'rgba(255,190,225,.8)'
    g.lineWidth = 1
    g.setLineDash([4, 4])
    g.beginPath()
    g.moveTo(X(0), Y(0))
    g.lineTo(X(M), Y(DRIFT * M))
    g.stroke()
    g.setLineDash([])
    const mid = Array.from({ length: N + 1 }, (_, i) => Y(p50((M * i) / N)))
    g.strokeStyle = brandLine(g, b.l, b.r)
    g.lineWidth = 2
    polyline(g, xs, mid)
    g.stroke()
  }
}

function chartDE(): ChartFn {
  const SPAN = 36
  const SPEED = 1.1
  const PAT = ['e', 'u', 'b', 'u', 'e', 'u', 'b']
  const STEP = 3
  const nz = noiseSet(rng(13), 8)
  const kind = (k: number) => PAT[((k % PAT.length) + PAT.length) % PAT.length]
  const bar = (mi: number) => {
    const base = 0.22 + 0.06 * Math.sin(mi * 0.7) + 0.05 * Math.sin(mi * 0.23 + 1)
    if (mi % STEP === 0) {
      const c = kind(mi / STEP)
      if (c === 'u') return { v: 0.85 + 0.1 * Math.sin(mi), spike: true }
      if (c === 'b') return { v: 0.08, spike: false }
    }
    return { v: base, spike: false }
  }
  return (g, W, H, t, L) => {
    const b = { l: 0, r: W, t: 4, b: H - 18 }
    const m0 = t * SPEED
    const bw = (b.r - b.l) / SPAN
    const xs: number[] = []
    const ys: number[] = []
    const N = 96
    for (let i = 0; i <= N; i++) {
      const m = m0 + (SPAN * i) / N
      const ph = (m % 48) / 48
      const s = 0.08 + 0.86 * (0.5 - 0.5 * Math.cos(Math.PI * ph))
      xs.push(b.l + ((b.r - b.l) * i) / N)
      ys.push(b.b - (b.b - b.t) * (s * 0.92 + 0.02 * nz(0, m * 0.5)))
    }
    const segs: number[][] = [[0]]
    for (let i = 1; i <= N; i++) {
      if (ys[i] - ys[i - 1] > (b.b - b.t) * 0.3) segs.push([i])
      else segs[segs.length - 1].push(i)
    }
    if (L === 'mask') {
      for (const sg of segs) {
        if (sg.length < 2) continue
        g.fillStyle = mgrad(g, b.t, b.b, 0.8, 0.22)
        g.beginPath()
        g.moveTo(xs[sg[0]], b.b)
        for (const idx of sg) g.lineTo(xs[idx], ys[idx])
        g.lineTo(xs[sg[sg.length - 1]], b.b)
        g.closePath()
        g.fill()
      }
      return
    }
    if (L === 'fill') {
      const first = Math.floor(m0)
      for (let mi = first; mi <= first + SPAN + 1; mi++) {
        const x = b.l + (mi - m0) * bw
        const d = bar(mi)
        const h = (b.b - b.t) * 0.45 * d.v
        if (x + bw < b.l || x > b.r) continue
        g.fillStyle = d.spike ? brandBar(g, b.b - h, b.b) : 'rgba(202,0,90,.3)'
        g.fillRect(Math.round(x) + 1, b.b - h, Math.max(1, Math.round(bw) - 3), h)
      }
      return
    }
    drawGrid(g, b, 4)
    g.save()
    g.beginPath()
    g.rect(b.l, b.t - 2, b.r - b.l, b.b - b.t + 2)
    g.clip()
    for (const sg of segs) {
      if (sg.length < 2) continue
      g.strokeStyle = brandLine(g, b.l, b.r)
      g.lineWidth = 2
      g.beginPath()
      sg.forEach((idx, i) => {
        if (i === 0) g.moveTo(xs[idx], ys[idx])
        else g.lineTo(xs[idx], ys[idx])
      })
      g.stroke()
    }
    g.restore()
    g.font = '500 10px Manrope, sans-serif'
    g.textBaseline = 'top'
    g.textAlign = 'center'
    g.fillStyle = GREY
    for (let lm = Math.ceil(m0 / 12) * 12; lm <= m0 + SPAN; lm += 12) {
      const lx = b.l + (lm - m0) * bw
      if (lx < 14 || lx > b.r - 14) continue
      g.fillText(`M${lm}`, lx, b.b + 6)
    }
  }
}

function chartCAD(): ChartFn {
  const S = 48
  const R = 14
  const nz = noiseSet(rng(21), R * S + 4)
  const run = (k: number, t: number) => {
    let v = 0
    const out = [0]
    for (let s = 1; s <= S; s++) {
      v += 0.012 + 0.06 * nz(k * S + s, t * 0.35 + k)
      if (s % 12 === 0) v -= 0.07
      out.push(v)
    }
    return out
  }
  let lo = 1e9
  let hi = -1e9
  for (let q = 0; q < 30; q++) {
    for (let k0 = 0; k0 < R; k0++) {
      const rr = run(k0, q * 3.7)
      for (let s0 = 0; s0 <= S; s0++) {
        lo = Math.min(lo, rr[s0])
        hi = Math.max(hi, rr[s0])
      }
    }
  }
  const pad = (hi - lo) * 0.06
  lo -= pad
  hi += pad

  return (g, W, H, t, L) => {
    const b = { l: 0, r: W, t: 4, b: H - 18 }
    const X = (s: number) => b.l + ((b.r - b.l) * s) / S
    const Y = (v: number) => b.b - ((b.b - b.t) * (v - lo)) / (hi - lo)
    const stairs = (p: number[], close: boolean) => {
      g.beginPath()
      g.moveTo(X(0), Y(p[0]))
      for (let s = 1; s <= S; s++) {
        g.lineTo(X(s), Y(p[s - 1]))
        g.lineTo(X(s), Y(p[s]))
      }
      if (close) {
        g.lineTo(X(S), b.b)
        g.lineTo(X(0), b.b)
        g.closePath()
      }
    }
    const main = run(0, t)
    if (L === 'fill') return
    if (L === 'mask') {
      let top = b.b
      for (let s = 0; s <= S; s++) top = Math.min(top, Y(main[s]))
      g.fillStyle = mgrad(g, top, b.b, 0.7, 0.12)
      stairs(main, true)
      g.fill()
      return
    }
    drawGrid(g, b, 4)
    xlabels(g, b, ['M0', 'M12', 'M24', 'M36', 'M48'])
    g.lineWidth = 1
    g.strokeStyle = 'rgba(255,190,225,.22)'
    for (let k = 1; k < R; k++) {
      stairs(run(k, t), false)
      g.stroke()
    }
    g.strokeStyle = brandLine(g, b.l, b.r)
    g.lineWidth = 2
    stairs(main, false)
    g.stroke()
  }
}

const DEFAULT_MACH: MachLabels = {
  emission: 'Emission',
  treasury: 'Treasury',
  users: 'Users',
  staking: 'Staking',
  market: 'Market',
  rate: 'Emission rate',
}

function chartMACH(labels: MachLabels = DEFAULT_MACH): ChartFn {
  const NODES = [
    { id: 'em', name: labels.emission, x: 0.04, y: 0.42, kind: 'src' as const },
    { id: 'tr', name: labels.treasury, x: 0.3, y: 0.08, kind: 'pool' as const },
    { id: 'us', name: labels.users, x: 0.55, y: 0.72, kind: 'pool' as const },
    { id: 'st', name: labels.staking, x: 0.78, y: 0.08, kind: 'pool' as const },
    { id: 'mk', name: labels.market, x: 0.96, y: 0.72, kind: 'drain' as const },
  ]
  const EDGES: [string, string, number][] = [
    ['em', 'tr', 1],
    ['tr', 'us', 0.7],
    ['us', 'st', 0.55],
    ['st', 'us', 0.35],
    ['us', 'mk', 0.5],
  ]
  const byId = (id: string) => NODES.find((n) => n.id === id)!
  const PER = 16
  const R = 22
  const rate = (t: number) => 0.5 + 0.28 * Math.sin((t * TAU) / PER)
  const tri = (g: CanvasRenderingContext2D, p: [number, number], up: boolean) => {
    g.beginPath()
    if (up) {
      g.moveTo(p[0], p[1] - 18)
      g.lineTo(p[0] + 17, p[1] + 12)
      g.lineTo(p[0] - 17, p[1] + 12)
    } else {
      g.moveTo(p[0], p[1] + 18)
      g.lineTo(p[0] + 17, p[1] - 12)
      g.lineTo(p[0] - 17, p[1] - 12)
    }
    g.closePath()
  }

  return (g, W, H, t, L) => {
    const P = (n: (typeof NODES)[number]): [number, number] => [R + 2 + n.x * (W - 2 * R - 4), R + 2 + n.y * (H - 2 * R - 40)]
    if (L === 'mask') return
    if (L === 'fill') {
      for (const N of NODES) {
        const p = P(N)
        if (N.kind === 'pool') {
          const lag = N.id === 'tr' ? 0.8 : N.id === 'us' ? 1.6 : 2.4
          const fill = 0.48 + 0.22 * Math.sin((t * TAU) / PER - lag)
          const top = p[1] + R - 2 * R * fill
          g.fillStyle = 'rgb(16,17,19)'
          g.beginPath()
          g.arc(p[0], p[1], R, 0, TAU)
          g.fill()
          g.save()
          g.beginPath()
          g.arc(p[0], p[1], R - 2, 0, TAU)
          g.clip()
          g.fillStyle = areaGrad(g, top, p[1] + R, 0.75)
          g.fillRect(p[0] - R, top, 2 * R, 2 * R * fill)
          g.strokeStyle = ramp(1)
          g.lineWidth = 1.2
          g.beginPath()
          g.moveTo(p[0] - R, top + 0.5)
          g.lineTo(p[0] + R, top + 0.5)
          g.stroke()
          g.restore()
        } else {
          g.fillStyle = 'rgb(16,17,19)'
          tri(g, p, N.kind === 'src')
          g.fill()
        }
      }
      return
    }
    g.font = '500 10px Manrope, sans-serif'
    g.textBaseline = 'middle'
    const ph = 0.5 * t + ((0.14 * PER) / TAU) * (1 - Math.cos((t * TAU) / PER))
    for (const edge of EDGES) {
      const a = P(byId(edge[0]))
      const c = P(byId(edge[1]))
      const dx = c[0] - a[0]
      const dy = c[1] - a[1]
      const Ln = Math.hypot(dx, dy)
      const ux = dx / Ln
      const uy = dy / Ln
      const off = edge[0] === 'st' ? 6 : edge[0] === 'us' && edge[1] === 'st' ? -6 : 0
      const ax = a[0] + ux * (R + 4) - uy * off
      const ay = a[1] + uy * (R + 4) + ux * off
      const cx = c[0] - ux * (R + 6) - uy * off
      const cy = c[1] - uy * (R + 6) + ux * off
      g.globalAlpha = 1
      g.strokeStyle = 'rgba(255,190,225,.22)'
      g.lineWidth = 1
      g.beginPath()
      g.moveTo(ax, ay)
      g.lineTo(cx, cy)
      g.stroke()
      for (let d = 0; d < 3; d++) {
        const u = (((ph * edge[2] + d / 3) % 1) + 1) % 1
        g.globalAlpha = Math.min(1, u * 5, (1 - u) * 5)
        g.fillStyle = ramp(1)
        g.beginPath()
        g.arc(ax + (cx - ax) * u, ay + (cy - ay) * u, 2.2, 0, TAU)
        g.fill()
      }
    }
    g.globalAlpha = 1
    for (const N of NODES) {
      const p = P(N)
      g.lineWidth = 1.2
      g.strokeStyle = N.kind === 'pool' ? 'rgba(255,190,225,.5)' : ramp(0.6)
      if (N.kind === 'pool') {
        g.beginPath()
        g.arc(p[0], p[1], R, 0, TAU)
        g.stroke()
      } else {
        tri(g, p, N.kind === 'src')
        g.stroke()
      }
      g.fillStyle = GREY
      g.textAlign = N.id === 'em' ? 'left' : N.id === 'mk' ? 'right' : 'center'
      const lx = N.id === 'em' ? p[0] - 17 : N.id === 'mk' ? p[0] + 17 : p[0]
      g.fillText(N.name, lx, N.kind === 'drain' ? p[1] - 25 : p[1] + (N.kind === 'src' ? 25 : R + 10))
    }
    const sy = H - 7
    const lbl = labels.rate
    g.textAlign = 'left'
    g.fillStyle = GREY
    const lw = g.measureText(lbl).width
    const sw = Math.min(180, W - lw - 12)
    const x0 = Math.max(0, (W - (lw + 12 + sw)) / 2)
    g.fillText(lbl, x0, sy)
    const sx = x0 + lw + 12
    const kx = sx + sw * rate(t)
    g.fillStyle = 'rgba(255,190,225,.12)'
    g.fillRect(sx, sy - 1, sw, 2)
    g.fillStyle = brandLine(g, sx, sx + sw)
    g.fillRect(sx, sy - 1, kx - sx, 2)
    g.fillStyle = ramp(1)
    g.beginPath()
    g.arc(kx, sy, 5, 0, TAU)
    g.fill()
  }
}

const LIT_ALPHA: Record<SimChartKind, number> = { mc: 0.5, de: 0.5, cad: 1, mach: 1 }

export function SimChartCanvas({
  kind,
  ariaLabel,
  machLabels,
  className,
}: {
  kind: SimChartKind
  ariaLabel: string
  machLabels?: MachLabels
  className?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const mask = document.createElement('canvas')
    const mctx = mask.getContext('2d', { willReadFrequently: true })
    if (!mctx) return

    const draw0: ChartFn =
      kind === 'mc' ? chartMC() : kind === 'de' ? chartDE() : kind === 'cad' ? chartCAD() : chartMACH(machLabels)
    const litA = LIT_ALPHA[kind]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let W = 0
    let H = 0
    let cols = 0
    let rows = 0
    let visible = false
    let unsub: (() => void) | null = null

    const drawDigits = (t: number) => {
      mctx.setTransform(1, 0, 0, 1, 0, 0)
      mctx.globalCompositeOperation = 'source-over'
      mctx.fillStyle = '#000'
      mctx.fillRect(0, 0, cols, rows)
      mctx.setTransform(cols / W, 0, 0, rows / H, 0, 0)
      mctx.globalCompositeOperation = 'lighter'
      mglow(mctx, W, H)
      draw0(mctx, W, H, t, 'mask')
      const px = mctx.getImageData(0, 0, cols, rows).data
      const lit = Array.from({ length: LV + 1 }, () => new Path2D())
      const bg = Array.from({ length: BGL + 1 }, () => new Path2D())
      const cw = W / cols
      const ch = H / rows
      const tf = t * 0.26
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const o = (r * cols + c) * 4
          const v = px[o] / 255
          const gl = px[o + 2] / 255
          const h = hash3(c, r, 7)
          const ep = Math.floor(tf + h * 4)
          const one = hash3(c, r, ep) < 0.5
          const x = c * cw
          const y = r * ch
          let path: Path2D
          if (v > 0.05) {
            const sh = 0.12 * Math.sin(c * 0.09 - r * 0.05 - t * 1.3) + 0.06 * Math.sin(c * 0.31 + r * 0.17 + t * 0.7)
            const lv = Math.max(0, Math.min(LV, Math.round((v * 0.92 + sh * v + (h - 0.5) * 0.12) * LV)))
            path = lit[lv]
          } else {
            if (h > 0.18 + 0.5 * (1 - gl)) continue
            const bl = Math.max(1, Math.min(BGL, Math.round(gl * BGL * (0.5 + 0.5 * hash3(c, r, 3)))))
            path = bg[bl]
          }
          if (one) {
            const sw = cw * 0.22
            path.rect(x + (cw - sw) / 2, y + ch * 0.14, sw, ch * 0.72)
          } else {
            const gw = cw * 0.62
            const gh = ch * 0.72
            const st = cw * 0.18
            const gx = x + (cw - gw) / 2
            const gy = y + ch * 0.14
            path.rect(gx, gy, gw, gh)
            path.rect(gx + st, gy + st, gw - 2 * st, gh - 2 * st)
          }
        }
      }
      for (let k = 1; k <= BGL; k++) {
        ctx.fillStyle = BGP[k]
        ctx.fill(bg[k], 'evenodd')
      }
      ctx.globalAlpha = litA
      for (let k = 0; k <= LV; k++) {
        ctx.fillStyle = PAL[k]
        ctx.fill(lit[k], 'evenodd')
      }
      ctx.globalAlpha = 1
    }

    const draw = (tSec: number) => {
      if (!W || !H) return
      ctx.clearRect(0, 0, W, H)
      ctx.globalAlpha = 1
      drawDigits(tSec)
      ctx.globalAlpha = 1
      draw0(ctx, W, H, tSec, 'fill')
      ctx.globalAlpha = 1
      draw0(ctx, W, H, tSec, 'line')
      ctx.globalAlpha = 1
    }

    const sync = () => {
      const active = visible && !!W && !motion.matches
      if (active && !unsub) unsub = subscribe((t) => draw(t / 1000))
      if (!active && unsub) {
        unsub()
        unsub = null
      }
      if (visible && W && motion.matches) draw(0)
    }

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const nw = cv.clientWidth
      const nh = cv.clientHeight
      if (!nw || !nh) return
      W = nw
      H = nh
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.max(1, Math.floor(W / CW))
      rows = Math.max(1, Math.floor(H / CH))
      mask.width = cols
      mask.height = rows
      draw(0)
      sync()
    }

    const ro = new ResizeObserver(build)
    ro.observe(cv)
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !W) build()
        sync()
      },
      { rootMargin: '150px' },
    )
    io.observe(cv)
    motion.addEventListener('change', sync)
    return () => {
      unsub?.()
      ro.disconnect()
      io.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [kind, machLabels])

  return <canvas ref={ref} role="img" aria-label={ariaLabel} className={className} />
}
