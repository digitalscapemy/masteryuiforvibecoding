import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kamera haba: longgokan kompos panas di tengah, kontur suhu dan jalur haba naik bergerak. */
const STOPS = [[14, 8, 42], [44, 14, 92], [92, 18, 130], [148, 28, 134], [200, 44, 104], [234, 78, 58], [248, 128, 34], [254, 180, 44], [255, 226, 110], [255, 252, 216]];
const N = STOPS.length;
const mound = (x: number) => { const u = (x - 1020) / 640; return 890 - 470 * Math.exp(-(u * u) * 1.7) * (1 - 0.1 * u) + 14 * Math.sin(x / 47) + 8 * Math.sin(x / 19); };
const PL = [{x: 860, w: 70, a: 0.44, p: 0, k: 2}, {x: 1040, w: 92, a: 0.62, p: 0.35, k: 2}, {x: 1230, w: 64, a: 0.4, p: 0.7, k: 3}];
const field = (x: number, y: number, t: number) => {
  const m = mound(x);
  let v = 0.1 + 0.05 * Math.sin(x / 420 + TAU * t) * Math.sin(y / 260) + 0.03 * Math.sin(x / 170 - y / 210 + TAU * t);
  if (y > 890) v += 0.1 * Math.exp(-(((x - 1020) / 700) ** 2)) * Math.exp(-(y - 890) / 90) * (1 - Math.exp(-(y - 890) / 45));
  const dx = (x - 1020) / 420, dy = (y - 735) / 175, w = 0.12 * Math.sin(x / 90 + TAU * t * 2 + y / 120) + 0.08 * Math.sin(y / 46 - TAU * t * 2 + x / 200);
  const core = Math.exp(-(dx * dx + dy * dy) * (1.15 + w));
  if (y > m) v += 0.24 + 0.66 * core * (1 + 0.06 * Math.sin(TAU * t * 2)) + 0.05 * Math.sin(x / 31 + y / 23) * Math.sin(y / 37 - x / 52);
  else {
    const h = m - y; v += 0.12 * Math.exp(-h / 40) * Math.exp(-(dx * dx) * 0.5);
    for (const p of PL) { const mx = p.x + (22 + h * 0.13) * Math.sin(h / 120 - TAU * p.k * t + p.p * 6) + h * 0.1, q = (x - mx) / (p.w + h * 0.16); v += p.a * Math.exp(-q * q) * Math.exp(-h / 420) * (0.8 + 0.3 * Math.sin(h / 58 - TAU * (p.k + 1) * t + p.p * 9)) * Math.min(1, 0.45 + h / 90); }
  }
  return v;
};
const r = mulberry32(416);
const bits = Array.from({length: 150}, () => { let x = 0, y = 0; for (let i = 0; i < 60; i++) { x = 420 + r() * 1200; y = 440 + r() * 440; if (y > mound(x) + 14) break; } return {x, y, a: r() * 360, s: 12 + r() * 26, k: Math.floor(r() * 4)}; });
const SH = ['M-1 0C-.5 -.6 .5 -.6 1 0C.5 .6 -.5 .6 -1 0ZM-1 0H1', 'M-1.4 -.1L1.4 .15M-.3 0L.2 -.5', 'M-.7 .5C-1 -.4 .2 -1 .8 -.5C.3 -.4 0 0 .1 .6Z', 'M-.6 -.6L.6 -.5L.5 .6L-.5 .5Z'];
const CS = 10, GW = W / CS + 1, GH = H / CS + 1;

export const F416CompostThermal: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!, img = g.createImageData(W, H), D = img.data, F = new Float32Array(GW * GH * 1);
    // dua medan (luar/dalam longgokan) diinterpolasi berasingan elak tepi bergerigi: hitung terus setiap 2px mendatar
    void F;
    const row0 = new Float32Array(W / 4 + 2), row1 = new Float32Array(W / 4 + 2);
    const fill = (a: Float32Array, y: number) => { for (let i = 0; i < a.length; i++) a[i] = field(i * 4, y, t); };
    fill(row0, 0);
    for (let j = 0; j < H; j += 4) {
      fill(row1, j + 4);
      for (let jj = 0; jj < 4; jj++) { const v = jj / 4; for (let x = 0; x < W; x++) {
        const i = x >> 2, u = (x & 3) / 4, a = row0[i] + (row0[i + 1] - row0[i]) * u, b = row1[i] + (row1[i + 1] - row1[i]) * u, z = Math.max(0, Math.min(0.999, a + (b - a) * v)) * (N - 1);
        const gx = Math.abs(row0[i + 1] - row0[i]) / 4, gy = Math.abs(b - a) / 4, fw = Math.max(0.004, (gx + gy) * (N - 1) * 1.1), k = Math.floor(z), f = z - k;
        const e = Math.min(1, Math.max(0, (f - (1 - fw)) / fw)), A = STOPS[k], B = STOPS[Math.min(N - 1, k + 1)], ln = Math.max(0, 1 - Math.min(f, 1 - f) / (fw * 1.5)) * 0.2, in2 = f * 0.34, q = (((j + jj) * W + x) << 2);
        for (let m = 0; m < 3; m++) { const base = A[m] + (B[m] - A[m]) * Math.max(e, in2); D[q + m] = base + (255 - base) * ln; } D[q + 3] = 255;
      } }
      row0.set(row1);
    }
    g.putImageData(img, 0, 0);
  }, [t]);
  let edge = ''; for (let x = 0; x <= W; x += 8) edge += `${edge ? 'L' : 'M'}${x} ${mound(x).toFixed(1)}`;
  return (
    <AbsoluteFill style={{background: '#0e082a'}}>
      <canvas ref={ref} width={W} height={H} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="vg" cx="0.53" cy="0.6" r="0.75"><stop offset="0.5" stopColor="#0a0522" stopOpacity="0" /><stop offset="1" stopColor="#0a0522" stopOpacity="0.6" /></radialGradient></defs>
        {bits.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a}) scale(${b.s})`} d={SH[b.k]} fill={i % 3 ? 'none' : '#3a0a3c'} fillOpacity={0.16} stroke="#3a0a3c" strokeOpacity={0.4} strokeWidth={2.4 / b.s} strokeLinecap="round" />)}
        <path d={edge} stroke="#fff3c4" strokeOpacity={0.55} strokeWidth={3} fill="none" />
        {/* garpu kebun dan termometer batang, siluet sejuk */}
        <g transform="translate(1490 800) rotate(16)"><path d="M-7 -430H7V-60H-7Z" fill="#1d0f4e" /><path d="M-34 -446H34V-428H-34Z" fill="#1d0f4e" /><path d="M-52 -62H52V-48H-52ZM-52 -50L-44 80L-36 -50ZM-18 -50L-10 90L-3 -50ZM14 -50L22 90L30 -50ZM40 -50L46 80L54 -50Z" fill="#1d0f4e" /><path d="M-5 -430V-60" stroke="#6b3aa8" strokeWidth={3} /></g>
        <g transform="translate(760 600) rotate(-14)"><path d="M-5 0H5V170H-5Z" fill="#ffe9a6" /><circle r={46} cy={-20} fill="#1d0f4e" /><circle r={37} cy={-20} fill="#2f1a6e" />{Array.from({length: 9}, (_, i) => <path key={i} d="M0 -32V-25" transform={`translate(0 -20) rotate(${-120 + i * 30})`} stroke="#e8c8ff" strokeWidth={3} />)}<path d="M0 5V-28" transform={`translate(0 -20) rotate(${62 + 14 * wave(t, 2)})`} stroke="#ff9d3a" strokeWidth={5} strokeLinecap="round" /><circle r={6} cy={-20} fill="#ff9d3a" /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
