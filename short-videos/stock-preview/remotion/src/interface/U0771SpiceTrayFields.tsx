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

/** sudu memilih rempah dari dulang berpetak sebagai medan data. */
export const U0771SpiceTrayFields: React.FC = () => { const t = useT(); const C = ['#e3a11c', '#b5321f', '#7a4a24', '#d9661f', '#8f9a3a', '#e8d3a0', '#5a2b1c', '#c98a4a', '#a8402f']; const gx = (i: N) => 240 + (i % 3) * 300, gy = (i: N) => 232 + Math.floor(i / 3) * 308; const seq = [0, 4, 8, 2, 3]; const n = seq.length, k = Math.floor(t * n), v = md(t * n), a = seq[k], b = seq[(k + 1) % n]; const mv = seg(v, 0.5, 1), px = lp(gx(a), gx(b), mv), py = lp(gy(a), gy(b), mv), dn = hold(v, 0.06, 0.2, 0.32, 0.48), has = (v > 0.26 ? 1 : 0), col = C[a], dr = Math.sin(Math.PI * mv);
  return <><Cv t={0} d={(c) => { c.fillStyle = '#e9dcc6'; c.fillRect(0, 0, 1920, 1080); const r = mulberry32(5); for (let i = 0; i < 300; i++) { c.globalAlpha = 0.1; c.fillStyle = r() > 0.5 ? '#fff' : '#cdb995'; c.fillRect(r() * 1920 - 200, r() * 1080, 200 + r() * 500, 4 + r() * 16); } c.globalAlpha = 0.28; c.fillStyle = '#5a3a20'; c.beginPath(); c.roundRect(84, 92, 940, 950, 60); c.fill(); c.globalAlpha = 1; c.fillStyle = '#9c6234'; c.beginPath(); c.roundRect(60, 50, 960, 970, 56); c.fill(); for (let i = 0; i < 70; i++) { c.globalAlpha = 0.16; c.strokeStyle = r() > 0.5 ? '#5f3517' : '#d9995c'; c.lineWidth = 2 + r() * 5; const y = 60 + r() * 950; c.beginPath(); c.moveTo(70, y); c.bezierCurveTo(300, y + r() * 20 - 10, 700, y + r() * 20 - 10, 1010, y); c.stroke(); } c.globalAlpha = 1;
      for (let i = 0; i < 9; i++) { const x = gx(i), y = gy(i); c.fillStyle = '#5f3517'; c.beginPath(); c.roundRect(x - 136, y - 140, 272, 280, 34); c.fill(); c.save(); c.beginPath(); c.roundRect(x - 126, y - 124, 252, 258, 28); c.clip(); c.fillStyle = mx(C[i], '#2a1208', 0.35); c.fillRect(x - 140, y - 140, 280, 290); for (let q = 0; q < 420; q++) { const d = Math.sqrt(r()) * 130, aa = r() * TAU; c.globalAlpha = 0.75; c.fillStyle = mx(C[i], r() > 0.45 ? '#fff0d0' : '#2a1208', r() * 0.3); const X = x + Math.cos(aa) * d, Y = y + 4 + Math.sin(aa) * d; c.beginPath(); if (i === 4) c.ellipse(X, Y, 15, 5, r() * 3, 0, TAU); else if (i === 6) c.arc(X, Y, 8, 0, TAU); else if (i === 2) { c.roundRect(X, Y, 30, 9, 4); } else c.arc(X, Y, 3 + r() * 9, 0, TAU); c.fill(); } c.restore(); c.globalAlpha = 0.35; c.strokeStyle = '#ffe0b0'; c.lineWidth = 5; c.beginPath(); c.roundRect(x - 136, y - 140, 272, 280, 34); c.stroke(); c.globalAlpha = 1; } }} />
    <Sv><rect x={gx(a) - 136} y={gy(a) - 140} width={272} height={280} rx={34} fill="none" stroke="#fff3d6" strokeWidth={13} opacity={hold(v, 0, 0.1, 0.4, 0.55)} /><g transform={`translate(${px + 26 + dr * 20} ${py + 50 + dr * 50}) rotate(38)`} opacity={0.25}><ellipse rx={76} ry={60} fill="#2a1208" /><rect x={60} y={-16} width={620} height={32} rx={16} fill="#2a1208" /></g><g transform={`translate(${px} ${py}) rotate(38) scale(${1.14 - dn * 0.12 + dr * 0.06})`}><path d="M50 -15H560Q650 -34 690 -24Q716 0 690 24Q650 34 560 15H50Z" fill="#b9853f" /><path d="M70 -9H600" stroke="#f3cf86" strokeWidth={7} strokeLinecap="round" /><ellipse rx={82} ry={62} fill="#c9954a" /><ellipse rx={68} ry={49} fill="#8a5c26" /><path d="M-66 -24A82 62 0 0 1 20 -57" stroke="#ffe7ad" strokeWidth={8} fill="none" strokeLinecap="round" />{has ? <g opacity={1 - seg(v, 0.9, 1)}><ellipse rx={62} ry={44} fill={mx(col, '#2a1208', 0.2)} /><ellipse cx={-5} cy={-6} rx={50} ry={33} fill={col} />{ra(26, (i) => <circle key={i} cx={Math.cos(i * 2.4) * Math.sqrt(i / 26) * 52} cy={Math.sin(i * 2.4) * Math.sqrt(i / 26) * 34 - 4} r={5 + i % 3 * 2} fill={mx(col, i % 2 ? '#fff0d0' : '#2a1208', 0.25)} />)}</g> : null}</g>{has ? ra(16, (i) => { const q = cl((v - 0.48 - md(i * 0.618) * 0.4) / 0.12); return q > 0 && q < 1 ? <circle key={i} cx={lp(gx(a), gx(b), seg(0.48 + md(i * 0.618) * 0.4, 0.5, 1)) + Math.cos(i * 2.4) * 46} cy={lp(gy(a), gy(b), seg(0.48 + md(i * 0.618) * 0.4, 0.5, 1)) + Math.sin(i * 2.4) * 36 + q * 40} r={8 * (1 - q * 0.5)} fill={col} opacity={1 - q} /> : null; }) : null}</Sv><Gr a={0.16} s={2} /></>; };
