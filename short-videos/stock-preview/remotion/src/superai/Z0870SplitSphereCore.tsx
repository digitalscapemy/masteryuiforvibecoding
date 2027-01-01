// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const X = 1180, Y = 530, R = 270, K = 0.34;
/** sfera terbelah dua mendedahkan teras: dua hemisfera membuka, gelang dalaman. */
export const Z0870SplitSphereCore: React.FC = () => {
  const t = useT();
  const o = ss(0.03, 0.97, 0.5 - 0.5 * Math.cos(TAU * (t + 0.08))), d = 330 * o, sp = (k) => X + k * d, Gy = (x, r0, a, n, f) => rg(n, (i) => { const b = i * TAU / n + a; return <rect key={i} x={-7} y={-r0 - 13} width={14} height={18} rx={3} fill={f} transform={`translate(${x} ${Y}) scale(${K} 1) rotate(${b * 57.3})`} />; });
  const Ring = ({x, r1, r0, c, e, th = 16, n = 0, a = 0}) => <g><ellipse cx={x + th} cy={Y} rx={r1 * K} ry={r1} fill={e} /><rect x={x} y={Y - r1} width={th} height={2 * r1} fill={e} />{n > 0 && Gy(x, r1, a, n, c)}<path d={`M${x - r1 * K} ${Y}a${r1 * K} ${r1} 0 1 0 ${2 * r1 * K} 0a${r1 * K} ${r1} 0 1 0 ${-2 * r1 * K} 0ZM${x - r0 * K} ${Y}a${r0 * K} ${r0} 0 1 1 ${2 * r0 * K} 0a${r0 * K} ${r0} 0 1 1 ${-2 * r0 * K} 0Z`} fill={c} />{rg(8, (i) => { const p = pol(0, 0, (r1 + r0) / 2, i * TAU / 8 + a); return <ellipse key={i} cx={x + p[0] * K} cy={Y + p[1]} rx={5 * K + 1} ry={5} fill="#fff" opacity={0.85} />; })}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fbf5ea'], [1, '#e7dbc8']]} /><RG id="hl" u={[X - 90 - d, Y - 110, 420]} s={[[0, '#ffffff'], [0.55, '#ece8e1'], [1, '#a59d92']]} /><RG id="hr" u={[X + 60 + d, Y - 120, 420]} s={[[0, '#ffffff'], [0.55, '#efebe4'], [1, '#a59d92']]} /><RG id="co" s={[[0, '#fffbe6'], [0.3, '#ffd06b'], [0.65, '#ff8a2c', 0.45], [1, '#ff8a2c', 0]]} /><RG id="in" s={[[0, '#ffb45c'], [0.6, '#8d4a1e'], [1, '#4a2a18']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={X + 10} cy={930} rx={R * 0.9 + d} ry={34} fill="#8d7a5e" opacity={0.28} /><path d={`M${X - 620} ${Y}H${X + 620}`} stroke="#c9b79c" strokeWidth={3} strokeDasharray="16 10 4 10" opacity={o} />
        {/* hemisfera kiri, muka dalam kelihatan */}<path d={`M${sp(-1)} ${Y - R}A${R} ${R} 0 0 0 ${sp(-1)} ${Y + R}Z`} fill="url(#hl)" />{[0.5, 0.8].map((k) => <path key={k} d={`M${sp(-1) - R * Math.cos(Math.asin(k)) * 0.97} ${Y - R * k}Q${sp(-1) - R * 0.5} ${Y - R * k + 14} ${sp(-1)} ${Y - R * k}`} stroke="#c9c1b4" strokeWidth={3} fill="none" opacity={0} />)}<path d={`M${sp(-1) - R * 0.55} ${Y - R * 0.835}A${R * 0.62} ${R} 0 0 0 ${sp(-1) - R * 0.55} ${Y + R * 0.835}`} stroke="#b8afa2" strokeWidth={4} fill="none" /><ellipse cx={sp(-1)} cy={Y} rx={R * K} ry={R} fill="#fff" /><ellipse cx={sp(-1)} cy={Y} rx={R * K * 0.93} ry={R * 0.93} fill="#d9d1c4" /><ellipse cx={sp(-1)} cy={Y} rx={R * K * 0.86} ry={R * 0.86} fill="url(#in)" />{rg(4, (i) => <ellipse key={i} cx={sp(-1)} cy={Y} rx={R * K * (0.72 - i * 0.15)} ry={R * (0.72 - i * 0.15)} fill="none" stroke="#ffcf9a" strokeWidth={4} opacity={0.5 + 0.4 * wave(t, 2, -i * 0.2)} />)}
        <Ring x={sp(-0.66)} r1={212} r0={150} c="#ef7a26" e="#a84a12" n={28} a={t * TAU} /><Ring x={sp(-0.36)} r1={166} r0={112} c="#f5efe5" e="#a89c8a" a={-t * TAU} />
        <circle cx={X} cy={Y} r={lp(60, 320, o)} fill="url(#co)" opacity={0.85 + 0.15 * wave(t, 4)} /><circle cx={X} cy={Y} r={74} fill="#ffb347" /><circle cx={X} cy={Y} r={74} fill="url(#co)" /><circle cx={X - 20} cy={Y - 24} r={22} fill="#fff" opacity={0.8} />{rg(3, (i) => <ellipse key={i} cx={X} cy={Y} rx={96} ry={30} fill="none" stroke="#fff" strokeWidth={4} opacity={0.9} transform={`rotate(${i * 60 + t * 360} ${X} ${Y})`} />)}
        <Ring x={sp(0.34)} r1={166} r0={112} c="#f5efe5" e="#a89c8a" a={t * TAU} /><Ring x={sp(0.62)} r1={212} r0={150} c="#ef7a26" e="#a84a12" n={28} a={-t * TAU} />
        {/* hemisfera kanan, luar kelihatan */}<path d={`M${sp(1)} ${Y - R}A${R * K} ${R} 0 0 0 ${sp(1)} ${Y + R}A${R} ${R} 0 0 0 ${sp(1)} ${Y - R}Z`} fill="url(#hr)" /><path d={`M${sp(1)} ${Y - R}A${R * K} ${R} 0 0 0 ${sp(1)} ${Y + R}`} fill="none" stroke="#fff" strokeWidth={7} /><path d={`M${sp(1) + R * 0.3} ${Y - R * 0.95}A${R * 0.2} ${R * 0.95} 0 0 0 ${sp(1) + R * 0.3} ${Y + R * 0.95}`} stroke="#c2b9ac" strokeWidth={4} fill="none" /><circle cx={sp(1) + R * 0.5} cy={Y} r={17} fill="#ef7a26" /><circle cx={sp(1) + R * 0.5} cy={Y} r={28} fill="none" stroke="#c2b9ac" strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
