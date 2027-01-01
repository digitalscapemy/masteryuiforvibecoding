import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Bayang tiang menyapu green seperti jam suria; suhu warna cahaya berubah dari pagi ke senja dan kembali. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const CX = 1180, CY = 560;
const mixc = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;

export const P0041LongShadowPin: React.FC = () => {
  const t = useT();
  const a = TAU * t, warm = 0.5 + 0.5 * Math.cos(a), L = 250 + 190 * warm, sx = CX + Math.cos(a) * L, sy = CY + Math.sin(a) * L * 0.86, bg = mixc([104, 190, 104], [214, 168, 86], warm * 0.75), gr = mixc([168, 232, 130], [250, 214, 128], warm * 0.75), rim = mixc([70, 158, 88], [168, 120, 70], warm * 0.75), sh = mixc([22, 92, 62], [96, 58, 52], warm * 0.7), nx = -Math.sin(a), ny = Math.cos(a);
  const fx = CX + Math.cos(a) * L * 0.72, fy = CY + Math.sin(a) * L * 0.62;
  return (
    <AbsoluteFill style={{background: '#6fbf6a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="lg" u={[CX - Math.cos(a) * 900, CY - Math.sin(a) * 700, 1500]} c={['#fff8d8aa', '#fff8d800']} /></defs><rect width={W} height={H} fill={bg} />
        {A(16, (i) => <rect key={i} x={i * 130 - 60} y={-200} width={65} height={1500} transform={`rotate(-14 960 540)`} fill="#fff" opacity={0.05} />)}<rect width={W} height={H} fill="url(#lg)" />
        <path d={blob(5, CX, CY, 560, 470, 12, 0.14)} fill={rim} /><path d={blob(5, CX, CY, 520, 432, 12, 0.14)} fill={gr} />{A(6, (i) => <path key={i} d={blob(5, CX, CY, 520 - i * 70, 432 - i * 58, 12, 0.14)} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.22} />)}
        {A(12, (i) => { const g = (i / 12) * TAU, hit = pulse(t, i / 12, 0.045), r = 408, x = CX + Math.cos(g) * r, y = CY + Math.sin(g) * r * 0.84; return <g key={i}><ellipse cx={x + Math.cos(a) * (14 + warm * 16)} cy={y + Math.sin(a) * (14 + warm * 16)} rx={i % 3 ? 15 : 24} ry={i % 3 ? 14 : 22} fill={sh} opacity={0.5} /><circle cx={x} cy={y} r={(i % 3 ? 15 : 24) * (1 + 0.25 * hit)} fill={i % 3 ? '#ffffff' : '#ff6b4a'} /><circle cx={x - 4} cy={y - 5} r={i % 3 ? 5 : 8} fill="#fff" opacity={0.7} />{hit > 0.05 && <circle cx={x} cy={y} r={30 + (1 - hit) * 40} fill="none" stroke="#fff" strokeWidth={5} opacity={hit * 0.8} />}</g>; })}
        <path d={`M${CX + nx * 9} ${CY + ny * 9}L${sx + nx * 7} ${sy + ny * 7}L${sx - nx * 7} ${sy - ny * 7}L${CX - nx * 9} ${CY - ny * 9}Z`} fill={sh} opacity={0.55} /><path d={`M${sx} ${sy}L${fx} ${fy}L${(sx + fx) / 2 + nx * 130} ${(sy + fy) / 2 + ny * 130 + 6 * wave(t, 3)}Z`} fill={sh} opacity={0.55} />
        {A(16, (i) => { const g = a - i * 0.035; return <circle key={i} cx={CX + Math.cos(g) * 480} cy={CY + Math.sin(g) * 404} r={9 - i * 0.5} fill="#fff6cf" opacity={0.8 - i * 0.05} />; })}
        <circle cx={CX} cy={CY} r={38} fill={rim} /><circle cx={CX} cy={CY} r={31} fill="#12302a" /><path d={`M${CX} ${CY}L${CX - 30} ${CY - 76}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d={`M${CX - 30} ${CY - 76}Q${CX + 40} ${CY - 110 + 9 * wave(t, 3)} ${CX + 104} ${CY - 74 + 8 * wave(t, 3, 0.2)}Q${CX + 50} ${CY - 46 + 9 * wave(t, 3, 0.1)} ${CX - 16} ${CY - 34}Z`} fill="#ff4f3a" /><circle cx={CX - 30} cy={CY - 78} r={10} fill="#ffe08a" />
      </svg>
    </AbsoluteFill>
  );
};
