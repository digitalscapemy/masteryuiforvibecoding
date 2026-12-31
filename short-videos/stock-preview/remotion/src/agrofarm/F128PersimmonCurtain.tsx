import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tirai kesemak kering bertali di anjung rumah kayu waktu senja bersalji; tali beralun ditiup angin. Ruang teks tengah bawah. */
type St = {x: number; n: number; s: number; p: number; z: number};
const mk = (seed: number, xs: number[], n0: number, s: number, z: number): St[] => { const r = mulberry32(seed); return xs.map((x) => ({x: x + (r() - 0.5) * 20, n: n0 + Math.floor(r() * 3), s: s * (0.94 + r() * 0.12), p: r(), z})); };
const lens = (x: number) => Math.round(3.4 * Math.pow(Math.abs(x - 960) / 960, 1.3)); // pendek di tengah
const BACK = mk(3, Array.from({length: 17}, (_, i) => 40 + i * 115), 3, 0.62, 0).map((s) => ({...s, n: s.n + lens(s.x)}));
const FRONT = mk(8, Array.from({length: 13}, (_, i) => 24 + i * 156), 2, 1, 1).map((s) => ({...s, n: s.n + lens(s.x)}));
const Fruit: React.FC<{v: number; r: number; d: number}> = ({v, r, d}) => (
  <g transform={`rotate(${r})`}><path d="M0 -40C30 -46 56 -28 54 4C50 40 24 62 0 66C-24 62 -50 40 -54 4C-56 -28 -30 -46 0 -40Z" fill={d ? 'url(#p1)' : 'url(#p2)'} /><path d="M10 -40C40 -40 58 -24 54 4C50 40 24 62 0 66C30 40 34 -8 10 -40Z" fill="#7a2410" opacity={d ? 0.42 : 0.3} />
    {d ? <g><path d={`M${-34 + v * 6} -14C-26 6 -24 26 -14 46M-14 -24C-8 0 -6 24 -2 52M${14 + v * 5} -22C16 2 14 24 10 44`} stroke="#8a2f12" strokeWidth={3.4} fill="none" opacity={0.5} strokeLinecap="round" /><path d="M-40 -8C-42 -22 -30 -32 -16 -32" stroke="#ffd9a0" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.75} />{[[-22, 20], [4, 6], [22, 26], [-6, 40], [-34, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4 + (i % 2) * 1.6} fill="#ffeed2" opacity={0.6} />)}</g> : null}
    <path d="M-28 -36C-18 -50 -6 -46 0 -54C6 -46 18 -50 28 -36C16 -28 -16 -28 -28 -36Z" fill={d ? '#6d6236' : '#4a4634'} /></g>
);
const String: React.FC<{s: St; t: number}> = ({s, t}) => {
  const g = 126 * s.s, y0 = s.z ? 118 : 132; let x = s.x, y = y0; const pts = [[x, y]]; const an: number[] = [];
  for (let i = 0; i < s.n; i++) { const a = (wave(t, 1, -s.x / 1700 + 0.1 * s.z - i * 0.035) * 0.1 + wave(t, 2, -s.x / 900 - i * 0.06 + s.p * 0.2) * 0.035) * (0.4 + i * 0.16), l = i ? g : g * 0.8; x += Math.sin(a) * l; y += Math.cos(a) * l; pts.push([x, y]); an.push((-a * 180) / Math.PI); }
  return <g><path d={'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')} stroke={s.z ? '#d9c08c' : '#6d6470'} strokeWidth={s.z ? 6 : 4} fill="none" strokeLinejoin="round" />{pts.slice(1).map((p, i) => <g key={i} transform={`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${s.s})`}><Fruit v={((i * 0.37 + s.p) % 1) - 0.5} r={an[i] + ((i * 53 + s.x) % 17) - 8} d={s.z} /></g>)}</g>;
};
const SNOW = (() => { const r = mulberry32(5); return Array.from({length: 150}, () => ({x: r() * W, p: r(), k: 1 + Math.floor(r() * 2), r: 1.6 + r() * 5, w: r()})); })();

export const F128PersimmonCurtain: React.FC = () => {
  const t = useT();
  const snow = (a: number, b: number) => SNOW.slice(a, b).map((s, i) => { const u = (s.p + t * s.k) % 1; return <circle key={i} cx={s.x + Math.sin(TAU * (u + s.w)) * 44 + u * 60 - 30} cy={-20 + u * 1120} r={s.r} fill="#f4f6ff" opacity={0.75} />; });
  return (
    <AbsoluteFill style={{background: '#41557e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33456f" /><stop offset="0.5" stopColor="#6f82a8" /><stop offset="0.78" stopColor="#d3b6b4" /><stop offset="1" stopColor="#e9d3cc" /></linearGradient>
          <radialGradient id="p1" cx="0.34" cy="0.26" r="0.9"><stop offset="0" stopColor="#ffad4e" /><stop offset="0.5" stopColor="#ee7424" /><stop offset="1" stopColor="#b23f14" /></radialGradient><radialGradient id="p2" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#c9704a" /><stop offset="1" stopColor="#7d3c3c" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1c1c" /><stop offset="0.75" stopColor="#4f3328" /><stop offset="1" stopColor="#8f5c38" /></linearGradient>
          <radialGradient id="lp"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <path d="M-20 760C200 640 380 600 560 680C760 560 1000 520 1200 640C1420 560 1700 600 1960 740V1100H-20Z" fill="#8393b6" /><path d="M420 640C500 620 540 660 560 680C640 630 720 590 800 580L770 640L720 620L690 672L640 650L590 700L530 676L480 690ZM1000 566C1080 560 1150 600 1200 640C1280 606 1360 592 1420 594L1380 640L1330 620L1290 664L1240 646L1190 690L1130 640L1080 650Z" fill="#eef0f8" opacity={0.85} />
        <path d="M-20 850C300 770 700 800 960 830C1300 790 1650 790 1960 860V1100H-20Z" fill="#dfe3ef" /><path d="M-20 930C400 880 1000 900 1960 940V1100H-20Z" fill="#f3f3f8" />
        {/* rumah jauh berlampu */}
        <g transform="translate(1290 792)"><ellipse cx={0} cy={26} rx={150} ry={80} fill="url(#lp)" opacity={0.7 + 0.12 * wave(t, 3)} /><path d="M-76 40V-6H76V40Z" fill="#4a3a44" /><path d="M-104 0L-50 -62H50L104 0Z" fill="#f6f6fb" /><path d="M-104 0H104L98 8H-98Z" fill="#a7afc8" /><rect x={-48} y={6} width={34} height={24} fill="#ffd27a" /><rect x={10} y={6} width={34} height={24} fill="#ffd27a" /></g>
        {[[170, 850, 1], [300, 868, 0.7], [1620, 850, 1.1], [1760, 870, 0.8], [700, 836, 0.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2].map((k) => <g key={k}><path d={`M0 ${-190 + k * 44}L${-46 - k * 16} ${-84 + k * 46}H${46 + k * 16}Z`} fill="#3f5a6a" /><path d={`M0 ${-190 + k * 44}L${-30 - k * 10} ${-120 + k * 44}Q-10 ${-112 + k * 44} 0 ${-124 + k * 44}Q14 ${-108 + k * 44} ${28 + k * 8} ${-124 + k * 44}Z`} fill="#f4f6ff" /></g>)}<rect x={-8} y={50} width={16} height={24} fill="#3a2c30" /></g>)}
        {snow(0, 90)}
        {/* anjung */}
        <rect y={104} width={W} height={34} fill="#2a1c1c" />{BACK.map((s, i) => <String key={i} s={s} t={t} />)}
        <path d={`M0 0H${W}V96H0Z`} fill="url(#bm)" />{Array.from({length: 13}, (_, i) => <g key={i}><path d={`M${i * 160 - 40} 0L${i * 152 + 20} 0L${i * 156 + 12} 70L${i * 156 - 30} 70Z`} fill="#3a2622" /><path d={`M${i * 156 - 30} 70h42v14h-42Z`} fill="#a86e44" /></g>)}
        <rect y={82} width={W} height={42} fill="#6b4530" /><path d={`M0 84H${W}`} stroke="#c08a58" strokeWidth={4} opacity={0.6} />{[94, 104, 114].map((y, i) => <path key={y} d={`M0 ${y}C400 ${y + 4} 900 ${y - 4} ${W} ${y + 2}`} stroke="#3a2420" strokeWidth={2} fill="none" opacity={0.4 + i * 0.1} />)}
        <rect x={-10} y={0} width={44} height={H} fill="#4a2f26" /><rect x={26} y={0} width={8} height={H} fill="#a86e44" opacity={0.7} /><rect x={W - 34} y={0} width={50} height={H} fill="#4a2f26" /><rect x={W - 34} y={0} width={7} height={H} fill="#a86e44" opacity={0.7} />
        {FRONT.map((s, i) => <String key={i} s={s} t={t} />)}{FRONT.map((s, i) => <path key={i} d={`M${s.x - 12} 84h24v42h-24Z`} fill="#d9c08c" opacity={0.95} />)}
        {snow(90, 150)}
      </svg>
    </AbsoluteFill>
  );
};
