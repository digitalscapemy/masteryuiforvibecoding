import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam matahari marmar dari atas: bayang gnomon menyapu sepanjang hari, malam turun, bintang inlay menyala, siang kembali. */
const CX = 660, CY = 540;
const R = mulberry32(17);
const LEAVES = Array.from({length: 420}, (_, i) => { const a = R() * TAU, k = R(); return {x: R() * W, y: R() * H, a: a * 57.3, s: 0.7 + R() * 0.9, c: ['#2f5d3a', '#3d7445', '#25492f', '#4f8a50', '#6b9c55'][Math.floor(k * 5)], ph: R()}; });
const VEINS = Array.from({length: 13}, () => { let x = CX - 400 + R() * 800, y = CY - 420, d = `M${x} ${y}`; for (let i = 0; i < 9; i++) { const nx = x + (R() - 0.35) * 150, ny = y + 60 + R() * 60; d += `Q${x + (R() - 0.5) * 90} ${y + 40} ${nx} ${ny}`; x = nx; y = ny; } return {d, w: 1 + R() * 4, o: 0.08 + R() * 0.16}; });
const PET = Array.from({length: 22}, () => ({x: R() * W, y: R() * H, a: R() * 360, s: 0.7 + R() * 0.8, p: R()}));
const pt = (a: number, r: number) => `${(CX + r * Math.sin(a)).toFixed(1)} ${(CY + 150 - r * Math.cos(a)).toFixed(1)}`;

export const M254MarbleSundial: React.FC = () => {
  const t = (useT() + 0.24) % 1;
  // siang 0.08..0.72; bayang bergerak hanya ketika nampak
  const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
  const day = sm((t - 0.02) / 0.1) * (1 - sm((t - 0.68) / 0.12));
  const u = Math.min(1, Math.max(0, (t - 0.02) / 0.78)), a = -1.3 + 2.6 * u, L = 330 + 120 * (2 * u - 1) ** 2;
  const nite = 1 - day, warm = 4 * (u - 0.5) ** 2;
  const star = (r: number, n: number, k: number) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n, rr = i % 2 ? r * k : r; return `${CX + rr * Math.sin(q)} ${CY - rr * Math.cos(q)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#2b5235'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="mb" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fffdf6" /><stop offset="0.6" stopColor="#efe7d8" /><stop offset="1" stopColor="#cdbfa8" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.5" stopColor="#c9953c" /><stop offset="1" stopColor="#7c5215" /></linearGradient>
          <linearGradient id="gn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0ba" /><stop offset="0.5" stopColor="#d9a748" /><stop offset="0.52" stopColor="#8a5c1c" /><stop offset="1" stopColor="#5b390e" /></linearGradient>
          <radialGradient id="moonl" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={760}><stop offset="0" stopColor="#5a77c9" stopOpacity="0.35" /><stop offset="1" stopColor="#050a22" stopOpacity="0.75" /></radialGradient>
          <clipPath id="disc"><circle cx={CX} cy={CY} r={428} /></clipPath>
          <filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        {/* pagar daun */}
        <rect width={W} height={H} fill="#234732" />
        {LEAVES.map((l, i) => <path key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + wave(t, 2, l.ph) * 6}) scale(${l.s})`} d="M0 0C14 -20 44 -20 60 0C44 20 14 20 0 0Z" fill={l.c} />)}
        {/* lantai batu berbentuk laman segi lapan */}
        <path d={`M${star(560, 8, 0.86)}Z`} fill="#17301f" transform="translate(14 20)" opacity={0.6} />
        <path d={`M${star(560, 8, 0.86)}Z`} fill="#c9a889" /><path d={`M${star(545, 8, 0.86)}Z`} fill="none" stroke="#8d6547" strokeWidth={5} />
        <path d="M1130 380H1920V700H1130Z" fill="#c9a889" />
        {Array.from({length: 24}, (_, i) => { const c = i % 8, r = Math.floor(i / 8); return <rect key={i} x={1136 + c * 100} y={386 + r * 104} width={94} height={98} rx={5} fill={['#d3b496', '#c39f7e', '#cdab8b', '#bd9775'][(i * 7) % 4]} />; })}
        {Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5} ${CX} ${CY})`} d={`M${CX} ${CY - 520}L${CX + 34} ${CY - 484}L${CX} ${CY - 448}L${CX - 34} ${CY - 484}Z`} fill={i % 2 ? '#2f7c83' : '#a8452f'} stroke="#f2ddbf" strokeWidth={3} />)}
        <circle cx={CX + 10} cy={CY + 16} r={440} fill="#3b2618" opacity={0.5} filter="url(#s)" />
        {/* cakera marmar */}
        <circle cx={CX} cy={CY} r={434} fill="#b7a78d" /><circle cx={CX} cy={CY} r={428} fill="url(#mb)" />
        <g clipPath="url(#disc)">
          {VEINS.map((v, i) => <path key={i} d={v.d} stroke="#6d6a72" strokeWidth={v.w} opacity={v.o} fill="none" />)}
          <circle cx={CX} cy={CY} r={404} fill="none" stroke="url(#gd)" strokeWidth={9} /><circle cx={CX} cy={CY} r={334} fill="none" stroke="#a98953" strokeWidth={3} />
          {/* garis jam tanpa nombor */}
          {Array.from({length: 13}, (_, i) => { const q = -1.3 + (2.6 * i) / 12, big = i % 3 === 0; return <g key={i}><path d={`M${pt(q, 150)}L${pt(q, big ? 470 : 440)}`} stroke={big ? '#8a6427' : '#a99a80'} strokeWidth={big ? 5 : 2.6} /><path d={`M${pt(q, 150)}L${pt(q, 440)}`} stroke="#fff" strokeWidth={1.6} transform="translate(3 2)" opacity={0.8} /></g>; })}
          {Array.from({length: 9}, (_, i) => { const q = (i / 8 - 0.5) * 2.2 + Math.PI, x = CX + 368 * Math.sin(q), y = CY - 368 * Math.cos(q); return <path key={i} transform={`translate(${x} ${y})`} d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" fill="url(#gd)" />; })}
          <path d={`M${CX} ${CY + 210}m34 -46A54 54 0 1 0 ${CX + 34} ${CY + 256}A43 43 0 1 1 ${CX + 34} ${CY + 164}Z`} fill="url(#gd)" />
          {/* bayang gnomon */}
          <g opacity={0.62 * day}><path d={`M${CX - 10} ${CY + 150}L${pt(a, L)}L${CX + 10} ${CY + 150}Z`} fill="#26304f" filter="url(#s)" /><path d={`M${CX - 7} ${CY + 150}L${pt(a, L - 12)}L${CX + 7} ${CY + 150}Z`} fill="#26304f" /></g>
          {/* bayang ranting lalu */}
          <g opacity={0.22 * day} transform={`translate(${-a * 60} ${wave(t, 2) * 8}) rotate(${wave(t, 1) * 2} 1000 200)`} fill="#22324a" filter="url(#s)"><path d="M1100 120C1000 190 940 220 840 240L842 248C950 230 1010 200 1106 136Z" />{Array.from({length: 11}, (_, i) => <path key={i} transform={`translate(${1070 - i * 23} ${146 + i * 9}) rotate(${i % 2 ? 60 : 190})`} d="M0 0C12 -20 40 -22 62 0C40 18 12 16 0 0Z" />)}</g>
        </g>
        {/* gnomon segi tiga dari atas */}
        <path d={`M${CX - 12} ${CY + 158}L${CX} ${CY - 60}L${CX + 12} ${CY + 158}Z`} fill="url(#gn)" stroke="#5b390e" strokeWidth={2} /><circle cx={CX} cy={CY + 160} r={24} fill="url(#gd)" stroke="#6a4510" strokeWidth={3} /><circle cx={CX - 5} cy={CY + 154} r={7} fill="#fff6d0" />
        {PET.map((p, i) => <g key={i} transform={`translate(${p.x + wave(t, 1, p.p) * 14} ${p.y + wave(t, 1, p.p + 0.25) * 8}) rotate(${p.a + wave(t, 1, p.p) * 30}) scale(${p.s})`}><path d="M3 5C14 -12 36 -10 42 5C34 18 14 18 3 5Z" fill="#14251b" opacity={0.35} /><path d="M0 0C10 -16 32 -15 40 0C32 13 10 13 0 0Z" fill="#ffd9dc" /><path d="M2 0H28" stroke="#e79aa4" strokeWidth={2} /></g>)}
        {/* cahaya siang hangat di hujung, malam biru */}
        <rect width={W} height={H} fill="#ff9a45" opacity={0.2 * warm * day} /><rect width={W} height={H} fill="#10204f" opacity={0.6 * nite} /><rect width={W} height={H} fill="url(#moonl)" opacity={nite} />
        <g opacity={nite}>{Array.from({length: 9}, (_, i) => { const q = (i / 8 - 0.5) * 2.2 + Math.PI, tw = 0.7 + 0.3 * wave(t, 3, i * 0.21); return <g key={i} transform={`translate(${CX + 368 * Math.sin(q)} ${CY - 368 * Math.cos(q)}) scale(${tw})`}><path d="M0 -30L6 -6L30 0L6 6L0 30L-6 6L-30 0L-6 -6Z" fill="#ffe9a8" /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
