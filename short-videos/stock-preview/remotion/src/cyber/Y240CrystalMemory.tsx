import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Storan kekal: cakera kaca bulat berlapis voxel ditulis oleh pancaran laser hijau di makmal gelap. */
const CX = 1180, CY = 640, K = 0.42; // elips condong
const R = mulberry32(240);
const rings = [110, 160, 210, 260, 310, 360];
const VOX = [0, 1, 2].flatMap((z) => rings.flatMap((r, j) => { const n = Math.round(r / 8.4); return Array.from({length: n}, (_, i) => ({r, a: (i / n) * TAU, z, on: R() > 0.34, h: R(), j})); })).filter((v) => v.on);
const DUST = Array.from({length: 70}, () => ({x: R() * W, y: R() * H, r: 1 + R() * 2.2, p: R()}));

export const Y240CrystalMemory: React.FC = () => {
  const t = useT(), rot = TAU * t, LA = Math.PI * 0.5 + 0.0; // laser menulis pada sudut skrin tetap, jejari berubah
  const lr = 235 + 125 * wave(t, 2), lx = CX + Math.cos(LA - 0.9) * lr, ly = CY + Math.sin(LA - 0.9) * lr * K;
  const glow = 0.8 + 0.2 * wave(t, 20);
  const vox = VOX.map((v) => { const a = v.a + rot, x = CX + Math.cos(a) * v.r, y = CY + Math.sin(a) * v.r * K + (v.z - 1) * 20; const since = (((a - (LA - 0.9)) / TAU) % 1 + 1) % 1; return {...v, x, y, b: Math.exp(-since * 4.2), d: Math.sin(a)}; });
  return (
    <AbsoluteFill style={{background: '#07060f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.6" r="0.8"><stop offset="0" stopColor="#2a1658" /><stop offset="0.45" stopColor="#130b2c" /><stop offset="1" stopColor="#05040b" /></radialGradient>
          <radialGradient id="gs" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#c9b8ff" stopOpacity="0.05" /><stop offset="0.7" stopColor="#8f7bff" stopOpacity="0.16" /><stop offset="0.95" stopColor="#d8ceff" stopOpacity="0.42" /><stop offset="1" stopColor="#fff" stopOpacity="0.7" /></radialGradient>
          <linearGradient id="ed" x1="0" x2="1"><stop offset="0" stopColor="#6a4fd9" stopOpacity="0.7" /><stop offset="0.24" stopColor="#efeaff" stopOpacity="0.95" /><stop offset="0.36" stopColor="#7a5cf0" stopOpacity="0.45" /><stop offset="0.7" stopColor="#5ff0b0" stopOpacity="0.6" /><stop offset="0.86" stopColor="#f3ffff" stopOpacity="0.95" /><stop offset="1" stopColor="#4a33b0" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#15131f" /><stop offset="0.35" stopColor="#77738c" /><stop offset="0.5" stopColor="#d9d6ea" /><stop offset="0.65" stopColor="#5d5974" /><stop offset="1" stopColor="#100e18" /></linearGradient>
          <radialGradient id="gn"><stop offset="0" stopColor="#f2fff6" /><stop offset="0.16" stopColor="#7dffb4" stopOpacity="0.9" /><stop offset="0.5" stopColor="#22d67a" stopOpacity="0.28" /><stop offset="1" stopColor="#22d67a" stopOpacity="0" /></radialGradient>
          <linearGradient id="sw" x1="0" x2="1" y1="0" y2="1"><stop offset="0.3" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.52" stopColor="#fff" stopOpacity="0.04" /><stop offset="0.62" stopColor="#ffd9ff" stopOpacity="0.18" /><stop offset="0.72" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${200 + i * 330} 0V760`} stroke="#3a2c6e" strokeWidth={3} opacity={0.4} />)}<path d="M0 860H1920V1080H0Z" fill="#0b0817" /><path d="M0 861H1920" stroke="#5d46b8" strokeWidth={3} opacity={0.6} />
        <ellipse cx={CX} cy={930} rx={620} ry={90} fill="#5a3fd0" opacity={0.2} /><ellipse cx={CX} cy={930} rx={330} ry={50} fill="url(#gn)" opacity={0.16 * glow} />
        {/* dudukan */}
        <path d={`M${CX - 180} 930Q${CX} 976 ${CX + 180} 930V900Q${CX} 946 ${CX - 180} 900Z`} fill="url(#mt)" /><ellipse cx={CX} cy={900} rx={180} ry={36} fill="#3b3750" /><path d={`M${CX - 40} 896V${CY + 40}H${CX + 40}V896Q${CX} 910 ${CX - 40} 896Z`} fill="url(#mt)" />
        {/* bibir cakera kaca (ketebalan) */}
        <path d={`M${CX - 430} ${CY - 34}V${CY + 34}A430 ${430 * K} 0 0 0 ${CX + 430} ${CY + 34}V${CY - 34}A430 ${430 * K} 0 0 1 ${CX - 430} ${CY - 34}Z`} fill="url(#ed)" opacity={0.6} /><ellipse cx={CX} cy={CY + 34} rx={430} ry={430 * K} fill="#6f55e0" opacity={0.12} />
        {vox.filter((v) => v.d < 0).concat(vox.filter((v) => v.d >= 0)).map((v, i) => { const s = 5.6 + v.d * 1.5 + v.b * 5; return <rect key={i} x={v.x - s} y={v.y - s * 0.62} width={s * 2} height={s * 1.24} rx={1.6} fill={v.b > 0.5 ? '#d6ffe6' : v.b > 0.12 ? '#5fe8a4' : v.h > 0.6 ? '#a08bff' : '#6d58d8'} opacity={Math.min(1, 0.36 + v.b * 0.9 + v.d * 0.12)} />; })}
        <ellipse cx={CX} cy={CY - 34} rx={430} ry={430 * K} fill="url(#gs)" /><ellipse cx={CX} cy={CY - 34} rx={430} ry={430 * K} fill="url(#sw)" /><ellipse cx={CX} cy={CY - 34} rx={428} ry={428 * K} fill="none" stroke="#efeaff" strokeWidth={4} opacity={0.7} /><path d={`M${CX - 425} ${CY + 6}A430 ${430 * K} 0 0 0 ${CX + 425} ${CY + 6}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.35} />
        <g transform={`translate(${CX} ${CY - 34}) scale(1 ${K})`}><g transform={`rotate(${360 * t})`} opacity={0.55}>{[20, 140, 260].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -404A404 404 0 0 1 180 -361.7" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g><circle r={66} fill="#1a1238" stroke="#d9d0ff" strokeWidth={9} /><circle r={36} fill="url(#mt)" /></g>
        {/* kepala laser */}
        <rect x={470} y={96} width={1340} height={34} rx={10} fill="url(#mt)" opacity={0.8} /><path d="M470 113H1810" stroke="#0b0817" strokeWidth={7} strokeDasharray="9 9" />
        <path d={`M${lx - 14} 330L${lx - 2} ${ly}H${lx + 2}L${lx + 14} 330Z`} fill="#7dffb4" opacity={0.35 * glow} /><path d={`M${lx} 330V${ly}`} stroke="#22d67a" strokeWidth={16} opacity={0.25 * glow} /><path d={`M${lx} 330V${ly}`} stroke="#eafff2" strokeWidth={4.5} opacity={glow} />
        <g transform={`translate(${lx} 0)`}><path d="M-88 82H88V226H-88Z" fill="#26223a" /><path d="M-88 82H88V104H-88Z" fill="#7d7898" /><path d="M-60 226H60L40 290H-40Z" fill="url(#mt)" /><path d="M-26 290H26L15 332H-15Z" fill="#2bd67f" /><path d="M-26 290H26L15 332H-15Z" fill="#fff" opacity={0.25 * glow} /><circle cx={-50} cy={136} r={10} fill="#7dffb4" opacity={0.6 + 0.4 * wave(t, 6)} /><path d="M-20 136H60M-20 164H40" stroke="#5d5974" strokeWidth={9} strokeLinecap="round" /></g>
        <circle cx={lx} cy={ly} r={130} fill="url(#gn)" opacity={glow} />{[0, 45, 90, 135].map((a) => <path key={a} d={`M${lx - Math.cos(a / 57.3) * 70} ${ly - Math.sin(a / 57.3) * 34}L${lx + Math.cos(a / 57.3) * 70} ${ly + Math.sin(a / 57.3) * 34}`} stroke="#eafff2" strokeWidth={3} opacity={0.75 * glow} strokeLinecap="round" />)}
        {Array.from({length: 16}, (_, i) => { const u = (t * 8 + i / 16) % 1, a = -Math.PI * ((i * 0.618) % 1); return <circle key={i} cx={lx + Math.cos(a) * 130 * u} cy={ly + Math.sin(a) * 90 * u + 60 * u * u} r={4 * (1 - u)} fill="#c9ffdf" />; })}
        {DUST.map((d, i) => <circle key={i} cx={d.x + 22 * wave(t, 1, d.p)} cy={d.y + 18 * wave(t, 1, d.p * 3)} r={d.r} fill={i % 3 ? '#a08bff' : '#7dffb4'} opacity={0.3 + 0.25 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
