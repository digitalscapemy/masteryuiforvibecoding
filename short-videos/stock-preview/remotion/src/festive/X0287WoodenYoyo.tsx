import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** yoyo kayu dengan tali | turun naik berputar di hujung tali | dinding berwarna | depan | benda bergantung op-art | oren, biru | kanan */
export const X0287WoodenYoyo: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * 2 * t), cx = 640 + 10 * wave(t, 2), y = lp(190, 770, k ** 1.05), R0 = 148, an = 360 * 3 * Math.sin(TAU * t) * 0 + 360 * 6 * (k) * 1;
  return <Sv bg="#f3903a"><defs><R id="w" x={0.36} y={0.3} r={0.85} s="0 #ffdba6, .45 #e0974a, 1 #8a4a18" /><clipPath id="f"><rect width={W} height={H} /></clipPath></defs>
    <g>{N(17).reverse().map((i) => <circle key={i} cx={640} cy={480} r={Math.max(0, 60 + (i + fr(t * 2)) * 92 - 92)} fill={(i + Math.floor(t * 2)) % 2 ? '#f59b46' : '#ee8128'} />).map((e, i) => e)}</g><rect x={1060} width={860} height={H} fill="#2f5f9a" />{N(7).map((i) => <rect key={i} x={1060 + i * 9 + 14 * i} width={6 + i * 0} height={H} fill="#f3903a" opacity={1 - i * 0.14} />)}{N(6).map((i) => N(6).map((j) => <circle key={`${i}${j}`} cx={1300 + i * 110} cy={90 + j * 180} r={5} fill="#7fb0e0" opacity={0.35} />))}
    <circle cx={cx + 34} cy={y + 46} r={R0} fill="#7a3408" opacity={0.3} /><path d={`M640 -20Q${640 + 12 * wave(t, 4)} ${y * 0.5} ${cx} ${y}`} stroke="#7a3408" strokeWidth={9} fill="none" opacity={0.3} transform="translate(20 26)" /><path d={`M640 -20Q${640 + 12 * wave(t, 4)} ${y * 0.5} ${cx} ${y}`} stroke="#fff6e4" strokeWidth={8} fill="none" />
    <g transform={`translate(${cx} ${y})`}><circle r={R0 + 8} fill="#7a3f14" /><circle r={R0} fill="url(#w)" /><g transform={rot(an)}><circle r={R0 - 20} fill="none" stroke="#2f5f9a" strokeWidth={20} />{N(6).map((i) => <path key={i} d="M0 -34Q34 -66 0 -108Q-34 -66 0 -34Z" fill={i % 2 ? '#d8402f' : '#fff3df'} transform={rot(i * 60)} />)}<circle r={27} fill="#2f5f9a" /><circle r={11} fill="#ffd76b" />{N(3).map((i) => <circle key={i} cx={(R0 - 20) * Math.cos(i * 2.094)} cy={(R0 - 20) * Math.sin(i * 2.094)} r={6} fill="#fff3df" />)}</g><path d={`M${-R0 * 0.72} ${-R0 * 0.46}A${R0 * 0.86} ${R0 * 0.86} 0 0 1 ${-R0 * 0.2} ${-R0 * 0.84}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} /></g>
    {[-1, 1].map((s) => N(3).map((i) => <path key={`${s}${i}`} d={`M${cx + s * (R0 + 26 + i * 24)} ${y - 60 + i * 14}q${s * 16} 46 0 ${92 - i * 20}`} stroke="#fff6e4" strokeWidth={8 - i * 2} fill="none" strokeLinecap="round" opacity={0.8 * Math.abs(wave(t, 2))} />))}
  </Sv>;
};
