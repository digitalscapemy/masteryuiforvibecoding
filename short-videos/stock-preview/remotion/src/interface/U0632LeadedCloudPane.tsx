import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** tingkap kaca berwarna awan dengan sinar. */
const B: N[][] = [[640, 640, 150], [800, 520, 190], [1010, 450, 220], [1230, 540, 180], [1380, 660, 130]];
const SG = (() => { const r = mulberry32(6), P: N[][] = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 15; i++) P.push([i * 140 - 20 + r() * 100, j * 135 - 20 + r() * 96]); const inC = (x: N, y: N) => y < 760 && B.some((b) => Math.hypot(x - b[0], y - b[1]) < b[2]) || (y > 560 && y < 760 && x > 620 && x < 1400); const cells = P.map((p) => { let poly = [[0, 0], [W, 0], [W, H], [0, H]] as N[][]; for (const q of P) { if (q === p || Math.hypot(q[0] - p[0], q[1] - p[1]) > 420) continue; const mxx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[0] - p[0], ny = q[1] - p[1]; const o: N[][] = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = (a[0] - mxx) * nx + (a[1] - my) * ny, db = (b[0] - mxx) * nx + (b[1] - my) * ny; if (da <= 0) o.push(a); if (da * db < 0) { const k = da / (da - db); o.push([lp(a[0], b[0], k), lp(a[1], b[1], k)]); } } poly = o; } return {p, poly, s: r()}; }); return {cells, inC}; })();
export const U0632LeadedCloudPane: React.FC = () => { const t = useT(); return <AbsoluteFill style={{background: '#0b0a12'}}><Cv t={t} d={(c, t) => { c.lineJoin = 'round'; const sw = (x: N, y: N) => { const u = (x + y * 0.6) / 2600; return 0.75 * pulse(u, md(t), 0.09) + 0.35 * pulse(u, md(t + 0.5), 0.05) + 0.14 * wave(t, 1, u * 2); };
    const draw = (kind: N) => { for (const k of SG.cells) { const [x, y] = k.p, l = sw(x, y); const col = kind ? mx(mx('#dfe9fb', '#b9a7e6', cl((y - 380) / 480) * 0.8 + k.s * 0.14), '#ffffff', cl(l)) : y > 760 ? mx(mx('#c96a1e', '#f2b13a', k.s), '#fff0b8', cl(l)) : mx(mx('#14307c', '#2f7fd0', k.s * 0.8 + y / 2600), '#bfe6ff', cl(l)); c.beginPath(); k.poly.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); const g = c.createRadialGradient(x, y, 4, x, y, 130); g.addColorStop(0, mx(col, '#ffffff', 0.22)); g.addColorStop(1, mx(col, '#0b0a12', 0.28)); c.fillStyle = g; c.fill(); c.strokeStyle = '#15131c'; c.lineWidth = 11; c.stroke(); c.strokeStyle = '#5a5668'; c.lineWidth = 2.5; c.stroke(); } };
    draw(0); const path = () => { c.beginPath(); for (const b of B) { c.moveTo(b[0] + b[2], b[1]); c.arc(b[0], b[1], b[2], 0, TAU); } c.rect(620, 560, 780, 230); }; c.save(); path(); c.strokeStyle = '#15131c'; c.lineWidth = 34; c.stroke(); c.restore(); c.save(); path(); c.clip(); draw(1); c.restore();
    c.fillStyle = '#15131c'; c.fillRect(0, 0, W, 26); c.fillRect(0, H - 26, W, 26); c.fillRect(0, 0, 26, H); c.fillRect(W - 26, 0, 26, H);
    for (let i = 0; i < 4; i++) { const x = md(t + i * 0.25) * 3500 - 600; c.globalAlpha = 0.07; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 130, 0); c.lineTo(x - 400, H); c.lineTo(x - 620, H); c.fill(); } }} /></AbsoluteFill>; };
