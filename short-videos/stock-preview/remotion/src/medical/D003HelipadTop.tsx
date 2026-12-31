import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Helikopter dilihat tegak dari atas, turun naik perlahan di atas pad bumbung hospital. */
const HeliTop: React.FC<{r: number}> = ({r}) => (
  <g>
    <path d="M-16 40L-9 320H9L16 40Z" fill="#dfe8ea" /><path d="M0 40L0 320H9L16 40Z" fill="#b3c3c8" /><path d="M-62 286H62V312L30 322H-30L-62 312Z" fill="#e2643a" /><rect x={-6} y={300} width={12} height={62} rx={5} fill="#e2643a" />
    <g transform={`translate(26 334) scale(.35 1)`}><rect x={-6} y={-48} width={12} height={96} fill="#26323a" /></g>
    <path d="M-90 -110H-78V110H-90ZM78 -110H90V110H78Z" fill="#3d4a52" /><path d="M-88 -50H88M-88 60H88" stroke="#3d4a52" strokeWidth={9} />
    <path d="M0 -190C52 -190 70 -120 70 -40C70 40 48 100 0 120C-48 100 -70 40 -70 -40C-70 -120 -52 -190 0 -190Z" fill="#f5f9f9" /><path d="M8 -190C54 -186 70 -120 70 -40C70 40 48 100 8 118C40 60 44 -120 8 -190Z" fill="#c5d3d7" />
    <path d="M0 -176C40 -174 54 -128 56 -92Q0 -70 -56 -92C-54 -128 -40 -174 0 -176Z" fill="#1f3a48" /><path d="M-6 -168C-32 -162 -44 -128 -46 -98L-22 -90C-24 -120 -18 -150 -6 -168Z" fill="#fff" opacity={0.25} />
    <rect x={-70} y={34} width={140} height={14} fill="#e2643a" /><path d={plus(0, 78, 22)} fill="#1f9d76" />
    <circle r={26} cy={-10} fill="#5c6b73" />
    <g transform={`translate(0 -10)`}><circle r={330} fill="#dfeef2" opacity={0.13} /><circle r={330} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />{[0, 90, 180, 270].map((q) => <g key={q} transform={`rotate(${q + r * 360})`}><path d="M-8 0L-12 -326H12L8 0Z" fill="#26323a" /><rect x={-12} y={-326} width={24} height={26} fill="#f2c230" />{[1, 2, 3, 4].map((k) => <path key={k} transform={`rotate(${-k * 5})`} d="M-8 -60L-14 -326H14L8 -60Z" fill="#26323a" opacity={0.13 / k} />)}</g>)}<circle r={16} fill="#8fa0a8" /></g>
  </g>
);
export const D003HelipadTop: React.FC = () => {
  const t = useT(), h = 0.5 - 0.5 * Math.cos(TAU * t), cx = 1240, cy = 540, s = 1 + h * 0.16;
  return (
    <Sv bg="#7d8f93">
      <defs><G id="deck" d="0 0 1 1" s="0 #a9b8b6, 1 #7e9194" /><G id="pad" d="0 0 1 1" s="0 #2fa57e, 1 #1c7c63" /><R id="wash" s="0 #fff 0, .6 #fff .16, 1 #fff 0" /><R id="lt" s="0 #eaffd0, .3 #b8ff7a .7, 1 #7dff5a 0" /></defs>
      <rect width={W} height={H} fill="url(#deck)" />
      {N(13).map((i) => <path key={i} d={`M${i * 160} 0V1080M0 ${i * 160}H1920`} stroke="#6d8084" strokeWidth={3} opacity={0.6} />)}
      {/* pinggir bumbung dan jalan jauh di bawah */}
      <path d="M0 0H150V1080H0Z" fill="#3b4c55" />{N(9).map((i) => <rect key={i} x={70} y={mod(i / 9 + t) * 1240 - 100} width={9} height={70} fill="#c9d4d6" opacity={0.6} />)}{N(3).map((i) => <g key={i} transform={`translate(${28 + (i % 2) * 66} ${mod(i / 3 + (i % 2 ? t : -t)) * 1400 - 160})`}><rect width={34} height={70} rx={9} fill={['#e8b64a', '#d8e2e4', '#d9694a'][i]} /><rect x={5} y={20} width={24} height={26} rx={4} fill="#22323b" /></g>)}
      <rect x={150} width={26} height={H} fill="#dfe8e6" /><rect x={176} width={16} height={H} fill="#4d5f66" opacity={0.4} />
      {[[270, 120], [270, 760]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={14} y={16} width={220} height={190} fill="#4d5f66" opacity={0.45} /><rect width={220} height={190} rx={8} fill="#d3dedd" />{[62, 158].map((q) => <g key={q} transform={`translate(${q} 95)`}><circle r={42} fill="#6c7f86" /><g transform={`rotate(${t * 360 * 4})`}>{[0, 72, 144, 216, 288].map((z) => <path key={z} transform={`rotate(${z})`} d="M0 0Q18 -16 8 -38L-10 -38Q2 -18 0 0Z" fill="#c9d6d8" />)}</g><circle r={9} fill="#e8f0f0" /></g>)}</g>)}
      <circle cx={cx + 12} cy={cy + 14} r={462} fill="#44575e" opacity={0.35} /><circle cx={cx} cy={cy} r={460} fill="#dfe9e6" /><circle cx={cx} cy={cy} r={444} fill="url(#pad)" />
      <circle cx={cx} cy={cy} r={360} fill="none" stroke="#f4faf7" strokeWidth={18} /><path d={plus(cx, cy, 250, 74)} fill="#f4faf7" /><path d={plus(cx, cy, 226, 50)} fill="#278f70" />
      {N(24).map((i) => { const q = (i / 24) * TAU, on = pulse(mod(t * 4), i / 24, 0.09); return <g key={i} transform={`translate(${cx + Math.cos(q) * 424} ${cy + Math.sin(q) * 424})`}><circle r={9} fill="#d7f7c0" /><circle r={46} fill="url(#lt)" opacity={0.12 + 0.88 * on} /></g>; })}
      <circle cx={cx} cy={cy} r={360 + 80 * mod(t * 5)} fill="url(#wash)" opacity={Math.sin(Math.PI * mod(t * 5))} />
      <g transform={`translate(${cx + 34 + h * 90} ${cy + 44 + h * 110}) rotate(${24 + 5 * wave(t, 1)}) scale(${1 + h * 0.05})`} opacity={0.34 - h * 0.1}><path d="M0 -190C52 -190 70 -120 70 -40C70 40 48 100 0 120C-48 100 -70 40 -70 -40C-70 -120 -52 -190 0 -190ZM-14 80L-9 350H9L14 80ZM-62 286H62V316H-62Z" fill="#10231f" /><circle r={330} cy={-10} fill="#10231f" opacity={0.35} /></g>
      <g transform={`translate(${cx} ${cy}) rotate(${24 + 5 * wave(t, 1)}) scale(${s})`}><HeliTop r={mod(t * 13)} /></g>
    </Sv>
  );
};
