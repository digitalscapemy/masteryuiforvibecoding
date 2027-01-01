import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** permaidani bergulung buka sambil corak dijana | gulung buka tutup */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const PX2 = 44, PY2 = 24, PT2 = (() => { const o: string[] = [], C = ['#a8322a', '#1f3a6a', '#f2e3c6', '#d98a34', '#2f6f6a']; for (let j = 0; j < PY2; j++) for (let i = 0; i < PX2; i++) { const ed = Math.min(i, PX2 - 1 - i, j, PY2 - 1 - j), x = (i % 11) - 5, y = (j % 12) - 5.5, d = Math.abs(x) + Math.abs(y); let k = 0; if (ed === 0) k = 1; else if (ed === 1) k = (i + j) % 2 ? 2 : 3; else if (ed === 2) k = 1; else k = d < 1.6 ? 3 : d < 2.6 ? 2 : d < 4 ? 1 : d < 5.1 ? 2 : d < 6.1 ? 4 : Math.abs(x) === 5 && Math.abs(y) > 4 ? 3 : 0; o.push(C[k]); } return o; })();
const draw0 = (c: CanvasRenderingContext2D, t0: number) => {
  const t = (t0 + 0.4) % 1;
bgc(c, ['#c99660', '#b98350', '#a8703f']); N(10).forEach((j) => { c.fillStyle = al(j % 2 ? '#8a5a30' : '#dba870', 0.16); c.fillRect(0, j * 110, W, 110); ln(c, [[0, j * 110], [W, j * 110]], al('#6a421f', 0.5), 4); N(4).forEach((i) => ln(c, [[(i * 560 + j * 230) % 1920, j * 110], [(i * 560 + j * 230) % 1920, j * 110 + 110]], al('#6a421f', 0.5), 4)); N(3).forEach((i) => ln(c, N(9).map((m) => [m * 240, j * 110 + 26 + i * 26 + 5 * Math.sin(m + j * 2 + i)]), al('#8a5a30', 0.3), 2)); });
const k = trap(t, 0.02, 0.5, 0.66, 0.97), U = 34, X0 = (W - PX2 * U) / 2, Y0 = (H - PY2 * U) / 2, L = PX2 * U, xe = X0 + 90 + (L - 90) * k, rl = mix(70, 13, k);
c.fillStyle = al('#3a1f0c', 0.35); c.fillRect(X0 + 10, Y0 + 14, xe - X0, PY2 * U); const tx = (x: number, y: number, w: number, h: number, col: string, e: number) => { c.fillStyle = sh(col, e); c.fillRect(x, y, w + 0.6, h + 0.6); c.fillStyle = al('#ffffff', 0.13); for (let m = 0; m < 4; m++) c.fillRect(x, y + m * (h / 4) + 1, w, 2); c.fillStyle = al('#000000', 0.12); for (let m = 0; m < 4; m++) c.fillRect(x, y + m * (h / 4) + h / 4 - 1.6, w, 1.8); };
for (let i = 0; i < PX2; i++) { const x = X0 + i * U; if (x > xe) break; const w = Math.min(U, xe - x), nw = Math.exp(-(((xe - x) / 120) ** 2)); for (let j = 0; j < PY2; j++) tx(x, Y0 + j * U, w, U, cm(PT2[j * PX2 + i], '#ffffff', nw * 0.3), ((i * 7 + j * 3) % 5) * 0.02 - 0.04); }
const fr = (x: number, s: number) => N(PY2 * 3).forEach((j) => ln(c, [[x, Y0 + 6 + j * U / 3], [x + s * (34 + (j % 3) * 4), Y0 + 6 + j * U / 3 + 5 * wave(t, 2, j * 0.07)]], '#f2e3c6', 5)); fr(X0, -1); if (k > 0.985) fr(xe, 1);
if (k < 0.995) { const g = c.createLinearGradient(xe + rl * 2, 0, xe + rl * 2 + 60, 0); g.addColorStop(0, al('#3a1f0c', 0.5)); g.addColorStop(1, al('#3a1f0c', 0)); c.fillStyle = g; c.fillRect(xe + rl, Y0 + 10, rl + 90, PY2 * U); const ns = 12; for (let m = 0; m < ns; m++) { const a0 = (m / ns) * Math.PI, a1 = ((m + 1) / ns) * Math.PI, x0 = xe + rl - Math.cos(a0) * rl, x1 = xe + rl - Math.cos(a1) * rl, am = (a0 + a1) / 2, col = mod(Math.floor((xe - X0) / U) + Math.floor(am * rl / U), PX2); for (let j = 0; j < PY2; j++) tx(x0, Y0 + j * U, x1 - x0, U, cm(PT2[j * PX2 + Math.min(PX2 - 1, col)], '#c9ab80', 0.35), Math.sin(am) * 0.32 - 0.26 - (am > 2 ? 0.22 : 0)); } [Y0, Y0 + PY2 * U].forEach((y, q) => { c.fillStyle = '#8a5f38'; c.beginPath(); c.ellipse(xe + rl, y, rl, rl * 0.22, 0, 0, TAU); c.fill(); if (q) N(4).forEach((m) => { c.strokeStyle = '#e9cfa0'; c.lineWidth = 3; c.beginPath(); c.ellipse(xe + rl, y, rl * (1 - m * 0.24), rl * 0.22 * (1 - m * 0.24), 0, 0, TAU); c.stroke(); }); }); }
};

export const Z0732RugUnroll: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
