import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu glob mozek Turki berputar; kepingan kaca menyala dan tompok warna merentas dinding. */
const CX = 1330, CY = 560, RA = 285, SYM = 6;
const R = mulberry32(1453);
const JW = ['#e8344e', '#1fa7d8', '#ffc233', '#2fbf7f', '#8a4be0', '#ff7a2e', '#fff1cf', '#1b57c9'];
type Tile = {v: [number, number][]; c: string; n: number};
/** kepingan pada sfera: (lat, lon) dalam satu sektor simetri, diulang SYM kali */
const TILES: Tile[] = (() => {
  const o: Tile[] = [], sec = TAU / SYM;
  const put = (v: [number, number][], c: string, n: number) => { for (let s = 0; s < SYM; s++) o.push({v: v.map(([a, b]) => [a, b + s * sec]), c, n}); };
  // bunga di khatulistiwa
  const at = (r: number, a: number): [number, number] => [Math.sin(a) * r, Math.cos(a) * r];
  for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8, w = 0.34; put([at(0.1, a), at(0.24, a - w), at(0.37, a), at(0.24, a + w)], i % 2 ? '#e8344e' : '#ff7a2e', 1); put([at(0.41, a + TAU / 16 - 0.17), at(0.3, a + TAU / 16), at(0.41, a + TAU / 16 + 0.17), at(0.47, a + TAU / 16)], '#fff1cf', 1); }
  put(Array.from({length: 8}, (_, i) => at(0.085, (i * TAU) / 8)), '#ffc233', 1);
  // isian mozek
  for (let la = -1.32; la < 1.36; la += 0.118) { const n = Math.max(2, Math.round((Math.cos(la) * sec) / 0.125)); for (let i = 0; i < n; i++) { const lo = -sec / 2 + ((i + 0.5 + (Math.round(la * 10) % 2 ? 0.25 : -0.25)) * sec) / n, d = Math.hypot(la, lo * Math.cos(la * 0.8)); if (d < 0.5) continue; const h = 0.046, w = (sec / n) * 0.41, j = () => (R() - 0.5) * 0.018; const band = Math.abs(la) > 0.98 ? ['#1fa7d8', '#1b57c9', '#fff1cf'] : Math.abs(la) > 0.62 ? ['#2fbf7f', '#ffc233', '#1fa7d8'] : ['#1b57c9', '#1fa7d8', '#8a4be0']; put([[la - h + j(), lo - w + j()], [la - h + j(), lo + w + j()], [la + h + j(), lo + w + j()], [la + h + j(), lo - w + j()]], band[Math.floor(R() * 3)], 0); } }
  return o;
})();
const SPOT = Array.from({length: 44}, (_, i) => ({u: (i + R() * 0.7) / 44, y: 40 + R() * 960, s: 0.6 + R() * 1.4, c: JW[Math.floor(R() * JW.length)], k: Math.floor(R() * 3), a: R() * 60 - 30}));
const BR = Array.from({length: 130}, () => ({x: R() * W, y: R() * H, w: 60 + R() * 220, h: 14 + R() * 40, o: R() * 0.05}));
export const M423MosaicGlobeLamp: React.FC = () => {
  const t = useT(), rot = (t * TAU) / SYM * 2, tl = 0.12;
  const pr = (la: number, lo: number, r = RA): [number, number, number] => { const x = Math.cos(la) * Math.sin(lo + rot), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo + rot); return [CX + x * r, CY + (y * Math.cos(tl) - z * Math.sin(tl)) * r, z * Math.cos(tl) + y * Math.sin(tl)]; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wl" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1250}><stop offset="0" stopColor="#8a3a2a" /><stop offset="0.35" stopColor="#4d1f33" /><stop offset="0.75" stopColor="#22112c" /><stop offset="1" stopColor="#120a1c" /></radialGradient>
          <radialGradient id="ha"><stop offset="0.3" stopColor="#ffc56b" stopOpacity={0.75} /><stop offset="0.6" stopColor="#ff7a4a" stopOpacity={0.22} /><stop offset="1" stopColor="#ff7a4a" stopOpacity={0} /></radialGradient>
          <radialGradient id="in" cx="0.5" cy="0.52" r="0.52"><stop offset="0" stopColor="#fffbe0" stopOpacity={0.7} /><stop offset="0.4" stopColor="#fff0b0" stopOpacity={0.22} /><stop offset="0.75" stopColor="#1a0616" stopOpacity={0} /><stop offset="1" stopColor="#1a0616" stopOpacity={0.6} /></radialGradient>
          <linearGradient id="br"><stop offset="0" stopColor="#5e3413" /><stop offset="0.3" stopColor="#f6cf7c" /><stop offset="0.55" stopColor="#c98a35" /><stop offset="1" stopColor="#4a260c" /></linearGradient>
          <radialGradient id="fd" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={1300}><stop offset="0" stopColor="#fff" /><stop offset="0.55" stopColor="#fff" stopOpacity={0.6} /><stop offset="1" stopColor="#fff" stopOpacity={0.08} /></radialGradient><mask id="mk"><rect width={W} height={H} fill="url(#fd)" /></mask>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {BR.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx={b.h / 2} fill="#ffcf9e" opacity={b.o} />)}
        {/* tompok cahaya di dinding: gerak satu kala */}
        <g mask="url(#mk)" style={{mixBlendMode: 'screen'}}>
          {SPOT.map((s, i) => { const u = (s.u - t * (2 / SYM) * 3 + 3) % 1, x = -120 + u * (W + 240), sx = 1 + ((x - CX) / 1000) ** 2 * 0.9, o = Math.min(1, u * 8, (1 - u) * 8) * 0.42; return <g key={i} transform={`translate(${x} ${s.y}) rotate(${s.a}) scale(${s.s * sx} ${s.s})`} opacity={o}>{[1.35, 1].map((q) => <path key={q} transform={`scale(${q})`} opacity={q > 1 ? 0.35 : 0.9} fill={s.c} d={['M0 -44L30 0L0 44L-30 0Z', 'M-30 -26H30L24 26H-24Z', 'M0 -40C26 -20 26 20 0 40C-26 20 -26 -20 0 -40Z'][s.k]} />)}</g>; })}
        </g>
        <circle cx={CX} cy={CY} r={660} fill="url(#ha)" opacity={0.85 + 0.05 * wave(t, 3)} />
        {/* rantai + tudung */}
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={CX} cy={8 + i * 31} rx={i % 2 ? 4 : 11} ry={20} fill="none" stroke="url(#br)" strokeWidth={7} />)}
        <path d={`M${CX - 24} 212H${CX + 24}L${CX + 40} 244C${CX + 100} 258 ${CX + 128} 286 ${CX + 132} 312H${CX - 132}C${CX - 128} 286 ${CX - 100} 258 ${CX - 40} 244Z`} fill="url(#br)" stroke="#3a1c08" strokeWidth={4} />
        {/* sfera */}
        <circle cx={CX} cy={CY} r={RA + 4} fill="#1c0b12" />
        {TILES.map((q, i) => { const p = q.v.map(([a, b]) => pr(a, b)), z = p.reduce((s, v) => s + v[2], 0) / p.length; if (z < 0.03) return null; const d = 'M' + p.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z'; return <path key={i} d={d} fill={q.c} opacity={0.55 + 0.45 * z} stroke={q.c} strokeWidth={q.n ? 2.5 : 1} strokeLinejoin="round" />; })}
        <circle cx={CX} cy={CY} r={RA + 4} fill="url(#in)" /><circle cx={CX} cy={CY} r={RA + 3} fill="none" stroke="#e9b95e" strokeWidth={4} opacity={0.7} />
        <path d={`M${CX - 205} ${CY - 120}A238 238 0 0 1 ${CX - 96} ${CY - 216}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.5} />
        <path d={`M${CX - 128} 306H${CX + 128}V324H${CX - 128}Z`} fill="url(#br)" /><path d={Array.from({length: 15}, (_, i) => `M${CX - 122 + i * 17.4} 326a8.7 8.7 0 0 0 17.4 0`).join('')} fill="url(#br)" />
        <path d={`M${CX - 80} 830H${CX + 80}C${CX + 66} 862 ${CX + 30} 876 ${CX + 16} 890C${CX + 12} 910 ${CX + 6} 922 ${CX} 936C${CX - 6} 922 ${CX - 12} 910 ${CX - 16} 890C${CX - 30} 876 ${CX - 66} 862 ${CX - 80} 830Z`} fill="url(#br)" stroke="#3a1c08" strokeWidth={4} />
        <g transform={`rotate(${wave(t, 1) * 5} ${CX} 936)`}><path d={`M${CX} 936V962`} stroke="#c98a35" strokeWidth={5} /><path d={`M${CX - 13} 962H${CX + 13}L${CX + 20} 1046H${CX - 20}Z`} fill="#b3263f" /><path d={[-12, -6, 0, 6, 12].map((x) => `M${CX + x * 0.7} 966L${CX + x * 1.3} 1044`).join('')} stroke="#ff7d86" strokeWidth={2} /></g>
      </svg>
    </AbsoluteFill>
  );
};
