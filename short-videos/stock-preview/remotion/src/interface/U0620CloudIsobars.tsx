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

/** kontur topografi membentuk awan bertingkat. */
export const U0620CloudIsobars: React.FC = () => { const t = useT(); const B = [[-300, 40, 150], [-120, -60, 190], [110, -110, 220], [310, 20, 170], [0, 60, 210]];
  const ds = (a: N) => { let m = 0; for (const [x, y, r] of B) { const c = Math.cos(a), s = Math.sin(a), b = x * c + y * s, k = r * r - (x * x + y * y - b * b); if (k > 0) m = Math.max(m, b + Math.sqrt(k)); } return s0(a, m); }; const s0 = (a: N, m: N) => { const s = Math.sin(a); return s > 0 ? Math.min(m, 150 / Math.max(s, 0.001)) : m; };
  return <><Sv><defs><radialGradient id="b" cx=".62" cy=".5"><stop offset="0" stopColor="#3a3a44" /><stop offset="1" stopColor="#17171d" /></radialGradient></defs><rect width={W} height={H} fill="url(#b)" /></Sv>
    <Cv t={t} d={(c, t) => { c.lineJoin = 'round'; const n = 26, base = Array.from({length: 181}, (_, i) => ds(i / 180 * TAU)); for (let k = 0; k < n; k++) { const q = (k + md(t * 5)) / n, off = q * 1150 - 130, al = Math.min(1, q * 8) * Math.pow(1 - q, 0.8); c.beginPath(); for (let i = 0; i <= 180; i++) { const a = i / 180 * TAU, wob = (Math.sin(a * 3 + 1) * 30 + Math.sin(a * 5 + 2) * 18 + Math.sin(a * 8) * 8) * q * 2.4, r = Math.max(6, base[i] * (1 - q * 0.25) + off + wob), x = 720 + Math.cos(a) * r, y = 560 + Math.sin(a) * r * 0.9; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.globalAlpha = al; c.strokeStyle = mx('#ffd9b0', '#a65a35', q * 1.5); c.lineWidth = md(k - Math.floor(t * 5), 5) === 0 ? 4 : 2.2; if (q > 0.113) c.stroke(); }
      c.beginPath(); for (let i = 0; i <= 180; i++) { const a = i / 180 * TAU, r = base[i], x = 720 + Math.cos(a) * r, y = 560 + Math.sin(a) * r * 0.9; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.globalAlpha = 1; const g = c.createLinearGradient(0, 320, 0, 700); g.addColorStop(0, '#f2b27c'); g.addColorStop(1, '#9c4f2c'); c.fillStyle = g; c.fill(); c.strokeStyle = '#ffe3c4'; c.lineWidth = 5; c.stroke();
      c.save(); c.clip(); for (let k = 1; k < 8; k++) { c.beginPath(); for (let i = 0; i <= 180; i++) { const a = i / 180 * TAU, r = Math.max(0, base[i] - (k - 1 + md(t * 5)) * 42), x = 720 + Math.cos(a) * r, y = 560 + Math.sin(a) * r * 0.9; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.globalAlpha = 0.5 * Math.min(1, (8 - k - md(t * 5)) / 3) * Math.min(1, (k - 1 + md(t * 5)) * 3); c.strokeStyle = '#5a2a18'; c.lineWidth = 3; c.stroke(); } c.restore(); }} /></>; };
