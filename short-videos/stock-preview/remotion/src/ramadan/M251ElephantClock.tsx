import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam gajah al-Jazari sebagai miniatur manuskrip: bola jatuh dari burung ke mulut naga, naga menjongket, bola masuk ke pasu. */
const ease = (x: number) => x * x * (3 - 2 * x);
const key = (t: number, ks: [number, number][]) => {
  for (let i = 0; i < ks.length - 1; i++) if (t >= ks[i][0] && t <= ks[i + 1][0]) return ks[i][1] + (ks[i + 1][1] - ks[i][1]) * ease((t - ks[i][0]) / (ks[i + 1][0] - ks[i][0]));
  return ks[ks.length - 1][1];
};
const INK = '#3a2418';
const Rosette: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={2}>
    {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 0C${r * 0.5} ${-r * 0.4} ${r * 0.4} ${-r} 0 ${-r}C${-r * 0.4} ${-r} ${-r * 0.5} ${-r * 0.4} 0 0`} fill={i % 2 ? '#c8452f' : '#e0aa3e'} />)}
    <circle r={r * 0.25} fill="#f4e3b8" />
  </g>
);
/** Naga: badan melengkung dari tiang, seluruh leher berputar pada pangsi. */
const Dragon: React.FC<{tilt: number}> = ({tilt}) => (
  <g transform={`rotate(${tilt})`} stroke={INK} strokeWidth={3}>
    <path d="M-10 16C40 40 96 20 104 -34C112 -92 170 -104 200 -70L176 -52C158 -70 136 -62 130 -26C120 44 44 72 -16 40Z" fill="#3f8a78" />
    {Array.from({length: 9}, (_, i) => { const u = i / 8, x = 10 + 118 * u, y = 34 - 80 * u * u - (u > 0.8 ? 10 : 0); return <path key={i} d={`M${x - 7} ${y - 8}q8 10 16 0`} fill="none" stroke="#e8c765" strokeWidth={2.6} />; })}
    <path d="M182 -96C214 -100 238 -82 250 -66L214 -64L246 -46C222 -36 190 -44 178 -58Z" fill="#3f8a78" />
    <path d="M190 -94C184 -112 168 -116 158 -112C170 -106 174 -98 178 -88ZM204 -94C202 -112 190 -122 180 -122C190 -112 192 -102 194 -92Z" fill="#c8452f" />
    <circle cx={208} cy={-80} r={6} fill="#fbeec6" /><circle cx={210} cy={-80} r={2.6} fill={INK} stroke="none" />
    <circle r={27} fill="#e0aa3e" /><circle r={6} fill={INK} />
  </g>
);
const Vase: React.FC<{x: number; g: number}> = ({x, g}) => (
  <g transform={`translate(${x} 578)`} stroke={INK} strokeWidth={3}>
    <path d="M-34 -62H34L24 -44C54 -24 48 14 22 30H-22C-48 14 -54 -24 -24 -44Z" fill="#d39a35" />
    <path d="M-43 -12H43" /><path d="M-40 4H40" /><path d="M-34 -62H34" strokeWidth={6} />
    <circle cy={-4} r={5} fill="#c8452f" stroke="none" /><circle cx={-20} cy={-4} r={5} fill="#c8452f" stroke="none" /><circle cx={20} cy={-4} r={5} fill="#c8452f" stroke="none" />
    <ellipse cy={-64} rx={60} ry={26} fill="#ffe9a0" stroke="none" opacity={g} />
  </g>
);
const SPOTS = (() => { const r = mulberry32(4); return Array.from({length: 130}, () => [r() * W, r() * H, 1 + r() * 4, 0.05 + r() * 0.12]); })();

export const M251ElephantClock: React.FC = () => {
  const t = useT();
  const side = (o: number) => {
    const p = (t + o) % 1;
    const tilt = key(p, [[0, 0], [0.24, 0], [0.4, 46], [0.5, 46], [0.68, -4], [0.78, 0], [1, 0]]);
    const a = (tilt * Math.PI) / 180, mx = 226 * Math.cos(a) + 58 * Math.sin(a), my = 226 * Math.sin(a) - 58 * Math.cos(a);
    let b: [number, number] | null = null;
    if (p < 0.1) b = [40 + 180 * ease(p / 0.1), -248];
    else if (p < 0.24) b = [222, -248 + 188 * ((p - 0.1) / 0.14) ** 2];
    else if (p < 0.42) b = [mx, my];
    else if (p < 0.49) b = [mx - 14 * ((p - 0.42) / 0.07), my + 56 * ((p - 0.42) / 0.07) ** 2];
    return {k: Math.min(1, p / 0.03), tilt, b, g: Math.exp(-(((p - 0.49) / 0.03) ** 2)) * 0.8};
  };
  const L = side(0), R = side(0.5), sway = wave(t, 1) * 5, ear = wave(t, 2) * 5, spin = t * 360;
  const cx = 660;
  return (
    <AbsoluteFill style={{background: '#ecd9ad'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="p" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#f8ebc9" /><stop offset="0.7" stopColor="#ecd8a8" /><stop offset="1" stopColor="#c29a5e" /></radialGradient>
          <linearGradient id="el" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa8bd" /><stop offset="1" stopColor="#5e7b96" /></linearGradient>
          <pattern id="rug" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#b93c2b" /><path d="M28 4L52 28L28 52L4 28Z" fill="#234f7d" stroke="#e8c765" strokeWidth="3" /><circle cx="28" cy="28" r="7" fill="#e8c765" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#p)" />
        {SPOTS.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8a5c2a" opacity={o} />)}
        <rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke="#22507c" strokeWidth={10} /><rect x={62} y={62} width={W - 124} height={H - 124} fill="none" stroke="#c79433" strokeWidth={5} />
        {[[54, 54], [W - 54, 54], [54, H - 54], [W - 54, H - 54]].map(([x, y], i) => <Rosette key={i} x={x} y={y} r={38} a={22.5} />)}
        {/* tanah berumput */}
        <path d={`M70 962C300 930 700 940 1010 952C1300 962 1600 944 1850 956V1010H70Z`} fill="#8fa45a" stroke={INK} strokeWidth={3} />
        {Array.from({length: 24}, (_, i) => <g key={i} transform={`translate(${110 + i * 74} ${960 + (i % 3) * 14}) rotate(${wave(t, 2, i * 0.13) * 5})`}><path d="M0 0C-4 -16 -14 -24 -20 -26M0 0C0 -20 2 -30 4 -36M0 0C6 -16 14 -22 22 -24" stroke="#4d6b2e" strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={4} cy={-38} r={6} fill={i % 2 ? '#c8452f' : '#e0aa3e'} /></g>)}
        {/* gajah */}
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M470 850V946H556V840M760 850V946H842V820" fill="#4d6883" />
          <path d={`M352 660C330 700 ${322 + sway} 780 ${330 + sway * 2} 830`} fill="none" strokeWidth={13} /><path d={`M352 660C330 700 ${322 + sway} 780 ${330 + sway * 2} 830`} fill="none" stroke="#6d89a3" strokeWidth={7} />
          <path d="M346 700C346 612 450 590 640 592C780 590 880 580 930 560C1010 536 1096 584 1104 672C1106 700 1100 730 1090 748C1050 800 980 806 930 790L916 948H822L812 838C740 862 600 864 520 840L508 948H410L398 842C360 810 346 760 346 700Z" fill="url(#el)" />
          <g transform={`rotate(${sway * 0.9} 1080 690)`}><path d="M1040 690C1066 790 1072 850 1096 890C1118 924 1170 916 1172 880C1172 866 1156 862 1152 874C1146 892 1132 886 1128 868C1116 820 1118 750 1103 660Z" fill="#7690aa" stroke="none" /><path d="M1050 738C1070 800 1072 850 1096 890C1118 924 1170 916 1172 880C1172 866 1156 862 1152 874C1146 892 1132 886 1128 868C1116 820 1118 750 1104 664" fill="none" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${1076 + i * 5} ${752 + i * 20}q22 8 ${40 - i * 2} -4`} fill="none" strokeWidth={2.4} />)}</g>
          <path d="M1062 740C1096 790 1150 800 1186 770C1150 778 1118 758 1098 722Z" fill="#fff5da" />
          <g transform={`translate(966 610) scale(${1 - ear * 0.012} 1)`}><path d="M0 0C-60 -34 -104 6 -98 76C-94 128 -50 160 -16 142C20 120 34 30 0 0Z" fill="#9db4c7" /><path d="M-8 20C-50 4 -76 30 -72 78C-68 112 -42 130 -22 120" fill="none" strokeWidth={2.4} /></g>
          <circle cx={1040} cy={648} r={8} fill={INK} /><path d="M1020 636C1034 624 1054 628 1062 642" fill="none" strokeWidth={3} />
          {[430, 838].map((x) => <path key={x} d={`M${x - 14} 946q12 -14 24 0q12 -14 24 0q12 -14 24 0`} fill="#f4e3b8" strokeWidth={3} />)}
          <path d="M930 562C990 540 1060 560 1090 610C1060 616 1030 602 1012 590C990 604 956 596 930 562Z" fill="#c8452f" /><circle cx={1012} cy={586} r={9} fill="#e8c765" />
          <path d="M430 592C520 580 760 584 872 576L886 770C760 800 560 804 424 780Z" fill="url(#rug)" /><path d="M424 780C560 804 760 800 886 770" fill="none" stroke="#e8c765" strokeWidth={12} />
          {Array.from({length: 15}, (_, i) => <path key={i} d={`M${436 + i * 31} ${784 + Math.sin(i / 14 * Math.PI) * 14}v24`} stroke="#c79433" strokeWidth={6} />)}
        </g>
        {/* menara jam */}
        <g stroke={INK} strokeWidth={4}>
          <path d={`M${cx - 130} 588H${cx + 130}V612H${cx - 130}Z`} fill="#d39a35" />
          {[-112, -56, 56, 112].map((d) => <g key={d}><rect x={cx + d - 9} y={330} width={18} height={258} fill="#c8452f" /><path d={`M${cx + d - 9} 400h18M${cx + d - 9} 460h18M${cx + d - 9} 520h18`} stroke="#e8c765" strokeWidth={5} /></g>)}
          <path d={`M${cx - 102} 400C${cx - 60} 330 ${cx + 60} 330 ${cx + 102} 400V332H${cx - 102}Z`} fill="#22507c" />
          <circle cx={cx} cy={470} r={64} fill="#f7ecc9" /><g transform={`rotate(${spin} ${cx} 470)`}><circle cx={cx} cy={470} r={50} fill="#22507c" /><Rosette x={cx} y={470} r={44} /></g>
          {Array.from({length: 12}, (_, i) => <circle key={i} cx={cx + 57 * Math.cos((i * TAU) / 12)} cy={470 + 57 * Math.sin((i * TAU) / 12)} r={4} fill={((t * 12) % 12 | 0) === i ? '#ffcf3a' : '#8a5c2a'} strokeWidth={1.6} />)}
          <path d={`M${cx - 146} 306H${cx + 146}V334H${cx - 146}Z`} fill="#d39a35" />
          <path d={`M${cx - 120} 306C${cx - 124} 236 ${cx - 50} 226 ${cx} 176C${cx + 50} 226 ${cx + 124} 236 ${cx + 120} 306Z`} fill="#2d6a8f" />
          {[-70, -26, 26, 70].map((d) => <path key={d} d={`M${cx + d} 306C${cx + d * 1.05} 250 ${cx + d * 0.4} 226 ${cx} 180`} fill="none" stroke="#e8c765" strokeWidth={4} />)}
          {/* burung */}
          <g transform={`translate(${cx} 176) scale(${Math.cos(TAU * t) >= 0 ? 0.35 + 0.65 * Math.cos(TAU * t) : -0.35 + 0.65 * Math.cos(TAU * t)} 1)`}>
            <path d="M0 0V-16" strokeWidth={7} /><path d="M-54 -34C-90 -40 -100 -70 -122 -76C-96 -20 -50 -4 -6 -12C30 -16 40 -44 46 -60L72 -58L50 -76C36 -92 14 -84 10 -62C4 -40 -30 -52 -54 -34Z" fill="#e0aa3e" /><path d="M-60 -30C-40 -50 -8 -44 4 -30C-16 -20 -40 -18 -60 -30Z" fill="#c8452f" /><circle cx={36} cy={-68} r={3.4} fill={INK} /><path d="M26 -84C24 -100 34 -104 40 -106C36 -98 40 -92 40 -84Z" fill="#c8452f" />
          </g>
        </g>
        {/* tiang pangsi naga + bola */}
        {[[1, R], [-1, L]].map(([sx, S]) => { const s = S as ReturnType<typeof side>; return (
          <g key={sx as number}>
            <Vase x={cx + (sx as number) * 318} g={s.g} />
            <g transform={`translate(${cx + (sx as number) * 128} 420) scale(${sx} 1)`}><Dragon tilt={s.tilt} />
              {s.b && <circle cx={s.b[0]} cy={s.b[1] + 6} r={13 * s.k} fill="#e8b93e" stroke={INK} strokeWidth={3} />}</g>
          </g>); })}
        <path d={`M${cx - 356} 610H${cx - 128}M${cx + 128} 610H${cx + 356}`} stroke={INK} strokeWidth={12} /><path d={`M${cx - 356} 610H${cx - 128}M${cx + 128} 610H${cx + 356}`} stroke="#d39a35" strokeWidth={6} />
        {/* awan emas gaya miniatur */}
        {[[1330, 190, 0], [1650, 330, 0.4], [230, 170, 0.7]].map(([x, y, ph], i) => <g key={i} transform={`translate(${x + wave(t, 1, ph) * 22} ${y}) scale(${i === 2 ? 0.7 : 1})`} fill="none" stroke="#c79433" strokeWidth={5} strokeLinecap="round" opacity={0.75}><path d="M-90 20C-110 -10 -60 -30 -44 -6C-40 -44 20 -46 22 -8C40 -34 86 -18 70 14C60 30 40 20 46 6M-90 20H-20M-44 -6C-40 10 -20 10 -18 -2" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
