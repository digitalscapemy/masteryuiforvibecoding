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

/** anyaman bakul bulat dengan jalur rangkaian. */
export const U0750BasketWeaveNetwork: React.FC = () => { const t = useT(); const cx = 760, cy = 540, n = 32, C = ['#e6cfa0', '#b5402f', '#e6cfa0', '#23406b', '#d9b87a']; const rings = 17; const rot = TAU * t / 8 * 1; return <><Sv><defs><radialGradient id="b" cx=".4" cy=".45"><stop offset="0" stopColor="#8a5f42" /><stop offset="1" stopColor="#4a2f22" /></radialGradient><RG id="sh" c="#1a0d08" a={0.85} /></defs><rect width={W} height={H} fill="url(#b)" />{ra(7, (i) => <rect key={i} y={i * 156} width={W} height={5} fill="#35201a" />)}{ra(22, (i) => <path key={i} d={`M0 ${20 + i * 50}Q900 ${4 + i * 52} 1920 ${26 + i * 48}`} stroke="#6b4632" strokeWidth={3} fill="none" opacity={0.5} />)}<ellipse cx={cx + 30} cy={cy + 46} rx={560} ry={540} fill="url(#sh)" /></Sv>
    <Cv t={t} d={(c, t) => { c.translate(cx, cy); c.rotate(rot); const R0 = 60, st = 24; c.lineCap = 'butt'; c.fillStyle = '#3a2418'; c.beginPath(); c.arc(0, 0, R0 + rings * st + 20, 0, TAU); c.fill(); for (let i = 0; i < n; i++) { const a = i / n * TAU; c.save(); c.rotate(a); const g = c.createLinearGradient(0, -12, 0, 12); g.addColorStop(0, '#8a6238'); g.addColorStop(0.45, '#e6cfa0'); g.addColorStop(1, '#6b4826'); c.fillStyle = g; c.beginPath(); c.moveTo(30, -5); c.lineTo(R0 + rings * st + 26, -13); c.lineTo(R0 + rings * st + 26, 13); c.lineTo(30, 5); c.fill(); c.restore(); }
      for (let r = 0; r < rings; r++) { const R = R0 + r * st + st / 2, col = C[r % 5], nw = pulse(md(t * 2), r / rings, 0.06); for (let i = 0; i < n; i++) { if ((i + r) % 2) continue; const a0 = (i - 0.9) / n * TAU, a1 = (i + 0.9) / n * TAU, m = (a0 + a1) / 2; for (let q = 0; q < 8; q++) { const u0 = lp(a0, a1, q / 8), u1 = lp(a0, a1, (q + 1.15) / 8), h = Math.sin(Math.PI * (q + 0.5) / 8); c.strokeStyle = mx(mx('#241208', col, 0.35 + h * 0.65), '#fff6d0', Math.max(0, h - 0.6) * 0.5 + nw * h * 0.45); c.lineWidth = st * (0.74 + h * 0.2); c.beginPath(); c.arc(0, 0, R + h * 1.5, u0, u1); c.stroke(); } c.globalAlpha = 0.35; c.strokeStyle = '#241208'; c.lineWidth = 1.6; for (const o of [-4, 3]) { c.beginPath(); c.arc(0, 0, R + o, a0 + 0.03, a1 - 0.03); c.stroke(); } c.globalAlpha = 1; } }
      const RR = R0 + rings * st + 24; for (let i = 0; i < 80; i++) { const a = i / 80 * TAU; c.save(); c.rotate(a); c.translate(RR, 0); c.rotate(0.5); const g = c.createLinearGradient(-20, 0, 20, 0); g.addColorStop(0, '#6b4826'); g.addColorStop(0.5, i % 5 === 0 ? '#c94f3a' : '#f2dcae'); g.addColorStop(1, '#7a5430'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 32, 15, 0, 0, TAU); c.fill(); c.restore(); } c.fillStyle = '#b5402f'; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.fill(); for (let i = 0; i < 8; i++) { c.save(); c.rotate(i / 8 * TAU); c.fillStyle = '#f2dcae'; c.beginPath(); c.ellipse(20, 0, 17, 7, 0, 0, TAU); c.fill(); c.restore(); }
      for (let k = 0; k < 9; k++) { const q = md(k / 9 + t * 2), a = k / 9 * TAU * 2 + q * 1.2 - rot, r = R0 + q * rings * st; c.globalAlpha = Math.sin(Math.PI * q); const x = Math.cos(a) * r, y = Math.sin(a) * r, g = c.createRadialGradient(x, y, 0, x, y, 40); g.addColorStop(0, '#fffbe0'); g.addColorStop(0.3, '#ffd76a'); g.addColorStop(1, '#ffd76a00'); c.fillStyle = g; c.fillRect(x - 40, y - 40, 80, 80); } }} />
    <Sv>{ra(5, (i) => { const s = wave(t, 1, i * 0.17) * 12; return <path key={i} d={`M1250 ${320 + i * 90}C1400 ${280 + i * 110 + s} 1500 ${420 + i * 60 - s} 1660 ${330 + i * 100}S1860 ${390 + i * 90} 1960 ${330 + i * 110}`} stroke={C[i]} strokeWidth={19} fill="none" strokeLinecap="round" />; })}{ra(5, (i) => { const s = wave(t, 1, i * 0.17) * 12; return <path key={i} d={`M1250 ${320 + i * 90}C1400 ${280 + i * 110 + s} 1500 ${420 + i * 60 - s} 1660 ${330 + i * 100}S1860 ${390 + i * 90} 1960 ${330 + i * 110}`} stroke="#fff" strokeWidth={4} fill="none" strokeDasharray="30 50" strokeDashoffset={80 * 4 * t} strokeLinecap="round" opacity={0.6} />; })}</Sv><Gr a={0.08} /></>; };
