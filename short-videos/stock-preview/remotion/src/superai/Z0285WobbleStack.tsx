// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';


const C = [['#ffd0a8', '#e8935a', '#9c5228'], ['#bfe3f2', '#6fb3d6', '#356f94'], ['#ffc2cf', '#ee7f98', '#9c3f58'], ['#cfeab8', '#86bd68', '#467a35'], ['#e2ccf5', '#a984d6', '#5f3f8f']];
/** Menara robot bertindan bergoyang seimbang, gaya plastisin. */
export const Z0285WobbleStack: React.FC = () => {
  const t = useT();
  const N = 5, ang = (i) => (2.2 + i * 1.5) * wave(t, 2, -i * 0.07) + 1.2 * wave(t, 5, i * 0.2), Ws = [330, 270, 290, 220, 180], Hs = [176, 150, 140, 140, 130];
  const nest = (i) => { if (i >= N) return null; const w = Ws[i], h = Hs[i], a = ang(i), bl = pulse(t, (0.15 + i * 0.21) % 1, 0.011) + pulse(t, (0.62 + i * 0.13) % 1, 0.011) > 0.5, op = 0.5 + 0.5 * wave(t, 3, i * 0.3), lx = 7 * wave(t, 1, i * 0.2); return <g transform={`rotate(${a})`}>
<path d={`M${-w / 2} -14Q${-w / 2 - 14} ${-h / 2} ${-w / 2 + 6} ${-h + 10}Q0 ${-h - 12} ${w / 2 - 6} ${-h + 10}Q${w / 2 + 14} ${-h / 2} ${w / 2} -14Q0 12 ${-w / 2} -14Z`} fill={`url(#c${i})`} /><path d={`M${-w / 2 + 20} ${-h * 0.55}Q${-w / 2 + 24} ${-h + 24} ${-w / 2 + 74} ${-h + 20}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
{i === 0 ? <g>{[-1, 1].map((s) => <path key={s} d={`M${s * (w / 2 - 4)} ${-h * 0.5}Q${s * (w / 2 + 70)} ${-h * 0.5 + 30} ${s * (w / 2 + 62)} ${-h * 0.5 - 50 + 16 * wave(t, 2, s * 0.25)}`} stroke={C[i][2]} strokeWidth={24} fill="none" strokeLinecap="round" />)}</g> : [-1, 1].map((s) => <g key={s} transform={`translate(${s * (w / 2 + 4)} ${-h * 0.5})`}><circle r={19} fill={C[i][2]} /><path d={`M0 0Q${s * 40} ${-6} ${s * 48} ${-44 - 20 * wave(t, 4, i * 0.2 + s * 0.2)}`} stroke={C[i][2]} strokeWidth={17} fill="none" strokeLinecap="round" /><circle cx={s * 48} cy={-48 - 20 * wave(t, 4, i * 0.2 + s * 0.2)} r={15} fill={C[(i + 2) % 5][1]} /></g>)}
{[-1, 1].map((s) => { const ex = s * w * 0.19, ey = -h * 0.58, q = w * 0.088; return bl ? <path key={s} d={`M${ex - q} ${ey}h${q * 2}`} stroke="#3b2a33" strokeWidth={9} strokeLinecap="round" /> : <g key={s}><circle cx={ex} cy={ey} r={q + 5} fill={C[i][2]} opacity={0.5} /><circle cx={ex} cy={ey} r={q} fill="#fffaf2" /><circle cx={ex + lx} cy={ey + 2} r={q * 0.52} fill="#3b2a33" /><circle cx={ex + lx + 4} cy={ey - 4} r={q * 0.18} fill="#fff" /></g>; })}
{i % 2 ? <ellipse cx={lx * 0.4} cy={-h * 0.26} rx={15 + op * 6} ry={5 + op * 12} fill="#5c2436" /> : <path d={`M-26 ${-h * 0.28}Q0 ${-h * 0.28 + 22 + op * 8} 26 ${-h * 0.28}`} stroke="#3b2a33" strokeWidth={9} fill="none" strokeLinecap="round" />}
<g transform={`translate(0 ${-h - 2})`}>{i < N - 1 ? <g><ellipse rx={52} ry={12} fill={C[i][2]} />{nest(i + 1)}</g> : <g><path d={`M0 4Q${9 * wave(t, 4)} -40 ${16 * wave(t, 4, -0.08)} -74`} stroke={C[i][2]} strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={16 * wave(t, 4, -0.08)} cy={-90} r={21} fill="url(#c0)" /></g>}</g></g>; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{C.map((c, i) => <radialGradient key={i} id={`c${i}`} cx="0.32" cy="0.22" r="0.95"><stop offset="0" stopColor={c[0]} /><stop offset="0.5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}<radialGradient id="bg" cx="0.62" cy="0.4" r="0.9"><stop offset="0" stopColor="#fdf3e4" /><stop offset="1" stopColor="#b9d9d3" /></radialGradient><radialGradient id="sd"><stop offset="0" stopColor="#2f4a48" stopOpacity="0.55" /><stop offset="1" stopColor="#2f4a48" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#bg)" /><path d="M0 900Q960 870 1920 900V1080H0Z" fill="#74aba2" /><path d="M0 900Q960 870 1920 900V922Q960 892 0 922Z" fill="#a5cfc7" /><ellipse cx={1210 + 20 * wave(t, 2)} cy={950} rx={290} ry={36} fill="url(#sd)" />
<g transform="translate(1200 926)">{[-1, 1].map((s) => <g key={s}><path d={`M${s * 90} -30V6`} stroke="#9c5228" strokeWidth={34} /><path d={`M${s * 90 - 56} 22Q${s * 90 - 54} -14 ${s * 90} -14T${s * 90 + 56} 22Z`} fill="url(#c1)" /></g>)}<g transform="translate(0 -26)">{nest(0)}</g></g>
{[[420, 890, 46, 3], [520, 912, 32, 2], [330, 920, 28, 4]].map(([x, y, q, c], i) => <g key={i}><ellipse cx={x + 6} cy={y + q * 0.9} rx={q * 1.2} ry={q * 0.22} fill="url(#sd)" /><circle cx={x} cy={y} r={q} fill={`url(#c${c})`} /></g>)}
    </svg></AbsoluteFill>
  );
};
