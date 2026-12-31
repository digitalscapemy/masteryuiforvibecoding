import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Keratan mesin: pengadun V berputar penuh; serbuk merah jambu dan biru jatuh ikut graviti, berpecah ke dua lengan dan bercampur. */
const r = mulberry32(296);
const PT = Array.from({length: 620}, (_, i) => ({a: r(), b: r(), c: i % 2, s: 5 + r() * 7, p: r(), q: r()}));
// V: dua lengan. rangka tempatan: bucu bawah (0,150), lengan ke (-250,-190) dan (250,-190), jejari 92
const ARM = [[-232, -196], [232, -196]], APX: [number, number] = [0, 150], RR = 96;
const inside = (x: number, y: number) => {let m = 1e9; for (const [ax, ay] of ARM) {const dx = ax - APX[0], dy = ay - APX[1], l = dx * dx + dy * dy, u = Math.min(1, Math.max(0, ((x - APX[0]) * dx + (y - APX[1]) * dy) / l)); m = Math.min(m, Math.hypot(x - APX[0] - dx * u, y - APX[1] - dy * u));} return m;};
// pra-kira timbunan: bagi setiap sudut, titik dalam V yang paling bawah
const GRID: [number, number][] = []; for (let y = -290; y <= 246; y += 15) for (let x = -330; x <= 330; x += 15) if (inside(x, y) < RR - 13) GRID.push([x + (r() - 0.5) * 8, y + (r() - 0.5) * 8]);
export const D296VBlender: React.FC = () => {
  const t = useT(), th = t * TAU * 2 + 0.5 + Math.sin(TAU * 2 * t) * 0.35, cs = Math.cos(th), sn = Math.sin(th), CX = 1210, CY = 480;
  const lag = Math.sin(th) * 0.32, dx = Math.sin(th + lag), dy = Math.cos(th + lag); // arah graviti dalam rangka tempatan
  const sorted = GRID.map(([x, y], i) => ({x, y, i, h: x * dx + y * dy})).sort((a, b) => b.h - a.h), M = 620, th0 = sorted[M - 1].h;
  return (
    <AbsoluteFill style={{background: '#e4ebf1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6f9fb" /><stop offset="1" stopColor="#b7c7d4" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8296a5" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.65" stopColor="#bccad4" /><stop offset="1" stopColor="#71838f" /></linearGradient>
          <linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#8ea1af" /></linearGradient>
          <radialGradient id="p0" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffc6da" /><stop offset="1" stopColor="#ea4f8b" /></radialGradient><radialGradient id="p1" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#bfe4ff" /><stop offset="1" stopColor="#2f86de" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#30475a" stopOpacity="0.5" /><stop offset="1" stopColor="#30475a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 175} 0V880`} stroke="#9db0bf" strokeWidth={3} opacity={0.35} />)}
        <path d="M0 890H1920V1080H0Z" fill="#a3b5c3" /><path d="M0 890H1920" stroke="#fff" strokeWidth={6} opacity={0.7} /><ellipse cx={CX} cy={985} rx={560} ry={42} fill="url(#sh)" />
        {/* rangka */}
        {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 470 - 46} ${CY - 60}H${CX + s * 470 + 46}L${CX + s * 470 + 78} 960H${CX + s * 470 - 78}Z`} fill="url(#st)" stroke="#71838f" strokeWidth={5} strokeLinejoin="round" /><rect x={CX + s * 470 - 110} y={950} width={220} height={36} rx={10} fill="#5b6e7c" /></g>)}<rect x={CX - 440} y={880} width={880} height={44} rx={10} fill="url(#sv)" stroke="#71838f" strokeWidth={4} />
        <rect x={CX - 480} y={CY - 24} width={960} height={48} rx={14} fill="url(#sv)" stroke="#71838f" strokeWidth={4} />
        {/* bekas V */}
        <g transform={`translate(${CX} ${CY}) rotate(${(th * 180) / Math.PI})`}>
          {[[RR + 15, '#71838f'], [RR + 9, '#dfe7ed'], [RR - 5, '#f7fbfd']].map(([w, c]) => <path key={c as string} d={`M${ARM[0]}L${APX}L${ARM[1]}`} stroke={c as string} strokeWidth={(w as number) * 2} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}
          {sorted.slice(0, M).map((p, k) => {const up = (p.h - th0) / 60, jig = Math.min(1, Math.abs(Math.sin(th * 2))) * (up < 1 ? 5 : 1), q = PT[p.i % 620]; const mixd = PT[(p.i * 7 + 3) % 620].a > 0.5 ? 1 : 0; return <circle key={p.i} cx={p.x + Math.sin(TAU * (6 * t + q.p)) * jig} cy={p.y + Math.cos(TAU * (6 * t + q.q)) * jig} r={11.5 * Math.min(1, 0.35 + up * 1.4 + (k < M - 40 ? 0.3 : 0))} fill={`url(#p${mixd})`} />;})}
          {/* zarah melayang jatuh dalam ruang kosong */}
          {PT.slice(0, 70).map((q, i) => {const u = (t * 6 + q.p) % 1, g = GRID[(i * 97) % GRID.length], x = g[0] + dx * (u - 0.5) * 130, y = g[1] + dy * (u - 0.5) * 130; return inside(x, y) < RR - 14 ? <circle key={i} cx={x} cy={y} r={q.s * 0.7 * Math.sin(u * Math.PI)} fill={`url(#p${q.c})`} /> : null;})}
          <path d={`M${ARM[0]}L${APX}L${ARM[1]}`} stroke="#fff" strokeWidth={2 * (RR - 34)} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.12} />
          <path d="M-296 -176L-74 150" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.7} />
          {/* penutup lengan */}
          {ARM.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 34 : -34})`}><rect x={-122} y={-84} width={244} height={38} rx={14} fill="#5b6e7c" /><rect x={-122} y={-84} width={244} height={15} rx={7} fill="#93a6b4" />{[-104, 104].map((q) => <circle key={q} cx={q} cy={-64} r={12} fill="#ffb347" />)}<rect x={-36} y={-112} width={72} height={30} rx={10} fill="#5b6e7c" /></g>)}
          <g transform={`translate(0 262)`}><rect x={-46} y={-16} width={92} height={46} rx={12} fill="#5b6e7c" /><circle cy={8} r={13} fill="#ffb347" /></g>
        </g>
        {/* galas depan */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX + s * 470} ${CY})`}><circle r={74} fill="url(#st)" stroke="#71838f" strokeWidth={5} /><g transform={`rotate(${(th * 180) / Math.PI})`}>{Array.from({length: 8}, (_, i) => <circle key={i} cx={48} r={9} fill="#5b6e7c" transform={`rotate(${i * 45})`} />)}<path d="M-20 0H20" stroke="#5b6e7c" strokeWidth={9} strokeLinecap="round" /></g></g>)}
        <g transform={`translate(${CX + 470} 760)`}><rect x={-44} y={-60} width={88} height={120} rx={12} fill="#33485a" /><circle cy={-24} r={15} fill="#4fe0a4" /><circle cy={22} r={15} fill="#ffb347" opacity={0.5 + 0.5 * Math.sin(TAU * 4 * t)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
