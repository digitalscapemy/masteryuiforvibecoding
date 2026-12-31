import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Riak pasir dari atas: barisan riak bergerak ikut angin, bulan sabit terbentuk oleh riak yang berlawanan arah. */
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
let cache: {p: Float32Array; a: Float32Array; b: Float32Array} | null = null;
const build = () => {
  if (cache) return cache;
  const p = new Float32Array(W * H), a = new Float32Array(W * H), b = new Float32Array(W * H), r = mulberry32(9);
  const cx = 1330, cy = 520, R = 330;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const warp = 46 * Math.sin(x / 210 + 0.7 * Math.sin(y / 260)) + 22 * Math.sin(x / 83 + y / 190) + 9 * Math.sin(x / 37 - y / 71 + 2);
    const out = (y * 0.93 + x * 0.36 + warp) / 58;
    const d1 = Math.hypot(x - cx, y - cy), d2 = Math.hypot(x - cx - 128, y - cy + 62);
    const s = Math.min(R - d1, d2 - R * 0.83); // >0 dalam sabit
    const inn = (d1 + 7 * Math.sin(Math.atan2(y - cy, x - cx) * 9)) / 27;
    const k = smooth(-7, 7, s);
    p[i] = k > 0.5 ? inn : out;
    const edge = Math.exp(-((s / 11) ** 2));
    a[i] = (k > 0.5 ? 0.8 : 0.62 + 0.38 * Math.sin(x / 330 + y / 270)) * (1 - edge);
    const lit = Math.tanh(((x - cx) * -0.6 + (y - cy) * -0.8) / 110);
    b[i] = (r() - 0.5) * 0.17 + (r() > 0.996 ? 0.3 : 0) + 0.12 * (1 - y / H) - 0.1 * (x / W) + edge * 0.42 * lit * (s > 0 ? -1 : 1) + (k > 0.5 ? 0.1 : 0) + 0.09 * Math.sin(x / 400 + 1) * Math.sin(y / 310);
  }
  return (cache = {p, a, b});
};
const Frond: React.FC<{x: number; y: number; rot: number; s: number; t: number; ph: number}> = ({x, y, rot, s, t, ph}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot + wave(t, 1, ph) * 4 + wave(t, 2, ph) * 1.4}) scale(${s})`}>
    <path d="M0 0Q420 -60 860 60L860 64Q420 -44 0 12Z" />
    {Array.from({length: 15}, (_, i) => {
      const u = 0.1 + i * 0.06, px = 860 * u, py = -118 * u * (1 - u) * 1.05 + 60 * u * u, l = 270 * Math.sin(Math.PI * (0.18 + u * 0.78)), w = wave(t, 2, ph + i * 0.03) * 2.6;
      return [-1, 1].map((q) => <path key={`${i}${q}`} transform={`translate(${px} ${py}) rotate(${q * (52 - u * 26) + w})`} d={`M0 -7Q${l * 0.5} -13 ${l} 0Q${l * 0.5} 9 0 7Z`} />);
    })}
  </g>
);
export const M301SandRipples: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const {p, a, b} = build(), c = ref.current!.getContext('2d')!, im = c.createImageData(W, H), N = 2048, lut = new Float32Array(N);
    for (let i = 0; i < N; i++) { // muka angin landai, muka lindung curam
      const u = i / N; lut[i] = u < 0.68 ? 0.32 * Math.sin((u / 0.68) * Math.PI) + 0.12 * (u / 0.68) : -0.72 * Math.sin(((u - 0.68) / 0.32) * Math.PI);
    }
    for (let i = 0; i < W * H; i++) {
      let u = p[i] - 3 * t; u -= Math.floor(u);
      const v = 0.6 + lut[(u * N) | 0] * a[i] * 0.72 + b[i], o = i * 4;
      const k = v < 0 ? 0 : v > 1.15 ? 1.15 : v;
      im.data[o] = 88 + k * 164; im.data[o + 1] = 42 + k * 156 + k * k * 14; im.data[o + 2] = 30 + k * 82 + k * k * 44; im.data[o + 3] = 255;
    }
    c.putImageData(im, 0, 0);
  });
  const r = mulberry32(4);
  return (
    <AbsoluteFill style={{background: '#d9a566'}}>
      <canvas ref={ref} width={W} height={H} style={{width: W, height: H, position: 'absolute'}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <filter id="bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4" /></filter>
          <radialGradient id="sun" gradientUnits="userSpaceOnUse" cx="300" cy="120" r="1500"><stop offset="0" stopColor="#fff2cc" stopOpacity="0.5" /><stop offset="0.55" stopColor="#ffd99a" stopOpacity="0.08" /><stop offset="1" stopColor="#4a1d22" stopOpacity="0.42" /></radialGradient>
        </defs>
        <g fill="#4b1f2a" opacity={0.5} filter="url(#bl)"><Frond x={1980} y={1010} rot={-172} s={0.98} t={t} ph={0.1} /><Frond x={1700} y={1190} rot={-118} s={0.78} t={t} ph={0.45} /></g>
        <rect width={W} height={H} fill="url(#sun)" />
        {Array.from({length: 90}, (_, i) => {
          const y0 = r() * H, l = 40 + r() * 120, ph = r(), k = 1 + Math.floor(r() * 2), u = (ph + k * t) % 1, x = -200 + u * (W + 400);
          return <path key={i} d={`M${x} ${y0 + wave(u, 1, ph) * 20 + u * 130}q${l / 2} ${-4} ${l} ${8}`} stroke="#fff3d6" strokeWidth={1.4} fill="none" opacity={0.42 * Math.sin(u * Math.PI)} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
