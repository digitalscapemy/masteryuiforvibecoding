import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kulit berlekuk, mantel dan teras terpisah sepanjang paksi lalu bercantum; hemisfera berongga berlorek. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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

export const P0099BallCoreLayers: React.FC = () => {
  const t = useT();
  const e = ss(0.05, 0.95, 0.5 - 0.5 * Math.cos(TAU * t + 2.2)), R = 250, CX = 960, CY = 540, rot = TAU * t;
  const half = (s: number, off: number, r: number, ri: number, id: string, rim: string, inn: string, dim: boolean, key: string) => { const x = CX + s * off, w = 0.3; return <g key={key} transform={`translate(${x} ${CY})`}>{s > 0 ? <g><path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * w} ${r} 0 0 1 0 ${-r}Z`} fill={`url(#${id})`} />{dim && <g clipPath={`url(#cr)`}><path d={dimples(r, rot, 0, 280)} fill="#fff" opacity={0.5} transform="translate(4 5)" /><path d={dimples(r, rot, 0, 280)} fill="#4a5664" opacity={0.36} /></g>}<ellipse rx={r * w} ry={r} fill={rim} /><ellipse rx={ri * w} ry={ri} fill={inn} /><path d={`M${-ri * w * 0.55} ${-ri * 0.8}A${ri * w} ${ri} 0 0 0 ${-ri * w * 0.55} ${ri * 0.8}A${ri * w * 0.6} ${ri * 0.9} 0 0 1 ${-ri * w * 0.55} ${-ri * 0.8}Z`} fill="#000" opacity={0.3} /></g> : <g><path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${r * w} ${r} 0 0 0 0 ${-r}Z`} fill={`url(#${id})`} />{dim && <g clipPath="url(#cl)"><path d={dimples(r, rot, 0, 280)} fill="#fff" opacity={0.5} transform="translate(4 5)" /><path d={dimples(r, rot, 0, 280)} fill="#4a5664" opacity={0.36} /></g>}<path d={`M0 ${-r}A${r * w} ${r} 0 0 1 0 ${r}`} stroke={rim} strokeWidth={r - ri > 20 ? 9 : 6} fill="none" /></g>}</g>; };
  return (
    <AbsoluteFill style={{background: '#0c0f14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.5} r={0.7} c={['#2b3442', '#141922', '#090b10']} /><RG id="cv" u={[-70, -100, 400]} c={['#ffffff', '#e9eef2', '#9aa8b6', '#4a5664']} /><RG id="mn" u={[-50, -80, 330]} c={['#bff4ff', '#3fc4e8', '#16749c', '#0b3a54']} /><RG id="m2" u={[-50, -80, 290]} c={['#fff0a8', '#ffc22e', '#c97a12', '#6a3a0a']} /><RG id="co" cx={0.36} cy={0.32} r={0.8} c={['#ffd0c4', '#ff5a3c', '#b81f24', '#5a0c18']} /><RG id="gl" c={['#ff6a3c88', '#ff6a3c00']} /><clipPath id="cr"><path d={`M0 ${-R}A${R} ${R} 0 0 1 0 ${R}Z`} /></clipPath><clipPath id="cl"><path d={`M0 ${-R}A${R} ${R} 0 0 0 0 ${R}Z`} /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />{A(7, (i) => <ellipse key={i} cx={960} cy={900} rx={300 + i * 110} ry={30 + i * 13} fill="none" stroke="#5f7288" strokeWidth={2} opacity={0.3 - i * 0.035} />)}<ellipse cx={960} cy={900} rx={260 + 420 * e} ry={34} fill="#000" opacity={0.45} />
        <path d={`M${CX - 700 * e - 60} ${CY}H${CX + 700 * e + 60}`} stroke="#8fa6bf" strokeWidth={3} strokeDasharray="22 10 5 10" opacity={e * 0.8} />
        {half(1, 560 * e, R, R * 0.9, 'cv', '#dfe6ec', '#5f6d7c', true, 'a')}{half(1, 340 * e, R * 0.895, R * 0.8, 'mn', '#8fe6fa', '#0f5470', false, 'b')}{half(1, 160 * e, R * 0.795, R * 0.66, 'm2', '#ffdf7a', '#8a520c', false, 'c')}
        <circle cx={CX} cy={CY} r={R * 1.1} fill="url(#gl)" opacity={e} /><circle cx={CX} cy={CY} r={R * 0.65} fill="url(#co)" />{A(26, (i) => { const g = i * 2.4 + rot, y = 1 - (2 * (i + 0.5)) / 26, q = Math.sqrt(1 - y * y), z = q * Math.cos(g); return z > 0 && <circle key={i} cx={CX + q * Math.sin(g) * R * 0.63} cy={CY + y * R * 0.63} r={5 * z + 1} fill="#ffc4a8" opacity={0.35 * z} />; })}
        {half(-1, 160 * e, R * 0.795, R * 0.66, 'm2', '#ffdf7a', '', false, 'd')}{half(-1, 340 * e, R * 0.895, R * 0.8, 'mn', '#8fe6fa', '', false, 'e')}{half(-1, 560 * e, R, R * 0.9, 'cv', '#dfe6ec', '', true, 'f')}
        {[[0, -1, '#ff5a3c'], [160, 1, '#ffc22e'], [340, -1, '#3fc4e8'], [560, 1, '#e9eef2']].map(([o, s, c], i) => { const x = CX + Number(o) * e, y = CY + Number(s) * (R + 40); return <g key={i} opacity={ss(0.6, 0.95, e)}><path d={`M${x} ${CY + Number(s) * R * 0.5}V${y + Number(s) * 50}H${x + 90}`} stroke={String(c)} strokeWidth={4} fill="none" /><circle cx={x} cy={CY + Number(s) * R * 0.5} r={8} fill={String(c)} /><rect x={x + 100} y={y + Number(s) * 50 - 12} width={90 - i * 8} height={9} rx={4} fill="#dfe8f2" /><rect x={x + 100} y={y + Number(s) * 50 + 5} width={56} height={6} rx={3} fill="#8fa6bf" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
