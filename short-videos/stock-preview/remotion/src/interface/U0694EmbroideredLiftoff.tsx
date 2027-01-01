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

/** roket sulaman berlepas dengan api benang. */
export const U0694EmbroideredLiftoff: React.FC = () => { const t = useT(); const Fl: React.FC<{d: string; c: string; c2: string; n?: N; a?: N}> = ({d, c, c2, a = 0}) => <g><path d={d} fill="#0d1a33" opacity={0.35} transform="translate(5 10)" /><path d={d} fill={c} /><path d={d} fill={`url(#st${a})`} opacity={0.5} /><path d={d} fill="none" stroke={c2} strokeWidth={13} strokeDasharray="5 3.4" /></g>; const rn = (d: string, c: string, v: N, w = 9) => <><path d={d} stroke="#0d1a33" strokeOpacity={0.35} strokeWidth={w} fill="none" strokeDasharray="28 14" strokeDashoffset={-42 * v * t} strokeLinecap="round" transform="translate(3 5)" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeDasharray="28 14" strokeDashoffset={-42 * v * t} strokeLinecap="round" /></>; const y = wave(t, 1) * 20, fk = (o: N) => 1 + 0.12 * wave(t, 6, o);
  return <><Sv bg="#33507f"><defs><pattern id="dn" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#35548a" /><path d="M-2 12L12 -2M-2 2L2 -2M8 12L12 8" stroke="#4f72ab" strokeWidth="2.6" /><path d="M3 12L12 3" stroke="#26406c" strokeWidth="1.6" /></pattern>{[0, 45, -40].map((a, i) => <pattern key={i} id={'st' + i} width="9" height="60" patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><path d="M2 0V58" stroke="#fff" strokeWidth="2.4" opacity=".55" /><path d="M6.5 0V60" stroke="#000" strokeWidth="2" opacity=".28" /></pattern>)}<RG id="v" c="#0b1630" a={0.0} /></defs><rect width={W} height={H} fill="url(#dn)" />
    <path d="M0 950H1920" stroke="#26406c" strokeWidth={46} /><path d="M0 930H1920M0 968H1920" stroke="#e0a04a" strokeWidth={8} strokeDasharray="34 14" />
    {rn('M700 1100V800M620 1100V860M780 1100V860', '#f4ead2', -6)}{rn('M180 300Q330 180 470 300T760 260', '#8fd0c9', 4, 7)}
    <g transform={`translate(700 ${470 + y})`}>{[['M-80 190Q-120 330 0 470Q120 330 80 190Z', '#e8502f', '#a82f1a', 0], ['M-52 190Q-74 300 0 390Q74 300 52 190Z', '#f79a2b', '#c96a12', 0.2], ['M-26 190Q-36 260 0 310Q36 260 26 190Z', '#ffe08a', '#e0ac3a', 0.4]].map(([d, c, c2, o], i) => <g key={i} transform={`translate(0 190) scale(1 ${fk(o as N)}) translate(0 -190)`}><Fl d={d as string} c={c as string} c2={c2 as string} a={0} /></g>)}
      <Fl d="M-90 30L-190 170L-180 210L-76 170ZM90 30L190 170L180 210L76 170Z" c="#d9382f" c2="#8f1c17" a={1} /><Fl d="M0 -330C90 -240 120 -110 96 180H-96C-120 -110 -90 -240 0 -330Z" c="#f4ead2" c2="#b8a67e" /><Fl d="M0 -330C46 -284 76 -226 92 -160H-92C-76 -226 -46 -284 0 -330Z" c="#d9382f" c2="#8f1c17" a={2} /><Fl d="M0 -110a56 56 0 1 0 .1 0Z" c="#4fb3c9" c2="#26406c" a={1} /><path d="M-24 -72a36 36 0 0 1 26 -18" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="12 5" /><Fl d="M-100 90H100L98 130H-99Z" c="#e0a04a" c2="#9c6a22" a={1} /></g>
    {ra(11, (i) => { const x = [180, 420, 1000, 1180, 1400, 1640, 1800, 1260, 1540, 300, 1760][i], yy = [130, 560, 170, 420, 200, 330, 130, 760, 620, 760, 800][i], s = (0.55 + i % 3 * 0.3) * (1 + 0.12 * wave(t, 2, i * 0.2)); return <g key={i} transform={`translate(${x} ${yy}) rotate(${i * 25}) scale(${s})`}>{ra(5, (k) => <path key={k} d="M0 -8V-44" stroke={['#ffd76a', '#f4ead2', '#f0a0a8'][i % 3]} strokeWidth={10} strokeLinecap="round" transform={`rotate(${k * 72})`} />)}</g>; })}
    <g transform="translate(1560 420)"><Fl d="M0 -84a84 84 0 1 0 .1 0Z" c="#f0c96a" c2="#a87f2a" a={2} />{[[-26, -20, 17], [28, 16, 22], [-16, 40, 11]].map(([x, yy, r], i) => <circle key={i} cx={x} cy={yy} r={r} fill="#d9ab45" stroke="#a87f2a" strokeWidth={6} strokeDasharray="5 3" />)}</g>
  </Sv><Gr a={0.13} s={2} n={36000} /></>; };
