import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Printer tanah liat yang diceroboh: kertas berikon pepijat dimuntahkan dan melayang ke kiri. */
const lump = (seed: number, x: number, y: number, w: number, h: number, r: number, j = 5) => {
  const q = mulberry32(seed), n = () => (q() - 0.5) * 2 * j;
  return `M${x + r} ${y + n()}Q${x + w / 2} ${y + n() - 3} ${x + w - r} ${y + n()}Q${x + w + n() * 0.4} ${y} ${x + w} ${y + r}Q${x + w + n()} ${y + h / 2} ${x + w} ${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h + n() * 0.4}Q${x + w / 2} ${y + h + n()} ${x + r} ${y + h}Q${x} ${y + h} ${x} ${y + h - r}Q${x + n()} ${y + h / 2} ${x} ${y + r}Q${x} ${y} ${x + r} ${y + n()}Z`;
};
const DENTS = (() => { const r = mulberry32(6); return Array.from({length: 46}, () => ({x: r(), y: r(), a: r() * 180, s: 10 + r() * 22})); })();
const Clay: React.FC<{d: string; id: string; hi?: number; x: number; y: number; w: number; h: number}> = ({d, id, x, y, w, h, hi = 0.5}) => (
  <g>
    <path d={d} fill="#000" opacity={0.22} transform="translate(0 12)" /><path d={d} fill={`url(#${id})`} />
    <g style={{clipPath: `path('${d}')`}}>
      <path d={d} fill="none" stroke="#fff" strokeWidth={26} opacity={hi * 0.5} transform="translate(9 12)" /><path d={d} fill="none" stroke="#1d1030" strokeWidth={30} opacity={0.17} transform="translate(-10 -12)" />
      {DENTS.slice(0, 26).map((q, i) => <ellipse key={i} cx={x + q.x * w} cy={y + q.y * h} rx={q.s} ry={q.s * 0.35} transform={`rotate(${q.a} ${x + q.x * w} ${y + q.y * h})`} fill={i % 2 ? '#fff' : '#1d1030'} opacity={0.07} />)}
    </g>
  </g>
);
const Bug: React.FC<{w: number}> = ({w}) => (
  <g>
    <g stroke="#c9302f" strokeWidth={11} strokeLinecap="round" fill="none">{[-1, 1].map((s) => <path key={s} d={`M${s * 24} -14L${s * 58} ${-34 + w * 5}M${s * 26} 8H${s * 64}M${s * 24} 28L${s * 56} ${54 - w * 5}M${s * 9} -44L${s * 24} -66`} />)}</g>
    <ellipse cy={10} rx={33} ry={42} fill="#e8463f" /><path d="M0 -28V50" stroke="#8e1f24" strokeWidth={6} strokeLinecap="round" /><ellipse cx={-12} cy={-6} rx={8} ry={13} fill="#ff9c8f" opacity={0.7} />
    <circle cy={-36} r={20} fill="#8e1f24" /><circle cx={-8} cy={-40} r={5} fill="#fff" /><circle cx={8} cy={-40} r={5} fill="#fff" />
  </g>
);
const N = 7;

export const Y304PrinterRogue: React.FC = () => {
  const t = useT();
  const shake = wave(t, 14) * 3, sq = 1 + 0.012 * wave(t, 14, 0.2);
  const papers = Array.from({length: N}, (_, i) => ({i, k: (t + i / N) % 1})).sort((a, b) => b.k - a.k);
  const sheet = (i: number, k: number) => {
    const o = Math.min(1, k / 0.16), f = Math.max(0, (k - 0.16) / 0.84);
    const x = 1310 - f * 1060 + Math.sin(f * 5 + i * 2) * 40, y = 690 + o * 78 - Math.sin(f * Math.PI * 0.95) * (430 + (i % 3) * 120) + f * (i % 2 ? 60 : -60);
    const rot = f * (i % 2 ? -210 : 160) + Math.sin(f * 7) * 10, s = (0.82 + f * 0.35) * (1 - Math.max(0, (k - 0.88) / 0.12));
    return {x, y, rot, s, o};
  };
  const Sheet: React.FC<{i: number; k: number}> = ({i, k}) => {
    const q = sheet(i, k), b = 10 + 12 * Math.sin(k * 14 + i);
    const d = `M-120 -92Q0 ${-92 - b} 120 -92Q${126 + b * 0.3} 0 120 92Q0 ${92 - b} -120 92Q${-114 + b * 0.3} 0 -120 -92Z`;
    return <g transform={`translate(${q.x} ${q.y}) rotate(${q.rot}) scale(${q.s} ${q.s * (0.35 + 0.65 * Math.min(1, k / 0.26))})`}><path d={d} fill="#2a1640" opacity={0.18} transform="translate(10 16)" /><path d={d} fill="#fffaf0" /><path d={d} fill="none" stroke="#e6d6c2" strokeWidth={5} /><g transform="scale(1.08)"><Bug w={wave(t, 9, i * 0.2)} /></g></g>;
  };
  return (
    <AbsoluteFill style={{background: '#ffc93f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wall" cx="0.36" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffe07a" /><stop offset="0.55" stopColor="#ffc53a" /><stop offset="1" stopColor="#ee9a26" /></radialGradient>
          <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9f6b" /><stop offset="1" stopColor="#e2693f" /></linearGradient>
          <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6cc4f5" /><stop offset="0.5" stopColor="#3b95dd" /><stop offset="1" stopColor="#2566b3" /></linearGradient>
          <linearGradient id="white" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#dccdbf" /></linearGradient>
          <linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a58" /><stop offset="1" stopColor="#251840" /></linearGradient>
          <linearGradient id="green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fdc8a" /><stop offset="1" stopColor="#3f9f5a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a1f1c" stopOpacity="0.55" /><stop offset="1" stopColor="#5a1f1c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" />
        {DENTS.map((q, i) => <ellipse key={i} cx={q.x * W} cy={q.y * 800} rx={q.s * 4} ry={q.s * 1.3} transform={`rotate(${q.a} ${q.x * W} ${q.y * 800})`} fill={i % 2 ? '#fff3b8' : '#d9821d'} opacity={0.12} />)}
        <path d="M0 846Q480 834 960 846T1920 842V1080H0Z" fill="url(#desk)" /><path d="M0 850Q480 838 960 850T1920 846" stroke="#ffc79f" strokeWidth={10} fill="none" opacity={0.7} />
        {DENTS.map((q, i) => <ellipse key={i} cx={q.x * W} cy={880 + q.y * 190} rx={q.s * 3} ry={q.s * 0.6} fill={i % 2 ? '#ffd0ae' : '#a83f26'} opacity={0.13} />)}
        <ellipse cx={1340} cy={960} rx={480} ry={56} fill="url(#sh)" />
        {/* kertas masuk di belakang */}
        <g transform={`translate(${shake * 0.5} 0)`}><path d={lump(31, 1130, 268 + 6 * wave(t, 7), 400, 260, 16)} fill="#fffaf0" stroke="#e6d6c2" strokeWidth={5} /><path d={lump(32, 1150, 288 + 6 * wave(t, 7, 0.3), 370, 240, 16)} fill="#f3e8d8" stroke="#e0cfba" strokeWidth={4} /></g>
        <g transform={`translate(1340 940) translate(${shake} 0) scale(${sq} ${2 - sq}) translate(-1340 -940)`}>
          <Clay d={lump(41, 1080, 430, 500, 110, 40)} id="blue" x={1080} y={430} w={500} h={110} />
          <Clay d={lump(42, 960, 510, 760, 420, 74)} id="blue" x={960} y={510} w={760} h={420} />
          <Clay d={lump(43, 1010, 545, 660, 96, 34)} id="white" x={1010} y={545} w={660} h={96} />
          {['#ff5a52', '#ffd042', '#7fd67c'].map((c, i) => <g key={c} transform={`translate(${1070 + i * 66} 593) scale(${1 + 0.13 * Math.max(0, wave(t, 6, i / 3))})`}><circle r={23} cy={5} fill="#000" opacity={0.2} /><circle r={23} fill={c} /><ellipse cx={-7} cy={-8} rx={7} ry={5} fill="#fff" opacity={0.7} /></g>)}
          <path d={lump(44, 1350, 562, 270, 62, 18, 2)} fill="url(#dark)" />
          <path d={`M1376 593${Array.from({length: 23}, (_, i) => `L${1376 + i * 10} ${593 + 17 * wave(t, 8, i * 0.17) * Math.sin((i / 22) * Math.PI)}`).join('')}`} stroke="#ff6a5e" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={lump(45, 1040, 676, 600, 66, 30, 3)} fill="url(#dark)" />
        </g>
        {papers.filter((p) => p.k < 0.16).map((p) => <Sheet key={p.i} {...p} />)}
        <g transform={`translate(${shake} 0)`}><Clay d={lump(46, 1060, 776, 560, 58, 28, 3)} id="white" x={1060} y={776} w={560} h={58} /></g>
        {papers.filter((p) => p.k >= 0.16).map((p) => <Sheet key={p.i} {...p} />)}
        {/* tumbuhan dan pensel di meja */}
        <g transform="translate(1800 900)">{[-34, -12, 12, 34].map((a, i) => <g key={a} transform={`rotate(${a + 3 * wave(t, 2, i * 0.2)})`}><path d="M0 0C-34 -70 -26 -150 0 -190C26 -150 34 -70 0 0Z" fill="url(#green)" /><path d="M0 -10V-160" stroke="#2e7a45" strokeWidth={6} strokeLinecap="round" opacity={0.6} /></g>)}<Clay d={lump(51, -70, -20, 140, 110, 26)} id="white" x={-70} y={-20} w={140} h={110} /></g>
        {/* bebola tanah liat memercik */}
        {Array.from({length: 12}, (_, i) => { const k = (t * 2 + i / 12) % 1, a = Math.PI * (0.95 + (i * 0.37 % 1) * 0.5); return <circle key={i} cx={1330 + Math.cos(a) * (120 + k * 420)} cy={760 + Math.sin(a) * (60 + k * 380) + k * k * 330} r={(9 + (i % 4) * 4) * Math.sin(Math.PI * k)} fill={['#e8463f', '#3b95dd', '#fffaf0'][i % 3]} />; })}
      </svg>
    </AbsoluteFill>
  );
};
