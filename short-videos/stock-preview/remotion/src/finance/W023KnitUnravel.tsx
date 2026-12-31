import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kain kait bermotif graf jatuh; baris atas terurai dari kanan ke kiri sambil bebola benang berpusing, kemudian terjalin semula. */
const CW = 40, RH = 34, NC = 32, NR = 30, OX = 60, OY = 210, r = mulberry32(14);
const LV = [7, 6, 6, 5, 7, 8, 8, 7, 9, 11, 12, 11, 13, 13, 12, 14, 16, 16, 15, 17, 18, 20, 19, 19, 21, 22, 22, 23, 25, 24, 26, 26].map((v) => v - 1);
const BG = ['#f3ead7', '#c8372f', '#3f6d4e', '#e0d2b6'];
const col = (c: number, w: number) => { const v = LV[c]; if (w === v || w === v + 1 || (c > 0 && w > Math.min(v, LV[c - 1]) && w < Math.max(v, LV[c - 1]) + 1)) return 1; if (w > v + 1) return (c + w) % 4 === 0 && w % 2 === 0 ? 2 : 0; return (c * 3 + w) % 9 === 0 ? 3 : 0; };
const TOT = NC * 6;
const stitch = (c: number, w: number, dy: number) => { const x = OX + c * CW + CW / 2, y = OY + w * RH + dy; return `M${x} ${(y + 34).toFixed(1)}q-19 -10 -16 -33M${x} ${(y + 34).toFixed(1)}q19 -10 16 -33`; };
const FUZ = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, a: r() * 360, l: 20 + r() * 50}));
export const W023KnitUnravel: React.FC = () => {
  const t = useT(), e = 0.5 - 0.5 * Math.cos(TAU * t), k = e * (TOT - 14) + 6, fr = Math.floor(k / NC), fc = NC - (k - fr * NC); // baris fr, lajur fc = sempadan
  const d = ['', '', '', '']; 
  for (let w = 0; w < NR; w++) for (let c = 0; c < NC; c++) { if (w < fr || (w === fr && c >= Math.floor(fc))) continue; const near = Math.exp(-(((c - fc) / 3.4) ** 2)) * (w === fr ? 1 : w === fr + 1 ? 0.5 : 0); d[col(c, w)] += stitch(c, w, -near * 9 + 1.6 * wave(t, 1, c / 26 + w / 40)); }
  const fx = OX + fc * CW, fy = OY + fr * RH + 6, BX = 1610, BY = 770, R = 172 + 26 * e;
  // benang longgar: gelung sisa jahitan antara sempadan dan bebola
  const Y: string[] = []; const n = 90, amp = 15; for (let i = 0; i <= n; i++) { const u = i / n, x = fx + (BX - 60 - fx) * u, base = fy - 70 * Math.sin(u * Math.PI * 0.9) + (BY - R + 26 - fy) * u ** 2.6, w = amp * Math.sin(u * 60 - t * TAU * 3) * (1 - u) ** 0.8 * Math.min(1, u * 9); Y.push(`${x.toFixed(1)} ${(base + w + 10 * wave(t, 2, u)).toFixed(1)}`); }
  const yarn = 'M' + Y.join('L'), rot = -e * 900;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(120deg, #6d5a4c, #54443a 60%, #3e312a)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w23b" cx=".36" cy=".3" r=".78"><stop offset="0" stopColor="#ef6a58" /><stop offset=".55" stopColor="#c8372f" /><stop offset="1" stopColor="#6f1616" /></radialGradient>
          <radialGradient id="w23s"><stop offset="0" stopColor="#17100c" stopOpacity=".65" /><stop offset="1" stopColor="#17100c" stopOpacity="0" /></radialGradient>
          <clipPath id="w23c"><circle r={R} /></clipPath>
        </defs>
        {Array.from({length: 36}, (_, i) => <path key={i} d={`M${i * 60 - 200} -10L${i * 60 + 160} 1090`} stroke="#80695a" strokeWidth={20} opacity={0.16} />)}
        {FUZ.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} ${8 * wave(t, 1, i / 9)} ${f.l} 0`} stroke="#9a8270" strokeWidth={2} opacity={0.3} fill="none" />)}
        <path d={`M${OX + 14} ${OY + (fr + 1) * RH + 30}H${OX + NC * CW + 18}V1100H${OX + 14}Z`} fill="#1d1410" opacity={0.45} /><path d={`M${OX} ${OY + (fr + 1) * RH + 10}H${OX + NC * CW}V1100H${OX}Z`} fill="#8b7a64" />
        {d.map((p, i) => <g key={i} fill="none" strokeLinecap="round"><path d={p} stroke={['#b3a07e', '#7c1a17', '#22402d', '#a08c69'][i]} strokeWidth={17} /><path d={p} stroke={BG[i]} strokeWidth={12.5} /><path d={p} stroke="#fff" strokeOpacity={i === 0 ? 0.55 : 0.25} strokeWidth={3} strokeDasharray="7 5" /></g>)}
        <g transform="translate(14 22)" opacity={0.35}><path d={yarn} fill="none" stroke="#17100c" strokeWidth={15} /></g>
        <path d={yarn} fill="none" stroke="#7c1a17" strokeWidth={15} strokeLinecap="round" /><path d={yarn} fill="none" stroke="#e0503f" strokeWidth={10} strokeLinecap="round" /><path d={yarn} fill="none" stroke="#ffb3a0" strokeWidth={3} strokeDasharray="8 7" />
        <ellipse cx={BX + 20} cy={BY + R * 0.88} rx={R * 1.2} ry={R * 0.3} fill="url(#w23s)" />
        <g transform={`translate(${BX} ${BY})`}><circle r={R} fill="url(#w23b)" /><g clipPath="url(#w23c)" transform={`rotate(${rot})`}>{[0, 62, 121].map((a, q) => <g key={a} transform={`rotate(${a})`} fill="none">{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-R} ${(i - 4) * 21 - q * 5}Q0 ${(i - 4) * 21 + 80 - q * 5} ${R} ${(i - 4) * 21 - q * 5}`} stroke={i % 2 ? '#8f1f1b' : '#f0705c'} strokeWidth={7} opacity={0.5} />)}</g>)}</g><circle r={R} fill="none" stroke="#5a1010" strokeWidth={5} opacity={0.4} /><ellipse cx={-R * 0.34} cy={-R * 0.44} rx={R * 0.3} ry={R * 0.16} fill="#fff" opacity={0.16} transform="rotate(-30)" /></g>
        <g transform="translate(1500 996) rotate(-9)"><rect x={-240} width={620} height={17} rx={8} fill="#1d1410" opacity={0.4} transform="translate(10 16)" /><rect x={-240} width={620} height={17} rx={8} fill="#d9b27a" /><rect x={-240} y={3} width={620} height={5} rx={2} fill="#f5dcae" /><circle cx={384} cy={8} r={23} fill="#3f6d4e" /><path d="M-240 0l-40 8.5l40 8.5Z" fill="#d9b27a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
