import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** trem tanpa pemandu melintas bandar lama | lalu berterusan */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const BD = R(11, 12, (r, i) => ({w: 120 + r() * 70, h: 190 + r() * 190, k: i % 4, c: r()}));
const S0: React.FC = () => {
  const t = useT();
const IN = '#173f33', CR = '#f3ead2', RD = '#d9583a'; const row = (y: number, L: number, n: number, k: number, sc: number, f: string, e: string, id: number) => { const o = -mod(L * k * t, L); return <g key={id}>{[0, 1, 2].map((c) => { let x = 0; return <g key={c} transform={`translate(${o + c * L} 0)`}>{N(n).map((i) => { const b = BD[(i + id * 5) % 12], w = L / n, h = b.h * sc, yy = y - 26 * Math.sin((i / n) * TAU); const X = x; x += w; return <g key={i}><path d={`M${X} 1000V${yy - h}${b.k === 0 ? `L${X + w / 2} ${yy - h - 60 * sc}L${X + w} ${yy - h}` : b.k === 1 ? `h${w}` : b.k === 2 ? `q${w / 2} ${-70 * sc} ${w} 0` : `v-20h${w * 0.3}v20h${w * 0.4}v-20h${w * 0.3}v20`}V1000Z`} fill={f} stroke={e} strokeWidth={5} />{N(Math.floor(h / (62 * sc))).flatMap((r) => N(2).map((q) => <path key={`${r}${q}`} d={`M${X + w * (0.2 + q * 0.38)} ${yy - h + 26 * sc + r * 58 * sc}h${w * 0.2}v${34 * sc}h${-w * 0.2}Z`} fill={(r + q + i) % 3 ? e : RD} />))}</g>; })}</g>; })}</g>; };
return <>
  <rect width={W} height={H} fill={CR} /><circle cx={1500} cy={250} r={120} fill={RD} /><path d={N(34).map((i) => `M${(i * 271) % 1880} ${50 + i * 13}q50 -12 100 0t90 0`).join('')} stroke="#b9c7a6" strokeWidth={6} fill="none" strokeLinecap="round" />
  {row(800, 1920, 14, 1, 1.15, '#8fae8c', CR, 0)}{row(880, 1920, 11, 2, 0.95, '#3f7a5c', CR, 1)}
  <rect y={850} width={W} height={240} fill={IN} /><path d={N(90).map((i) => `M${mod(i * 83 - 1920 * 4 * t, 1990) - 50} ${900 + (i * 37) % 170}h${20 + (i * 13) % 50}`).join('')} stroke={CR} strokeWidth={5} strokeLinecap="round" /><path d="M0 872H1920M0 888H1920" stroke={CR} strokeWidth={5} />
  <path d="M-10 300Q480 340 960 300T1930 300" stroke={IN} strokeWidth={5} fill="none" />{N(4).map((i) => { const x = i * 640 - mod(1920 * 4 * t, 640); return <path key={i} d={`M${x} 870V290M${x - 60} 318H${x + 60}`} stroke={IN} strokeWidth={13} />; })}
  <g transform={`translate(860 ${wave(t, 10) * 2.4})`}><path d="M20 396L90 310L170 396M90 310H60M90 310H120" stroke={IN} strokeWidth={9} fill="none" strokeLinejoin="round" /><path d="M-360 830V470Q-360 400 -290 400H370Q440 400 452 470L470 740V830Z" fill={RD} stroke={IN} strokeWidth={12} strokeLinejoin="round" /><path d="M-350 640H462L470 740V800H-354Z" fill={CR} stroke={IN} strokeWidth={9} /><path d={N(30).map((i) => `M${-330 + i * 27} 664l10 50`).join('')} stroke={RD} strokeWidth={7} strokeLinecap="round" />{[-320, -190, -60, 70, 200].map((x, i) => <g key={i}><rect x={x} y={450} width={108} height={150} rx={14} fill={CR} stroke={IN} strokeWidth={9} /><path d={`M${x + 20} 560L${x + 70} 480M${x + 50} 570L${x + 90} 506`} stroke="#8fae8c" strokeWidth={8} strokeLinecap="round" /></g>)}<path d="M336 450H406Q420 450 424 470L434 600H336Z" fill={CR} stroke={IN} strokeWidth={9} /><path d="M-300 428H350" stroke={CR} strokeWidth={8} strokeDasharray="30 18" /><circle cx={440} cy={690} r={22} fill="#ffcf5a" stroke={IN} strokeWidth={8} />
    {[-230, -90, 220, 350].map((x, i) => <g key={i} transform={`translate(${x} 838) rotate(${360 * 12 * t})`}><circle r={42} fill={IN} stroke={CR} strokeWidth={7} /><path d="M-26 0H26M0 -26V26" stroke={CR} strokeWidth={8} strokeLinecap="round" /></g>)}</g>
  <Gr c={CR} o={0.9} n={260} s={4} /><Gr c={IN} o={0.25} n={500} />
</>;
};

export const Z0658TramLinocut: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
