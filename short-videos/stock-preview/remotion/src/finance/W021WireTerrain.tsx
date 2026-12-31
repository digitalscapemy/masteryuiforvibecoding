import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Permukaan turun naik pasaran sebagai rupa bumi wireframe; gelombang bergerak ke arah penonton dan puncaknya runtuh ke kanan. */
const NX = 56, NZ = 34, ZP = 34; // tempoh z = ZP baris
const h = (x: number, z: number, t: number) => {
  const a = TAU * (z / ZP), u = x / NX;
  const m = 0.5 + 0.5 * Math.sin(a + u * 5), n = Math.sin(u * 17 + 2 * a) * 0.5 + Math.sin(u * 29 - 3 * a + 1) * 0.32 + Math.sin(u * 47 + 5 * a) * 0.2;
  const trend = Math.max(0, 1.12 - u * 1.25), v = Math.pow(Math.abs(n + m * 0.8), 1.25);
  return (trend * (0.55 + 0.45 * Math.sin(TAU * t + a)) * v + 0.1 * v) * 255;
};
export const W021WireTerrain: React.FC = () => {
  const t = useT(), cam = t * ZP, f = cam - Math.floor(cam), rows: {d: string; g: string; k: number; pts: number[][]}[] = [];
  for (let j = NZ; j >= 0; j--) {
    const z = j + 1 - f - 0.6, id = j + Math.floor(cam), s = 9.2 / (z + 3), pts: number[][] = [];
    for (let i = 0; i <= NX; i++) { const y = h(i, id, t) * Math.min(1, z / 2.6 + 0.1) * Math.min(1, Math.max(0, (NZ + 0.4 - z) / 9)); pts.push([960 + (i - NX / 2) * 92 * s, 402 + 330 * s - y * s * 1.05]); }
    rows.push({pts, k: Math.min(1, z / NZ), d: '', g: 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')});
  }
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0a0622 0%, #1d0d45 32%, #3c1260 43%, #0a0620 44%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w21l" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1920" y2="0"><stop offset="0" stopColor="#ff4fd0" /><stop offset=".45" stopColor="#8a6bff" /><stop offset="1" stopColor="#27e0ff" /></linearGradient>
          <linearGradient id="w21f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22104c" /><stop offset="1" stopColor="#090518" /></linearGradient>
          <linearGradient id="w21h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff5ad6" stopOpacity="0" /><stop offset=".5" stopColor="#ff5ad6" stopOpacity=".4" /><stop offset="1" stopColor="#ff5ad6" stopOpacity="0" /></linearGradient>
        </defs>
        {Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 337) % W} cy={(i * 191) % 400} r={1.4 + (i % 3)} fill="#cfd2ff" opacity={0.35 + 0.3 * wave(t, 1 + (i % 3), i * 0.17)} />)}
        <rect y={330} width={W} height={220} fill="url(#w21h)" />
        {rows.map((q, j) => {
          const n = rows[j + 1], o = Math.min(1, (1 - q.k) * 1.5 + 0.08) * (j === 0 ? 1 - f : 1); let v = '';
          if (n) for (let i = 0; i <= NX; i += 2) v += `M${q.pts[i][0].toFixed(1)} ${q.pts[i][1].toFixed(1)}L${n.pts[i][0].toFixed(1)} ${n.pts[i][1].toFixed(1)}`;
          return <g key={j}><path d={`${q.g}V1400H${q.pts[0][0]}Z`} fill="url(#w21f)" /><path d={q.g} fill="none" stroke="url(#w21l)" strokeWidth={1.4 + 3.4 * (1 - q.k) ** 2} strokeLinejoin="round" opacity={o} />{v && <path d={v} stroke="url(#w21l)" strokeWidth={1 + 1.6 * (1 - q.k) ** 2} opacity={o * 0.4} />}</g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
