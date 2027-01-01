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

/** Ikon app generik dalam kotak 100x100 berpusat 0,0. */
const GL = ['M-28 20L-8 -8L6 10L14 0L30 20ZM12 -22a7 7 0 1 0 .1 0Z', 'M-16 -24L26 0L-16 24Z', 'M-22 -28H10L24 -14V28H-22Z', 'M-28 26V4H-14V26ZM-7 26V-12H7V26ZM14 26V-28H28V26Z', 'M-28 -22H28V14H-4L-18 28V14H-28Z', 'M0 26C-40 -2 -24 -28 -8 -24C-3 -23 0 -18 0 -14C0 -18 3 -23 8 -24C24 -28 40 -2 0 26Z', 'M0 30C-14 10 -22 2 -22 -8A22 22 0 1 1 22 -8C22 2 14 10 0 30ZM0 -16a8 8 0 1 0 .1 0Z', 'M-10 20V-26L22 -32V12A9 8 0 1 1 14 5V-18L-2 -15V20A9 8 0 1 1 -10 13Z', 'M-30 -24H-20L-14 8H18L26 -14H-10ZM-10 16a6 6 0 1 0 .1 0ZM14 16a6 6 0 1 0 .1 0Z', 'M0 -30L8 -9L30 -8L12 6L19 28L0 15L-19 28L-12 6L-30 -8L-8 -9Z'];
const Ap: React.FC<{x?: N; y?: N; s?: N; k: N; c: string; g?: string; r?: N; st?: string; sw?: N; a?: N}> = ({x = 0, y = 0, s = 1, k, c, g = '#fff', r = 22, st, sw = 4, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><rect x={-50} y={-50} width={100} height={100} rx={r} fill={c} stroke={st} strokeWidth={st ? sw : 0} /><path d={GL[md(k, 10)]} fill={g} fillRule="evenodd" /></g>;

/** pengokot mencantum kad app bertindih. */
export const U0781StaplerAppCards: React.FC = () => { const t = useT(); const v = md(t * 4), F = Math.floor(t * 4), pr = hold(v, 0.5, 0.58, 0.62, 0.74), mv = seg(v, 0, 0.4), C = ['#f2c14e', '#7fc4b8', '#e8d8b8', '#e5533d']; const Cd = ({x, id, st}: {x: N; id: N; st: boolean}) => <g transform={`translate(${x} 812)`}>{[2, 1, 0].map((k) => <g key={k} transform={`translate(${k * 11} ${-k * 13}) rotate(${k * 1.4 - 1})`}><rect x={-150} y={-10} width={300} height={22} rx={5} fill="#3a2d22" opacity={0.25} transform="translate(5 8)" /><rect x={-150} y={-10} width={300} height={20} rx={5} fill={C[md(id + k, 4)]} stroke="#3a2d22" strokeWidth={3} /></g>)}<g transform="translate(-66 -120) rotate(-4)"><rect x={-60} y={-66} width={124} height={130} rx={9} fill="#3a2d22" opacity={0.25} transform="translate(6 8)" /><rect x={-60} y={-66} width={124} height={130} rx={9} fill="#fff8e8" stroke="#3a2d22" strokeWidth={3} /><Ap k={md(id * 3 + 1, 8)} c={C[md(id, 4)]} g="#3a2d22" s={0.82} /></g>{st && <path d="M74 -44V-56H126V-44" stroke="#4a5560" strokeWidth={9} fill="none" strokeLinejoin="round" />}</g>; const S = 560;
  return <><Sv bg="#a8d8c4"><defs><pattern id="ht" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={11} cy={11} r={5} fill="#7fbfa8" /></pattern><LG id="ch" c={['#f3f3ee', '#a9b0b3', '#e9ebe9', '#7f888c']} /></defs><path d="M0 0H1920V560L0 760Z" fill="url(#ht)" opacity={0.75} /><circle cx={1120} cy={640} r={430} fill="#f6ead0" />{ra(28, (i) => <path key={i} d={pg([[1120, 640], [1120 + Math.cos(i / 28 * TAU) * 400, 640 + Math.sin(i / 28 * TAU) * 400], [1120 + Math.cos((i + 0.5) / 28 * TAU) * 400, 640 + Math.sin((i + 0.5) / 28 * TAU) * 400]])} fill="#e5533d" opacity={0.16} transform={`rotate(${t * 360 / 28 * 4} 1120 640)`} />)}<path d="M0 826H1920V1080H0Z" fill="#c98a52" /><path d="M0 826l60 -8 90 10 130 -9 160 8 140 -7 180 9 200 -10 170 8 160 -8 190 9 200 -9 240 7V850H0Z" fill="#fff8e8" />{ra(6, (i) => <path key={i} d={`M0 ${880 + i * 36}Q600 ${866 + i * 40} 1100 ${884 + i * 36}T1920 ${872 + i * 38}`} stroke="#9c6636" strokeWidth={5} fill="none" opacity={0.5} />)}
    {ra(6, (i) => { const k = i - 2, x = 1020 - 100 + (k + mv) * S - S; return <Cd key={i} x={x} id={k - F} st={k >= 2 || (k >= 1 && false)} />; })}{v > 0.57 && v < 1 ? <g /> : null}
    <g transform="translate(1010 0)"><path d="M-60 850H620V884H-60Q-80 884 -80 867T-60 850Z" fill="#3a2d22" /><path d="M-40 836H90V852H-40Z" fill="url(#ch)" stroke="#3a2d22" strokeWidth={4} /><path d="M440 850L470 640H590L620 850Z" fill="#b5392a" stroke="#3a2d22" strokeWidth={7} strokeLinejoin="round" /><g transform={`rotate(${-13 + 13 * 0.78 * pr + (pr > 0.9 ? 0 : 0)} 540 700)`}><path d="M-60 700H520V752H-60Z" fill="url(#ch)" stroke="#3a2d22" strokeWidth={6} /><path d="M-74 700H-34V768H-74Z" fill="url(#ch)" stroke="#3a2d22" strokeWidth={6} /><path d="M-96 700Q-100 610 10 596L440 570Q600 566 610 660V712H-96Z" fill="#e5533d" stroke="#3a2d22" strokeWidth={7} strokeLinejoin="round" /><path d="M-60 656Q-40 630 30 624L430 600" stroke="#ffb39f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M200 640H420M200 664H360" stroke="#8f2a1c" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d="M-96 700H610" stroke="#8f2a1c" strokeWidth={9} /></g><circle cx={540} cy={700} r={30} fill="url(#ch)" stroke="#3a2d22" strokeWidth={6} /><path d="M524 700H556" stroke="#3a2d22" strokeWidth={6} transform="rotate(30 540 700)" /></g>
    {ra(7, (i) => { const q = cl((v - 0.58) / 0.16), a = Math.PI + i * Math.PI / 6; return q > 0 && q < 1 ? <path key={i} d={`M${960 + Math.cos(a) * (70 + q * 60)} ${790 + Math.sin(a) * (70 + q * 60)}l${Math.cos(a) * 40} ${Math.sin(a) * 40}`} stroke="#3a2d22" strokeWidth={10 * (1 - q)} strokeLinecap="round" /> : null; })}
  </Sv><Gr a={0.17} s={2} /></>; };
