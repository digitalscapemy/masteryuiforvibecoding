import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  const hz = 760; c.fillStyle = lin(c, 0, 0, 0, hz, [[0, '#0a0f30'], [0.6, '#1c2258'], [1, '#4a3a78']]); c.fillRect(0, 0, W, hz); rng(3, 110, (r, i) => dot(c, r() * W, r() * 560, 0.8 + r() * 1.6, `rgba(255,255,255,${0.2 + 0.5 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))})`));
  const B = [[330, 250, '#ffd070', 0, 250], [1600, 210, '#ff6a7a', 0.17, 270], [640, 190, '#8ad0ff', 0.34, 200], [1290, 290, '#ffe9a8', 0.5, 210], [190, 420, '#ff8ac0', 0.67, 180], [1740, 430, '#9af0c0', 0.83, 190]] as [number, number, string, number, number][];
  const sky = (fl: boolean) => { for (const [x, y, col, p, R] of B) for (let q = 0; q < 2; q++) { const u = mod(t * 2 + p + q * 0.5 + (q ? 0.08 : 0)) * 1; const s = mod(u), X = x + (q ? 70 : 0), Y = y + (q ? -40 : 0), RR = R * (q ? 0.7 : 1), cc = q ? '#fff0c0' : col, m = (yy: number) => fl ? hz + (hz - yy) * 0.42 : yy, w = (yy: number) => fl ? wave(t, 4, yy / 60) * 7 : 0; if (s < 0.2) { const k = s / 0.2, yy = lerp(hz - 30, Y, 1 - (1 - k) ** 2); for (let j = 0; j < 12; j++) { const a = yy + j * 9 * (1 - k); if (a < hz) dot(c, X + w(a), m(a), 3.4 - j * 0.22, rgba('#ffe0a0', (1 - j / 12) * (fl ? 0.35 : 0.9))); } continue; } const k = (s - 0.2) / 0.8, e = 1 - (1 - k) ** 3, o = (1 - k) ** 1.1 * (fl ? 0.4 : 1) * lerp(0.12, 1, ss(0.1, 0.55, e)); if (k < 0.3) dot(c, X, m(Y), RR * 1.2, rad(c, X, m(Y), RR * 1.2, [[0, rgba(cc, 0.34 * (1 - k / 0.3) * (fl ? 0.4 : 1))], [1, rgba(cc, 0)]])); const r = mulberry32(Math.floor(x + q * 7)); for (let i = 0; i < 74; i++) { const a = (i / 74) * TAU + r() * 0.1, v = RR * (i % 3 === 0 ? 0.55 : i % 3 === 1 ? 0.8 : 1) * (0.92 + r() * 0.16), tw = k > 0.5 ? 0.4 + 0.6 * Math.abs(Math.sin(k * 40 + i)) : 1; for (let j = 0; j < 5; j++) { const ee = Math.max(0, e - j * 0.03 * (1 - k * 0.6)), px = X + Math.cos(a) * v * ee, py = Y + Math.sin(a) * v * ee + 70 * k * k; if (py > hz) continue; dot(c, px + w(py), m(py), (4.4 - j * 0.65) * (1 - k * 0.4), rgba(j ? cc : mix(cc, '#ffffff', 0.28), o * tw * (1 - j * 0.18))); } } } };
  c.globalCompositeOperation = 'lighter'; sky(false); c.globalCompositeOperation = 'source-over'; const hill = (y: number, a: number, n: number, col: string) => { c.fillStyle = col; c.fill(new Path2D(sm(ar(15, (i) => [i * 145 - 40, y - Math.abs(Math.sin(i * n)) * a])) + `L2000 ${hz + 4}L-60 ${hz + 4}Z`)); }; hill(700, 110, 0.7, '#232058'); hill(742, 60, 1.1, '#171642');
  const pag = (f: number) => { c.save(); c.translate(960, hz); c.scale(1, f); const o = f < 0 ? 0.5 : 1; c.globalAlpha = o; for (let i = 0; i < 6; i++) { const w = 150 - i * 19, y = -i * 66, g = 0.75 + 0.25 * wave(t, 2, i * 0.13); c.fillStyle = '#5a1c34'; c.fillRect(-w / 2, y - 56, w, 56); c.fillStyle = rgba('#ffb858', g); for (let j = -1; j <= 1; j++) c.fillRect(j * w * 0.3 - w * 0.09, y - 46, w * 0.18, 36); c.fillStyle = '#2a1030'; c.fill(new Path2D(`M${-w / 2 - 44} ${y - 50}C${-w / 2 - 14} ${y - 54} ${-w / 2} ${y - 66} ${-w / 2 + 10} ${y - 78}H${w / 2 - 10}C${w / 2} ${y - 66} ${w / 2 + 14} ${y - 54} ${w / 2 + 44} ${y - 50}L${w / 2 + 50} ${y - 60}C${w / 2 + 40} ${y - 44} ${w / 2 + 20} ${y - 40} ${w / 2} ${y - 42}H${-w / 2}C${-w / 2 - 20} ${y - 40} ${-w / 2 - 40} ${y - 44} ${-w / 2 - 50} ${y - 60}Z`)); c.strokeStyle = '#e8a04c'; c.lineWidth = 3; c.stroke(new Path2D(`M${-w / 2 - 44} ${y - 51}Q0 ${y - 42} ${w / 2 + 44} ${y - 51}`)); for (const s of [-1, 1]) dot(c, s * (w / 2 + 40), y - 38, 6, rgba('#ff6a3c', g)); } c.fillStyle = '#e8a04c'; c.fill(new Path2D('M-9 -406L0 -478L9 -406Z')); dot(c, 0, -424, 9, '#ffd070'); c.fillStyle = '#2a1030'; c.fillRect(-150, -8, 300, 10); c.globalAlpha = 1; c.restore(); };
  c.fillStyle = lin(c, 0, hz, 0, H, [[0, '#3a2f6c'], [1, '#0a0c28']]); c.fillRect(0, hz, W, H - hz); c.save(); c.beginPath(); c.rect(0, hz, W, H - hz); c.clip(); pag(-0.62); c.globalCompositeOperation = 'lighter'; sky(true); c.globalCompositeOperation = 'source-over'; c.restore(); for (let i = 0; i < 70; i++) { const r = mulberry32(i + 5), y = hz + 8 + r() ** 1.5 * (H - hz), k = (y - hz) / (H - hz), x = r() * W + wave(t, 1 + (i % 2), r()) * 30, l = 40 + k * 240; c.fillStyle = i % 2 ? `rgba(160,150,230,${0.1 + 0.12 * (0.5 + 0.5 * wave(t, 2, r()))})` : 'rgba(8,8,30,0.34)'; c.beginPath(); c.ellipse(x, y, l, 1.5 + k * 4, 0, 0, TAU); c.fill(); } pag(1);
  for (const [x, s] of [[60, 1], [1860, -1]]) for (let i = 0; i < 26; i++) { const r = mulberry32(i + x), a = lerp(-1.9, -0.9, r()), l = 120 + r() * 220, sw = wave(t, 1, r()) * 12; c.strokeStyle = '#090a22'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + (r() - 0.5) * 160, H + 10); c.quadraticCurveTo(x + Math.cos(a) * l * 0.3, H - l * 0.6, x + s * l * 0.3 * r() + Math.cos(a) * l * 0.4 + sw, H - l); c.stroke(); }
};
export const X0588PagodaFireworks: React.FC = () => <Cv d={draw} />;
