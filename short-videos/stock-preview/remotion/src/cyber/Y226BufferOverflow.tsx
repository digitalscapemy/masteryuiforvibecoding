import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** "Buffer overflow": gelas penuh kiub gula-gula data, kiub baru jatuh dan melimpah melantun ke meja. */
const R = mulberry32(226);
const GX = 640, TOP = 420, BOT = 930, TW = 235, BW = 175;
const COL: [string, string, string][] = [['#ff8fb4', '#ffc9da', '#d9527f'], ['#fff0c8', '#ffffff', '#e2bf7c'], ['#4fd6c9', '#b0fff4', '#1f938c'], ['#a78bfa', '#d9ccff', '#6b4fc4']];
const Cube: React.FC<{c: number; s: number}> = ({c, s}) => { const [m, l, d] = COL[c]; return <g><rect x={-s / 2} y={-s / 2} width={s} height={s} rx={s * 0.24} fill={d} /><rect x={-s / 2} y={-s / 2} width={s * 0.92} height={s * 0.9} rx={s * 0.23} fill={m} /><rect x={-s * 0.36} y={-s * 0.38} width={s * 0.5} height={s * 0.17} rx={s * 0.085} fill={l} /><circle cx={s * 0.24} cy={-s * 0.29} r={s * 0.07} fill={l} /><path d={`M${-s * 0.3} ${s * 0.3}Q0 ${s * 0.4} ${s * 0.26} ${s * 0.26}`} stroke={l} strokeWidth={s * 0.06} fill="none" opacity={0.6} strokeLinecap="round" /></g>; };
const IN = Array.from({length: 11}, (_, r) => { const y = BOT - 44 - r * 47, hw = BW + ((BOT - y) / (BOT - TOP)) * (TW - BW) - 36, n = Math.floor((hw * 2) / 56) + 1; return Array.from({length: n}, (_, i) => ({x: GX - hw + (n > 1 ? (i / (n - 1)) * hw * 2 : hw) + (R() - 0.5) * 10, y: y + (R() - 0.5) * 12, r: (R() - 0.5) * 60, c: Math.floor(R() * 4), s: 58 + R() * 8})); }).flat();
const HEAP = [[-170, 398], [-110, 388], [-50, 384], [12, 388], [74, 386], [134, 392], [186, 402], [-120, 346], [-62, 336], [0, 334], [60, 338], [118, 350], [-58, 290], [4, 284], [62, 294], [0, 238]].map(([x, y]) => ({x: GX + x, y, r: (R() - 0.5) * 70, c: Math.floor(R() * 4), s: 60 + R() * 8, p: R()}));
const FALL = Array.from({length: 12}, (_, i) => ({p: i / 12, d: i % 2 ? 1 : -1, v: 0.55 + R() * 0.75, c: i % 4, s: 56 + R() * 12, x: (R() - 0.5) * 80, r: R() * 360}));
const REST = Array.from({length: 15}, (_, i) => ({x: i < 6 ? 110 + R() * 260 : 930 + R() * 800, y: 950 + R() * 80, r: (R() - 0.5) * 80, c: Math.floor(R() * 4), s: 54 + R() * 14})).sort((a, b) => a.y - b.y);

export const Y226BufferOverflow: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffe4d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.35" r="0.95"><stop offset="0" stopColor="#fff8ee" /><stop offset="0.6" stopColor="#ffd9cc" /><stop offset="1" stopColor="#f7a8ac" /></radialGradient>
          <linearGradient id="tb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fe3d6" /><stop offset="1" stopColor="#36ab9f" /></linearGradient>
          <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.65" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#b7e6ff" stopOpacity="0.6" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0d5a55" stopOpacity="0.6" /><stop offset="1" stopColor="#0d5a55" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1500, 260, 190], [1740, 560, 110], [180, 200, 130], [1180, 130, 70]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y + 14 * wave(t, 1, i * 0.25)} r={r} fill="#fff" opacity={0.38} /><circle cx={x} cy={y + 14 * wave(t, 1, i * 0.25)} r={r * 0.68} fill="#fff" opacity={0.35} /></g>)}
        <path d="M0 880C500 866 1400 866 1920 880V1080H0Z" fill="url(#tb)" /><path d="M0 884C500 870 1400 870 1920 884" stroke="#d3fff8" strokeWidth={8} fill="none" />
        <ellipse cx={GX + 40} cy={948} rx={400} ry={52} fill="url(#sh)" />
        {REST.map((b, i) => <g key={i}><ellipse cx={b.x + 8} cy={b.y + b.s * 0.48} rx={b.s * 0.7} ry={b.s * 0.17} fill="#0d5a55" opacity={0.4} /><g transform={`translate(${b.x} ${b.y}) rotate(${b.r})`}><Cube c={b.c} s={b.s} /></g></g>)}
        <path d={`M${GX - TW} ${TOP}L${GX - BW} ${BOT - 20}Q${GX} ${BOT + 34} ${GX + BW} ${BOT - 20}L${GX + TW} ${TOP}Q${GX} ${TOP - 50} ${GX - TW} ${TOP}Z`} fill="#eafcff" opacity={0.5} />
        <ellipse cx={GX} cy={TOP} rx={TW} ry={34} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8} />
        {IN.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r})`}><Cube c={b.c} s={b.s} /></g>)}
        {HEAP.map((b, i) => <g key={i} transform={`translate(${b.x + 2.5 * wave(t, 12, b.p) * ((410 - b.y) / 170)} ${b.y + 3 * wave(t, 12, b.p)}) rotate(${b.r + 3 * wave(t, 6, b.p)})`}><Cube c={b.c} s={b.s} /></g>)}
        {/* gelas depan */}
        <path d={`M${GX - TW} ${TOP}L${GX - BW} ${BOT - 20}Q${GX} ${BOT + 34} ${GX + BW} ${BOT - 20}L${GX + TW} ${TOP}Q${GX} ${TOP + 62} ${GX - TW} ${TOP}Z`} fill="url(#gl)" /><path d={`M${GX - TW} ${TOP}L${GX - BW} ${BOT - 20}Q${GX} ${BOT + 34} ${GX + BW} ${BOT - 20}L${GX + TW} ${TOP}`} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinejoin="round" /><path d={`M${GX - TW} ${TOP}Q${GX} ${TOP + 62} ${GX + TW} ${TOP}`} stroke="#fff" strokeWidth={8} fill="none" />
        <path d={`M${GX - BW} ${BOT - 20}Q${GX} ${BOT + 34} ${GX + BW} ${BOT - 20}L${GX + BW + 3} ${BOT - 44}Q${GX} ${BOT + 8} ${GX - BW - 3} ${BOT - 44}Z`} fill="#d8f7ff" opacity={0.85} />
        <path d={`M${GX - TW + 40} ${TOP + 64}L${GX - BW + 20} ${BOT - 90}`} stroke="#fff" strokeWidth={22} opacity={0.75} strokeLinecap="round" /><path d={`M${GX - TW + 76} ${TOP + 84}L${GX - TW + 88} ${TOP + 200}`} stroke="#fff" strokeWidth={10} opacity={0.65} strokeLinecap="round" />
        {/* kiub jatuh, melantun di puncak dan melimpah */}
        {FALL.map((f, i) => {
          const u = (f.p + t * 2) % 1; let x = GX + f.x, y, r = f.r;
          if (u < 0.3) { const q = u / 0.3; y = -90 + 300 * q * q + 0; }
          else if (u < 0.72) { const q = (u - 0.3) / 0.42, y0 = 210; x += f.d * f.v * 430 * q; y = y0 - 250 * f.v * q * 0.9 + (742 + 250 * f.v * 0.9) * q * q; r += f.d * 400 * q; }
          else { const q = (u - 0.72) / 0.28; x += f.d * f.v * (430 + 250 * q); y = 952 - Math.abs(Math.sin(q * Math.PI * 2)) * 130 * (1 - q) ** 1.5; r += f.d * (400 + 230 * q); }
          const s = f.s * Math.min(1, (1 - u) * 14), sq = 1;
          return <g key={i}>{u > 0.55 ? <ellipse cx={x + 6} cy={984} rx={(s * 0.9 * (y - 200)) / 760} ry={9} fill="#0d5a55" opacity={0.35 * Math.min(1, (u - 0.55) * 8)} /> : null}<g transform={`translate(${x} ${y}) rotate(${r}) scale(${sq})`}><Cube c={f.c} s={s} /></g></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
