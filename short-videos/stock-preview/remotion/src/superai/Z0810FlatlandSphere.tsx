// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const C = 760, PY = 610, K = 0.34, R = 184, hw = 620;
/** sfera menembusi satah nipis, keratannya bulatan: sfera turun naik, keratan membesar. */
export const Z0810FlatlandSphere: React.FC = () => {
  const t = useT();
  const h = -40 - 300 * Math.cos(TAU * t), cy = PY + h, hh = h / Math.cos(0.35), on = Math.abs(hh) < R, q = on ? Math.sqrt(R * R - hh * hh) : 0, P = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]].map(([x, z]) => [C + x * 0.87 + z * 0.5, PY + (-x * 0.5 + z * 0.87) * K]);
  const g = (a, b) => [C + a * 0.87 + b * 0.5, PY + (-a * 0.5 + b * 0.87) * K], ball = <><circle cx={C} cy={cy} r={R} fill="url(#s)" /><ellipse cx={C - 74} cy={cy - 92} rx={54} ry={34} fill="#fff" opacity={0.55} transform={`rotate(-35 ${C - 74} ${cy - 92})`} /></>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#fbfbfd'], [1, '#dde1ea']]} /><RG id="s" c={[0.36, 0.3, 0.78]} s={[[0, '#ff9a86'], [0.45, '#e8372e'], [1, '#7d0f1c']]} /><LG id="pl" u={[200, 300, 1300, 900]} s={[[0, '#ffffff', 0.92], [1, '#c9d6ee', 0.82]]} /><RG id="g" s={[[0, '#ff5a3c', 0], [0.7, '#ff5a3c', 0.3], [1, '#ff5a3c', 0]]} /><clipPath id="up">{on ? <><rect width={W} height={Math.max(0, PY)} /><ellipse cx={C} cy={PY} rx={q} ry={q * K} /></> : hh < 0 ? <rect width={W} height={H} /> : <rect width={0} height={0} />}</clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={C} cy={1010} rx={420} ry={44} fill="#6b7590" opacity={0.18} />
        {ball}
        <path d={pl(P.map((p) => [p[0], p[1] + 16]))} fill="#8fa0c4" opacity={0.75} /><path d={pl(P)} fill="url(#pl)" stroke="#fff" strokeWidth={4} />
        {rg(15, (i) => { const a = (i - 7) * 82; return <path key={i} d={`M${g(a, -hw).join(' ')}L${g(a, hw).join(' ')}M${g(-hw, a).join(' ')}L${g(hw, a).join(' ')}`} stroke="#7f93c0" strokeWidth={2} opacity={0.4} />; })}
        <ellipse cx={C} cy={PY} rx={R * 0.9} ry={R * 0.9 * K} fill="#26324f" opacity={hh < -R ? 0.16 * (1 - (-hh - R) / 260) : 0} />
        {on && <><ellipse cx={C} cy={PY} rx={q + 60} ry={(q + 60) * K} fill="url(#g)" /><ellipse cx={C} cy={PY} rx={q} ry={q * K} fill="#ff6a4a" opacity={0.9} /></>}
        <g clipPath="url(#up)">{ball}</g>
        {on && <path d={`M${C - q} ${PY}A${q} ${q * K} 0 0 0 ${C + q} ${PY}`} fill="none" stroke="#fff" strokeWidth={9} />}{on && <path d={`M${C - q} ${PY}A${q} ${q * K} 0 0 0 ${C + q} ${PY}`} fill="none" stroke="#ff6a4a" strokeWidth={4} />}
        {(() => { const X = 1560, Y = 250; return <g opacity={0.95}><path d={`M${X - 130} ${Y}H${X + 130}M${X} ${Y - 130}V${Y + 130}`} stroke="#b4bfd6" strokeWidth={2} /><circle cx={X} cy={Y} r={R * 0.5} fill="none" stroke="#b4bfd6" strokeWidth={2} strokeDasharray="6 8" />{on && <circle cx={X} cy={Y} r={q * 0.5} fill="#ff6a4a" fillOpacity={0.18} stroke="#e8372e" strokeWidth={6} />}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
