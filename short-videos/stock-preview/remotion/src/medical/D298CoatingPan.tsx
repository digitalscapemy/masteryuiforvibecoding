import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 3D lembut: dram penyalut berputar, tablet putih bergolek dalam gelung longsoran, pistol menyembur salutan kuning dan tablet bertukar ungu. */
const r = mulberry32(298), CX = 700, CY = 540, R = 372;
const N = 92;
const TB = Array.from({length: N}, (_, i) => ({p: (i * 0.61803) % 1, l: Math.sqrt((i + 0.5) / N), k: 1 + (i % 3 === 0 ? 1 : 0), s: r(), a: r() * 360}));
// gelung longsoran: naik mengikut dinding, jatuh di permukaan condong
const loop = (u: number, l: number): [number, number, number] => {
  const c: [number, number] = [CX - 60, CY + 150], rx = 236 * l + 14, ry = 104 * l + 8, a = u * TAU, x = Math.cos(a) * rx, y = Math.sin(a) * ry, t0 = 0.5; let X = c[0] + x * Math.cos(t0) - y * Math.sin(t0) * 0.7, Y = c[1] + x * Math.sin(t0) * -0.62 + y * 1.05; const d = Math.hypot(X - CX, Y - CY), m = R - 66; if (d > m) {X = CX + ((X - CX) / d) * m; Y = CY + ((Y - CY) / d) * m;} return [X, Y, Math.sin(a)];
};
export const D298CoatingPan: React.FC = () => {
  const t = useT(), sp = 0.75 + 0.25 * wave(t, 3);
  const tabs = TB.map((q) => {const u = (q.p + t * q.k) % 1, [x, y, z] = loop(u, q.l), c = Math.max(0, Math.sin((u - 0.52) * TAU)) * 0.55 + 0.45 * (0.5 - 0.5 * Math.cos(TAU * (t + q.s))); return {...q, x, y, z, u, c};}).sort((a, b) => a.y - b.y);
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
  return (
    <AbsoluteFill style={{background: '#efe9fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8f5ff" /><stop offset="1" stopColor="#cdbdf0" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#c3cddb" /><stop offset="0.6" stopColor="#8b98ad" /><stop offset="0.8" stopColor="#eef2f8" /><stop offset="1" stopColor="#7c89a0" /></linearGradient>
          <radialGradient id="in" cx="0.5" cy="0.4" r="0.62"><stop offset="0" stopColor="#5c6880" /><stop offset="0.7" stopColor="#8794ab" /><stop offset="0.93" stopColor="#b8c3d4" /><stop offset="1" stopColor="#66738b" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a3580" stopOpacity="0.45" /><stop offset="1" stopColor="#4a3580" stopOpacity="0" /></radialGradient>
          <linearGradient id="gu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd97a" /><stop offset="1" stopColor="#e0951c" /></linearGradient>
          <radialGradient id="mi"><stop offset="0" stopColor="#ffe48a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe48a" stopOpacity="0" /></radialGradient>
          <linearGradient id="bo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a58be0" /><stop offset="1" stopColor="#6a4fb5" /></linearGradient>
          <clipPath id="c"><circle cx={CX} cy={CY} r={R - 22} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 11}, (_, i) => <circle key={i} cx={1180 + ((i * 173) % 700)} cy={100 + ((i * 131) % 760) + wave(t, 1, i * 0.17) * 22} r={26 + ((i * 41) % 60)} fill="#fff" opacity={0.3} />)}
        <path d="M0 960H1920V1080H0Z" fill="#b9a4e6" /><path d="M0 960H1920" stroke="#fff" strokeWidth={6} opacity={0.6} /><ellipse cx={CX} cy={988} rx={560} ry={36} fill="url(#sh)" />
        {/* kabinet */}
        <rect x={CX - 470} y={70} width={940} height={900} rx={70} fill="url(#bo)" /><rect x={CX - 470} y={70} width={940} height={900} rx={70} fill="none" stroke="#c9b6f5" strokeWidth={9} /><path d="M282 130H1040" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.4} />
        {/* dram */}
        <circle cx={CX + 10} cy={CY + 18} r={R + 32} fill="#3a2478" opacity={0.4} /><circle cx={CX} cy={CY} r={R + 28} fill="url(#st)" /><circle cx={CX} cy={CY} r={R} fill="#59657c" /><circle cx={CX} cy={CY} r={R - 10} fill="url(#in)" />
        <g transform={`rotate(${t * 360} ${CX} ${CY})`}>{[318, 268, 218, 168].flatMap((q, k) => Array.from({length: 48 - k * 8}, (_, i) => {const a = (i / (48 - k * 8)) * TAU; return <circle key={`${k}${i}`} cx={CX + Math.cos(a) * q} cy={CY + Math.sin(a) * q} r={8 - k} fill="#414c62" opacity={0.75} />;}))}{Array.from({length: 8}, (_, i) => <path key={i} d={`M${CX - 13} ${CY - R + 20}Q${CX + 26} ${CY - R + 60} ${CX - 6} ${CY - R + 108}L${CX - 24} ${CY - R + 104}Q${CX + 2} ${CY - R + 60} ${CX - 27} ${CY - R + 22}Z`} transform={`rotate(${i * 45} ${CX} ${CY})`} fill="#dfe6ef" stroke="#6d7a92" strokeWidth={3} />)}{Array.from({length: 24}, (_, i) => <circle key={i} cx={CX} cy={CY - R - 14} r={7} transform={`rotate(${i * 15} ${CX} ${CY})`} fill="#66738b" />)}</g>
        {/* tablet */}
        <g clipPath="url(#c)"><ellipse cx={CX - 60} cy={CY + 190} rx={300} ry={170} fill="#2f3850" opacity={0.35} />
          {tabs.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a + q.u * 720}) `}><ellipse cx={4} cy={8} rx={36} ry={27} fill="#2f3850" opacity={0.28} /><ellipse cy={4} rx={36} ry={26} fill={mix([190, 184, 206], [92, 48, 168], q.c)} /><ellipse cy={-3} rx={35} ry={23} fill={mix([255, 253, 248], [164, 112, 236], q.c)} /><ellipse cx={-9} cy={-10} rx={15} ry={6} fill="#fff" opacity={0.75} /></g>)}
          {/* semburan */}
          {[-1, 1].map((s) => <g key={s}><path d={`M${CX + s * 84 - 12} 392L${CX + s * 84 - 130} 640H${CX + s * 84 + 130}L${CX + s * 84 + 12} 392Z`} fill="#ffe07a" opacity={0.17 * sp} />{Array.from({length: 34}, (_, i) => {const u = (t * 9 + i * 0.0921) % 1, a = (((i * 47) % 100) / 100 - 0.5) * 0.92; return <circle key={i} cx={CX + s * 84 + Math.sin(a) * u * 280} cy={394 + Math.cos(a) * u * 256} r={(3 + (i % 3) * 2.4) * (1 - u * 0.4)} fill="#ffd34d" opacity={(1 - u) * sp + 0.1} />;})}<circle cx={CX + s * 84} cy={632} r={90} fill="url(#mi)" opacity={0.4 * sp} /></g>)}
        </g>
        {/* lengan pistol */}
        <path d={`M${CX - 250} 306H${CX + 580}V560`} stroke="#66738b" strokeWidth={34} fill="none" strokeLinejoin="round" /><path d={`M${CX - 250} 300H${CX + 574}V560`} stroke="#eef2f8" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX + s * 84} 306)`}><rect x={-32} y={-30} width={64} height={66} rx={14} fill="url(#gu)" /><path d="M-20 36H20L11 88H-11Z" fill="url(#st)" /><circle cy={2} r={12} fill="#fff3d0" /></g>)}
        <path d={`M${CX - 270} ${CY - 210}A${R + 14} ${R + 14} 0 0 1 ${CX - 40} ${CY - R - 12}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* panel */}
        <g transform={`translate(${CX + 580} 640)`}><rect x={-84} y={-86} width={168} height={210} rx={26} fill="#4f3a94" /><rect x={-60} y={-62} width={120} height={70} rx={12} fill="#d7f7ec" /><path d={'M-50 -26' + Array.from({length: 21}, (_, i) => `L${-50 + i * 5} ${(-27 + 17 * Math.sin(TAU * (i / 10 - 3 * t))).toFixed(1)}`).join('')} stroke="#2f9f7d" strokeWidth={6} fill="none" strokeLinejoin="round" />{[-38, 0, 38].map((x, i) => <circle key={x} cx={x} cy={48} r={14} fill={['#ffd34d', '#7fe3bf', '#ff8fa8'][i]} opacity={0.6 + 0.4 * wave(t, 3, i / 3)} />)}<rect x={-50} y={82} width={100} height={18} rx={9} fill="#8a72cf" /></g>
      </svg>
    </AbsoluteFill>
  );
};
