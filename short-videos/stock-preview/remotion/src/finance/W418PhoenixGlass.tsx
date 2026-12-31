import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca warna: phoenix bangkit, cahaya merambat helai demi helai pada sayap dan ekor. */
const CX = 1080, CY = 560;
type G = {d: string; c: [number, number, number]; ph: number};
const q = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const RAMP: [number, number, number][] = [[255, 214, 92], [250, 160, 44], [232, 92, 36], [190, 34, 48], [120, 18, 62]];
const PIECES: G[] = (() => {
  const o: G[] = [], r = mulberry32(9);
  const plume = (x: number, y: number, a: number, l: number, w: number, k: number, ph: number, n = 3) => { for (let j = 0; j < n; j++) { const f = (v: number) => w * Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.88)) ** 0.7, u0 = j / n, u1 = (j + 1) / n, ca = Math.cos(a), sa = Math.sin(a), P = (u: number, s: number) => { const cur = a + 0.35 * u * u * Math.sign(ca || 1) * -1 * 0.7; const c = Math.cos(cur), t = Math.sin(cur); return q(x + c * l * u - t * s * f(u), y + t * l * u + c * s * f(u)); }; void ca; void sa; const um = (u0 + u1) / 2; o.push({d: `M${P(u0, -1)}Q${P(um, -1.08)} ${P(u1, -1)}L${P(u1, 1)}Q${P(um, 1.08)} ${P(u0, 1)}Z`, c: RAMP[Math.min(4, k + j)], ph: ph + u0 * 0.22}); } };
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + s * (0.42 + i * 0.185); plume(CX + s * (70 + i * 6), CY - 40 + i * 15, a, 520 - i * 24 + (i === 0 ? -60 : 0), 34, 1, 0.1 + i * 0.05, 4); }
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + s * (0.62 + i * 0.25); plume(CX + s * 56, CY - 30 + i * 18, a, 240 - i * 10, 30, 0, 0.02 + i * 0.05, 2); }
  });
  for (let i = 0; i < 7; i++) plume(CX, CY + 120, Math.PI / 2 + (i - 3) * 0.24, 400 - Math.abs(i - 3) * 26, 28, 0, 0.3 + Math.abs(i - 3) * 0.05, 4);
  void r; return o;
})();
const BG = (() => { const o: {d: string; k: number; a: number; r: number}[] = [], R = [0, 210, 400, 600, 830, 1100, 1500]; for (let j = 1; j < R.length; j++) { const n = 10 + j * 4; for (let i = 0; i < n; i++) { const a = (i + (j % 2) * 0.5) / n * TAU, b = a + TAU / n; const P = (r: number, an: number) => q(CX + Math.cos(an) * r, 640 + Math.sin(an) * r); o.push({d: `M${P(R[j - 1], a)}L${P(R[j], a)}A${R[j]} ${R[j]} 0 0 1 ${P(R[j], b)}L${P(R[j - 1], b)}${R[j - 1] ? `A${R[j - 1]} ${R[j - 1]} 0 0 0 ${P(R[j - 1], a)}` : ''}Z`, k: (i * 7 + j * 3) % 5, a: i / n, r: j}); } } return o; })();
export const W418PhoenixGlass: React.FC = () => {
  const t = useT();
  const COB = [[24, 62, 138], [18, 48, 116], [32, 84, 164], [14, 38, 96], [40, 104, 176]];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="sun" gradientUnits="userSpaceOnUse" cx={CX} cy={640} r={760}><stop offset="0" stopColor="#ffb35c" stopOpacity="0.85" /><stop offset="0.45" stopColor="#d2436a" stopOpacity="0.35" /><stop offset="1" stopColor="#0b1a40" stopOpacity="0" /></radialGradient><radialGradient id="vg" cx="0.55" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#040816" stopOpacity="0" /><stop offset="1" stopColor="#040816" stopOpacity="0.75" /></radialGradient>
        <linearGradient id="bdy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe48c" /><stop offset="1" stopColor="#e0701f" /></linearGradient></defs>
      <rect width={W} height={H} fill="#0a1020" />
      {BG.map((b, i) => { const k = 0.82 + 0.3 * (0.5 + 0.5 * wave(t, 1, b.a * 2 - b.r * 0.13)); const c = COB[b.k]; return <path key={i} d={b.d} fill={`rgb(${c.map((v) => Math.round(Math.min(255, v * k * 1.25))).join(',')})`} stroke="#0a0d18" strokeWidth={8} strokeLinejoin="round" />; })}
      <circle cx={CX} cy={640} r={760} fill="url(#sun)" opacity={0.8 + 0.2 * wave(t, 1)} />
      <g stroke="#0a0d18" strokeWidth={7} strokeLinejoin="round">
        {PIECES.map((p, i) => { const g = Math.max(0, wave(t, 2, -p.ph * 1.4)) ** 2, m = 0.78 + 0.5 * g; return <path key={i} d={p.d} fill={`rgb(${p.c.map((v, n) => Math.round(Math.min(255, v * m + g * [30, 44, 30][n]))).join(',')})`} />; })}
        <path d={`M${CX} ${CY - 150}C${CX + 78} ${CY - 120} ${CX + 92} ${CY + 40} ${CX} ${CY + 170}C${CX - 92} ${CY + 40} ${CX - 78} ${CY - 120} ${CX} ${CY - 150}Z`} fill="url(#bdy)" />{[-90, -40, 10, 60, 106].map((y, i) => <path key={i} d={`M${CX - 74 + i * 7 + (i === 0 ? 22 : 0)} ${CY + y}Q${CX} ${CY + y + 46} ${CX + 74 - i * 7 - (i === 0 ? 22 : 0)} ${CY + y}`} fill="none" strokeWidth={6} />)}<path d={`M${CX} ${CY - 100}V${CY + 160}`} strokeWidth={5} />
        <path d={`M${CX - 44} ${CY - 128}C${CX - 60} ${CY - 220} ${CX - 40} ${CY - 300} ${CX + 24} ${CY - 312}C${CX + 78} ${CY - 312} ${CX + 92} ${CY - 262} ${CX + 70} ${CY - 236}C${CX + 40} ${CY - 214} ${CX + 36} ${CY - 180} ${CX + 44} ${CY - 128}Z`} fill="#ffc247" /><path d={`M${CX + 76} ${CY - 292}L${CX + 152} ${CY - 262}L${CX + 74} ${CY - 240}Z`} fill="#fff0c2" /><path d={`M${CX - 40} ${CY - 190}Q${CX} ${CY - 176} ${CX + 42} ${CY - 194}`} fill="none" strokeWidth={5} />
        {[[-10, -64, 116], [-34, -22, 100], [-56, 14, 78]].map(([a, , l], i) => <path key={i} transform={`translate(${CX + 14 - i * 20} ${CY - 304 + i * 14}) rotate(${a + wave(t, 1, i * 0.1) * 3})`} d={`M-9 0C-18 ${-l * 0.5} -6 ${-l} 6 ${-l}C20 ${-l * 0.7} 14 ${-l * 0.3} 11 0Z`} fill={['#ff8a3a', '#e0482e', '#b8263c'][i]} />)}
        <circle cx={CX + 44} cy={CY - 276} r={9} fill="#0a0d18" />
      </g>
      {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.137) % 1, x = CX - 460 + ((i * 211) % 920) + 40 * wave(t, 1, i * 0.3), y = 1080 - u * 900; return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 40 + u * 360}) scale(${Math.sin(Math.PI * u)})`} d="M0 -13L8 0L0 13L-8 0Z" fill="#ffd97a" stroke="#0a0d18" strokeWidth={2.5} />; })}
      <rect width={W} height={H} fill="url(#vg)" />
    </svg></AbsoluteFill>
  );
};
