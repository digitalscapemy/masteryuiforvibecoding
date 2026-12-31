import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Surau kayu bertiang di air: pandangan separuh tenggelam, paras air pasang surut, ikan dan bakau di bawah. */
const CX = 1180;
const smooth = (x: number) => x * x * (3 - 2 * x);
const FISH = (() => { const r = mulberry32(5); return Array.from({length: 13}, (_, i) => ({y: 800 + r() * 200, k: i % 3 ? 1 : 2, d: i % 2 ? 1 : -1, p: r(), s: 0.45 + r() * 0.6, c: ['#ff9a4a', '#ffd35a', '#f4f0e0', '#f0647a'][i % 4]})); })();
const BUB = (() => { const r = mulberry32(6); return Array.from({length: 30}, () => ({x: 60 + r() * 1800, p: r(), k: 1 + Math.floor(r() * 2), s: 3 + r() * 6})); })();
const PLK = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => r()); })();
const BARN = (() => { const r = mulberry32(19); return Array.from({length: 110}, () => ({i: Math.floor(r() * 8), y: 742 + r() ** 1.4 * 250, x: (r() - 0.5) * 22, s: 3 + r() * 5})); })();
const POST = [-330, -222, -112, 0, 112, 222, 330, 440];

const Mangrove: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-120, -76, -34, 12, 58, 104].map((q, i) => <path key={q} d={`M${q * 0.12} -170Q${q * 0.9} ${-130 + (i % 2) * 20} ${q} 40`} stroke={i % 2 ? '#6b4b3a' : '#7f5c46'} strokeWidth={13} fill="none" strokeLinecap="round" />)}<path d="M0 -160C-10 -220 14 -260 4 -320" stroke="#7f5c46" strokeWidth={24} fill="none" strokeLinecap="round" />
    <g transform={`translate(${5 * wave(t, 1, ph)} 0)`}>{[[-90, -330, 78, '#2f7a62'], [84, -340, 84, '#2a6e5c'], [-20, -400, 100, '#3b8e6c'], [40, -300, 74, '#3b8e6c'], [-54, -292, 60, '#56a87c']].map(([a, b, r, c], i) => <g key={i}><ellipse cx={a as number} cy={b as number} rx={r as number} ry={(r as number) * 0.66} fill={c as string} />{Array.from({length: 9}, (_, k) => <ellipse key={k} transform={`translate(${(a as number) + Math.cos(k * 0.7) * (r as number) * 0.8} ${(b as number) + Math.sin(k * 0.7) * (r as number) * 0.52}) rotate(${k * 40 + 8 * wave(t, 2, ph + k * 0.1)})`} rx={24} ry={10} fill={k % 2 ? '#7cc48c' : '#2f7a62'} />)}</g>)}</g></g>
);
const Boat: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-150 -34C-110 34 100 34 156 -44C120 -14 -100 -10 -150 -34Z" fill="#d9583c" /><path d="M-150 -34C-100 -10 120 -14 156 -44L148 -24C100 2 -100 4 -140 -18Z" fill="#ffd98a" /><path d="M-96 22C-40 36 60 34 110 8C70 44 -50 48 -96 22Z" fill="#23627a" /><path d="M-60 -20H-6V-8H-60ZM30 -20H80V-9H30Z" fill="#8a5a3a" /><path d="M10 -14L96 -96" stroke="#8a5a3a" strokeWidth={6} /><path d="M92 -92C98 -110 114 -112 116 -104C116 -92 104 -84 92 -92Z" fill="#8a5a3a" /></g>;

export const M039StiltMosqueTide: React.FC = () => {
  const t = useT();
  const tide = 0.5 - 0.5 * Math.cos(TAU * (t + 0.15)), wl = 800 - 118 * smooth(tide);
  const surf = (x: number, k = 0) => wl + 9 * Math.sin(x / 120 - TAU * (t * 2 + k)) + 5 * Math.sin(x / 53 + TAU * (t * 3 + k));
  let wv = `M0 ${H}`; for (let x = 0; x <= W; x += 16) wv += `L${x} ${surf(x).toFixed(1)}`; wv += `L${W} ${H}Z`;
  let ln = ''; for (let x = 0; x <= W; x += 16) ln += `${x ? 'L' : 'M'}${x} ${surf(x).toFixed(1)}`;
  let bk = `M0 ${H}`; for (let x = 0; x <= W; x += 24) bk += `L${x} ${(surf(x, 0.3) - 26).toFixed(1)}`; bk += `L${W} ${H}Z`;
  const by = surf(560) - 8, slope = ((surf(600) - surf(520)) / 80) * 57;
  return (
    <AbsoluteFill style={{background: '#bfe6df'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3d4" /><stop offset="0.6" stopColor="#dff3e4" /><stop offset="1" stopColor="#fff1cf" /></linearGradient>
          <linearGradient id="wa" gradientUnits="userSpaceOnUse" x1="0" y1={wl} x2="0" y2="1080"><stop offset="0" stopColor="#4cc4bb" stopOpacity="0.72" /><stop offset="0.5" stopColor="#1c8f9a" stopOpacity="0.82" /><stop offset="1" stopColor="#0c5568" stopOpacity="0.92" /></linearGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c2905c" /><stop offset="1" stopColor="#6e4629" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eafff4" stopOpacity="0.42" /><stop offset="1" stopColor="#eafff4" stopOpacity="0" /></linearGradient>
          <clipPath id="w"><path d={wv} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {[[300, 190, 1.2], [760, 120, 0.8], [1640, 160, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-150 20C-170 -4 -130 -22 -104 -14C-90 -46 -40 -50 -20 -24C6 -52 60 -42 66 -10C104 -20 140 0 126 20Z" fill="#fff" opacity={0.85} />)}
        <path d="M0 640C200 590 380 600 560 630C700 600 900 610 1080 636C1300 596 1600 590 1920 630V760H0Z" fill="#7dbfae" /><path d="M0 672C260 640 500 660 760 668C1100 650 1500 640 1920 668V800H0Z" fill="#5aa796" />{Array.from({length: 30}, (_, i) => <ellipse key={i} cx={i * 66 + 10} cy={662 - ((i * 7) % 5) * 3} rx={44} ry={20 + (i % 4) * 5} fill={i % 2 ? '#4d9a88' : '#66b29c'} />)}
        <path d={bk} fill="#62c4bd" />
        <Mangrove x={1800} y={850} s={1.15} t={t} ph={0.4} /><Mangrove x={130} y={870} s={1} t={t} ph={0.1} />
        {/* dasar laut */}
        <path d="M0 1010C300 980 620 1014 960 1000C1300 984 1640 1012 1920 990V1080H0Z" fill="#d9c08c" />
        {/* tiang + pelantar */}
        {POST.map((p, i) => <g key={i}><path d={`M${CX + p - 13} 1024L${CX + p - 11} 640H${CX + p + 11}L${CX + p + 13} 1024Z`} fill="url(#pl)" />{i < 7 && <path d={`M${CX + p} 700L${CX + POST[i + 1]} 860M${CX + POST[i + 1]} 700L${CX + p} 860`} stroke="#6e4629" strokeWidth={6} opacity={0.6} />}<ellipse cx={CX + p} cy={1022} rx={34} ry={9} fill="#b2975f" /></g>)}
        {BARN.map((b, i) => <circle key={i} cx={CX + POST[b.i] + b.x} cy={b.y} r={b.s} fill={i % 3 ? '#e9e2cc' : '#4c8a6a'} opacity={0.85} />)}
        <path d={`M${CX - 380} 616H${CX + 500}V644H${CX - 380}Z`} fill="#b98450" /><path d={`M${CX - 380} 616H${CX + 500}V624H${CX - 380}Z`} fill="#efc58a" />{PLK.map((q, i) => <path key={i} d={`M${CX - 366 + i * 34} 626V642`} stroke="#6e4629" strokeWidth={3} opacity={0.6} />)}
        {/* tangga ke air */}
        <path d={`M${CX - 372} 624L${CX - 470} 900M${CX - 330} 624L${CX - 428} 900`} stroke="#8a5a34" strokeWidth={12} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${CX - 382 - i * 10.6} ${652 + i * 30}h44`} stroke="#c2905c" strokeWidth={10} />)}
        {/* surau */}
        <g transform={`translate(${CX} 616)`}>
          <path d="M-280 0V-190H280V0Z" fill="#f4e6c8" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M-280 ${-12 - i * 12.6}H280`} stroke="#d3b98a" strokeWidth={3} />)}{[-280, -168, -56, 56, 168, 280].map((x) => <path key={x} d={`M${x - 8} 0V-196H${x + 8}V0Z`} fill="#1f7a72" />)}
          {[-224, -112, 112, 224].map((x) => <g key={x}><path d={`M${x - 32} -36V-128A32 32 0 0 1 ${x + 32} -128V-36Z`} fill="#fff" /><path d={`M${x - 24} -42V-126A24 24 0 0 1 ${x + 24} -126V-42Z`} fill="#2f98a0" /><path d={`M${x} -148V-42M${x - 24} -88H${x + 24}`} stroke="#fff" strokeWidth={5} /></g>)}<path d="M-36 0V-120C-36 -150 -8 -152 0 -166C8 -152 36 -150 36 -120V0Z" fill="#fff" /><path d="M-27 0V-116C-27 -140 -6 -142 0 -152C6 -142 27 -140 27 -116V0Z" fill="#8a4a2c" /><path d="M0 -150V0" stroke="#5b2c1a" strokeWidth={3} />
          {/* beranda pagar */}
          <path d="M-372 -58H-286M286 -58H490" stroke="#1f7a72" strokeWidth={9} />{[-368, -346, -324, -302, 304, 332, 360, 388, 416, 444, 472].map((x) => <path key={x} d={`M${x} -56V0`} stroke="#fff" strokeWidth={7} />)}
          {/* bumbung bertingkat limas */}
          <path d="M-344 -180L-180 -300H180L344 -180Z" fill="#c4532f" /><path d="M180 -300L344 -180H120Z" fill="#8f3620" opacity={0.7} />{Array.from({length: 21}, (_, i) => { const u = i / 20 * 2 - 1; return <path key={i} d={`M${u * 178} -298L${u * 338} -182`} stroke="#ec8a5a" strokeWidth={3} opacity={0.6} />; })}<path d="M-352 -186H352V-172H-352Z" fill="#ffe2ac" />
          <path d="M-150 -300V-336H150V-300Z" fill="#f4e6c8" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-128 + i * 32} -328v20`} stroke="#1f7a72" strokeWidth={12} />)}<path d="M-196 -330L-26 -452H26L196 -330Z" fill="#c4532f" /><path d="M26 -452L196 -330H60Z" fill="#8f3620" opacity={0.7} />{Array.from({length: 13}, (_, i) => { const u = i / 12 * 2 - 1; return <path key={i} d={`M${u * 24} -450L${u * 190} -332`} stroke="#ec8a5a" strokeWidth={3} opacity={0.6} />; })}<path d="M-202 -336H202V-324H-202Z" fill="#ffe2ac" />
          <path d="M-20 -452C-28 -476 -12 -486 0 -504C12 -486 28 -476 20 -452Z" fill="#ffd35a" /><path d="M0 -504V-524" stroke="#d99a2c" strokeWidth={5} /><path d="M7 -554A16 16 0 1 0 15 -532A13 13 0 1 1 7 -554Z" fill="#ffd35a" />
          {/* menara kecil */}
          <path d="M392 0V-330H448V0Z" fill="#fff" /><path d="M428 0V-330H448V0Z" fill="#cfe0d2" /><path d="M380 -240H460V-226H380ZM380 -336H460V-322H380Z" fill="#1f7a72" /><path d="M390 -336C386 -380 410 -390 420 -414C430 -390 454 -380 450 -336Z" fill="#2f98a0" /><path d="M420 -414V-434" stroke="#d99a2c" strokeWidth={5} />{[-300, -180, -90].map((y) => <path key={y} d={`M412 ${y}v-26a8 8 0 0 1 16 0v26Z`} fill="#1f7a72" />)}
        </g>
        <Boat x={560} y={by} r={slope + 2 * wave(t, 2)} /><path d={`M640 ${by - 20}Q740 ${by + 20 + 26 * tide} ${CX - 338} 700`} stroke="#8a6a44" strokeWidth={4} fill="none" />
        {/* air */}
        <path d={wv} fill="url(#wa)" />
        <g clipPath="url(#w)">
          {[260, 620, 1010, 1420, 1730].map((x, i) => <path key={x} d={`M${x + 30 * wave(t, 1, i * 0.2)} ${wl - 20}l110 0l-120 420h-170Z`} fill="url(#ry)" opacity={0.75 + 0.25 * wave(t, 2, i * 0.27)} />)}
          {FISH.map((f, i) => { const u = (t * f.k + f.p) % 1, x = f.d > 0 ? -100 + u * (W + 200) : W + 100 - u * (W + 200), y = Math.max(f.y, wl + 50) + 14 * wave(t, 3, f.p), tl = 13 * wave(t, 14, f.p); return <g key={i} transform={`translate(${x} ${y}) scale(${f.s * f.d} ${f.s})`}><path d={`M-40 0L-72 ${-20 + tl}L-62 ${tl * 0.5}L-72 ${20 + tl}Z`} fill={f.c} /><path d="M-46 0C-24 -28 26 -30 52 0C26 30 -24 28 -46 0Z" fill={f.c} /><path d="M-8 -20C-2 -36 14 -36 22 -18Z" fill={f.c} /><path d="M4 -20C-6 -6 -6 8 4 21M-14 -17C-22 -6 -22 6 -14 17" stroke="#0c5568" strokeWidth={4} opacity={0.4} fill="none" /><circle cx={34} cy={-6} r={5} fill="#123" /></g>; })}
          {BUB.map((b, i) => { const u = (t * b.k + b.p) % 1; return <circle key={i} cx={b.x + 12 * Math.sin(TAU * (u * 2 + b.p))} cy={1040 - u * (1040 - wl)} r={b.s * Math.sin(Math.PI * u)} fill="none" stroke="#e8fff6" strokeWidth={2.4} opacity={0.8} />; })}
          {[[380, 1], [720, 0.7], [1560, 1.1], [1060, 0.6]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1020) scale(${s})`}>{[-34, -14, 8, 30].map((q, k) => <path key={q} d={`M${q} 10C${q - 20 + 14 * wave(t, 2, k * 0.2)} -40 ${q + 24 + 14 * wave(t, 2, k * 0.2 + 0.1)} -80 ${q + 20 * wave(t, 2, k * 0.2 + 0.2)} ${-130 + k * 14}`} stroke={k % 2 ? '#2f9a72' : '#5cc48a'} strokeWidth={11} fill="none" strokeLinecap="round" />)}</g>)}
        </g>
        <path d={ln} stroke="#f2fff8" strokeWidth={9} fill="none" /><path d={ln} stroke="#bff0e4" strokeWidth={14} fill="none" opacity={0.4} transform="translate(0 12)" />
        {POST.map((p, i) => <ellipse key={i} cx={CX + p} cy={surf(CX + p)} rx={26 + 7 * wave(t, 3, i * 0.2)} ry={7} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} />)}
      </svg>
    </AbsoluteFill>
  );
};
