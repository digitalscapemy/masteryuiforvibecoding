import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: kiub putih dan turquoise membentuk palang, tiang naik turun mengikut gelombang bulat. Ruang di sekeliling. */
const S = 62, IX = S * 0.866, IY = S * 0.5, N = 15, C: [number, number][] = []; for (let j = -N; j <= N; j++) for (let i = -N; i <= N; i++) C.push([i, j]); C.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
export const D495CubeCross: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9f5f6'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="ft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7af0ea" /><stop offset="1" stopColor="#2fcfcb" /></linearGradient><radialGradient id="vg"><stop offset=".45" stopColor="#f4fbfc" stopOpacity="0" /><stop offset="1" stopColor="#f4fbfc" stopOpacity=".95" /></radialGradient></defs>
      {C.map(([i, j]) => { const x = 960 + (i - j) * IX, y0 = 600 + (i + j) * IY; if (x < -80 || x > W + 80 || y0 < -160 || y0 > H + 260) return null; const cr = (Math.abs(i) <= 1 && Math.abs(j) <= 4) || (Math.abs(j) <= 1 && Math.abs(i) <= 4), d = Math.hypot(i, j), h = cr ? 100 + 30 * Math.sin(TAU * (d / 9 - t * 3)) + 14 * wave(t, 1) : 16 + 15 * Math.sin(TAU * (d / 9 - t * 3)) * Math.max(0.35, 1 - d / 22), y = y0 - h, D = cr ? h + 60 : h + 56, a = `${x} ${y - IY}`, b = `${(x + IX).toFixed(1)} ${y}`, c = `${x} ${y + IY}`, e = `${(x - IX).toFixed(1)} ${y}`, l = 0.5 + 0.5 * Math.sin(TAU * (d / 9 - t * 3)); return <g key={`${i},${j}`}><path d={`M${e}L${c}V${y + IY + D}L${(x - IX).toFixed(1)} ${y + D}Z`} fill={cr ? '#149aa3' : '#c3dde1'} /><path d={`M${c}L${b}V${y + D}L${x} ${y + IY + D}Z`} fill={cr ? '#0c7580' : '#a3c6cd'} /><path d={`M${a}L${b}L${c}L${e}Z`} fill={cr ? 'url(#ft)' : '#fbfeff'} /><path d={`M${a}L${b}L${c}L${e}Z`} fill={cr ? '#fff' : '#7fd6da'} opacity={cr ? 0.42 * l ** 3 : 0.3 * (1 - l)} /><path d={`M${e}L${c}L${b}`} stroke={cr ? '#d6fffd' : '#fff'} strokeWidth={cr ? 3 : 2} fill="none" opacity={0.85} /></g>; })}
      <rect x={-300} y={-400} width={W + 600} height={H + 800} fill="url(#vg)" />
    </svg></AbsoluteFill>
  );
};
