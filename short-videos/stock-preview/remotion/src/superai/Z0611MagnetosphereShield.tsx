import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** garis medan planet menangkis angin suria | zarah terpesong */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };
/** Laluan zarah dalam medan mantap f(x,y) -> [u,v]. */
const trj = (n: number, seed: number, b: number[], st: number, dt: number, f: (x: number, y: number) => number[]) => R(seed, n, (r) => { let x = b[0] + r() * b[2], y = b[1] + r() * b[3]; const p = [[x, y]]; for (let i = 0; i < st; i++) { const a = f(x, y), q = f(x + a[0] * dt * 0.5, y + a[1] * dt * 0.5); x += q[0] * dt; y += q[1] * dt; p.push([x, y]); } return {p, ph: r(), k: r()}; });
/** Lukis ekor laluan: umur 0..1, panjang len langkah. */
const dtr = (c: CanvasRenderingContext2D, p: number[][], age: number, len: number, w: number) => { const e = age * (p.length - 1), s = Math.max(0, e - len), i0 = Math.ceil(s), i1 = Math.floor(e), L = (k: number) => { const i = Math.min(p.length - 2, Math.floor(k)), q = k - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * q, p[i][1] + (p[i + 1][1] - p[i][1]) * q]; }; c.lineWidth = w; c.beginPath(); const a = L(s); c.moveTo(a[0], a[1]); for (let i = i0; i <= i1; i++) c.lineTo(p[i][0], p[i][1]); const z = L(e); c.lineTo(z[0], z[1]); c.stroke(); return z; };

const PX = 1270, PY = 560, A = 300, fl = (x: number, y: number) => { const X = (x - PX) * (x < PX ? 1.15 : 0.62), Y = y - PY, r2 = Math.max(X * X + Y * Y, A * A * 0.9), k = (A * A) / (r2 * r2); return [330 * (1 - k * (X * X - Y * Y)), 330 * (-2 * k * X * Y)]; };
const P = trj(620, 5, [-260, 20, 900, 1060], 130, 0.045, fl), ST = R(9, 160, (r) => [r() * W, r() * H, r() * 1.8 + 0.4, r()]);
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#2a1458', '#140b38', '#07051c'], [PX, PY, 1250]);
ST.forEach((s) => { c.fillStyle = al('#ffffff', 0.3 + 0.3 * wave(t, 2, s[3])); c.beginPath(); c.arc(s[0], s[1], s[2], 0, TAU); c.fill(); });
glc(c, -60, 420, 560, '#ffb347', 0.55);
for (const p of P) { const a = mod(t * 2 + p.ph), f = Math.min(1, a * 6, (1 - a) * 5); c.strokeStyle = al(cm('#ffc861', '#ff6fa8', p.k), f * 0.75); dtr(c, p.p, a, 7, 1.5 + p.k * 1.8); }
const line = (L: number, az: number) => N(61).map((i) => { const th = 0.16 + (i / 60) * (Math.PI - 0.32), r = L * Math.sin(th) ** 2, X = r * Math.sin(th) * Math.cos(az), Z = r * Math.sin(th) * Math.sin(az), Y = r * Math.cos(th); return [PX + X * (X < 0 ? 0.72 : 1.45), PY - Y * 1.02 - Z * 0.16, Z]; });
const draw = (fr: boolean) => { for (const L of [200, 300, 420]) for (let j = 0; j < 12; j++) { const az = (j / 12) * TAU + (TAU / 12) * t * 2, q = line(L, az), z = Math.sin(az); if (z >= 0 !== fr) continue; ln(c, q, al(cm('#5d6bff', '#5ff0ff', (z + 1) / 2), 0.25 + 0.45 * (z + 1) / 2), 2.2); const k = mod(t * 3 + j / 5 + L / 700), i = Math.floor(k * 59); glc(c, q[i][0], q[i][1], 16, '#c9fbff', 0.9); } };
draw(false); glc(c, PX, PY, 200, '#4ad6ff', 0.5); bal(c, PX, PY, 104, '#2b6fd6');
c.save(); c.beginPath(); c.arc(PX, PY, 104, 0, TAU); c.clip(); N(9).forEach((i) => { const a = (i / 9) * Math.PI + (Math.PI / 9) * t * 4, x = Math.cos(mod(a, Math.PI)); c.strokeStyle = al('#a9ecff', 0.4); c.lineWidth = 2; c.beginPath(); c.ellipse(PX, PY, Math.abs(x) * 104, 104, 0, x > 0 ? -TAU / 4 : TAU / 4, x > 0 ? TAU / 4 : -TAU / 4); c.stroke(); }); N(5).forEach((i) => { const y = (i - 2) * 38; ln(c, [[PX - 104, PY + y], [PX + 104, PY + y]], al('#a9ecff', 0.28), 2); }); c.restore();
draw(true); glc(c, PX, PY - 96, 70, '#6dffb0', 0.6 + 0.25 * wave(t, 3)); glc(c, PX, PY + 96, 70, '#6dffb0', 0.6 + 0.25 * wave(t, 3, 0.4));
};

export const Z0611MagnetosphereShield: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
