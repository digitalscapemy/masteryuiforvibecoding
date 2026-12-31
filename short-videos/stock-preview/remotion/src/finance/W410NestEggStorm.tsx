import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pastel minyak: telur emas kekal selamat dalam sarang walaupun dahan dipukul ribut. */
const R = mulberry32(21);
const STROKES = Array.from({length: 330}, () => ({x: R() * 2100 - 90, y: R() * 1000, l: 60 + R() * 190, w: 10 + R() * 26, c: ['#5d7288', '#6f8798', '#48596f', '#8ba0a8', '#3c4a62', '#a3b1ae'][Math.floor(R() * 6)], b: (R() - 0.5) * 40, o: 0.25 + R() * 0.4}));
const TWIG = Array.from({length: 190}, () => { const a = R() * TAU, k = 0.62 + R() * 0.42, up = Math.sin(a); return {x: Math.cos(a) * 235 * k, y: up * 74 * k + (up > 0 ? 26 + R() * 50 : 0), r: (Math.cos(a) * -38) + (R() - 0.5) * 60 + (up > 0 ? 0 : 0), l: 70 + R() * 95, w: 5 + R() * 8, c: ['#8a5a30', '#b98246', '#5f3b22', '#d2a263', '#77492a', '#3f2718'][Math.floor(R() * 6)], f: up > 0, g: up};});
const LV = Array.from({length: 24}, () => ({x: R() * W, y: 60 + R() * 900, p: R(), s: 0.5 + R() * 0.8, k: R() > 0.5 ? 2 : 1, a: 40 + R() * 90, c: ['#7f9a4d', '#c98a3a', '#a4b45c', '#d46a35'][Math.floor(R() * 4)]}));
const RAIN = Array.from({length: 70}, () => ({x: R(), p: R(), l: 50 + R() * 90, k: R() > 0.4 ? 3 : 2, o: 0.2 + R() * 0.35}));
const leaf = 'M0 0C22 -34 70 -40 112 -8C74 26 26 26 0 0Z';
export const W410NestEggStorm: React.FC = () => {
  const t = useT(), g = wave(t, 1) * 0.6 + wave(t, 3, 0.1) * 0.3 + wave(t, 5, 0.3) * 0.12, dip = 26 * g, bend = 3.4 * g;
  const br = [[1980, 560, 74], [1700, 690 + dip * 0.3, 58], [1440, 770 + dip * 0.7, 46], [1160, 790 + dip * 1.05, 34], [900, 742 + dip * 1.6, 22], [690, 668 + dip * 2.2, 10]];
  const L = br.map(([x, y, w]) => `${x} ${y - w / 2}`), M = [...br].reverse().map(([x, y, w]) => `${x} ${y + w / 2}`);
  const Lf: React.FC<{x: number; y: number; r: number; s: number; c: string; p: number}> = ({x, y, r, s, c, p}) => <g transform={`translate(${x} ${y}) rotate(${r + g * 16 + wave(t, 6, p) * 7}) scale(${s})`}><path d={leaf} fill="#2f3f2a" transform="translate(4 8)" opacity={0.5} /><path d={leaf} fill={c} /><path d="M12 -8C40 -26 70 -26 96 -10" stroke="#e8e0a0" strokeWidth={8} opacity={0.45} fill="none" strokeLinecap="round" strokeDasharray="22 7" /><path d="M4 0L104 -6" stroke="#4b5b30" strokeWidth={4} /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fa3ab" /><stop offset="0.5" stopColor="#596c82" /><stop offset="1" stopColor="#2f3a50" /></linearGradient>
        <radialGradient id="eg" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff7c6" /><stop offset="0.3" stopColor="#ffd45c" /><stop offset="0.7" stopColor="#dc942a" /><stop offset="1" stopColor="#8a4f14" /></radialGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {STROKES.map((s, i) => <path key={i} d={`M${s.x + wave(t, 1, s.y / 900 + i * 0.01) * 34} ${s.y}q${s.l / 2} ${s.b} ${s.l} ${s.b * 0.3}`} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={s.o} />)}
      {RAIN.map((r, i) => { const u = (t * r.k + r.p) % 1, x = r.x * 2300 - 80 - u * 330, y = -120 + u * 1300; return <path key={i} d={`M${x} ${y}l${-r.l * 0.27} ${r.l}`} stroke="#d5e0e0" strokeWidth={4} strokeLinecap="round" opacity={r.o} />; })}
      <circle cx={1240} cy={620 + dip} r={420} fill="url(#gw)" />
      <path d={`M${L.join('L')}L${M.join('L')}Z`} fill="#3a2720" stroke="#3a2720" strokeWidth={14} strokeLinejoin="round" />
      <path d={'M' + br.map(([x, y, w]) => `${x} ${y - w * 0.22}`).join('L')} stroke="#9a6b48" strokeWidth={13} fill="none" strokeDasharray="60 22 120 16" strokeLinecap="round" /><path d={'M' + br.map(([x, y, w]) => `${x} ${y + w * 0.2}`).join('L')} stroke="#6a4632" strokeWidth={10} fill="none" strokeDasharray="90 30" strokeLinecap="round" />
      <path d={`M1430 ${762 + dip * 0.7}C1500 ${650 + dip} 1560 ${560 + dip * 1.4} 1650 ${470 + dip * 2}M960 ${752 + dip * 1.5}C900 ${650 + dip * 1.8} 860 ${600 + dip * 2} 790 ${560 + dip * 2.4}`} stroke="#3a2720" strokeWidth={17} fill="none" strokeLinecap="round" />
      <Lf x={1650} y={470 + dip * 2} r={-60} s={1.25} c="#8aa552" p={0.1} /><Lf x={1610} y={510 + dip * 1.8} r={200} s={1.1} c="#6f8a45" p={0.4} /><Lf x={1560} y={560 + dip * 1.5} r={-10} s={1.1} c="#a7b862" p={0.7} />
      <Lf x={790} y={560 + dip * 2.4} r={210} s={1.2} c="#9bb058" p={0.2} /><Lf x={840} y={590 + dip * 2.1} r={-80} s={1.05} c="#748f48" p={0.5} /><Lf x={690} y={668 + dip * 2.2} r={170} s={1.3} c="#c08a3c" p={0.8} /><Lf x={760} y={690 + dip * 2} r={120} s={1.05} c="#8aa552" p={0.3} />
      <g transform={`translate(1240 ${708 + dip}) rotate(${-bend * 1.4})`}>
        <ellipse cy={36} rx={226} ry={86} fill="#2a1a12" />
        {TWIG.filter((w) => !w.f).map((w, i) => <path key={i} transform={`translate(${w.x} ${w.y}) rotate(${w.r})`} d={`M${-w.l / 2} 0q${w.l / 2} -12 ${w.l} 0`} stroke={w.c} strokeWidth={w.w} strokeLinecap="round" fill="none" />)}
        <ellipse cy={8} rx={186} ry={48} fill="#24150e" /><g transform={`rotate(${bend * 1.8 + wave(t, 2, 0.2) * 2}) translate(0 -62)`}><path d="M-108 34C-108 -54 -56 -134 0 -134C56 -134 108 -54 108 34C108 96 60 122 0 122C-60 122 -108 96 -108 34Z" fill="url(#eg)" /><path d="M-70 -20C-62 -66 -36 -100 -10 -110" stroke="#fffbe0" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.8} strokeDasharray="60 14 20" /><path d="M84 40C80 80 48 104 10 108M92 10C94 0 90 -20 84 -34" stroke="#f0b048" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} /></g>
        {TWIG.filter((w) => w.f).sort((a, b) => a.y - b.y).map((w, i) => <path key={i} transform={`translate(${w.x} ${w.y + 6}) rotate(${w.r})`} d={`M${-w.l / 2} 0q${w.l / 2} 14 ${w.l} -2`} stroke={w.c} strokeWidth={w.w} strokeLinecap="round" fill="none" />)}
      </g>
      {LV.map((l, i) => { const u = (t * l.k + l.p) % 1, x = W + 160 - u * (W + 340), y = l.y + Math.sin(u * TAU * 2 + l.p * 9) * l.a; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 720 + l.p * 360}) scale(${l.s * 0.7})`}><path d={leaf} fill={l.c} /><path d="M10 -4L98 -6" stroke="#3b3a20" strokeWidth={5} opacity={0.6} /></g>; })}
    </svg></AbsoluteFill>
  );
};
