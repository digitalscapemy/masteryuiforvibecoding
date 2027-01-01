// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 690, Y = 540, arc = (R, a, b) => { const p = pol(X, Y, R, a), q = pol(X, Y, R, b); return `M${p[0]} ${p[1]}A${R} ${R} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} 1 ${q[0]} ${q[1]}`; }, r = mulberry32(5), SG = rg(5, (k) => { const o = []; let a = r() * TAU, e = a + TAU - 0.1; while (a < e - 0.15) { const l = 0.15 + r() * 0.9; o.push([a, Math.min(a + l, e), r()]); a += l + 0.08 + r() * 0.25; } return o; });
/** paparan bulat berlapis arka dan tanda: arka berputar pelbagai kelajuan. */
export const Z0907ArcReadout: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[X, Y, 1300]} s={[[0, '#2a1a08'], [0.45, '#120b05'], [1, '#050302']]} /><RG id="g" u={[X, Y, 470]} s={[[0, '#ffb02e', 0.35], [0.5, '#ffb02e', 0.07], [1, '#ffb02e', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={rg(28, (i) => `M0 ${i * 40}H${W}`).join('')} stroke="#ffb02e" strokeWidth={1} opacity={0.05} /><circle cx={X} cy={Y} r={470} fill="url(#g)" />
        {[150, 212, 284, 352, 424].map((R, k) => <g key={k} transform={`rotate(${t * 360 * [1, -1, 1, -1, 1][k] * (k === 0 ? 2 : 1)} ${X} ${Y})`}>{SG[k].map(([a, b, q], i) => <path key={i} d={arc(R, a, b)} stroke={q > 0.72 ? '#fff0c9' : q > 0.35 ? '#ffb02e' : '#a8651a'} strokeWidth={[9, 26, 7, 20, 10][k] * (q > 0.5 ? 1 : 0.5)} fill="none" opacity={0.55 + 0.45 * wave(t, 2, q)} />)}</g>)}
        <g transform={`rotate(${-t * 15} ${X} ${Y})`}>{rg(120, (i) => { const a = pol(X, Y, 386, i * TAU / 120), b = pol(X, Y, i % 5 ? 394 : 406, i * TAU / 120); return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#ffcf7a" strokeWidth={i % 5 ? 2 : 4} opacity={0.75} />; })}</g>
        {rg(72, (i) => { const k = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(i * 0.52 + 2 * Math.sin(TAU * t + i * TAU / 36)), 1.4), a = i * TAU / 72, p = pol(X, Y, 236, a), q = pol(X, Y, 236 + 36 * k, a); return <path key={i} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={k > 0.8 ? '#fff0c9' : '#ff8f1f'} strokeWidth={6} opacity={0.85} />; })}
        <g transform={`rotate(${t * 360} ${X} ${Y})`}>{rg(26, (i) => <path key={i} d={`M${X} ${Y}L${pol(X, Y, 340, -i * 0.03).join(' ')}L${pol(X, Y, 340, -(i + 1) * 0.03).join(' ')}Z`} fill="#ffb02e" opacity={0.2 * (1 - i / 26)} />)}<path d={`M${X} ${Y}H${X + 340}`} stroke="#fff0c9" strokeWidth={4} /></g>
        <circle cx={X} cy={Y} r={112} fill="#120b05" stroke="#ffb02e" strokeWidth={4} />{rg(3, (i) => <path key={i} d={`M${X - 62} ${Y - 34 + i * 34}h${124 * (0.45 + 0.5 * (0.5 + 0.5 * wave(t, 1 + i, i * 0.3)))}`} stroke={['#fff0c9', '#ffb02e', '#ff8f1f'][i]} strokeWidth={14} strokeLinecap="round" />)}
        {[[470, -0.9], [470, -0.35], [470, 0.25], [470, 0.8]].map(([R, a], i) => { const p = pol(X, Y, 440, a), q = pol(X, Y, 500, a), ex = 1290, w = 120 + 260 * (0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.27)); return <g key={i}><path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}H${ex}`} stroke="#a8651a" strokeWidth={3} fill="none" /><circle cx={p[0]} cy={p[1]} r={9} fill="#fff0c9" opacity={0.5 + 0.5 * wave(t, 3, i * 0.25)} /><rect x={ex} y={q[1] - 14} width={400} height={28} fill="none" stroke="#a8651a" strokeWidth={3} /><rect x={ex + 6} y={q[1] - 8} width={w} height={16} fill={i % 2 ? '#ff8f1f' : '#ffcf7a'} />{rg(5, (j) => <rect key={j} x={ex + j * 34} y={q[1] - 42} width={22} height={9} fill="#ffb02e" opacity={fr(t * 3 - j * 0.15 + i * 0.3) < 0.5 ? 0.9 : 0.2} />)}</g>; })}
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={`M${X + a * 500} ${Y + b * 430}v${b * 50}h${-a * 50}`} stroke="#ffb02e" strokeWidth={5} fill="none" />)}
      </svg>
    </AbsoluteFill>
  );
};
