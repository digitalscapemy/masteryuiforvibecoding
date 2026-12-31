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

/** Tiga pam picagari pada tiang: omboh menolak perlahan, skru berputar, kemudian kembali; LED mengalir. */
export const D056SyringePumps: React.FC = () => {
  const t = useT(), C = ['#8b6cf0', '#3fb6c9', '#f08a6a'];
  return (
    <Sv bg="#ece9f7">
      <defs><R id="bg" cx={0.4} cy={0.35} r={0.95} s="0 #ffffff, .5 #e4e0f4, 1 #a9a2cf" /><G id="bx" v s="0 #ffffff, .7 #e9e8f3, 1 #c5c3da" /><G id="pl" s="0 #8b8fa8, .3 #f8f9fc, 1 #7a7e98" /><G id="gs" v s="0 #fff .9, .25 #fff .25, .7 #fff .1, 1 #fff .6" /><G id="mt" v s="0 #f8f9fc, .5 #a9adc2, 1 #e2e4ee" /><R id="sh" s="0 #433a73 .4, 1 #433a73 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={300} cy={200} r={330} fill="#fff" opacity={0.4} /><circle cx={1660} cy={820} r={420} fill="#c9c2ee" opacity={0.35} />
      <rect x={214} y={-20} width={36} height={1120} fill="url(#pl)" />
      {C.map((c, i) => { const p = mod(t + i / 3), k = p < 0.82 ? p / 0.82 : 1 - seg(p, 0.82, 1), rn = win(p, 0, 0.04, 0.78, 0.82), y = 60 + i * 326, sx = 470, sl = 420, px = sx + 60 + (1 - k) * (sl - 100) * 1, scr = t * 360 * 100; return (
        <g key={i} transform={`translate(0 ${y})`}>
          <ellipse cx={740} cy={312} rx={620} ry={26} fill="url(#sh)" /><rect x={196} y={110} width={74} height={92} rx={14} fill="#5b5f7c" /><rect x={250} y={20} width={1130} height={276} rx={34} fill="url(#bx)" /><rect x={250} y={20} width={26} height={276} rx={13} fill={c} />
          <rect x={310} y={50} width={1040} height={122} rx={20} fill="#d3d1e4" /><rect x={310} y={50} width={1040} height={14} rx={7} fill="#a5a2c2" opacity={0.6} />
          <g transform="translate(0 111)">
            <path d={`M${sx} 0H400`} stroke="#b9bdd2" strokeWidth={13} /><path d={`M400 0Q330 0 330 -60V-180`} stroke={c} strokeOpacity={0.55} strokeWidth={9} fill="none" /><path d={`M400 0Q330 0 330 -60V-180`} pathLength={100} stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="4 16" strokeDashoffset={-t * 20 * 12} opacity={0.2 + 0.7 * rn} />
            <rect x={sx + 8} y={-34} width={px - sx} height={68} fill={c} opacity={0.75} /><rect x={sx + 8} y={-34} width={px - sx} height={20} fill="#fff" opacity={0.25} /><rect x={px} y={-34} width={26} height={68} rx={5} fill="#3a3d56" /><rect x={px + 26} y={-9} width={430} height={18} fill="#f4f4fa" /><rect x={px + 26} y={-9} width={430} height={5} fill="#fff" /><rect x={px + 440} y={-42} width={20} height={84} rx={7} fill="#f4f4fa" stroke="#b9bdd2" strokeWidth={2} />
            <rect x={sx} y={-40} width={sl} height={80} rx={12} fill="url(#gs)" stroke="#fff" strokeWidth={4} />{N(13).map((j) => <path key={j} d={`M${sx + 40 + j * 28} 38V${j % 3 ? 22 : 10}`} stroke="#5b5f7c" strokeWidth={3} opacity={0.7} />)}<rect x={sx + sl - 6} y={-56} width={16} height={112} rx={6} fill="#dfe2ee" />
            <rect x={px + 456} y={-58} width={66} height={116} rx={15} fill={c} /><rect x={px + 466} y={-48} width={46} height={18} rx={8} fill="#fff" opacity={0.35} />
          </g>
          <rect x={900} y={150} width={320} height={16} rx={8} fill="url(#mt)" />{N(20).map((j) => <path key={j} d={`M${904 + mod(j / 20 + scr / 7200) * 310} 150l7 16`} stroke="#6d718c" strokeWidth={3} />)}
          <rect x={330} y={194} width={300} height={82} rx={14} fill="#15182c" />{N(12).map((j) => { const v = (0.15 + rn * (0.4 + 0.35 * wave(t, 5, j / 7))) * 60; return <rect key={j} x={346 + j * 23} y={266 - v} width={14} height={v} rx={4} fill={c} />; })}
          {N(8).map((j) => <circle key={j} cx={680 + j * 34} cy={235} r={10} fill={mix('#c5c3da', c, rn * pulse(mod(t * 5), 1 - j / 8, 0.12))} />)}{[0, 1, 2].map((j) => <rect key={j} x={990 + j * 74} y={208} width={56} height={54} rx={14} fill={j === 1 ? c : '#dcdaea'} />)}<path d="M1010 235L1026 224V246ZM1084 224h8v22h-8zM1098 224h8v22h-8z" fill="#5b5f7c" /><path d={plus(1166, 235, 13)} fill="#5b5f7c" /></g>); })}
    </Sv>
  );
};
