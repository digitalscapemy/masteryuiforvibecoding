import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Glob lampu mozek kaca berputar; setiap keping diunjurkan atas sfera, bayang warna menyapu dinding. */
const CX = 1330, CY = 560, R = 330, SEG = 48, ROW = 17;
const PAL = {t: ['#19b7b5', '#0e8f9c', '#4fd6c9'], r: ['#e0263c', '#b8142f', '#ff5a5a'], a: ['#ffb42e', '#f08c1a', '#ffd46b'], b: ['#2a55d8', '#1b3aa6', '#5c8bff'], w: ['#fff1cf', '#ffe3a8', '#fffaf0']};
const RN = (() => { const r = mulberry32(44); return Array.from({length: SEG * ROW}, () => [r(), r(), r(), r()]); })();
const pick = (i: number, j: number): keyof typeof PAL => (['r', 'a', 't', 'w', 'b', 't', 't', 'b', 'a', 'b', 't', 't', 'b', 'w', 't', 'a', 'r'] as const)[(i + j) % 2 && j % 3 === 0 ? (j + 1) % 17 : j];
const proj = (lon: number, lat: number) => { const x = Math.cos(lat) * Math.sin(lon), z = Math.cos(lat) * Math.cos(lon), y = Math.sin(lat), k = 0.16; return [x * R, (y * Math.cos(k) - z * Math.sin(k) * -1 * 0.5) * R * 0.98, z]; };
const LIGHTS = Array.from({length: 42}, (_, i) => ({row: i % 6, k: Math.floor(i / 6), c: (['t', 'r', 'a', 'b', 'w', 'a'] as const)[(i * 5) % 6]}));

export const M164MosaicGlobe: React.FC = () => {
  const t = useT(), rot = (t * TAU) / 3, glow = 0.92 + 0.05 * wave(t, 2) + 0.03 * wave(t, 5);
  const q: React.ReactNode[] = [];
  for (let j = 0; j < ROW; j++) for (let i = 0; i < SEG; i++) {
    const g = 0.1, l0 = ((i + g) / SEG) * TAU + rot, l1 = ((i + 1 - g) / SEG) * TAU + rot, a0 = ((j + g) / ROW - 0.5) * Math.PI * 0.9, a1 = ((j + 1 - g) / ROW - 0.5) * Math.PI * 0.9;
    const c = proj((l0 + l1) / 2, (a0 + a1) / 2); if (c[2] < 0.04) continue;
    const [r1, r2, r3, r4] = RN[j * SEG + (i % 16)], jt = (v: number) => (v - 0.5) * 3.4;
    const P = [proj(l0, a0), proj(l1, a0), proj(l1, a1), proj(l0, a1)], col = PAL[pick(i, j)][(i + j) % 2 ? 0 : r1 > 0.6 ? 2 : 1];
    const lx = c[0] / R + 0.42, ly = c[1] / R + 0.5, sp = Math.exp(-(lx * lx + ly * ly) * 9) + 0.5 * Math.max(0, wave(t, 2, r4) - 0.8);
    q.push(<g key={`${i}_${j}`}><path d={`M${P[0][0] + jt(r1)} ${P[0][1] + jt(r2)}L${P[1][0] + jt(r3)} ${P[1][1] + jt(r4)}L${P[2][0] + jt(r2)} ${P[2][1] + jt(r1)}L${P[3][0] + jt(r4)} ${P[3][1] + jt(r3)}Z`} fill={col} opacity={0.45 + 0.55 * c[2]} />{sp > 0.06 && <path d={`M${P[0][0] + 2} ${P[0][1] + 2}L${P[1][0] - 2} ${P[1][1] + 2}L${P[3][0] + 2} ${P[3][1] - 2}Z`} fill="#fff" opacity={Math.min(0.85, sp)} />}</g>);
  }
  return (
    <AbsoluteFill style={{background: '#3a1626'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1400}><stop offset="0" stopColor="#c9692e" /><stop offset="0.35" stopColor="#7d3230" /><stop offset="0.75" stopColor="#3d1528" /><stop offset="1" stopColor="#1f0a18" /></radialGradient>
          <radialGradient id="in" cx="0.5" cy="0.52"><stop offset="0" stopColor="#fff2bf" stopOpacity="0.72" /><stop offset="0.45" stopColor="#ffc35a" stopOpacity="0.32" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="rim"><stop offset="0.7" stopColor="#1a0508" stopOpacity="0" /><stop offset="1" stopColor="#1a0508" stopOpacity="0.62" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b4415" /><stop offset="0.3" stopColor="#ffe19a" /><stop offset="0.55" stopColor="#c48a2f" /><stop offset="1" stopColor="#5a3610" /></linearGradient>
          {Object.entries(PAL).map(([k, v]) => <radialGradient key={k} id={`l${k}`}><stop offset="0" stopColor={v[2]} stopOpacity="0.5" /><stop offset="0.6" stopColor={v[0]} stopOpacity="0.26" /><stop offset="1" stopColor={v[0]} stopOpacity="0" /></radialGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bayang warna pada dinding */}
        {LIGHTS.map((l, i) => { const p = (l.k / 7 + t / 7 + (l.row % 2) / 14) % 1, x = -160 + p * 2240, y = 70 + l.row * 190 + Math.sin(p * Math.PI) * -36, d = Math.abs(x - CX) / 900; return <g key={i} transform={`translate(${x} ${y}) rotate(${(x - CX) * 0.03}) scale(${1 + d * 0.7} 1)`} opacity={0.95 * Math.sin(Math.PI * p)}><path d="M0 -62L52 0L0 62L-52 0Z" fill={`url(#l${l.c})`} /></g>; })}
        <circle cx={CX} cy={CY} r={620} fill="url(#in)" opacity={0.6 * glow} />
        {/* rantai + tutup */}
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={CX} cy={8 + i * 25} rx={i % 2 ? 4 : 11} ry={15} fill="none" stroke="#e0ad52" strokeWidth={5} />)}
        <path d={`M${CX - 30} 186C${CX - 34} 160 ${CX + 34} 160 ${CX + 30} 186L${CX + 60} 214H${CX - 60}Z`} fill="url(#br)" /><path d={`M${CX - 96} 252C${CX - 90} 220 ${CX - 60} 212 ${CX - 50} 212H${CX + 50}C${CX + 60} 212 ${CX + 90} 220 ${CX + 96} 252Z`} fill="url(#br)" />
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={R} fill="#5b2a12" /><circle r={R} fill="url(#in)" opacity={glow} />
          {q}
          {Array.from({length: 18}, (_, b) => { const la = b % 2 ? 0.34 : -0.34, lon = (b / 18) * TAU + rot, c = proj(lon, la); if (c[2] < 0.02) return null; const pr = (u: number, v: number) => { const p = proj(lon + (u * 0.68) / Math.cos(la), la + v * 0.68); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }; const disc = (r: number) => 'M' + Array.from({length: 20}, (_, i) => pr(Math.cos(i * TAU / 20) * r, Math.sin(i * TAU / 20) * r)).join('L') + 'Z'; return <g key={b} opacity={Math.min(1, c[2] * 6)}><path d={disc(0.47)} fill="#5b2a12" /><path d={disc(0.45)} fill={b % 2 ? '#1b3aa6' : '#a3122c'} />{Array.from({length: 12}, (_, i) => { const a = (i * TAU) / 12, f = (r: number, o: number) => pr(Math.cos(a + o) * r, Math.sin(a + o) * r); return <g key={i}><path d={`M${f(0.13, 0)}L${f(0.27, 0.2)}L${f(0.37, 0.12)}L${f(0.41, 0)}L${f(0.37, -0.12)}L${f(0.27, -0.2)}Z`} fill={i % 2 ? '#ffb42e' : b % 2 ? '#ff5a4a' : '#fff1cf'} stroke="#5b2a12" strokeWidth={3} /><path d={`M${f(0.18, 0)}L${f(0.28, 0.08)}L${f(0.36, 0)}L${f(0.28, -0.08)}Z`} fill="#fff6d8" opacity={0.35 + 0.3 * wave(t, 2, i / 12)} /></g>; })}<path d={disc(0.115)} fill="#19b7b5" stroke="#5b2a12" strokeWidth={3} /><path d={disc(0.05)} fill="#fff1cf" /></g>; })}
          <circle r={R} fill="url(#in)" opacity={0.75 * glow} style={{mixBlendMode: 'soft-light'}} /><circle r={R + 1} fill="url(#rim)" />
          <path d={`M-118 -306A328 328 0 0 1 118 -306L104 -286A330 330 0 0 0 -104 -286Z`} fill="url(#br)" />{Array.from({length: 11}, (_, i) => <circle key={i} cx={-100 + i * 20} cy={-296 - Math.cos((i - 5) / 6) * 14} r={5} fill="#fff0c0" />)}
          <path d="M-86 318A330 330 0 0 0 86 318L60 346H-60Z" fill="url(#br)" /><path d="M-40 346H40L14 384H-14Z" fill="url(#br)" /><circle cy={394} r={13} fill="url(#br)" />
          <g transform={`translate(0 406) rotate(${wave(t, 1) * 5})`}>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M0 0C${i * 4} 20 ${i * 6} 50 ${i * 6 + wave(t, 1, 0.1) * 4} 92`} stroke={i % 2 ? '#e0263c' : '#a81330'} strokeWidth={6} fill="none" strokeLinecap="round" />)}<rect x={-13} y={12} width={26} height={12} rx={4} fill="url(#br)" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
