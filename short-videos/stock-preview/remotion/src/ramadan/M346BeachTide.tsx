import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pantai dari dron: ombak naik turun, buih bersarang bergerak, sabit daripada kulit kerang atas pasir. */
const S = 512;
let C: {cell: Float32Array; soft: Float32Array; gr: Float32Array; d: Float32Array} | null = null;
const build = () => {
  if (C) return C;
  const r = mulberry32(21), cell = new Float32Array(S * S), soft = new Float32Array(S * S), gr = new Float32Array(W * H), d = new Float32Array(W * H), n = 11, p = Array.from({length: n * n}, (_, i) => [((i % n) + r()) * (S / n), (Math.floor(i / n) + r()) * (S / n)]), sm = Array.from({length: 256}, () => r());
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let a = 1e9, b = 1e9; const gx = Math.floor((x / S) * n), gy = Math.floor((y / S) * n); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const q = p[((gy + j + n) % n) * n + ((gx + i + n) % n)]; let dx = Math.abs(q[0] - x), dy = Math.abs(q[1] - y); dx = Math.min(dx, S - dx); dy = Math.min(dy, S - dy); const e = dx * dx + dy * dy; if (e < a) { b = a; a = e; } else if (e < b) b = e; } cell[y * S + x] = Math.max(0, 1 - (Math.sqrt(b) - Math.sqrt(a)) / 13);
    const u = (x / S) * 16, v = (y / S) * 16, i0 = Math.floor(u), j0 = Math.floor(v), f = u - i0, g = v - j0, F = f * f * (3 - 2 * f), G = g * g * (3 - 2 * g), at = (i: number, j: number) => sm[((j + 16) % 16) * 16 + ((i + 16) % 16)]; soft[y * S + x] = (at(i0, j0) * (1 - F) + at(i0 + 1, j0) * F) * (1 - G) + (at(i0, j0 + 1) * (1 - F) + at(i0 + 1, j0 + 1) * F) * G; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; gr[i] = r() - 0.5; const q = -x * 0.5 + y * 0.86; d[i] = x * 0.62 + y * 0.785 - 830 + 40 * Math.sin(q / 170) + 22 * Math.sin(q / 71 + 1) + 9 * Math.sin(q / 29); }
  return (C = {cell, soft, gr, d});
};
const Shell: React.FC<{x: number; y: number; a: number; s: number; k: number}> = ({x, y, a, s, k}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse cx={5} cy={8} rx={25} ry={20} fill="#7a4a30" opacity={0.36} />{k % 3 === 2 ? <><path d="M-24 6C-20 -14 0 -20 24 -4C14 14 -8 20 -24 6Z" fill="#fff4e6" /><path d="M-14 -4q4 12 0 16M-2 -10q5 14 0 24M10 -9q4 10 0 18" stroke="#d99a7a" strokeWidth={3} fill="none" /></> : <><path d="M0 18L-22 -2C-22 -20 -10 -24 0 -24C10 -24 22 -20 22 -2Z" fill={k % 3 ? '#ffd9c4' : '#fff7ee'} /><path d="M0 18L-15 -14M0 18L-6 -22M0 18L6 -22M0 18L15 -14" stroke={k % 3 ? '#e08a72' : '#d9b79a'} strokeWidth={2.6} /></>}</g>;
export const M346BeachTide: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const {cell, soft, gr, d} = build(), c = ref.current!.getContext('2d')!, im = c.createImageData(W, H), P = im.data;
    // dua gelombang pada setiap loop: naik laju, surut perlahan
    const sw = (u: number) => { const f = ((u % 1) + 1) % 1; return f < 0.38 ? 0.5 - 0.5 * Math.cos((f / 0.38) * Math.PI) : 0.5 + 0.5 * Math.cos(((f - 0.38) / 0.62) * Math.PI); };
    const f = (t * 2) % 1, E = -70 + 230 * sw(f), MX = 160, drift = 150 * sw(f), bu = ((t * 2 + 0.62) % 1), B = -560 + 500 * bu, bo = Math.sin(Math.PI * bu) ** 0.7, wet = 0.5 + 0.5 * sw(f - 0.12);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, o = i * 4, q = d[i], w = q - E, g = gr[i]; let R: number, G: number, L: number;
      if (w > 0) { // pasir
        const dm = q > MX ? Math.max(0, 1 - (q - MX) / 60) * 0.35 : 1, k = dm * wet * 0.62, s = soft[((y >> 1) & 511) * S + ((x >> 1) & 511)] - 0.5, v = 1 + s * 0.09 + g * 0.09; R = (242 - 70 * k) * v; G = (212 - 74 * k) * v; L = (164 - 62 * k) * v;
        if (w < 26) { const z = 1 - w / 26; R -= 40 * z; G -= 34 * z; L -= 22 * z; }
      } else {
        const z = -w, dp = Math.min(1, z / 760), a = soft[(((y + (t * S * 1) | 0) >> 0) & 511) * S + (((x * 0.8) | 0) & 511)], b = soft[((y * 1.3) & 511) * S + ((x + ((t * S) | 0)) & 511)], rp = a + b - 1; const e = Math.min(1, z / 130);
        R = 190 * (1 - e) + (110 - 96 * dp) * e; G = 226 * (1 - e) + (214 - 112 * dp) * e; L = 206 * (1 - e) + (206 - 60 * dp) * e; const h = rp * 34 * e; R += h; G += h; L += h;
        const n = cell[((y - drift * 0.785 + 5120) & 511) * S + ((x - drift * 0.62 + 5120) & 511)], n2 = cell[(((y * 1.7 - drift * 1.3) + 5120) & 511) * S + (((x * 1.7 - drift) + 5120) & 511)];
        let fo = z < 20 ? 1 : 0; fo = Math.max(fo, z < 300 ? (n * 0.95 + n2 * 0.35) * (1 - z / 300) ** 0.8 * 1.15 : 0);
        const bz = q - B; if (bz > -190 && bz < 30) { const m = bz > 0 ? 1 - bz / 30 : (1 + bz / 190) ** 1.3 * (0.35 + 0.9 * Math.max(n, n2 * 0.8)); fo = Math.max(fo, m * bo); } if (bz >= 0 && bz < 60) { const m = (1 - bz / 60) * bo * 26; R -= m; G -= m * 0.7; L -= m * 0.4; }
        fo = Math.min(1, fo); const wv = 252 + g * 10; R += (wv - R) * fo; G += (wv - G) * fo; L += (wv - 4 - L) * fo;
      }
      P[o] = R; P[o + 1] = G; P[o + 2] = L; P[o + 3] = 255;
    }
    c.putImageData(im, 0, 0);
  });
  const fr = (x: number, y: number, rot: number, s: number, ph: number) => <g transform={`translate(${x} ${y}) rotate(${rot + wave(t, 1, ph) * 4}) scale(${s})`}>{Array.from({length: 9}, (_, i) => { const a = -100 + i * 25 + wave(t, 2, ph + i * 0.1) * 2; return <g key={i} transform={`rotate(${a})`}><path d="M0 0Q160 -46 330 40Q160 -6 0 12Z" />{Array.from({length: 13}, (_, k) => { const u = 0.16 + k * 0.064, X = 330 * u, Y = -92 * u * (1 - u) + 40 * u * u; return [-1, 1].map((q) => <path key={`${k}${q}`} transform={`translate(${X} ${Y}) rotate(${q * (58 - u * 20)})`} d={`M0 -5Q${46 - u * 20} -7 ${100 - u * 50} 0Q${46 - u * 20} 7 0 5Z`} />); })}</g>; })}</g>;
  const cr = [...Array.from({length: 13}, (_, i) => { const a = 0.75 + (i / 12) * 4.05; return {x: 116 * Math.cos(a), y: 116 * Math.sin(a), a}; }), ...Array.from({length: 9}, (_, i) => { const a = 1.12 + (i / 8) * 3.3; return {x: 40 * 0.66 + 88 * Math.cos(a), y: -18 + 88 * Math.sin(a), a}; })];
  return (
    <AbsoluteFill style={{background: '#f0d2a2'}}>
      <canvas ref={ref} width={W} height={H} style={{width: W, height: H, position: 'absolute'}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <g transform="translate(1500 640) rotate(-14) scale(1.28)">{cr.map((q, i) => <Shell key={i} x={q.x} y={q.y} a={(q.a * 180) / Math.PI + 90 + ((i * 37) % 30) - 15} s={0.62 + ((i * 7) % 4) * 0.07} k={i} />)}
          <g transform="translate(66 -30) scale(0.4)"><path transform="translate(8 12)" d={Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU, q = i % 2 ? 40 : 100; return `${i ? 'L' : 'M'}${q * Math.sin(a)} ${-q * Math.cos(a)}`; }).join('') + 'Z'} fill="#7a4a30" stroke="#7a4a30" strokeWidth={26} strokeLinejoin="round" opacity={0.36} /><path d={Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU, q = i % 2 ? 40 : 100; return `${i ? 'L' : 'M'}${q * Math.sin(a)} ${-q * Math.cos(a)}`; }).join('') + 'Z'} fill="#f07a4a" stroke="#f07a4a" strokeWidth={26} strokeLinejoin="round" />{Array.from({length: 5}, (_, i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 -10V-92" stroke="#ffd9b0" strokeWidth={9} strokeDasharray="1 17" strokeLinecap="round" />)}</g></g>
        {[[1130, 960, 40, 0.7], [1240, 1010, -20, 0.5], [1810, 420, 70, 0.62], [1700, 960, 10, 0.55]].map(([x, y, a, s], i) => <Shell key={i} x={x} y={y} a={a} s={s} k={i} />)}
        <g fill="#5a3a34" opacity={0.34}>{fr(1960, 1120, 215, 1.35, 0.1)}</g><g fill="#5a3a34" opacity={0.26}>{fr(1930, 90, 150, 1.05, 0.5)}</g>
        {/* burung camar melintas dengan bayang */}
        {[0, 1].map((i) => { const u = (t + i * 0.06) % 1, x = -160 + u * 2240, y = 330 - u * 200 + i * 90, f = wave(t, 9, i * 0.3) * 12; const b = `M0 -8C18 -20 60 ${-34 - f} 104 ${-14 - f * 1.4}C66 ${-12 - f} 34 0 16 10L10 34H-10L-16 10C-34 0 -66 ${-12 - f} -104 ${-14 - f * 1.4}C-60 ${-34 - f} -18 -20 0 -8Z`; return <g key={i}><path d={b} transform={`translate(${x + 60} ${y + 130}) rotate(82) scale(0.8)`} fill="#0c4a5a" opacity={0.26} /><path d={b} transform={`translate(${x} ${y}) rotate(82)`} fill="#fff" stroke="#8fa9b4" strokeWidth={3} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
