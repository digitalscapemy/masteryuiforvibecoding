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

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

const Cv: React.FC<{t: N; d: (c: CanvasRenderingContext2D, t: N) => void}> = ({t, d}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); d(c, t); });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

/** gelang pokok bertambah sebagai siri masa. */
export const U0763TimeRingsLog: React.FC = () => { const t = useT(); return <><Sv><defs><radialGradient id="b" cx=".4" cy=".5"><stop offset="0" stopColor="#5f7f73" /><stop offset="1" stopColor="#25382f" /></radialGradient><RG id="s" c="#0c1611" a={0.85} /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={790} cy={590} rx={590} ry={550} fill="url(#s)" />{ra(5, (i) => <g key={i} transform={`translate(${1500 + (i % 2) * 190} ${170 + i * 190}) rotate(${i * 47 + wave(t, 1, i * 0.2) * 5})`}><path d="M-90 0Q-20 -64 90 0Q-20 64 -90 0Z" fill={['#8fb58f', '#6f9a7a', '#a9c9a0'][i % 3]} /><path d="M-90 0H70M-40 0l26 -24M-10 0l28 -24M-40 0l26 24M-10 0l28 24" stroke="#3f5f4a" strokeWidth={5} fill="none" /></g>)}</Sv>
    <Cv t={t} d={(c, t) => { const cx = 760, cy = 540, n = 22, v = md(t * 4); const wb = (a: N, q: N) => 1 + q * (0.05 * Math.sin(a * 2 + 1) + 0.03 * Math.sin(a * 3 + 2.4) + 0.018 * Math.sin(a * 7)) ; const path = (r: N, q: N) => { c.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, k = r * wb(a, q); i ? c.lineTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k) : c.moveTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k); } c.closePath(); };
      path(486, 1); c.fillStyle = '#4a2c1a'; c.fill(); for (let i = 0; i < 90; i++) { const a = i / 90 * TAU, k = 478 * wb(a, 1); c.strokeStyle = i % 2 ? '#35200f' : '#6b4428'; c.lineWidth = 9; c.beginPath(); c.moveTo(cx + Math.cos(a) * (k - 24), cy + Math.sin(a) * (k - 24)); c.lineTo(cx + Math.cos(a + 0.02) * (k + 9), cy + Math.sin(a + 0.02) * (k + 9)); c.stroke(); } path(452, 1); c.fillStyle = '#e0b27a'; c.fill(); c.save(); path(452, 1); c.clip(); const g = c.createRadialGradient(cx, cy, 20, cx, cy, 470); g.addColorStop(0, '#b5733c'); g.addColorStop(0.5, '#d9a064'); g.addColorStop(1, '#f0cf9a'); c.fillStyle = g; c.fillRect(200, 0, 1120, 1080);
      for (let i = 0; i < n + 1; i++) { const q = (i + v) / n, r = 452 * q; const id = md(i - Math.floor(t * 4), 4), w = [13, 7, 10, 5][id]; if (q > 1.02) continue; path(r, q); c.strokeStyle = ['#8f5426', '#a8672f', '#9c5a28', '#b5763c'][id]; c.globalAlpha = Math.min(1, q * 9) * 0.85; c.lineWidth = w * (0.6 + q * 0.6); c.stroke(); path(r - w * 1.1, q); c.globalAlpha = 0.25; c.strokeStyle = '#fff0d0'; c.lineWidth = 4; c.stroke(); } c.globalAlpha = 0.4; const r2 = mulberry32(3); for (let i = 0; i < 240; i++) { const a = r2() * TAU, k = 40 + r2() * 400; c.strokeStyle = r2() > 0.5 ? '#8f5426' : '#f6ddb0'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k); c.lineTo(cx + Math.cos(a) * (k + 16 + r2() * 40), cy + Math.sin(a) * (k + 16 + r2() * 40)); c.stroke(); } c.globalAlpha = 0.5; c.strokeStyle = '#5a3418'; c.lineWidth = 7; c.beginPath(); c.moveTo(cx + 30, cy - 10); c.lineTo(cx + 200, cy - 50); c.lineTo(cx + 420, cy - 130); c.stroke(); c.restore(); c.globalAlpha = 1;
      const a = TAU * t - Math.PI / 2; for (let i = 0; i < 46; i++) { c.globalAlpha = 0.2 * (1 - i / 46); c.fillStyle = '#ff7a2a'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, 440, a - (i + 1) * 0.022, a - i * 0.022); c.fill(); } c.globalAlpha = 1; c.strokeStyle = '#ff6a1f'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - Math.cos(a) * 50, cy - Math.sin(a) * 50); c.lineTo(cx + Math.cos(a) * 436, cy + Math.sin(a) * 436); c.stroke(); for (let i = 0; i < 9; i++) { const aa = i * 2.1 + 0.6, k = 90 + i * 38, d = md((a - aa) / TAU), o = Math.exp(-d * 5); const x = cx + Math.cos(aa) * k, y = cy + Math.sin(aa) * k; c.fillStyle = '#fff6e0'; c.globalAlpha = 0.4 + o * 0.6; c.beginPath(); c.arc(x, y, 9 + o * 7, 0, TAU); c.fill(); c.strokeStyle = '#ff6a1f'; c.lineWidth = 5; c.stroke(); c.globalAlpha = o * (1 - d * 3 > 0 ? 1 - d * 3 : 0); c.beginPath(); c.arc(x, y, 16 + d * 200, 0, TAU); c.stroke(); } c.globalAlpha = 1; c.fillStyle = '#ff6a1f'; c.beginPath(); c.arc(cx, cy, 23, 0, TAU); c.fill(); c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(cx, cy, 9, 0, TAU); c.fill(); }} /><Gr a={0.08} /></>; };
