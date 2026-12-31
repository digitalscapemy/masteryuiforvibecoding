import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Teres travertin putih: kolam turquoise berbibir beralun, air melimpah dari satu tingkat ke tingkat bawah, wap naik. */
const S = 256;
let C: {lv: Int16Array; f: Float32Array; q: Float32Array; no: Float32Array; ds: Float32Array; b: Uint8Array; sh: Float32Array} | null = null;
const field = (x: number, y: number) => { const p = 0.62 + (y / H) * 0.7; const X = (x - 960) / p, Y = y / p; return Y / 128 + X / 900 - 0.62 * Math.abs(Math.sin(X / 172 + 1.5 * Math.sin(Y / 210) + 0.5 * Math.sin(X / 390))) - 0.2 * Math.abs(Math.sin(X / 61 + 2.2 * Math.sin(Y / 160))) + 0.34 * Math.sin(X / 330 + 1) + 0.1 * Math.sin(Y / 60 + X / 200); };
const build = () => { if (C) return C; const n = W * H, lv = new Int16Array(n), f = new Float32Array(n), q = new Float32Array(n), ds = new Float32Array(n), b = new Uint8Array(n), sh = new Float32Array(n), no = new Float32Array(S * S), r = mulberry32(5), g = Array.from({length: 256}, () => r());
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let v = 0; for (const [m, a] of [[4, 0.5], [8, 0.3], [16, 0.2]]) { const u = (x / S) * m, w = (y / S) * m, i = Math.floor(u), j = Math.floor(w), F = u - i, G = w - j, s = F * F * (3 - 2 * F), z = G * G * (3 - 2 * G), at = (a1: number, b1: number) => g[((b1 % m) * 16 + (a1 % m) + m * 3) & 255]; v += a * ((at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - z) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * z); } no[y * S + x] = v; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, v = field(x, y) + 40, gx = field(x + 1, y) - field(x - 1, y), gy = field(x, y + 1) - field(x, y - 1), m = Math.hypot(gx, gy) / 2; lv[i] = Math.floor(v); f[i] = v - lv[i]; ds[i] = (1 - f[i]) / Math.max(m, 0.0035); q[i] = f[i] / Math.max(m, 0.0035); b[i] = (Math.sin(lv[i] * 12.9 + Math.floor(0) ) * 43758.5 % 1 + 1) % 1 * 255; sh[i] = Math.max(-1, Math.min(1, (gx * -0.75 + gy * -0.55) / (2 * m + 1e-4))); }
  return (C = {lv, f, q, no, ds, b, sh}); };
export const M350TravertinePools: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const {lv, q, no, ds, b, sh} = build(), c = ref.current!.getContext('2d')!, im = c.createImageData(W, H), P = im.data, o1 = Math.floor(t * S), fr = t * S - o1, o2 = Math.floor(t * S * 2), f2 = t * S * 2 - o2;
    for (let y = 0; y < H; y++) { const sc = 0.62 + (y / H) * 0.7; for (let x = 0; x < W; x++) {
      const i = y * W + x, d = ds[i] / sc, u = q[i] / sc, wall = 19, rim = 9, s = sh[i]; let R: number, G: number, B: number;
      const N1 = no[((y >> 1) & 255) * S + ((x >> 1) & 255)];
      if (d < wall) { // muka menegak di bawah bibir: aliran air jatuh
        const k = d / wall, yy = Math.floor(y * 0.6) - o2 + 1024, xx = (x * 3) & 255, st = no[(yy & 255) * S + xx] * (1 - f2) + no[((yy - 1) & 255) * S + xx] * f2, fl = st > 0.52 ? (st - 0.52) * 3.4 : 0; const v = 0.62 + 0.3 * k + s * 0.13 + N1 * 0.1; R = 226 * v; G = 214 * v; B = 206 * v; R += (236 - R) * fl; G += (252 - G) * fl; B += (252 - B) * fl;
      } else if (d < wall + rim) { const v = 1.0 + s * 0.05; R = 255 * v; G = 251 * v; B = 242 * v; }
      else { const w = d - wall - rim, e = Math.min(1, w / 46), z = Math.min(1, u / 22), dep = Math.min(e, z), hu = b[i] / 255; // kolam
        const X8 = ((x * 0.8) | 0) & 255, Y4 = (((y * 1.4) | 0) & 255) * S, a1 = no[((y + o1) & 255) * S + X8] * (1 - fr) + no[((y + o1 + 1) & 255) * S + X8] * fr, a2 = no[Y4 + ((x + o1) & 255)] * (1 - fr) + no[Y4 + ((x + o1 + 1) & 255)] * fr, ca = Math.max(0, 1 - Math.abs(a1 + a2 - 1) * 15), sp = Math.max(0, a1 + a2 - 1.22) * 5;
        const dr = 60 + hu * 34, dg = 176 + hu * 22, db = 196 + hu * 14; R = 226 + (dr - 226) * dep; G = 242 + (dg - 242) * dep; B = 238 + (db - 238) * dep; const h = ca * 38 * dep + sp * 60; R += h; G += h; B += h; if (u < 13) { const k = (1 - u / 13) * 0.55; R -= 70 * k; G -= 62 * k; B -= 44 * k; } }
      const w = (y / H) * 0.1, lt = 1.03 - (x / W) * 0.1 + (0.5 - y / H) * 0.05; P[i * 4] = R * lt + 10 * (1 - x / W); P[i * 4 + 1] = G * lt - 3 * w; P[i * 4 + 2] = B * lt - 8 * (1 - x / W); P[i * 4 + 3] = 255; void lv; } }
    c.putImageData(im, 0, 0);
  });
  const r = mulberry32(70), fall = Array.from({length: 0}, () => 0); void fall;
  return (
    <AbsoluteFill style={{background: '#eef3ee'}}>
      <canvas ref={ref} width={W} height={H} style={{width: W, height: H, position: 'absolute'}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.62" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3d0" stopOpacity="0.72" /><stop offset="0.4" stopColor="#ffe6c0" stopOpacity="0.14" /><stop offset="1" stopColor="#1f5f86" stopOpacity="0.24" /></linearGradient></defs>
        {/* pantulan sabit dalam kolam, bergoyang mengikut riak */}
        <g transform="translate(1290 805)">{Array.from({length: 18}, (_, i) => <g key={i}><clipPath id={`k${i}`}><rect x={-120} y={-72 + i * 8} width={240} height={8.6} /></clipPath><g clipPath={`url(#k${i})`}><path transform={`translate(${wave(t, 3, i * 0.09) * 5} 0) scale(0.8 0.72)`} d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#fffbe6" opacity={0.92} /></g></g>)}</g>
        <rect width={W} height={H} fill="url(#lt)" />
        {Array.from({length: 13}, (_, i) => { const u = (i / 13 + t) % 1, x = 160 + ((i * 487) % 1700) + u * 170, y = 1040 - ((i * 211) % 620) - u * 330, s = 0.6 + u * 1.2; return <ellipse key={i} cx={x} cy={y} rx={210 * s} ry={84 * s} fill="url(#st)" opacity={0.8 * Math.sin(u * Math.PI)} />; })}
        {/* burung putih melintas */}
        {[0, 1, 2].map((i) => { const u = (t + i * 0.045) % 1, x = 2060 - u * 2260, y = 760 - u * 420 + i * 60, f = wave(t, 9, i * 0.3) * 12, b = `M0 -8C18 -20 60 ${-34 - f} 104 ${-14 - f * 1.4}C66 ${-12 - f} 34 0 16 10L10 34H-10L-16 10C-34 0 -66 ${-12 - f} -104 ${-14 - f * 1.4}C-60 ${-34 - f} -18 -20 0 -8Z`; return <g key={i}><path d={b} transform={`translate(${x + 46} ${y + 120}) rotate(-80) scale(0.62)`} fill="#1f5f6b" opacity={0.24} /><path d={b} transform={`translate(${x} ${y}) rotate(-80) scale(0.8)`} fill="#fff" stroke="#6f9aa6" strokeWidth={3} /></g>; })}
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={r() * W} cy={r() * H} r={(2 + r() * 4) * Math.max(0, wave(t, 2 + (i % 2), r()))} fill="#fff" />)}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
