import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran kayu: keratan batang dari atas, gelang tahun lahir di teras dan mengembang hingga ke kulit. */
const CX = 1290, CY = 545, R = 430, N = 26, SH = 4;
const r = mulberry32(414);
// medan bentuk statik (sudut, jejari) supaya gelang yang bergerak sentiasa muat
const warp = (a: number, q: number) => 1 + q * (0.045 * Math.sin(2 * a + 0.6) + 0.03 * Math.sin(3 * a + 2) + 0.018 * Math.sin(5 * a + 1) + 0.01 * Math.sin(9 * a)) - 0.11 * q * Math.exp(-(((a - 2.2) / 0.22) ** 2));
const pt = (a: number, rad: number) => { const q = rad / R, k = rad * warp(a, Math.min(1.15, q)); return `${(CX - 34 * (1 - q) + Math.cos(a) * k).toFixed(1)} ${(CY + 22 * (1 - q) + Math.sin(a) * k).toFixed(1)}`; };
const ring = (rad: number, j = 0, amp = 0) => { let d = ''; const n = 120; for (let i = 0; i < n; i++) { const a = (i / n) * TAU - 1.2; d += (i ? 'L' : 'M') + pt(a, rad + amp * Math.sin(a * 23 + j) * Math.sin(a * 7 + j * 2)); } return d + 'Z'; };
const BARK = (() => { let d = ''; const n = 150; for (let i = 0; i < n; i++) { const a = (i / n) * TAU - 1.2; d += (i ? 'L' : 'M') + pt(a, R + 46 + (i % 2 ? 9 : -9) + 9 * Math.sin(i * 1.7)); } return d + 'Z'; })();
const cracks = [0.35, 1.5, 2.2, 3.5, 4.6, 5.5].map((a, i) => ({a, l: 0.36 + r() * 0.4, w: 5 + r() * 8, i}));
const ticks = Array.from({length: 150}, (_, i) => ({a: (i / 150) * TAU - 1.2 + (r() - 0.5) * 0.02, l: 18 + r() * 24, w: 2 + r() * 4}));
const WIDTH = [5, 2.6, 3.8, 2.2], TONE = ['#7a3e1d', '#a9622f', '#8d4b23', '#b97440'];
const leaf = Array.from({length: 11}, (_, i) => ({x: [90, 260, 470, 690, 60, 640, 820, 1790, 1880, 1700, 380][i], y: [1010, 1050, 1010, 1060, 830, 930, 990, 1010, 880, 1070, 940][i], a: r() * 360, s: 0.7 + r() * 0.7, p: r(), c: i % 3}));
const gouge = Array.from({length: 190}, () => ({x: r() * W, y: r() * H, l: 40 + r() * 130, w: 1.5 + r() * 3}));

export const F414TreeRings: React.FC = () => {
  const t = useT();
  const rings = Array.from({length: N + 2 * SH}, (_, i) => ({k: i - SH, q: (i - SH + t * SH) / N})).filter((g) => g.q > 0 && g.q < 1.08);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3dfb8" /><stop offset="1" stopColor="#dcb983" /></linearGradient>
          <radialGradient id="wd" gradientUnits="userSpaceOnUse" cx={CX - 20} cy={CY} r={R * 1.05}><stop offset="0" stopColor="#c47a3c" /><stop offset="0.45" stopColor="#dd9d57" /><stop offset="0.8" stopColor="#efc27e" /><stop offset="1" stopColor="#f6d79d" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2cf" stopOpacity="0.5" /><stop offset="0.5" stopColor="#fff2cf" stopOpacity="0" /><stop offset="1" stopColor="#3a1608" stopOpacity="0.4" /></linearGradient>
          <clipPath id="cp"><path d={ring(R)} /></clipPath>
          <radialGradient id="sh"><stop offset="0.7" stopColor="#4a2410" stopOpacity="0.7" /><stop offset="1" stopColor="#4a2410" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {gouge.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.l / 2} ${-g.w * 3} ${g.l} 0q${-g.l / 2} ${-g.w} ${-g.l} 0Z`} fill="#b98a4e" opacity={0.28} />)}
        {leaf.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + 7 * wave(t, 2, l.p)}) scale(${l.s})`}><path d="M0 0C-40 -30 -56 -90 0 -170C56 -90 40 -30 0 0Z" fill="#6b2f16" opacity={0.3} transform="translate(9 12)" /><path d="M0 0C-40 -30 -56 -90 0 -170C56 -90 40 -30 0 0Z" fill={['#c0562a', '#d98a35', '#8f3d20'][l.c]} /><path d="M0 26L0 -150M0 -30L-26 -58M0 -30L26 -58M0 -66L-30 -96M0 -66L30 -96M0 -102L-20 -126M0 -102L20 -126" stroke="#f3dfb8" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
        <ellipse cx={CX + 34} cy={CY + 44} rx={R * 1.36} ry={R * 1.3} fill="url(#sh)" />
        <path d={BARK} fill="#3d1c0f" /><path d={ring(R + 30, 3, 6)} fill="#6d3619" /><path d={ring(R + 13, 1, 4)} fill="#2d130b" /><path d={ring(R)} fill="url(#wd)" />
        {ticks.map((k, i) => { const a = pt(k.a, R + 42), b = pt(k.a + 0.012, R + 42 - k.l * 0.7); return <path key={i} d={`M${a}L${b}`} stroke={i % 3 ? '#b86f38' : '#e6a35c'} strokeWidth={k.w} strokeLinecap="round" />; })}
        <g clipPath="url(#cp)">
          {rings.map(({k, q}) => { const j = (k + 400) % SH, rad = q * R, o = Math.min(1, q * 9); return <g key={k} opacity={o}><path d={ring(rad, 0, 3 * q)} fill="none" stroke={TONE[j]} strokeWidth={WIDTH[j] * (0.7 + 0.9 * q)} /><path d={ring(rad + 5 + 4 * q, 0, 3 * q)} fill="none" stroke="#fff0c9" strokeOpacity={0.55} strokeWidth={1.6 + 1.2 * q} />{j === 0 && <path d={ring(rad - 7 * q, 0, 3 * q)} fill="none" stroke="#7a3e1d" strokeOpacity={0.45} strokeWidth={9 * q} strokeDasharray={`${3} ${7}`} />}</g>; })}
          {Array.from({length: 84}, (_, i) => { const a = (i / 84) * TAU, l = 0.3 + 0.68 * Math.abs(Math.sin(i * 7.3)); return <path key={i} d={`M${pt(a, R * (l - 0.16))}L${pt(a, R * l)}`} stroke="#fff2d0" strokeOpacity={0.35} strokeWidth={2.4} strokeLinecap="round" />; })}
          {cracks.map((c) => { const p = Array.from({length: 7}, (_, i) => { const u = i / 6; return [pt(c.a + 0.02 * Math.sin(i * 2.1 + c.i) - (c.w / R) * u * 0.9, R * (1 - c.l + c.l * 1.08 * u)), pt(c.a + 0.02 * Math.sin(i * 2.1 + c.i) + (c.w / R) * u * 0.9, R * (1 - c.l + c.l * 1.08 * u))]; }); return <path key={c.i} d={'M' + p.map((x) => x[0]).join('L') + 'L' + p.map((x) => x[1]).reverse().join('L') + 'Z'} fill="#2d130b" />; })}
          <path d={ring(R)} fill="url(#lt)" />
          <circle cx={CX - 34} cy={CY + 22} r={9 + 2 * wave(t, SH)} fill="#4b210f" />
        </g>
        {Array.from({length: 5}, (_, i) => <g key={i} transform={`translate(${CX - 330 + i * 26} ${CY + 372 + i * 17}) rotate(${-28 + 6 * wave(t, 2, i * 0.2)})`}><path d="M-34 0C-30 -34 30 -34 34 0C20 9 -20 9 -34 0Z" fill={i % 2 ? '#e0913d' : '#c76a2b'} /><path d="M-24 2L0 -14M-8 5L2 -14M10 5L4 -14M24 2L6 -14" stroke="#f9ddb0" strokeWidth={2.4} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
