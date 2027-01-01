// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const M = 17, G = [[1010, 560, 24, 1, 0], [1010 + 0, 0, 14, -1, 0], [0, 0, 18, -1, 0], [0, 0, 10, 1, 0]]; const lay = [[1060, 590, 24, 1], null, null, null];
const R0 = (n) => n * M / 2, place = (a, n, ang, s) => { const d = R0(a[2]) + R0(n) + 2; return [a[0] + d * Math.cos(ang), a[1] + d * Math.sin(ang), n, s, ang]; };
const g0 = [1150, 600, 24, 1, 0, 0], GS = (() => { const g1 = place(g0, 12, -0.75, -1), g2 = place(g0, 24, 2.8, -1), g3 = place(g1, 12, 0.5, 1), g4 = place(g2, 12, -1.9, 1); const ph = (p, q) => { const a = q[4]; return ((p[5] - a) * p[2] / q[2] + a + Math.PI + Math.PI / q[2]) * 1; }; const f = (p, q, sg) => { const a = q[4], n1 = p[2], n2 = q[2]; return a + Math.PI + Math.PI / n2 + (a - p[5]) * n1 / n2; }; g1[5] = f(g0, g1); g2[5] = f(g0, g2); g3[5] = f(g1, g3); g4[5] = f(g2, g4); return [g0, g1, g2, g3, g4]; })();
const shp = (n) => { const r = R0(n); return pl(rg(n * 6, (i) => { const a = (i / 6 - 0.5 + 1 / 12) * TAU / n, k = i % 6; return pol(0, 0, r + [-16, 2, 15, 15, 2, -16][k], (Math.floor(i / 6) + [-0.27, -0.2, -0.1, 0.1, 0.2, 0.27][k]) * TAU / n); })); };
const LCM = 26 * 1;
/** gear kaca lutsinar berkait: gear berputar tepat nisbah. */
export const Z0876ClearGears: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[1080, 500, 1250]} s={[[0, '#ffffff'], [0.45, '#eef8fb'], [1, '#bcd9e3']]} /><LG id="gl" u={[-200, -200, 200, 200]} s={[[0, '#ffffff', 0.75], [0.35, '#9fe2f0', 0.38], [0.7, '#4fb8d4', 0.42], [1, '#d9f6fc', 0.7]]} /><LG id="g2" u={[-150, -150, 150, 150]} s={[[0, '#fff', 0.8], [0.5, '#ffd0a8', 0.4], [1, '#ff9a5c', 0.5]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(4, (i) => <circle key={i} cx={1080} cy={500} r={300 + i * 150} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />)}
        {GS.map(([x, y, n, s, , ph], i) => { const rot = ph * 57.2958 + s * t * 360 * 24 / n , r = R0(n), f = i === 1 || i === 4 ? 'url(#g2)' : 'url(#gl)', e = i === 1 || i === 4 ? '#e07a3c' : '#2a93b0'; const body = `${shp(n)}${rg(n > 13 ? 6 : 4, (k) => { const m = n > 13 ? 6 : 4, p = pol(0, 0, r * 0.56, k * TAU / m), q = r * (n > 13 ? 0.17 : 0.16); return `M${p[0] + q} ${p[1]}a${q} ${q} 0 1 0 ${-2 * q} 0a${q} ${q} 0 1 0 ${2 * q} 0Z`; }).join('')}`;
          return <g key={i} transform={`translate(${x} ${y})`}><g transform={`translate(26 40) rotate(${rot})`}><path d={body} fillRule="evenodd" fill={e} opacity={0.16} /></g><g transform={`translate(7 10) rotate(${rot})`}><path d={body} fillRule="evenodd" fill={e} opacity={0.3} /></g><g transform={`rotate(${rot})`}><path d={body} fillRule="evenodd" fill="#fff" opacity={0.25} /></g><path d={`M${-r * 0.9} 0A${r * 0.9} ${r * 0.9} 0 0 1 0 ${-r * 0.9}`} stroke="#fff" strokeWidth={r * 0.07} fill="none" opacity={0.55} strokeLinecap="round" /><g transform={`rotate(${rot})`}><path d={body} fillRule="evenodd" fill={f} stroke={e} strokeWidth={3} strokeLinejoin="round" strokeOpacity={0.75} /><path d={body} fillRule="evenodd" fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" transform="scale(0.985)" opacity={0.8} /></g><circle r={r * 0.25} fill="#fff" opacity={0.6} /><circle r={r * 0.25} fill="none" stroke={e} strokeWidth={4} /><circle r={r * 0.11} fill={e} /><circle cx={-r * 0.03} cy={-r * 0.04} r={r * 0.045} fill="#fff" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
