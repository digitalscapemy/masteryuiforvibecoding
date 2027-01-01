import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** bandar kecil hijau tumbuh dalam botol | pokok, kereta gantung */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const CX = 660, g = (x: number, y: number, s: number, ph: number, c: string, i: number) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-40} width={14} height={44} fill="#7a5638" /><g transform={`rotate(${2.5 * wave(t, 2, ph)} 0 -40)`}><Ba x={0} y={-92} r={56} c={c} /><Ba x={-34} y={-62} r={34} c={c} /><Ba x={34} y={-64} r={36} c={c} /></g></g>;
const hs = (x: number, y: number, w: number, h: number, c: string, rf: string, i: number) => <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={c} /><rect x={x + w * 0.62} y={y - h} width={w * 0.38} height={h} fill={sh(c, -0.14)} /><path d={`M${x - 8} ${y - h}L${x + w / 2} ${y - h - 46}L${x + w + 8} ${y - h}Z`} fill={rf} />{N(Math.floor(h / 44)).flatMap((r) => N(2).map((q) => <rect key={`${r}${q}`} x={x + w * 0.18 + q * w * 0.38} y={y - h + 14 + r * 42} width={w * 0.22} height={22} rx={3} fill={cm('#5f8f9a', '#ffe08a', 0.5 + 0.5 * wave(t, 1, (r + q * 2 + i) * 0.17))} />))}</g>;
return <>
  <Bg c={['#f7ecd6', '#ecd6ae', '#d9b67c']} r={[660, 420, 1400]} /><Gl x={660} y={520} r={760} c="#fff8e6" /><rect y={960} width={W} height={130} fill="#b98a52" /><path d="M0 968H1920" stroke="#d9ae74" strokeWidth={10} /><Sd x={CX + 60} y={972} rx={470} ry={44} c="#4a2f12" o={0.6} /><Gl x={CX + 40} y={990} r={330} ry={40} c="#b6e08a" o={0.6} />
  <defs><clipPath id="bt"><path d="M570 180V330C570 400 340 430 340 590V880Q340 950 410 950H910Q980 950 980 880V590C980 430 750 400 750 330V180Z" /></clipPath><linearGradient id="gs" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#ffffff" stopOpacity={0.75} /><stop offset={0.12} stopColor="#dff5e4" stopOpacity={0.25} /><stop offset={0.8} stopColor="#bfe6cf" stopOpacity={0.12} /><stop offset={1} stopColor="#4f8a72" stopOpacity={0.55} /></linearGradient></defs>
  <g clipPath="url(#bt)"><rect x={320} y={160} width={680} height={800} fill="#cdeedd" opacity={0.75} /><circle cx={820} cy={520} r={54} fill="#ffe7a0" />{N(3).map((i) => { const x = mod(i * 320 + 960 * t, 960) + 180; return <path key={i} d={`M${x - 60} ${500 + i * 46}q10 -32 42 -22q18 -36 54 -10q34 -8 36 32Z`} fill="#fff" opacity={0.9} />; })}
    <path d="M320 800Q440 720 560 770T800 740T1000 780V960H320Z" fill="#7cc08a" />{hs(440, 800, 76, 130, '#fff3e0', '#e8704a', 0)}{hs(590, 790, 66, 190, '#ffe0c2', '#3f8f8a', 1)}{hs(770, 786, 84, 146, '#fdf3e4', '#e8704a', 2)}{g(560, 808, 0.8, 0.1, '#4fa35a', 3)}{g(728, 806, 0.95, 0.4, '#6fbf5f', 4)}
    <path d="M320 870Q500 800 680 850T1000 840V960H320Z" fill="#57a868" />{hs(390, 890, 70, 92, '#fff3e0', '#ffb84a', 5)}{hs(850, 880, 72, 104, '#ffe0c2', '#e8704a', 6)}{g(510, 892, 1.05, 0.2, '#3f9450', 7)}{g(800, 896, 0.9, 0.6, '#5cb35a', 8)}{g(950, 894, 0.8, 0.8, '#3f9450', 9)}
    <path d="M320 920Q560 880 760 910T1000 900V960H320Z" fill="#3f8a54" /><path d="M560 900Q600 930 560 960H700Q680 930 640 896Z" fill="#8fd6e8" />
    <g transform="translate(680 872)"><path d="M-6 0L-3 -190H3L6 0Z" fill="#fff" />{N(3).map((i) => <path key={i} d="M0 0Q10 -50 2 -104Q-8 -50 0 0Z" fill="#fff" transform={`translate(0 -190) rotate(${i * 120 + 360 * 3 * t})`} />)}<circle cy={-190} r={8} fill="#c9d6d2" /></g>
    <path d="M330 620Q660 700 990 600" stroke="#5a7a72" strokeWidth={4} fill="none" />{N(2).map((i) => { const u = i ? 1 - mod(t + 0.5) : mod(t + 0.15), x = mix(310, 1010, u), y = 620 * (1 - u) ** 2 + 2 * 700 * u * (1 - u) + 600 * u * u; return <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0V24" stroke="#5a7a72" strokeWidth={5} /><rect x={-24} y={22} width={48} height={38} rx={10} fill={i ? '#ffb84a' : '#e8604c'} /><rect x={-17} y={29} width={34} height={14} rx={4} fill="#dff5fa" /></g>; })}</g>
  <path d="M570 180V330C570 400 340 430 340 590V880Q340 950 410 950H910Q980 950 980 880V590C980 430 750 400 750 330V180Z" fill="url(#gs)" stroke="#7fb59c" strokeWidth={9} /><path d="M384 600C390 500 470 460 540 420" stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.9} /><path d="M380 660V850" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} /><path d="M592 200V320" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.8} /><path d="M940 620V880" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} /><rect x={554} y={166} width={212} height={34} rx={17} fill="#bfe3cf" stroke="#7fb59c" strokeWidth={7} /><path d="M582 84H738L728 178H592Z" fill="#c98f56" /><path d="M582 84H640L636 178H592Z" fill="#dfab74" />{N(12).map((i) => <circle key={i} cx={604 + (i * 37) % 120} cy={98 + (i * 23) % 70} r={4} fill="#9a6534" />)}
</>;
};

export const Z0685BottleTown: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
