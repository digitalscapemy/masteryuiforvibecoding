import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Kotak penyejuk organ: jantung bercahaya berdegup dalam kebuk, wap sejuk melimpah turun. */
const MIST = L(46, 7, (r) => ({p: r(), x: (r() - 0.5) * 2, k: 1 + Math.floor(r() * 2), s: 60 + r() * 110, d: r()}));
const ICE = L(44, 11, (r, i) => ({x: 420 + (i / 44) * 780 + r() * 16, y: 610 + r() * 90, s: 26 + r() * 34, a: r() * 90}));
export const D029OrganCooler: React.FC = () => {
  const t = useT(), b = mod(t * 10), beat = 1 + 0.06 * (Math.exp(-((b - 0.12) ** 2) / 0.004) + 0.6 * Math.exp(-((b - 0.34) ** 2) / 0.006));
  return (
    <Sv bg="#cfeaf3">
      <defs><R id="bg" cx={0.42} cy={0.42} r={0.85} s="0 #f4fcff, .5 #c5e6f1, 1 #7fb6cd" /><G id="tb" v s="0 #a7cfde, 1 #6da3ba" /><G id="bx" v s="0 #ffffff, .6 #dfeef4, 1 #a9c6d4" /><G id="bs" v s="0 #3ab391, 1 #1c7c63" /><G id="gl" s="0 #fff .55, .12 #fff .1, .85 #cdeffb .12, 1 #fff .5" /><G id="in" v s="0 #0f3a55, 1 #1c6480" /><R id="gw" s="0 #ff9d8f .85, .45 #ff6f6f .3, 1 #ff6f6f 0" /><R id="ht" cx={0.36} cy={0.28} r={0.8} s="0 #ffb3a6, .45 #ef5a5f, 1 #9c2442" /><R id="ms" s="0 #fff .55, .5 #eefaff .25, 1 #eefaff 0" /><R id="sh" s="0 #2b5b72 .5, 1 #2b5b72 0" /><G id="lid" v s="0 #fff, 1 #cfe2ea" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect y={850} width={W} height={230} fill="url(#tb)" /><rect y={850} width={W} height={4} fill="#fff" opacity={0.7} /><ellipse cx={810} cy={934} rx={640} ry={56} fill="url(#sh)" />
      <path d="M392 330L352 116Q350 96 372 96H1248Q1270 96 1268 116L1228 330Z" fill="url(#lid)" /><path d="M420 312L388 136H1232L1200 312Z" fill="#bcd5df" /><path d="M440 300L412 152H1208L1180 300Z" fill="#dcebf1" /><path d={plus(810, 226, 58)} fill="#2aa583" />{[560, 1060].map((x) => <rect key={x} x={x - 34} y={318} width={68} height={26} rx={8} fill="#6f8f9e" />)}
      <rect x={380} y={336} width={860} height={400} rx={18} fill="url(#in)" /><circle cx={810} cy={540} r={400} fill="url(#gw)" opacity={0.4 + 1.5 * (beat - 1) * 5} />
      {ICE.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`}><rect x={-q.s / 2} y={-q.s / 2} width={q.s} height={q.s} rx={7} fill="#c9f0fb" opacity={0.75} /><path d={`M${-q.s / 2 + 4} ${q.s / 2 - 5}V${-q.s / 2 + 5}H${q.s / 2 - 5}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.85} /></g>)}
      <g transform="translate(810 546)"><rect x={-180} y={-186} width={360} height={290} rx={56} fill="#e9fbff" opacity={0.2} />
        <g transform={`scale(${beat})`}><path d="M-34 -96Q-40 -150 -14 -158Q10 -160 12 -110M20 -100Q30 -140 62 -138L66 -108Q46 -106 44 -84" fill="#d9475a" stroke="#8f2140" strokeWidth={4} /><path d="M-60 -88Q-70 -140 -48 -142L-30 -138Q-36 -100 -30 -80Z" fill="#5b86c9" /><path d="M-6 -86C-50 -118 -112 -92 -110 -30C-108 34 -30 74 26 100C70 62 112 14 104 -42C98 -96 40 -112 -6 -86Z" fill="url(#ht)" /><path d="M-6 -80Q14 -30 -8 14T30 88M10 -14Q46 -8 62 26M-12 14Q-50 14 -66 -14" stroke="#ffc7ba" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /><ellipse cx={-62} cy={-48} rx={22} ry={32} fill="#fff" opacity={0.35} transform="rotate(24 -62 -48)" /></g>
        <rect x={-180} y={-186} width={360} height={290} rx={56} fill="url(#gl)" stroke="#fff" strokeWidth={5} /><rect x={-130} y={-212} width={260} height={34} rx={12} fill="#3ab391" /><path d="M-150 -140Q-156 0 -146 60" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} /></g>
      <path d="M340 640H1280V880Q1280 920 1240 920H380Q340 920 340 880Z" fill="url(#bx)" /><path d="M326 620H1294V668Q1294 678 1284 678H336Q326 678 326 668Z" fill="url(#bs)" /><rect x={340} y={842} width={940} height={26} fill="#2aa583" />
      <path d="M470 760h52l22 -46l34 88l30 -62h70" stroke="#2aa583" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.3} /><path d="M470 760h52l22 -46l34 88l30 -62h70" pathLength={1} stroke="#1c7c63" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray=".3 .7" strokeDashoffset={-t * 5} />
      <rect x={930} y={716} width={250} height={92} rx={16} fill="#123449" />{N(9).map((i) => <rect key={i} x={950 + i * 24} y={786 - 48 * (0.45 + 0.4 * wave(t, 3, i / 9))} width={14} height={48 * (0.45 + 0.4 * wave(t, 3, i / 9))} rx={4} fill={i > 6 ? '#8fe6ff' : '#4fd6a8'} />)}
      {[400, 1190].map((x) => <g key={x}><rect x={x} y={650} width={34} height={70} rx={8} fill="#7f9dab" /><rect x={x + 6} y={656} width={22} height={40} rx={5} fill="#d6e5ec" /></g>)}
      {MIST.map((m, i) => { const p = mod(m.p + t * m.k), side = m.x, x = 810 + side * (460 + 260 * p), y = 620 + (m.d - 0.5) * 40 + Math.pow(p, 1.5) * 330; return <ellipse key={i} cx={x} cy={y} rx={m.s * (1 + p * 1.3)} ry={m.s * (0.5 + p * 0.3)} fill="url(#ms)" opacity={Math.sin(Math.PI * p) * 0.9} />; })}
    </Sv>
  );
};
