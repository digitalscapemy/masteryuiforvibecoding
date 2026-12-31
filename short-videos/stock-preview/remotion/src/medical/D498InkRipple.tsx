import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Cat air: titisan dakwat hijau di atas kertas basah, gelang palang lembut mengembang lalu pudar, tepi pigmen bergerigi. Ruang teks sudut kanan. */
const CW = 960, CH = 540, CX = 350, CY = 280;
export const D498InkRipple: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useMemo(() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }, []);
  const F = useMemo(() => { const d = new Float32Array(CW * CH), pp = new Float32Array(CW * CH), gr = new Float32Array(CW * CH), ang = new Float32Array(CW * CH); const r = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }, vn = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (r(i, j) * (1 - u) + r(i + 1, j) * u) * (1 - v) + (r(i, j + 1) * (1 - u) + r(i + 1, j + 1) * u) * v; }; for (let y = 0, q = 0; y < CH; y++) for (let x = 0; x < CW; x++, q++) { const n = vn(x / 70, y / 70) - 0.5 + (vn(x / 28 + 9, y / 28) - 0.5) * 0.5 + (vn(x / 11, y / 11 + 5) - 0.5) * 0.24, X = Math.abs(x - CX), Y = Math.abs(y - CY), a = 0.36; // jarak palang lembut: gabungan dua segi empat, skala seragam
      const b1 = Math.max(X / a, Y), b2 = Math.max(X, Y / a), cr = Math.min(b1, b2), rd = Math.hypot(X, Y); d[q] = cr * 0.72 + rd * 0.3 + n * 40; ang[q] = vn(x / 45 + 40, y / 45); pp[q] = 0.94 + 0.06 * vn(x / 2.2, y / 2.2) + 0.03 * vn(x / 7, y / 7); gr[q] = 0.6 + 0.8 * vn(x / 3.4 + 70, y / 3.4); } return {d, pp, gr, ang}; }, []);
  useLayoutEffect(() => {
    const o = off.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(CW, CH), D = im.data, K = 4, rg = Array.from({length: K}, (_, k) => { const u = (t * 2 + k) / K % 1; return {r: 8 + 380 * u ** 0.72, a: Math.min(1, u * 9) * (1 - u) ** 1.35, w: 13 + 60 * u, h: k}; });
    const pu = 1 + 0.08 * Math.sin(TAU * t * 2);
    for (let q = 0, p = 0; q < CW * CH; q++, p += 4) { const d = F.d[q], g = F.gr[q]; let a = 0, bl = 0; for (const {r, a: A, w, h} of rg) { const e = r + 12 * Math.sin(TAU * (F.ang[q] * 2 + t)) - d; if (e < 0) { if (e > -5) a += A * 0.55 * (1 + e / 5); continue; } const v = A * (0.95 * Math.exp(-e / 5) + 0.62 * Math.exp(-((e / w) ** 1.4)) + 0.05); a += v; bl += h & 1 ? v : 0; } const c = Math.max(0, 1 - Math.max(0, d) / (46 * pu)); a += c * 0.75; a = 1 - Math.exp(-a * 1.35 * (0.72 + 0.28 * g)); const mx = a > 0 ? Math.min(1, bl / (a + 0.3)) : 0, P = F.pp[q] * 252; const ir = 14 + 30 * mx, ig = 112 + 34 * mx, ib = 78 + 40 * mx; D[p] = P * (1 - a) + ir * a; D[p + 1] = P * (1 - a * 0.86) + ig * a * 0.86; D[p + 2] = P * 0.98 * (1 - a) + ib * a; D[p + 3] = 255; }
    o.putImageData(im, 0, 0); const c = ref.current!.getContext('2d')!; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(off, 0, 0, W, H);
  }, [t, off, F]);
  return <AbsoluteFill style={{background: '#fafcf8'}}><canvas ref={ref} width={W} height={H} style={{width: W, height: H}} />
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>{Array.from({length: 22}, (_, i) => { const a = i * 2.4, r = 470 + ((i * 97) % 330), u = (t * 1 + i * 0.137) % 1; return <circle key={i} cx={CX * 2 + Math.cos(a) * r} cy={CY * 2 + Math.sin(a) * r * 0.8} r={(4 + (i % 5) * 4) * Math.min(1, u * 14)} fill="#1b8a5e" opacity={0.5 * Math.min(1, u * 14) * (1 - u)} />; })}</svg></AbsoluteFill>;
};
