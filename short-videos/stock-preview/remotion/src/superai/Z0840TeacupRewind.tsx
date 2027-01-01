// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const r = mulberry32(19), CX = 620, CY = 520, SEED = rg(17, (i) => [CX + (r() - 0.42) * 620, CY + (r() - 0.5) * 420]);
const CELL = SEED.map((s, i) => { let P = [[CX - 420, CY - 330], [CX + 500, CY - 330], [CX + 500, CY + 330], [CX - 420, CY + 330]]; SEED.forEach((q, j) => { if (i === j) return; const mx = (s[0] + q[0]) / 2, my = (s[1] + q[1]) / 2, nx = q[0] - s[0], ny = q[1] - s[1], f = (p) => (p[0] - mx) * nx + (p[1] - my) * ny, O = []; P.forEach((a, k) => { const b = P[(k + 1) % P.length], u = f(a), v = f(b); if (u <= 0) O.push(a); if (u * v < 0) { const e = u / (u - v); O.push([a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]); } }); P = O; }); const a = Math.atan2(s[1] - CY + 30, s[0] - CX), d = 130 + r() * 210; return {P, s, dx: d * Math.cos(a) * 1.25, dy: d * Math.sin(a) * 0.9 - 60, rt: (r() - 0.5) * 200, ph: r()}; });
const Cup = () => <g><path d={`M${CX + 205} ${CY - 90}q150-20 130 92q-20 100-176 96`} fill="none" stroke="url(#c)" strokeWidth={34} /><path d={`M${CX - 240} ${CY - 150}H${CX + 240}Q${CX + 232} ${CY + 130} ${CX + 92} ${CY + 196}H${CX - 92}Q${CX - 232} ${CY + 130} ${CX - 240} ${CY - 150}Z`} fill="url(#c)" /><path d={`M${CX - 104} ${CY + 190}H${CX + 104}L${CX + 116} ${CY + 222}H${CX - 116}Z`} fill="#d5dfee" /><ellipse cx={CX} cy={CY - 150} rx={240} ry={50} fill="#eef3fb" /><ellipse cx={CX} cy={CY - 146} rx={218} ry={40} fill="#a5551f" /><ellipse cx={CX - 40} cy={CY - 152} rx={130} ry={20} fill="#c97a36" /><path d={`M${CX - 237} ${CY - 112}Q${CX} ${CY - 56} ${CX + 237} ${CY - 112}`} stroke="#2452a8" strokeWidth={9} fill="none" />{[-130, 0, 130].map((x, i) => <g key={x} transform={`translate(${CX + x} ${CY + 24 - Math.abs(x) * 0.08}) scale(${x ? 0.85 : 1.1})`} fill="#2452a8">{[0, 1, 2, 3, 4, 5].map((k) => <ellipse key={k} cy={-27} rx={12} ry={22} transform={`rotate(${k * 60})`} opacity={k % 2 ? 0.75 : 1} />)}<circle r={9} fill="#f2c14e" /><path d="M0 44q-34 8-44 42q36 0 44-42q8 42 44 42q-10-34-44-42" /></g>)}<path d={`M${CX - 206} ${CY - 90}Q${CX - 200} ${CY + 70} ${CX - 110} ${CY + 150}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.6} fill="none" /></g>;
/** cawan teh pecah bercantum semula: serpihan berkumpul lalu berderai. */
export const Z0840TeacupRewind: React.FC = () => {
  const t = useT();
  const o = 0.5 + 0.5 * Math.cos(TAU * (t + 0.15)), e = ss(0.12, 1, o), st = 1 - ss(0, 0.08, e);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#efe7da'], [1, '#dccdb6']]} /><LG id="c" h s={[[0, '#dfe8f5'], [0.35, '#fff'], [1, '#b6c5dd']]} /><LG id="tb" s={[[0, '#cdb690'], [1, '#b2976b']]} />{CELL.map((s, i) => <clipPath key={i} id={`k${i}`}><path d={pl(s.P)} /></clipPath>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M1200 0h420v640h-420Z" fill="#fff" opacity={0.22} /><path d="M1390 0h16v640h-16ZM1200 310h420v14h-420Z" fill="#dccdb6" opacity={0.6} />
        <rect y={800} width={W} height={280} fill="url(#tb)" />{rg(24, (i) => <path key={i} d={`M0 ${808 + i * 12}H${W}`} stroke="#8d7449" strokeWidth={1.5} opacity={0.16} />)}{rg(80, (i) => <path key={i} d={`M${i * 25} 800V1080`} stroke="#fff" strokeWidth={1.5} opacity={0.1} />)}
        <ellipse cx={CX + 40} cy={872} rx={390} ry={40} fill="#5a4320" opacity={0.3} /><ellipse cx={CX} cy={848} rx={350} ry={46} fill="#b6c5dd" /><ellipse cx={CX} cy={838} rx={350} ry={46} fill="#f6f9fe" /><ellipse cx={CX} cy={838} rx={310} ry={37} fill="none" stroke="#2452a8" strokeWidth={7} /><ellipse cx={CX} cy={840} rx={150} ry={17} fill="#d5dfee" />
        <ellipse cx={CX} cy={842} rx={120} ry={13} fill="#5a6d92" opacity={0.5 * (1 - e)} />
        <g transform={`translate(0 ${lp(96, 20, e)})`}>{CELL.map((s, i) => { const w = e * (0.94 + 0.06 * wave(t, 2, s.ph)); return <g key={i} transform={`translate(${s.dx * w} ${s.dy * w}) rotate(${s.rt * w} ${s.s[0]} ${s.s[1]})`}>{e > 0.02 && <g clipPath={`url(#k${i})`} transform="translate(5 7)"><g style={{filter: 'brightness(0.68)'}}><Cup /></g></g>}<g clipPath={`url(#k${i})`}><Cup /></g></g>; })}{st > 0 && <g opacity={st}><Cup /></g>}</g>
        {rg(20, (i) => { const a = -Math.PI * (0.1 + 0.8 * hs(i, 1)), d = (180 + 260 * hs(i, 2)) * e, x = CX + d * 1.2 * Math.cos(a), y = CY - 80 + d * Math.sin(a) * 0.9, R = (7 + 15 * hs(i, 3)) * ss(0.03, 0.3, e); return <g key={i}><ellipse cx={x} cy={y} rx={R} ry={R * (1 + 0.15 * wave(t, 3, hs(i, 4)))} fill="#b5642a" /><circle cx={x - R * 0.3} cy={y - R * 0.35} r={R * 0.28} fill="#ffe0b8" /></g>; })}
        {rg(3, (i) => <path key={i} d={`M${CX - 70 + i * 70} ${CY - 130}q${20 * wave(t, 2, i * 0.3)}-60 0-110t0-90`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.5 * st} />)}
      </svg>
    </AbsoluteFill>
  );
};
