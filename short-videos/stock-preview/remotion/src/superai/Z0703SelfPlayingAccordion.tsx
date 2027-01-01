import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** akordion bermain sendiri, lipatan bernafas | kembang kuncup, butang tekan */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const IK = '#3f2a1b', CR = '#f7ebd0', RD = '#b03a2c', o = 0.5 + 0.5 * wave(t, 2), gap = mix(150, 560, o), LX = 960 - gap / 2, RX = 960 + gap / 2, Y = 620, n = 13, tl = 5 * wave(t, 2, 0.15);
const key = (i: number) => pulse(mod(t * 4 + (i * 5 % 9) / 9), 0.5, 0.09);
return <>
  <Bg c={['#faf0d8', '#eedcb2', '#d9bd86']} r={[960, 480, 1300]} />{N(60).map((i) => <path key={i} d={`M960 560L${960 + Math.cos(i / 60 * TAU) * 1300} ${560 + Math.sin(i / 60 * TAU) * 1300}`} stroke={IK} strokeWidth={1.5} opacity={0.14} />)}<circle cx={960} cy={560} r={430} fill={CR} opacity={0.75} />
  <ellipse cx={960} cy={935} rx={680} ry={26} fill={IK} opacity={0.25} />{N(20).map((i) => <path key={i} d={`M${300 + i * 68} ${930 + (i % 3) * 9}h60`} stroke={IK} strokeWidth={3} opacity={0.6} />)}
  {N(n).map((i) => { const a = i / n, b = (i + 1) / n, x0 = LX + gap * a, x1 = LX + gap * b, m = (x0 + x1) / 2, s0 = Math.sin(a * Math.PI) * 24 * o, s1 = Math.sin(b * Math.PI) * 24 * o, h = 236, p = 16; return <g key={i}><path d={`M${x0} ${Y - h - s0}L${m} ${Y - h - p - 14 - s0}L${m} ${Y + h + p + 14 - s0 * 0.3}L${x0} ${Y + h - s0 * 0.3}Z`} fill={RD} stroke={IK} strokeWidth={4} /><path d={`M${m} ${Y - h - p - 14 - s0}L${x1} ${Y - h - s1}L${x1} ${Y + h - s1 * 0.3}L${m} ${Y + h + p + 14 - s0 * 0.3}Z`} fill={sh(RD, -0.38)} stroke={IK} strokeWidth={4} />{N(9).map((j) => <path key={j} d={`M${x0 + 3} ${Y - h + 30 + j * 52}L${m - 2} ${Y - h + 20 + j * 52}`} stroke={CR} strokeWidth={3} opacity={0.75} />)}</g>; })}
  <g transform={`rotate(${-tl} ${LX} ${Y})`}><path d={`M${LX - 190} ${Y - 250}Q${LX - 190} ${Y - 290} ${LX - 150} ${Y - 290}H${LX}V${Y + 290}H${LX - 150}Q${LX - 190} ${Y + 290} ${LX - 190} ${Y + 250}Z`} fill={CR} stroke={IK} strokeWidth={9} />{N(14).map((i) => <path key={i} d={`M${LX - 12 - i * 5} ${Y - 274}V${Y + 274}`} stroke={IK} strokeWidth={2} opacity={0.5 - i * 0.03} />)}{N(18).map((i) => { const k = key(i); return <circle key={i} cx={LX - 160 + (i % 3) * 36} cy={Y - 200 + Math.floor(i / 3) * 80} r={14 - 4 * k} fill={k > 0.4 ? RD : IK} />; })}</g>
  <g transform={`rotate(${tl} ${RX} ${Y})`}><path d={`M${RX} ${Y - 290}H${RX + 130}Q${RX + 170} ${Y - 290} ${RX + 170} ${Y - 250}V${Y + 250}Q${RX + 170} ${Y + 290} ${RX + 130} ${Y + 290}H${RX}Z`} fill={RD} stroke={IK} strokeWidth={9} />{N(7).map((i) => <path key={i} d={`M${RX + 28} ${Y - 210 + i * 70}a40 24 0 0 1 84 0a40 24 0 0 1 -84 0`} fill="none" stroke={CR} strokeWidth={5} />)}{N(11).map((i) => { const k = key(i + 3); return <g key={i}><path d={`M${RX + 150} ${Y - 262 + i * 48}H${RX + 300 - 9 * k}v${44}H${RX + 150}Z`} fill={k > 0.4 ? '#f0c9b0' : '#fffaf0'} stroke={IK} strokeWidth={4.5} transform={`translate(0 ${4 * k})`} />{i % 7 !== 2 && i % 7 !== 6 && <rect x={RX + 150} y={Y - 228 + i * 48} width={92} height={24} fill={IK} />}</g>; })}</g>
  {N(7).map((i) => { const u = mod(t * 2 + i / 7), s = i % 2 ? 1 : -1, x = 960 + s * (150 + (i * 67) % 260) + 50 * Math.sin(u * 5 + i), y = 360 - u * 310; return <g key={i} transform={`translate(${x} ${y}) rotate(${10 * Math.sin(u * 6 + i)}) scale(${0.8 + (i % 3) * 0.2})`} opacity={Math.sin(Math.PI * u)}><ellipse cx={-12} cy={30} rx={19} ry={14} fill={i % 3 ? IK : RD} transform="rotate(-18 -12 30)" /><path d={i % 2 ? 'M5 26V-44Q34 -30 30 0' : 'M5 26V-44H62V18'} stroke={i % 3 ? IK : RD} strokeWidth={8} fill="none" />{i % 2 === 0 && <ellipse cx={46} cy={22} rx={19} ry={14} fill={i % 3 ? IK : RD} transform="rotate(-18 46 22)" />}</g>; })}
  <Gr c={IK} o={0.16} n={700} />
</>;
};

export const Z0703SelfPlayingAccordion: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
