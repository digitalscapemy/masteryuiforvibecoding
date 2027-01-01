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

/** simpulan kabel bersilang tanpa hujung. */
export const U0777CableKnotwork: React.FC = () => { const t = useT(); const s = 160; const nx = 13, ny = 8; const tile = (x: N, y: N, k: N) => { const o = (x + y) % 2; const h = s / 2; return o ? [`M${-h} 0C${-h / 3} 0 0 ${-h / 3} 0 ${-h}`, `M${h} 0C${h / 3} 0 0 ${h / 3} 0 ${h}`] : [`M${-h} 0H${h}`, `M0 ${-h}V${h}`]; }; const Cb = ({d, p}: {d: string; p: N}) => <><path d={d} stroke="#06231b" strokeWidth={58} fill="none" /><path d={d} stroke="#8a6420" strokeWidth={44} fill="none" /><path d={d} stroke="#d9a63c" strokeWidth={34} fill="none" /><path d={d} stroke="#f7dd94" strokeWidth={9} fill="none" transform="translate(-6 -6)" /><path d={d} stroke="#fffbe6" strokeWidth={13} fill="none" opacity={Math.max(0, p) ** 5} /></>;
  return <><Sv bg="#0b3a2c">{ra(ny, (j) => ra(nx, (i) => <g key={i + '-' + j} transform={`translate(${i * s} ${j * s - 20})`}><path d="M0 -26L26 0L0 26L-26 0Z" fill="#14563f" transform={`translate(${s / 2} ${s / 2})`} /><circle cx={s / 2} cy={s / 2} r={7} fill="#d9a63c" opacity={0.6 + 0.4 * wave(t, 2, (i + j) * 0.25)} /></g>))}{ra(ny, (j) => ra(nx, (i) => { const [a, b] = tile(i, j, 0), v = Math.floor(j / 2) % 2 === 0, x = i * s, y = j * s - 20; const p1 = Math.cos(TAU * (t * 2 - (x + y) / 1600)), p2 = Math.cos(TAU * (t * 2 - (x - y) / 1600 + 0.35)); return <g key={i + '-' + j} transform={`translate(${x} ${y})`}>{v ? <><Cb d={a} p={p1} /><Cb d={b} p={p2} /></> : <><Cb d={b} p={p2} /><Cb d={a} p={p1} /></>}</g>; }))}</Sv><Gr a={0.08} /></>; };
