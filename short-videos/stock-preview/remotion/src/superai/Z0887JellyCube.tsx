// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const O = [1260, 620], I = (x, y, z) => [O[0] + (x - y) * 0.7, O[1] + 50 + (x + y) * 0.404 - z * 0.81], S = 290, JL = [[-120, -60, 300, 1.05, 0, '#ff8fd0'], [110, -130, 190, 0.8, 0.3, '#8fd8ff'], [30, 110, 330, 0.9, 0.55, '#ffc08f'], [-150, 130, 160, 0.66, 0.75, '#c79aff'], [160, 90, 120, 0.6, 0.15, '#ff8fd0']].sort((a, b) => a[0] + a[1] - b[0] - b[1]);
/** akuarium kubus dengan obor-obor cahaya: obor-obor berdenyut dalam kubus. */
export const Z0887JellyCube: React.FC = () => {
  const t = useT();
  const P = (q) => pl(q.map((v) => I(...v))), Z = 560;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#2a2470'], [1, '#120f3c']]} /><LG id="wl" s={[[0, '#6f8cff', 0.26], [1, '#2f48c8', 0.5]]} /><LG id="wr" s={[[0, '#8fa4ff', 0.2], [1, '#263aa8', 0.5]]} /><RG id="g" u={[O[0], O[1] - 200, 720]} s={[[0, '#a07aff', 0.55], [1, '#a07aff', 0]]} />{JL.map((j, i) => <RG key={i} id={`j${i}`} c={[0.5, 0.75, 0.75]} s={[[0, '#fff', 0.9], [0.5, j[5], 0.75], [1, j[5], 0.45]]} />)}{JL.map((j, i) => <RG key={`h${i}`} id={`h${i}`} s={[[0, j[5], 0.6], [1, j[5], 0]]} />)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(50, (i) => <circle key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * H} r={1 + 2.5 * hs(i, 3)} fill="#b9b3ff" opacity={0.25 + 0.3 * wave(t, 1 + (i % 3), hs(i, 4))} />)}
        <path d={P([[-430, -430, -150], [430, -430, -150], [430, 430, -150], [-430, 430, -150]])} fill="#06041c" opacity={0.5} transform="translate(0 60)" />
        <path d={P([[-400, 400, -40], [400, 400, -40], [400, 400, -110], [-400, 400, -110]])} fill="#3b2f8c" /><path d={P([[400, -400, -40], [400, 400, -40], [400, 400, -110], [400, -400, -110]])} fill="#2a2170" /><path d={P([[-400, -400, -40], [400, -400, -40], [400, 400, -40], [-400, 400, -40]])} fill="#5546b0" /><path d={P([[-360, -360, -40], [360, -360, -40], [360, 360, -40], [-360, 360, -40]])} fill="none" stroke="#8d7ff0" strokeWidth={4} strokeDasharray="26 18" strokeDashoffset={-t * 440} />
        <rect width={W} height={H} fill="url(#g)" />
        <path d={P([[-S, -S, 0], [S, -S, 0], [S, S, 0], [-S, S, 0]])} fill="#e9b98a" /><path d={P([[-S, -S, 0], [S, -S, 0], [S, S, 0], [-S, S, 0]])} fill="#3a3aa8" opacity={0.5} /><path d={P([[-S, -S, 0], [S, -S, 0], [S, -S, Z], [-S, -S, Z]])} fill="#3550d0" opacity={0.45} /><path d={P([[-S, -S, 0], [-S, S, 0], [-S, S, Z], [-S, -S, Z]])} fill="#4a66e8" opacity={0.4} />
        {[[-200, -180], [180, -200], [-60, 190], [210, 160]].map(([x, y], i) => <g key={i}>{rg(4, (j) => { const b = I(x + j * 16, y, 0), sw = 14 * wave(t, 2, i * 0.3 + j * 0.1); return <path key={j} d={`M${b[0]} ${b[1]}q${sw - 14}-50 ${sw} -${80 + j * 18}`} stroke={['#4fd0b0', '#ff7fae', '#8f7bff', '#4fd0b0'][i]} strokeWidth={11} strokeLinecap="round" fill="none" />; })}</g>)}
        {JL.map(([x, y, z, s, p], i) => { const pu = wave(t, 3, p), zz = z + 46 * wave(t, 1, p), a = I(x + 30 * wave(t, 1, p + 0.3), y, zz), w = 74 * (1 - 0.13 * pu), h = 66 * (1 + 0.15 * pu), f = I(x, y, 0), c = JL[i][5]; return <g key={i}><ellipse cx={f[0]} cy={f[1]} rx={60 * s} ry={28 * s} fill={c} opacity={0.3} /><g transform={`translate(${a[0]} ${a[1]}) scale(${s * 0.85})`}><circle r={165} fill={`url(#h${i})`} opacity={0.75 + 0.25 * pu} />{rg(7, (k) => { const q = (k - 3) * 17 * (1 - 0.13 * pu), sw = (n) => 15 * wave(t, 3, p - n * 0.16 + k * 0.03); return <path key={k} d={`M${q} 6C${q + sw(1)} 50 ${q * 0.8 + sw(2)} 90 ${q * 0.9 + sw(3)} ${130 + (k % 3) * 26}`} stroke={c} strokeWidth={k % 2 ? 4 : 8} strokeLinecap="round" fill="none" opacity={0.75} />; })}<path d={`M${-w} 8C${-w} ${-h * 1.35} ${w} ${-h * 1.35} ${w} 8Q${w * 0.66} 22 ${w * 0.5} 8T0 8T${-w * 0.5} 8T${-w} 8Z`} fill={`url(#j${i})`} stroke="#fff" strokeWidth={2.5} strokeOpacity={0.7} /><ellipse cx={-w * 0.35} cy={-h * 0.55} rx={w * 0.2} ry={h * 0.13} fill="#fff" opacity={0.8} transform={`rotate(-30 ${-w * 0.35} ${-h * 0.55})`} /></g></g>; })}
        {rg(20, (i) => { const k = fr(t * 2 + hs(i, 11)), a = I((hs(i, 12) - 0.5) * 500, (hs(i, 13) - 0.5) * 500, k * 530); return <circle key={i} cx={a[0]} cy={a[1]} r={3 + 6 * hs(i, 14)} fill="#fff" fillOpacity={0.3} stroke="#fff" strokeWidth={2} opacity={Math.sin(Math.PI * k) * 0.8} />; })}
        <path d={P([[-S, -S, Z - 20], [S, -S, Z - 20], [S, S, Z - 20], [-S, S, Z - 20]])} fill="#bcd0ff" opacity={0.3 + 0.05 * wave(t, 2)} /><path d={P([[-S, S, 0], [S, S, 0], [S, S, Z], [-S, S, Z]])} fill="url(#wl)" /><path d={P([[S, -S, 0], [S, S, 0], [S, S, Z], [S, -S, Z]])} fill="url(#wr)" /><path d={P([[-S, S, Z], [S, S, Z], [S, -S, Z], [-S, -S, Z]])} fill="none" stroke="#e6ecff" strokeWidth={6} strokeLinejoin="round" /><path d={pl([I(-S, S, Z), I(-S, S, 0), I(S, S, 0), I(S, -S, 0), I(S, -S, Z)], 0) + pl([I(S, S, 0), I(S, S, Z)], 0)} stroke="#e6ecff" strokeWidth={6} fill="none" strokeLinejoin="round" /><path d={P([[-S + 60, S, Z - 60], [-S + 150, S, Z - 60], [-S + 60, S, Z - 320]])} fill="#fff" opacity={0.2} />
      </svg>
    </AbsoluteFill>
  );
};
