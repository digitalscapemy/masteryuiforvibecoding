import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** robot penggelek mengecat pelangi pada dinding | gulung, warna tumbuh */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const RC = ['#f2594b', '#f7a13c', '#fbd14b', '#58b979', '#3f9fe0', '#7d6be0'];
const S0: React.FC = () => {
  const t = (useT() + 0.62) % 1;
const CX = 1260, CY = 860, k = trap(t, 0.04, 0.6, 0.6, 0.6) * 0 + ss(0.04, 0.6, t), er = ss(0.72, 0.97, t), R0 = 610, a = t < 0.66 ? Math.PI * k : Math.PI * (1 - ss(0.72, 0.97, t)), px = (r: number, q: number) => [CX - Math.cos(q) * r, CY - Math.sin(q) * r], rm = R0 - 150, H1 = px(rm, a), vis = t < 0.72 ? [0, Math.PI * k] : [0, Math.PI * (1 - er)];
return <>
  <rect width={W} height={H} fill="#f6e9d5" />{N(12).flatMap((j) => N(14).map((i) => <rect key={`${i}${j}`} x={i * 150 + (j % 2) * 75 - 60} y={j * 76 + 8} width={138} height={64} rx={6} fill="#efdfc6" />))}
  <path d={`M0 880H1920V1100H0Z`} fill="#8a93a3" /><rect y={866} width={W} height={26} fill="#c9ced8" />
  <g>{RC.map((c, i) => { const r = R0 - i * 50 - 25, p = px(r, vis[0]), q = px(r, vis[1]); return vis[1] > 0.005 ? <g key={i}><path d={`M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`} stroke={c} strokeWidth={51} fill="none" /><path d={`M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`} stroke={sh(c, 0.3)} strokeWidth={5} fill="none" strokeDasharray="90 46 30 60" opacity={0.7} /></g> : null; })}</g>{RC.map((c, i) => { const g = ss(0.3, 0.6, t) * (1 - er), x = px(R0 - i * 50 - 25, 0.25 + i * 0.13); return <path key={i} d={`M${x[0] - 6} ${x[1] + 14}v${46 * g}a6 7 0 0 0 12 0v${-46 * g}Z`} fill={c} opacity={g > 0.05 ? 1 : 0} />; })}
  {(() => { const bx = CX + 20 * wave(t, 1), by = 870, an = Math.atan2(H1[1] - (by - 190), H1[0] - bx), L = Math.hypot(H1[0] - bx, H1[1] - (by - 190)), dg = an * 180 / Math.PI; return <g><path d={`M${bx} ${by - 190}L${bx + Math.cos(an) * L * 0.55} ${by - 190 + Math.sin(an) * L * 0.55}`} stroke="#4f5f78" strokeWidth={34} strokeLinecap="round" /><path d={`M${bx + Math.cos(an) * L * 0.4} ${by - 190 + Math.sin(an) * L * 0.4}L${H1[0] - Math.cos(an) * 6} ${H1[1] - Math.sin(an) * 6}`} stroke="#c3ccd9" strokeWidth={18} /><g transform={`translate(${H1[0]} ${H1[1]}) rotate(${dg})`}><rect x={-166} y={-30} width={332} height={60} rx={22} fill="#fff" stroke="#c3ccd9" strokeWidth={6} />{RC.map((c, i) => <rect key={i} x={110 - i * 50} y={-27} width={50} height={54} fill={c} />)}<path d={`M-150 ${-20 + 40 * mod(t * 14)}H150`} stroke="#fff" strokeWidth={5} opacity={0.5} /></g>
    <Sd x={bx} y={by + 84} rx={250} ry={24} o={0.5} /><rect x={bx - 150} y={by - 250} width={300} height={240} rx={70} fill="#f2f5fa" /><rect x={bx - 150} y={by - 250} width={90} height={240} rx={50} fill="#fff" /><rect x={bx - 110} y={by - 206} width={220} height={110} rx={50} fill="#2b3a52" />{[-44, 44].map((x, i) => <ellipse key={i} cx={bx + x + 12 * Math.cos(an)} cy={by - 152 + 12 * Math.sin(an)} rx={15} ry={19 * (1 - 0.9 * pulse(mod(t * 3), 0.5, 0.03))} fill="#7df0ff" />)}<path d={`M${bx - 20} ${by - 120}q20 14 40 0`} stroke="#7df0ff" strokeWidth={6} fill="none" strokeLinecap="round" /><rect x={bx - 170} y={by - 24} width={340} height={70} rx={30} fill="#4f5f78" />{[-110, 0, 110].map((x) => <g key={x} transform={`translate(${bx + x} ${by + 44}) rotate(${(bx - CX) * 2.2})`}><circle r={40} fill="#26303f" /><circle r={17} fill="#f7a13c" /><path d="M0 -17V17" stroke="#26303f" strokeWidth={5} /></g>)}</g>; })()}
  {[[330, '#f2594b'], [430, '#3f9fe0'], [525, '#fbd14b']].map(([x, c], i) => <g key={i} transform={`translate(${x} ${940 + i * 14})`}><ellipse cy={6} rx={56} ry={9} fill="#2b3240" opacity={0.3} /><rect x={-42} y={-90} width={84} height={94} rx={6} fill="#dfe5ee" /><rect x={-42} y={-60} width={84} height={34} fill={c as string} /><ellipse cy={-90} rx={42} ry={10} fill={c as string} /><path d={`M${-30} -90v28a6 7 0 0 0 12 0v-26Z`} fill={c as string} /></g>)}
</>;
};

export const Z0739RainbowRoller: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
