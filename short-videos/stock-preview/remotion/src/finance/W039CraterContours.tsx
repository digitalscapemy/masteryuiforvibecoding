import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta topografi: kawah pasaran; gelang kontur mengalir ke dasar yang menyala jingga, grid dan penanda peta di sekeliling. */
const CX = 690, CY = 560, N = 26, M = 96;
const ring = (R: number) => { const p: string[] = [], k = Math.min(1, R / 240); for (let i = 0; i < M; i++) { const a = (i / M) * TAU, q = R * (1 + k * (0.13 * Math.sin(2 * a + 0.6 + R / 420) + 0.07 * Math.sin(3 * a + 2 - R / 300) + 0.035 * Math.sin(7 * a + R / 130) + 0.02 * Math.sin(11 * a - R / 90))); p.push(`${(CX + q * 1.16 * Math.cos(a)).toFixed(1)} ${(CY + q * 0.92 * Math.sin(a)).toFixed(1)}`); } return 'M' + p.join('L') + 'Z'; };
const r = mulberry32(390), TX = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, k: Math.floor(r() * 3), s: 0.6 + r() * 0.6})).filter((q) => Math.hypot(q.x - CX, q.y - CY) > 560);
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
export const W039CraterContours: React.FC = () => {
  const t = useT(), f = (t * 6) % 1;
  const rg = Array.from({length: N}, (_, i) => { const u = (i + 1 - f) / N, R = 14 + 1240 * u ** 1.45; return {R, u, id: i + 1 + Math.floor(t * 6 + 1e-9)}; }).reverse();
  return (
    <AbsoluteFill style={{background: '#1d4a3c'}}>
      <svg width={W} height={H}>
        <defs><radialGradient id="w39g"><stop offset="0" stopColor="#ffb347" stopOpacity=".95" /><stop offset=".3" stopColor="#ff7a2e" stopOpacity=".5" /><stop offset="1" stopColor="#ff7a2e" stopOpacity="0" /></radialGradient><linearGradient id="w39v" x1="0" x2="1"><stop offset=".6" stopColor="#123329" stopOpacity="0" /><stop offset="1" stopColor="#123329" stopOpacity=".7" /></linearGradient></defs>
        {rg.map((q, i) => { const d = Math.max(0, 1 - q.u * 1.9), c = d < 0.45 ? mix([34, 88, 70], [24, 58, 48], d / 0.45) : mix([24, 58, 48], [122, 40, 22], (d - 0.45) / 0.55); return <path key={i} d={ring(q.R)} fill={c} />; })}
        {[...rg].map((q, i) => { const maj = ((q.id % 6) + 6) % 6 === 0, d = Math.max(0, 1 - q.u * 2.2), e = Math.min(1, (q.R - 14) / 30), d0 = ring(q.R); return <g key={i} opacity={e}><path d={d0} transform="translate(-3 -5)" fill="none" stroke="#0b211a" strokeWidth={maj ? 7 : 5} opacity={0.35} /><path d={d0} fill="none" stroke={mix([150, 214, 176], [255, 150, 66], Math.min(1, d * 1.7))} strokeWidth={maj ? 5.5 : 2.6} opacity={0.9} /></g>; })}
        <ellipse cx={CX} cy={CY} rx={330} ry={260} fill="url(#w39g)" opacity={0.75 + 0.2 * wave(t, 3)} />
        {Array.from({length: 24}, (_, i) => { const u = (t * 2 + i * 0.29) % 1, a = i * 2.4 + u * 1.6, R = 420 * (1 - u) ** 1.2; return <circle key={i} cx={CX + R * 1.16 * Math.cos(a)} cy={CY + R * 0.92 * Math.sin(a)} r={6 * Math.sin(u * Math.PI) + 1} fill="#ffd9a0" opacity={Math.sin(u * Math.PI)} />; })}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${120 + i * 210} 0V${H}`} stroke="#d9f2df" strokeWidth={1.6} opacity={0.14} />)}{Array.from({length: 6}, (_, i) => <path key={i} d={`M0 ${90 + i * 180}H${W}`} stroke="#d9f2df" strokeWidth={1.6} opacity={0.14} />)}
        {TX.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s})`} stroke="#a9dcb8" strokeWidth={4} fill="none" opacity={0.55}>{q.k === 0 ? <path d="M-14 12L0 -16L14 12Z" /> : q.k === 1 ? <path d="M-9 0H9M0 -9V9" /> : <circle r={7} />}</g>)}
        <rect width={W} height={H} fill="url(#w39v)" />
        <g transform="translate(1660 850)"><circle r={120} fill="#123329" opacity={0.75} /><circle r={120} fill="none" stroke="#d9f2df" strokeWidth={4} />{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 -118V${i % 6 ? -106 : -92}`} stroke="#d9f2df" strokeWidth={i % 6 ? 2.5 : 5} />)}<g transform={`rotate(${-130 + 9 * wave(t, 3) + 5 * wave(t, 7)})`}><path d="M0 -84L17 0H-17Z" fill="#ff7a2e" /><path d="M0 84L17 0H-17Z" fill="#d9f2df" /></g><circle r={9} fill="#123329" stroke="#d9f2df" strokeWidth={4} /></g>
        <path d={`M1660 730C1560 520 1240 380 ${CX + 60} ${CY - 20}`} fill="none" stroke="#fff3da" strokeWidth={6} strokeDasharray="20 18" strokeDashoffset={-t * 38 * 10} strokeLinecap="round" opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};
