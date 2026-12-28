// Ported from the designer's RWA Audit Methodology/Binary Gold Bars.dc.html: gold bars and a coin in the
// home-hero style. The designer's 1200 × 675 canvas sits at (40, 120) of the 1280 × 800 scene frame.
export function buildScene(img, makeCanvas) {
  let ctx;

  const W = 1280, H = 800;
  const RX = 40, RY = 120, RW = 1200, RH = 675;
  const hash = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 2246822519) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const speed = 0.7, waveSpeed = 2.2, flickerSpeed = 0.25;
  const cellW = 5, cellH = cellW * 1.25;
  const r = 202, g = 0, b = 90;
  const cols = Math.ceil(W / cellW), rows = Math.ceil(H / cellH), N = cols * rows;
  const base = new Float32Array(N), kind = new Uint8Array(N);   // kind 2 = object, 3 = background

  const build = (img) => {
    const oc = makeCanvas(); oc.width = W; oc.height = H; const o = oc.getContext('2d');
    o.fillStyle = '#000'; o.fillRect(0, 0, W, H);
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    const sc = Math.min(RW / iw, RH / ih) * 0.96, dw = iw * sc, dh = ih * sc;
    o.drawImage(img, RX + (RW - dw) / 2, RY + (RH - dh) / 2, dw, dh);
    const px = o.getImageData(0, 0, W, H).data;
    const L = (x, y) => { x = Math.min(W - 1, Math.max(0, x)); y = Math.min(H - 1, Math.max(0, y)); const i = (y * W + x) * 4; return (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255; };
    // source: black background, subject lifted to ≥0.3 → coverage = share of the cell above the floor
    const raw = new Float32Array(N), cov = new Float32Array(N);
    for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) {
      let s = 0, hit = 0, n = 0; const x0 = Math.floor(gx * cellW), y0 = Math.floor(gy * cellH);
      for (let y = y0; y < Math.min(H, y0 + cellH); y++) for (let x = x0; x < Math.min(W, x0 + cellW); x++) { n++; const l = L(x, y); if (l > 0.2) { hit++; s += l; } }
      cov[gy * cols + gx] = n ? hit / n : 0; raw[gy * cols + gx] = hit ? (s / hit - 0.3) / 0.7 : 0;
    }
    for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) {
      const k = gy * cols + gx;
      const inRegion = gx * cellW >= RX && gx * cellW < RX + RW && gy * cellH >= RY && gy * cellH < RY + RH;
      if (cov[k] < 0.5) { kind[k] = inRegion ? 3 : 0; continue; }
      const cx = Math.floor(gx * cellW + cellW / 2), cy = Math.floor(gy * cellH + cellH / 2);
      // local contrast and edge gradient from the photo: bevels, rims and the coin's reeding read
      let sum = 0, n = 0; for (let dy = -8; dy <= 8; dy += 4) for (let dx = -8; dx <= 8; dx += 4) { sum += L(cx + dx, cy + dy); n++; }
      const det = L(cx, cy) - sum / n, gxv = L(cx + 2, cy) - L(cx - 2, cy), gyv = L(cx, cy + 2) - L(cx, cy - 2);
      const l = Math.max(0, Math.min(1, raw[k]));
      const tone = 0.06 + 0.95 * Math.pow(l, 1.35) + 1.6 * det + 0.6 * Math.hypot(gxv, gyv);
      // soft silhouette: cells near the edge fade
      let solid = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = gx + dx, yy = gy + dy; if (xx >= 0 && yy >= 0 && xx < cols && yy < rows && cov[yy * cols + xx] >= 0.5) solid++; }
      const soft = Math.min(1, solid / 15);
      base[k] = Math.max(0.05, Math.min(1.12, tone)) * (0.97 + 0.06 * hash(gx, gy, 99)) * (0.35 + 0.65 * soft * soft * (3 - 2 * soft));
      kind[k] = 2;
    }
  };

  // palette: identical ramp to the home hero
  const LEVELS = 28, palette = [];
  for (let i = 0; i <= LEVELS; i++) {
    const v = i / LEVELS; let cr, cg, cb;
    if (v < 0.6) { const q = Math.pow(v / 0.6, 1.4); cr = 22 + (r - 22) * q; cg = g * q; cb = 10 + (b - 10) * q; }
    else { const q = Math.pow((v - 0.6) / 0.4, 1.2); cr = r + (255 - r) * q; cg = g + (190 - g) * q; cb = b + (225 - b) * q; }
    palette.push(`rgba(${Math.round(cr)},${Math.round(cg)},${Math.round(cb)},${(0.5 + 0.5 * v).toFixed(3)})`);
  }
  const BG_LEVELS = 12, bgPal = []; for (let i = 0; i <= BG_LEVELS; i++) bgPal.push(`rgba(${r},${g},${b},${(0.3 * i / BG_LEVELS).toFixed(3)})`);
  const buckets = []; for (let i = 0; i <= LEVELS; i++) buckets.push([[], []]);
  const bgBuckets = []; for (let i = 0; i <= BG_LEVELS; i++) bgBuckets.push([[], []]);
  const gw = Math.max(2, cellW * 0.62), gh = Math.max(3, cellH * 0.72), sw = Math.max(1, cellW * 0.22);
  const ox0 = (cellW - gw) / 2, oy0 = (cellH - gh) / 2, ox1 = ox0 + (gw - sw) / 2;
  const flush = (list, pal) => {
    for (let i = 0; i < list.length; i++) {
      const [zeros, ones] = list[i]; if (!zeros.length && !ones.length) continue;
      ctx.fillStyle = pal[i]; ctx.beginPath();
      for (let j = 0; j < ones.length; j += 2) ctx.rect(ones[j] + ox1, ones[j + 1] + oy0, sw, gh);
      for (let j = 0; j < zeros.length; j += 2) { const x0 = zeros[j] + ox0, y0 = zeros[j + 1] + oy0; ctx.rect(x0, y0, gw, gh); ctx.rect(x0 + sw, y0 + sw, gw - 2 * sw, gh - 2 * sw); }
      ctx.fill('evenodd'); zeros.length = 0; ones.length = 0;
    }
  };
  const digPh = new Float32Array(N), digK = new Int32Array(N).fill(-1), digA = new Uint8Array(N), digB = new Uint8Array(N), nzA = new Float32Array(N), phS = new Float32Array(N), phC = new Float32Array(N);
  for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) { const k = gy * cols + gx; digPh[k] = hash(gx, gy, 0); nzA[k] = hash(gx, gy, 41); const p = hash(gx, gy, 5) * 6.2832; phS[k] = Math.sin(p); phC[k] = Math.cos(p); }
  const colTrig = (f) => { const sA = new Float32Array(cols), cA = new Float32Array(cols); for (let gx = 0; gx < cols; gx++) { sA[gx] = Math.sin(gx * cellW * f); cA[gx] = Math.cos(gx * cellW * f); } return [sA, cA]; };
  const [sA, cA] = colTrig(0.045), [sB, cB] = colTrig(0.012), [sC, cC] = colTrig(0.006), [sD, cD] = colTrig(0.002);

  // soft background glow behind the object (brand pink), breathing slowly; fades out before every edge
  const glowCv = makeCanvas(); glowCv.width = RW / 2; glowCv.height = RH / 2;
  {
    const gc = glowCv.getContext('2d'), cx = RW / 4, cy = RH / 4.3, R = Math.min(RW / 4.4, (RH / 2 - cy) / 0.56 - 4, cy / 0.56 - 4);
    const gr = gc.createRadialGradient(cx, cy, 0, cx, cy, R);
    gr.addColorStop(0, 'rgba(255,0,132,0.24)'); gr.addColorStop(0.45, 'rgba(202,0,90,0.11)'); gr.addColorStop(0.8, 'rgba(202,0,90,0.03)'); gr.addColorStop(1, 'rgba(202,0,90,0)');
    gc.save(); gc.translate(cx, cy); gc.scale(1, 0.56); gc.translate(-cx, -cy); gc.fillStyle = gr; gc.fillRect(-RW, -RH * 2, RW * 3, RH * 5); gc.restore();
  }

  let live = new Int32Array(0);
  const frame = (drawCtx, now) => {
    ctx = drawCtx;
    const t = (now / 1000) * speed, tf = t * 1.5 * flickerSpeed, tw = t * waveSpeed, tb = t * 0.35;
    ctx.clearRect(0, 0, W, H);
    const pulse = 0.82 + 0.12 * Math.sin(t * 0.8) + 0.06 * Math.sin(t * 1.9 + 0.7);
    ctx.globalAlpha = pulse; ctx.drawImage(glowCv, RX, RY, RW, RH); ctx.globalAlpha = 1;
    const s2 = Math.sin(tb * 2), c2 = Math.cos(tb * 2), rowP = [], rowQ = [], rowR = [], rowT = [];
    for (let gy = 0; gy < rows; gy++) {
      const v0 = gy * cellH;
      const P = 0.6 * Math.sin(v0 * 0.02 + tw * 0.7) - tw * 2.2, Q = tw * 0.9 + v0 * 0.006, R2 = tb + 0.8 * Math.sin(v0 * 0.004 - tb * 0.6), T2 = v0 * 0.005 - tb * 0.8;
      rowP.push(Math.sin(P), Math.cos(P)); rowQ.push(Math.sin(Q), Math.cos(Q)); rowR.push(Math.sin(R2), Math.cos(R2)); rowT.push(Math.sin(T2), Math.cos(T2));
    }
    for (let li = 0; li < live.length; li++) {
      const k = live[li], kd = kind[k], gy = (k / cols) | 0, gx = k - gy * cols, u0 = gx * cellW, v0 = gy * cellH, g2 = gy * 2;
      const ph = tf + digPh[k], kk = Math.floor(ph), f = ph - kk;
      if (kk !== digK[k]) { digK[k] = kk; digA[k] = hash(gx, gy, kk * 7) < 0.5 ? 0 : 1; digB[k] = hash(gx, gy, kk * 7 + 7) < 0.5 ? 0 : 1; }
      const d0 = digA[k], d1 = digB[k]; let mix = f < 0.65 ? 0 : (f - 0.65) / 0.35; mix = mix * mix * (3 - 2 * mix);
      if (kd === 3) {
        const sinR = sC[gx] * rowR[g2 + 1] + cC[gx] * rowR[g2], cosT = cD[gx] * rowT[g2 + 1] - sD[gx] * rowT[g2];
        const field = 0.5 + 0.5 * sinR * (0.5 + 0.5 * cosT), dens = 0.08 + 0.06 * field;
        if (nzA[k] >= dens) continue;
        const al = 0.08 + 0.04 * field * (0.5 + 0.5 * (phS[k] * c2 + phC[k] * s2)), lv = Math.min(BG_LEVELS, Math.round(al / 0.3 * BG_LEVELS));
        if (d0 === d1 || mix === 0) bgBuckets[lv][d0].push(u0, v0); else { const l1 = Math.round(lv * (1 - mix)), l2 = Math.round(lv * mix); if (l1) bgBuckets[l1][d0].push(u0, v0); if (l2) bgBuckets[l2][d1].push(u0, v0); }
        continue;
      }
      const sP = sA[gx] * rowP[g2 + 1] + cA[gx] * rowP[g2], sQ = sB[gx] * rowQ[g2 + 1] + cB[gx] * rowQ[g2], shm = 0.5 + 0.5 * sP * (0.6 + 0.4 * sQ);
      const lum = base[k] * (0.7 + 0.8 * Math.pow(shm, 1.6)); if (lum < 0.05) continue;
      const lv = Math.round(Math.min(1, lum / 1.15) * LEVELS);
      if (d0 === d1 || mix === 0) buckets[lv][d0].push(u0, v0); else { const l1 = Math.round(lv * (1 - mix)), l2 = Math.round(lv * mix); if (l1) buckets[l1][d0].push(u0, v0); if (l2) buckets[l2][d1].push(u0, v0); }
    }
    flush(bgBuckets, bgPal); flush(buckets, palette);
  };

  if (img) {
    build(img);
    const l = []; for (let k = 0; k < N; k++) if (kind[k]) l.push(k);
    live = Int32Array.from(l);
  }
  return frame;
}
