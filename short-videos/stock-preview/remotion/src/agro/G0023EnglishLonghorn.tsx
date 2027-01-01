import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Engraving: kepala English Longhorn, arsiran garis mengalir mengikut bentuk, daun oak gugur. */
const K = '#2c1c12';
const HD = [1010, 250, 900, 262, 810, 330, 760, 440, 700, 560, 640, 650, 622, 720, 660, 776, 740, 790, 830, 770, 900, 780, 960, 840, 1000, 930, 1010, 1100, 1980, 1100, 1980, 380, 1780, 320, 1560, 300, 1340, 250, 1160, 230];
const OAK = 'M0 60C-4 40 -6 34 -18 32C-34 30 -34 14 -24 10C-40 4 -36 -14 -22 -14C-32 -26 -18 -40 -6 -32C-6 -48 6 -48 6 -32C18 -40 32 -26 22 -14C36 -14 40 4 24 10C34 14 34 30 18 32C6 34 4 40 0 60Z';
const LF = R(4, 9, (r) => [200 + r() * 1700, r(), r(), 0.7 + r() * 0.7]);
const hatch = (x0: number, x1: number, y0: number, y1: number, g: number, f: (x: number, i: number) => number, off: number) => { let d = ''; for (let i = -1; y0 + i * g < y1; i++) { const y = y0 + (i + off) * g; d += 'M'; for (let x = x0; x <= x1; x += 30) d += `${x === x0 ? '' : 'L'}${x} ${(y + f(x, i + off)).toFixed(1)}`; } return d; };
export const G0023EnglishLonghorn: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 1.6, of = (t * 6) % 1, ear = gate(t * 2, 0.3, 0.36, 0.4, 0.5) * wave(t, 20) * 12, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.8) / 0.02);
  const hornN = [1070, 300, 1110, 430, 1080, 570, 990, 690, 860, 760, 730, 766], hornF = [960, 256, 860, 226, 750, 246, 650, 330, 590, 450, 570, 560];
  const ring = (p: number[], w0: number[], n: number) => Array.from({length: n}, (_, i) => { const u = ((i + t * 3) / n) % 1 * 5, a = Math.min(4, Math.floor(u)), f = u - a, x = p[a * 2] + (p[a * 2 + 2] - p[a * 2]) * f, y = p[a * 2 + 1] + (p[a * 2 + 3] - p[a * 2 + 1]) * f, q = w0[a] + (w0[a + 1] - w0[a]) * f, dx = p[a * 2 + 2] - p[a * 2], dy = p[a * 2 + 3] - p[a * 2 + 1], m = Math.hypot(dx, dy); return `M${x - dy / m * q} ${y + dx / m * q}Q${x + dx / m * q * 0.7} ${y + dy / m * q * 0.7} ${x + dy / m * q} ${y - dx / m * q}`; }).join('');
  return (
    <AbsoluteFill style={{background: '#ead9b6'}}><Svg>
      <defs><clipPath id="h"><path d={sm(HD)} /></clipPath>{rg('v', [[0, '#f6ead0'], [0.7, '#ead9b6'], [1, '#c9ab78']], 0.45, 0.45, 0.75)}<clipPath id="pt"><path d={sm([1180, 240, 1330, 250, 1420, 420, 1480, 700, 1420, 1100, 1120, 1100, 1160, 900, 1240, 640, 1210, 420])} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#v)" /><path d={hatch(0, 1920, 60, 640, 15, (x, i) => Math.sin(x / 170 + i * 0.35 + t * TAU) * 6, 0)} stroke={K} strokeWidth={1.8} opacity={0.17} fill="none" />
      <g opacity={0.55}>{R(8, 9, (r, i) => { const x = 40 + i * 92, y = 850, s = 60 + r() * 70; return <g key={i}><path d={`M${x} ${y}v${-s * 1.4}`} stroke={K} strokeWidth={8} /><path d={Array.from({length: 34}, () => { const a = r() * TAU, q = Math.sqrt(r()) * s; return `M${x + Math.cos(a) * q} ${y - s * 1.7 + Math.sin(a) * q * 0.9}q8 -12 16 0t16 0`; }).join('')} stroke={K} strokeWidth={3} fill="none" /></g>; })}<path d={hatch(0, 1100, 850, 1080, 13, (x, i) => Math.sin(x / 90 + i) * 4, 0)} stroke={K} strokeWidth={2.2} fill="none" /></g>
      <g transform={`rotate(${nd} 1500 900)`}>
        <path d={tube(hornF, [30, 30, 26, 20, 12, 2])} fill="#dfc79a" stroke={K} strokeWidth={5} /><path d={ring(hornF, [30, 30, 26, 20, 12, 2], 30)} stroke={K} strokeWidth={2.5} fill="none" />
        <path d={sm(HD)} fill="#d9a871" stroke={K} strokeWidth={7} />
        <g clipPath="url(#h)"><path d={sm([1120, 900, 1200, 640, 1180, 400, 1140, 220, 1340, 240, 1440, 440, 1490, 700, 1430, 1100, 1090, 1100])} fill="#f3e6c9" opacity={0} />
          <path d={hatch(560, 1980, 120, 1300, 13, (x, i) => 60 * Math.sin((x - 600) / 420) + 16 * Math.sin(x / 130 + i * 0.12), of)} stroke={K} strokeWidth={3} fill="none" opacity={0.8} />
          <path d="M1120 1100C1060 900 1180 780 1210 640C1230 520 1180 420 1120 380L1000 560L980 760L960 860L1000 1100Z" fill={K} opacity={0.22} /><path d={hatch(560, 1980, -200, 1500, 15, (x) => (x - 600) * 0.85, of)} transform="translate(0 -300)" stroke={K} strokeWidth={2.4} fill="none" opacity={0.32} />
          <path d={sm([880, 270, 980, 262, 900, 420, 820, 560, 740, 690, 700, 790, 620, 760, 640, 650, 740, 480, 800, 340])} fill="#f6ead0" opacity={0.94} /><path d={sm([1500, 290, 1700, 300, 1980, 360, 1980, 520, 1780, 440, 1580, 380])} fill="#f6ead0" opacity={0.94} />
          <path d={hatch(600, 1000, 300, 800, 26, (x) => -(x - 600) * 0.7 + 160, of)} stroke={K} strokeWidth={2} fill="none" opacity={0.55} />
        </g>
        <path d={sm(HD)} fill="none" stroke={K} strokeWidth={7} />
        <path d={sm([1090, 330, 1180, 290 + ear, 1300, 280 + ear * 1.6, 1370, 320 + ear * 1.6, 1310, 380 + ear, 1190, 400, 1110, 386])} fill="#c98f58" stroke={K} strokeWidth={6} /><path d={hairs([1130, 350, 1200, 330, 1310, 322], 26, 40, 3, 0.4, false)} stroke={K} strokeWidth={3} fill="none" />
        <path d={hairs([930, 262, 990, 246, 1060, 250], 60, 60, 6, -0.5, false)} stroke={K} strokeWidth={4} fill="none" />
        <g transform="translate(868 452)"><ellipse rx={36} ry={28} fill="#f6ead0" stroke={K} strokeWidth={5} /><circle r={19} fill={K} /><circle cx={-6} cy={-7} r={6} fill="#f6ead0" />{bl > 0.05 && <ellipse rx={36} ry={28 * bl} cy={-28 * (1 - bl)} fill="#d9a871" stroke={K} strokeWidth={4} />}<path d="M-46 -20Q0 -52 48 -14M-38 34Q0 46 40 30M-30 46Q4 58 36 44" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        <path d={sm([650, 690, 684, 676, 696, 704, 668, 720])} fill={K} /><path d="M640 756C690 760 730 744 764 720M700 640q20 30 10 60M730 626q20 34 8 70" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={tube(hornN, [40, 42, 36, 27, 15, 2])} fill="#ecd9ae" stroke={K} strokeWidth={6} /><path d={ring(hornN, [40, 42, 36, 27, 15, 2], 36)} stroke={K} strokeWidth={3} fill="none" /><path d={tube(hornN.slice(6), [25, 14, 2])} fill={K} opacity={0.45} />
      </g>
      {LF.map(([x, p, q, s], i) => { const u = (t + p) % 1; return <g key={i} transform={`translate(${x + wave(t, 2, q) * 70} ${u * 1220 - 70}) rotate(${q * 360 + wave(t, 2, q + 0.2) * 60}) scale(${s})`}><path d={OAK} fill="#c98f58" stroke={K} strokeWidth={4} /><path d="M0 60V-30M0 20L-18 8M0 20L18 8M0 -2L-16 -14M0 -2L16 -14" stroke={K} strokeWidth={3} /></g>; })}
      <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={K} strokeWidth={6} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={K} strokeWidth={2} />
    </Svg></AbsoluteFill>
  );
};
