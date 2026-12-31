import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolaj kertas: pokok berdaun titisan darah di atas bukit; titisan gugur ke dalam botol, daun baru tumbuh menggantikannya. */
const R = mulberry32(146), DROP = 'M0 -34C16 -10 26 4 26 17A26 26 0 0 1 -26 17C-26 4 -16 -10 0 -34Z', COL = ['#d8303f', '#b71f35', '#ef5a58', '#e8433f', '#9c1830'];
const LV: {x: number; y: number; s: number; r: number; c: number; p: number}[] = []; { let g = 0; while (LV.length < 92 && g++ < 6000) { const a = R() * TAU, d = Math.sqrt(R()), x = Math.cos(a) * d * 420, y = Math.sin(a) * d * 262, s = 0.85 + R() * 0.75; if (LV.every((l) => Math.hypot(l.x - x, l.y - y) > 26 * (l.s + s) * 0.92)) LV.push({x, y, s, r: (x / 420) * 38 + (R() - 0.5) * 34, c: Math.floor(R() * 5), p: R()}); } LV.sort((a, b) => a.y - b.y); }
const FALL = [[-210, 170, 0], [-60, 214, 0.36], [96, 206, 0.68], [250, 160, 0.18], [-130, 200, 0.82], [176, 196, 0.5]];
const TORN = (y: number, s: number, amp: number) => { const r = mulberry32(s); let d = `M-20 ${H + 20}V${y}`; for (let x = -20; x <= W + 20; x += 24) d += `L${x} ${(y + amp * Math.sin(x / 330 + s) + (r() - 0.5) * 9).toFixed(1)}`; return `${d}V${H + 20}Z`; };
export const D146GivingTree: React.FC = () => {
  const t = useT(), CX = 1240, CY = 380, lvl = 0.52 + 0.05 * wave(t, 6);
  const Paper: React.FC<{d: string; f: string; dx?: number; dy?: number; e?: number}> = ({d, f, dx = 7, dy = 10, e = 0.2}) => <><path d={d} fill="#2a1420" opacity={e} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /></>;
  return (
    <AbsoluteFill style={{background: '#f7ead6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="fb" width="180" height="180" patternUnits="userSpaceOnUse">{Array.from({length: 34}, (_, i) => <path key={i} d={`M${(i * 53) % 180} ${(i * 97) % 180}l${6 + (i % 4) * 3} ${(i % 5) - 2}`} stroke={i % 2 ? '#fff' : '#c7a57c'} strokeWidth={1.4} opacity={0.6} />)}</pattern>
          <pattern id="ln" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M0 13H26" stroke="#20385e" strokeWidth={2.5} opacity={0.35} /></pattern>
          <pattern id="gd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx={11} cy={11} r={3} fill="#f7ead6" opacity={0.6} /></pattern>
        </defs>
        <rect width={W} height={H} fill="#f7ead6" /><rect width={W} height={H} fill="url(#fb)" />
        <Paper d="M210 330A210 210 0 1 1 209 329Z" f="#f5b469" e={0.12} /><g transform={`rotate(${wave(t, 1) * 3} 210 540)`}><path d="M210 330A210 210 0 1 1 209 329Z" fill="url(#gd)" /></g>
        {[[130, 210, 0.9, 0], [640, 150, 0.7, 0.4], [1700, 170, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 26} ${y}) scale(${s})`}><Paper d="M-150 30Q-170 -20 -110 -26Q-90 -84 -28 -62Q30 -100 72 -48Q140 -56 146 0Q170 30 130 34Z" f="#ffffff" e={0.13} /></g>)}
        <Paper d={TORN(800, 3, 50)} f="#c8d3dd" e={0.12} /><path d={TORN(800, 3, 50)} fill="url(#ln)" /><Paper d={TORN(890, 7, 34)} f="#20385e" dy={-6} e={0.16} />
        {/* batang */}
        <Paper d={`M1180 930C1212 830 1206 740 1196 660C1150 610 1070 560 1010 470L1032 458C1090 536 1160 580 1212 604C1212 520 1190 440 1160 380L1184 372C1222 430 1236 500 1242 570C1270 500 1290 440 1330 360L1354 372C1320 450 1296 530 1284 610C1340 580 1410 540 1470 460L1490 474C1440 560 1360 620 1288 668C1280 750 1290 840 1330 930Z`} f="#6b3b33" e={0.25} /><path d="M1236 920C1246 820 1242 720 1246 640M1262 920C1270 840 1262 760 1268 680" stroke="#8f5a48" strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* daun titisan bergoyang; satu gelombang berdegup */}
        {LV.map((l, i) => { const d = Math.hypot(l.x, l.y) / 460, b = Math.exp(-((((t * 5 - d * 0.3 + 5) % 1) - 0.4) ** 2) / 0.012); return <g key={i} transform={`translate(${CX + l.x} ${CY + l.y}) rotate(${l.r + wave(t, 2, l.p) * 6}) scale(${l.s * (1 + 0.09 * b)})`}><path d={DROP} fill="#2a0d18" opacity={0.24} transform="translate(5 8)" /><path d={DROP} fill={COL[l.c]} /><path d="M0 -34C-16 -10 -26 4 -26 17A26 26 0 0 0 0 43Z" fill="#fff" opacity={0.13} /></g>; })}
        {/* titisan gugur ke botol; daun baru tumbuh di tangkai sama */}
        {FALL.map(([x, y, p], i) => { const u = (t * 2 + p) % 1, x0 = CX + x, y0 = CY + y, gr = u < 0.4 ? u / 0.4 : 1, f = u > 0.55 ? (u - 0.55) / 0.45 : 0, tx = 1240 + ((i % 3) - 1) * 20, ff = f * f, yy = y0 + (912 - y0) * ff, xx = x0 + (tx - x0) * (f * f * (3 - 2 * f)); const k = gr * (3 - 2 * gr) * gr; return <g key={i} transform={`translate(${xx} ${yy}) rotate(${(1 - f) * wave(t, 4, p) * 7}) scale(${1.15 * k * (f > 0.93 ? (1 - f) / 0.07 : 1)})`}><path d={DROP} fill="#2a0d18" opacity={0.24} transform="translate(5 8)" /><path d={DROP} fill="#f0483f" /><path d="M-12 12A14 14 0 0 0 -2 28" stroke="#ffc9bd" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; })}
        {/* botol kertas di hadapan batang */}
        <g transform="translate(1240 936)"><Paper d="M-34 -96H34V-66C74 -48 92 -12 92 34V74Q92 100 66 100H-66Q-92 100 -92 74V34C-92 -12 -74 -48 -34 -66Z" f="#e9f1f0" e={0.3} /><path d={`M-80 ${84 - 150 * lvl}Q-40 ${72 - 150 * lvl + 7 * wave(t, 4)} 0 ${84 - 150 * lvl}T80 ${84 - 150 * lvl}V72Q80 88 62 88H-62Q-80 88 -80 72Z`} fill="#d8303f" /><path d="M0 26C-26 6 -24 -14 -10 -14C-3 -14 0 -8 0 -4C0 -8 3 -14 10 -14C24 -14 26 6 0 26Z" fill="#fff" transform="translate(0 44)" /><rect x={-44} y={-112} width={88} height={24} rx={6} fill="#f5b469" /><path d="M-66 -10C-72 14 -72 40 -68 66" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /></g>
        <Paper d={TORN(1030, 11, 14)} f="#ef8f6c" dy={-6} e={0.2} /><path d={TORN(1030, 11, 14)} fill="url(#gd)" />
        {[[180, 1012], [420, 1020], [760, 1016], [1560, 1022], [1780, 1012]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.2) * 7})`}><path d="M0 14V-54" stroke="#3f7a68" strokeWidth={7} /><path d="M0 -8C24 -14 36 -30 38 -46C16 -44 2 -30 0 -8ZM0 6C-24 0 -36 -14 -38 -30C-16 -28 -2 -14 0 6Z" fill="#57957f" /><circle cy={-60} r={13} fill="#f5b469" /></g>)}
        <rect width={W} height={H} fill="url(#fb)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};
