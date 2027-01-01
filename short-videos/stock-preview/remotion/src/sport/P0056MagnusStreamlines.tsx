import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint terowong angin: garis arus potensial dengan edaran mengalir mengelilingi bola berputar, ekor gelora. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const CX = 860, CY = 500, R = 150;
/** Garis arus: aliran potensial mengelilingi silinder dengan edaran, diintegrasi dari kiri. */
const LINES = A(21, (k) => { let x = -900, y = -560 + k * 56; const p: number[][] = []; for (let i = 0; i < 420 && x < 1180; i++) { const q = x * x + y * y, a = (R * R) / q, G = 210, c2 = (x * x - y * y) / q, s2 = (2 * x * y) / q; let vx = 1 - a * c2 + (G * -y) / q * -1 * -1, vy = -a * s2 + (G * x) / q; if (x > 90 && Math.abs(y + 40) < 150) { vy += 0.1 * Math.sin(x / 50 + k); } const m = Math.hypot(vx, vy) || 1; x += (vx / m) * 6; y += (vy / m) * 6; if (Math.hypot(x, y) < R + 7) { const g = (R + 7) / Math.hypot(x, y); x *= g; y *= g; } p.push([CX + x, CY + y]); } return 'M' + p.filter((_, i) => i % 3 === 0).map((v) => v.map((z) => z.toFixed(1)).join(' ')).join('L'); });

export const P0056MagnusStreamlines: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#123a7a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" r={0.8} c={['#1f5aa8', '#123a7a', '#0b2654']} /><clipPath id="tn"><path d="M60 130H1860V870H60Z" /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />{A(49, (i) => <path key={i} d={`M${i * 40} 0V1080`} stroke="#8fc0ff" strokeWidth={i % 5 ? 0.8 : 1.8} opacity={0.2} />)}{A(28, (i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke="#8fc0ff" strokeWidth={i % 5 ? 0.8 : 1.8} opacity={0.2} />)}
        <path d="M60 60L240 130H1700L1860 60M60 940L240 870H1700L1860 940" stroke="#dbeaff" strokeWidth={6} fill="none" /><path d="M240 130V870M1700 130V870" stroke="#dbeaff" strokeWidth={3} strokeDasharray="18 12" />
        <g clipPath="url(#tn)" fill="none" strokeLinecap="round">{LINES.map((d, i) => <g key={i}><path d={d} stroke="#9fd0ff" strokeWidth={2} opacity={0.35} /><path d={d} stroke={i < 9 ? '#7ff5ff' : i > 12 ? '#ffb38a' : '#ffffff'} strokeWidth={5} strokeDasharray="46 104" strokeDashoffset={-t * 150 * (i < 9 ? 8 : i > 12 ? 4 : 6) - i * 37} /></g>)}{A(7, (i) => { const k = fr(t * 2 + i / 7), s = i % 2 ? 1 : -1, x = CX + 150 + k * 800, y = CY - 20 + s * (30 + 40 * k) + k * 60; return <path key={i} d={A(26, (j) => { const a = j * 0.5 * s + TAU * 3 * t * s, r = (4 + j * 1.5) * (0.6 + k); return `${j ? 'L' : 'M'}${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; }).join('')} stroke="#ffffff" strokeWidth={3} opacity={Math.sin(Math.PI * k) * 0.75} />; })}</g>
        <circle cx={CX} cy={CY} r={R + 4} fill="#123a7a" /><circle cx={CX} cy={CY} r={R} fill="#1c4f96" stroke="#ffffff" strokeWidth={6} /><path d={dimples(R - 4, t * TAU * 3, 0, 190)} transform={`translate(${CX} ${CY})`} fill="none" stroke="#cfe4ff" strokeWidth={2.4} />
        <path d={`M${CX - 250} ${CY}H${CX + 250}M${CX} ${CY - 250}V${CY + 250}`} stroke="#dbeaff" strokeWidth={2} strokeDasharray="26 8 5 8" opacity={0.8} />
        <g transform={`translate(${2 * CX} 0) scale(-1 1) rotate(${-t * 360} ${CX} ${CY})`}>{[0, 180].map((g) => <g key={g} transform={`rotate(${g} ${CX} ${CY})`}><path d={`M${CX + 196} ${CY}A196 196 0 0 0 ${CX + 60} ${CY - 186}`} stroke="#ffd65a" strokeWidth={9} fill="none" /><path d={`M${CX + 78} ${CY - 212}L${CX + 34} ${CY - 194}L${CX + 74} ${CY - 160}Z`} fill="#ffd65a" /></g>)}</g>
        {(() => { const l = 250 + 26 * wave(t, 2); return <g><path d={`M${CX} ${CY - 160}V${CY - l - 20}`} stroke="#7dffb0" strokeWidth={14} /><path d={`M${CX - 30} ${CY - l - 10}L${CX} ${CY - l - 66}L${CX + 30} ${CY - l - 10}Z`} fill="#7dffb0" /></g>; })()}<path d={`M${CX} ${CY + 160}V${CY + 285}`} stroke="#ff9a7a" strokeWidth={10} /><path d={`M${CX - 22} ${CY + 280}L${CX} ${CY + 326}L${CX + 22} ${CY + 280}Z`} fill="#ff9a7a" />
        <g transform="translate(1690 500)">{A(5, (i) => <g key={i} transform={`translate(70 ${-270 + i * 135}) rotate(${t * 360 * 6})`}><circle r={54} fill="none" stroke="#dbeaff" strokeWidth={4} />{[0, 120, 240].map((g) => <path key={g} d="M0 0Q34 -18 46 -4Q34 14 0 0Z" fill="#dbeaff" opacity={0.75} transform={`rotate(${g})`} />)}<circle r={8} fill="#fff" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
