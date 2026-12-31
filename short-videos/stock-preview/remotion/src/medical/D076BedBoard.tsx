import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Papan status katil: kad bertukar warna bergilir, satu kad diangkat pindah ke petak kosong, carta bergerak. */
export const D076BedBoard: React.FC = () => {
  const t = useT(), CL = ['#2fd39a', '#ffb43c', '#ff6a5c', '#4d9bff'], CW = 216, CH = 168, X0 = 150, Y0 = 250;
  const cell = (c: number, r: number): [number, number] => [X0 + c * (CW + 22), Y0 + r * (CH + 22)];
  const mv = win(t, 0.12, 0.34, 0.62, 0.84), A = cell(1, 1), B = cell(4, 2), up = Math.sin(Math.PI * mv);
  const Bed: React.FC<{c: string; k: number; o?: number}> = ({c, k, o = 1}) => <g><rect width={CW} height={CH} rx={24} fill="#17284d" /><rect width={CW} height={CH} rx={24} fill={c} opacity={0.13 * o + 0.03} /><rect x={1.500} y={1.500} width={CW - 3} height={CH - 3} rx={23} fill="none" stroke={c} strokeWidth={3} opacity={0.75} /><rect y={26} width={7} height={CH - 52} rx={3} fill={c} />
    <g transform="translate(34 40)" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M0 0V58M0 40H92V58M92 40V26Q92 14 78 14H40V40" /><circle cx={20} cy={22} r={9} /></g><circle cx={CW - 34} cy={36} r={11} fill={c} /><circle cx={CW - 34} cy={36} r={22} fill={c} opacity={0.25 * (0.5 + 0.5 * wave(t, 4, k * 0.13))} />
    <rect x={34} y={122} width={148} height={11} rx={5} fill="#0c1733" /><rect x={34} y={122} width={148 * (0.5 + 0.34 * wave(t, 1, k * 0.19))} height={11} rx={5} fill={c} /></g>;
  return (
    <Sv bg="#0b1530">
      <defs><R id="bg" cx={0.4} cy={0.35} r={0.95} s="0 #1c3468, .55 #0e1c3e, 1 #070d20" /><G id="pn" v s="0 #1b2f5c, 1 #122146" /><R id="sh" s="0 #020510 .8, 1 #020510 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{N(40).map((i) => <path key={i} d={`M${i * 48} 0V1080`} stroke="#5f86d8" strokeWidth={1} opacity={0.06} />)}
      <rect x={110} y={90} width={1240} height={120} rx={30} fill="url(#pn)" /><rect x={150} y={122} width={58} height={58} rx={17} fill="#2fd39a" /><path d={plus(179, 151, 19)} fill="#fff" /><rect x={236} y={132} width={230} height={15} rx={7} fill="#8fb0ee" /><rect x={236} y={160} width={150} height={11} rx={5} fill="#4a669f" />{CL.map((c, i) => <g key={i} transform={`translate(${620 + i * 178} 150)`}><circle r={13} fill={c} /><rect x={26} y={-6} width={92 * (0.6 + 0.3 * wave(t, 1, i / 4))} height={12} rx={6} fill={c} opacity={0.6} /></g>)}
      {N(3).map((r) => N(5).map((c) => { const id = r * 5 + c, [x, y] = cell(c, r); if (id === 6 || id === 14) return <g key={id} transform={`translate(${x} ${y})`}><rect x={3} y={3} width={CW - 6} height={CH - 6} rx={24} fill="none" stroke="#4a669f" strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-t * 26 * 12} opacity={0.75} /><path d={plus(CW / 2, CH / 2, 21, 5)} fill="#4a669f" /></g>; const ph = mod(t * 2 + id * 0.37), a = (id * 7) % 4, b = (a + 1 + (id % 2)) % 4, m = win(ph, 0.3, 0.38, 0.8, 0.88), fx = 1 - 0.1 * pulse(ph, 0.34, 0.05) - 0.1 * pulse(ph, 0.84, 0.05); return <g key={id} transform={`translate(${x + (CW * (1 - fx)) / 2} ${y + (CH * (1 - fx)) / 2}) scale(${fx})`}><Bed c={mix(CL[a], CL[b], m)} k={id} /></g>; }))}
      <g transform={`translate(${A[0] + (B[0] - A[0]) * mv} ${A[1] + (B[1] - A[1]) * mv - 40 * up})`}><ellipse cx={CW / 2 + 14} cy={CH + 24 + 30 * up} rx={CW * 0.55} ry={26} fill="url(#sh)" opacity={0.5 + 0.5 * up} /><g transform={`rotate(${3 * up})`}><Bed c={mix('#ff6a5c', '#2fd39a', seg(mv, 0.7, 1))} k={6} o={2} /></g></g>
      <g transform="translate(1420 250)"><rect width={380} height={548} rx={34} fill="url(#pn)" /><g transform="translate(190 176)">{(() => { let a0 = -90; const v = [0.36 + 0.05 * wave(t, 1), 0.26 - 0.03 * wave(t, 1), 0.16 + 0.03 * wave(t, 2), 0]; v[3] = 1 - v[0] - v[1] - v[2]; return v.map((q, i) => { const s = a0 + 4, e = a0 + q * 360 - 4; a0 += q * 360; const p = (d: number) => `${112 * Math.cos((d * Math.PI) / 180)} ${112 * Math.sin((d * Math.PI) / 180)}`; return <path key={i} d={`M${p(s)}A112 112 0 ${e - s > 180 ? 1 : 0} 1 ${p(e)}`} stroke={CL[i]} strokeWidth={36} fill="none" strokeLinecap="butt" />; }); })()}<path d="M-40 -22V26M-40 12H40V26M40 12V0Q40 -10 28 -10H-6V12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        {N(9).map((i) => { const h = 150 * (0.5 + 0.3 * wave(t, 1, i / 9) + 0.14 * wave(t, 3, i / 4)); return <rect key={i} x={38 + i * 35} y={500 - h} width={22} height={h} rx={8} fill={CL[i % 4]} opacity={0.9} />; })}</g>
    </Sv>
  );
};
