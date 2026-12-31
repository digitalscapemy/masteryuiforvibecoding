import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Autoklaf tembaga: roda pintu berputar, stim terlepas dari injap, tolok tekanan berdetak. */
export const D069Autoclave: React.FC = () => {
  const t = useT(), cx = 760, cy = 560, a = 180 * (0.5 - 0.5 * Math.cos(TAU * t)) + 0, ga = -60 + 110 * (0.5 + 0.5 * wave(t, 1, 0.1)) + 3 * wave(t, 9);
  const St: React.FC<{x: number; y: number; dx: number; seed: number; n: number}> = ({x, y, dx, seed, n}) => <g>{L(n, seed, (r, i) => { const p = mod(r() + t * (2 + Math.floor(r() * 2))), m = r(); return <circle key={i} cx={x + dx * p * (180 + m * 160) + 26 * wave(t, 2, m) * p} cy={y - Math.pow(p, 0.8) * (260 + m * 160)} r={(18 + m * 40) * (0.35 + 1.5 * p)} fill="url(#sm)" opacity={0.8 * Math.sin(Math.PI * Math.pow(p, 0.7))} />; })}</g>;
  return (
    <Sv bg="#ece6de">
      <defs><G id="wl" v s="0 #fbf8f3, .7 #e4dbcf, 1 #bfb0a0" /><G id="cu" d="0 0 1 1" s="0 #ffdcb8, .25 #d98a55, .5 #ffcf9f, .75 #a9592c, 1 #e0a070" /><G id="cu2" d="1 1 0 0" s="0 #ffdcb8, .4 #b5652f, .7 #f4b886, 1 #7d3d1b" /><G id="st" d="0 0 1 1" s="0 #ffffff, .4 #c9d2d5, .65 #f4f7f8, 1 #8b9a9f" /><R id="dr" cx={0.38} cy={0.32} r={0.8} s="0 #ffffff, .5 #dfe6e8, 1 #93a4a9" /><R id="sm" s="0 #fff .85, .5 #fff .35, 1 #fff 0" /><R id="fc" s="0 #fffdf6, 1 #e9e0cd" /><R id="sh" s="0 #4a3020 .5, 1 #4a3020 0" /><G id="fl" v s="0 #a08f7f, 1 #6d5e50" /></defs>
      <rect width={W} height={H} fill="url(#wl)" />{N(13).map((i) => N(8).map((j) => <rect key={`${i}${j}`} x={i * 150 + 4} y={j * 124 + 4} width={142} height={116} rx={8} fill="#fff" opacity={0.35} />))}<rect y={986} width={W} height={94} fill="url(#fl)" /><ellipse cx={cx} cy={1000} rx={560} ry={34} fill="url(#sh)" />
      <path d={`M1240 330H1560Q1640 330 1640 250V-20M1240 760H1700Q1780 760 1780 840V990`} stroke="url(#cu2)" strokeWidth={46} fill="none" /><path d={`M1240 320H1560Q1630 320 1630 250V-20M1240 750H1700Q1790 750 1790 840V990`} stroke="#fff" strokeWidth={6} opacity={0.5} fill="none" />{[[1330, 330], [1640, 160], [1400, 760], [1780, 900]].map(([x, y], i) => <rect key={i} x={x - 34} y={y - 34} width={68} height={68} rx={12} fill="url(#cu)" />)}
      <path d={`M${cx - 330} 1000V900H${cx - 230}V1000ZM${cx + 230} 1000V900H${cx + 330}V1000Z`} fill="#6d5e50" /><rect x={cx - 500} y={cy - 440} width={1010} height={850} rx={80} fill="url(#st)" /><rect x={cx - 480} y={cy - 420} width={970} height={810} rx={66} fill="#e9eef0" /><rect x={cx - 480} y={cy + 300} width={970} height={20} fill="#c9793f" opacity={0.8} />
      <circle cx={cx + 12} cy={cy + 20} r={372} fill="#4a3020" opacity={0.25} /><circle cx={cx} cy={cy} r={368} fill="url(#cu)" /><circle cx={cx} cy={cy} r={322} fill="#8a4a24" /><circle cx={cx} cy={cy} r={312} fill="url(#dr)" />{N(16).map((i) => { const q = (i / 16) * TAU; return <g key={i} transform={`translate(${cx + 345 * Math.cos(q)} ${cy + 345 * Math.sin(q)}) rotate(${i * 22.5})`}><path d={P(N(6).map((k) => [17 * Math.cos((k / 6) * TAU), 17 * Math.sin((k / 6) * TAU)]))} fill="url(#cu2)" /><circle r={6} fill="#ffe3c4" /></g>; })}
      <circle cx={cx} cy={cy} r={250} fill="none" stroke="#a9b8bd" strokeWidth={5} /><rect x={cx - 420} y={cy - 40} width={90} height={80} rx={14} fill="url(#cu2)" />
      <g transform={`translate(${cx} ${cy}) rotate(${a})`}><g transform="translate(8 12)" opacity={0.25}><circle r={196} fill="none" stroke="#4a3020" strokeWidth={34} /></g>{N(5).map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M-13 -30L-10 -186H10L13 -30Z" fill="url(#cu2)" /><circle cy={-196} r={27} fill="url(#cu)" /></g>)}<circle r={196} fill="none" stroke="url(#cu)" strokeWidth={34} /><circle r={204} fill="none" stroke="#fff" strokeWidth={5} opacity={0.45} /><circle r={56} fill="url(#cu)" /><circle r={36} fill="url(#st)" /><path d={plus(0, 0, 20)} fill="#1f9d8a" /></g>
      <g transform={`translate(${cx + 360} ${cy - 330})`}><circle r={86} fill="url(#cu2)" /><circle r={70} fill="url(#fc)" />{N(11).map((i) => <path key={i} transform={`rotate(${-120 + i * 24})`} d="M0 -62v11" stroke="#4a3020" strokeWidth={4} />)}<path d="M32 -46A56 56 0 0 1 50 26" stroke="#e0523f" strokeWidth={9} fill="none" /><g transform={`rotate(${ga})`}><path d="M-5 14L0 -52L5 14Z" fill="#4a3020" /></g><circle r={9} fill="#c9793f" /></g>
      {N(3).map((i) => <circle key={i} cx={cx - 390 + i * 56} cy={cy - 340} r={17} fill={mix('#c9b9a8', ['#1fc98f', '#ffb52e', '#ff6a4a'][i], pulse(mod(t * 3), i / 3, 0.2))} stroke="#a9b8bd" strokeWidth={4} />)}
      <rect x={1192} y={196} width={76} height={100} rx={10} fill="url(#cu)" /><rect x={1176} y={176} width={108} height={30} rx={10} fill="url(#cu2)" /><St x={1230} y={176} dx={0.35} seed={4} n={22} /><St x={cx - 290} y={cy + 350} dx={-0.7} seed={9} n={13} />
    </Sv>
  );
};
