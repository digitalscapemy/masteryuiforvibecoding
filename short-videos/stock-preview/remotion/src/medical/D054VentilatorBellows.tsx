import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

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

/** Belos ventilator dalam silinder kaca: lipatan mampat dan regang, tolok dan aliran udara ikut nafas. */
export const D054VentilatorBellows: React.FC = () => {
  const t = useT(), br = 0.5 - 0.5 * Math.cos(TAU * mod(t * 3)), cx = 1210, by = 850, n = 9, ht = 210 + 330 * br, st = ht / n, top = by - ht;
  return (
    <Sv bg="#dfeceb">
      <defs><R id="bg" cx={0.62} cy={0.4} r={0.9} s="0 #fbfffe, .5 #cfe5e4, 1 #8fb8bb" /><G id="ds" v s="0 #e9f3f2, .08 #a9c6c8, 1 #6d979c" /><G id="bl" s="0 #0f4a50, .18 #2a8f92, .38 #7fdad2, .55 #2f9a9c, .85 #14595f, 1 #0b3a40" /><G id="b2" s="0 #0a363b, .3 #1f7176, .5 #2b8a8d, 1 #072b30" /><G id="mt" s="0 #7f9298, .2 #f2f7f8, .5 #a9babf, .8 #e9f1f3, 1 #6d8187" /><G id="gs" s="0 #fff .7, .07 #fff .12, .5 #fff .02, .9 #fff .1, 1 #fff .55" /><R id="sh" s="0 #1f4a50 .5, 1 #1f4a50 0" /><G id="bx" v s="0 #ffffff, 1 #bdd1d4" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{L(12, 4, (r, i) => <circle key={i} cx={r() * W} cy={r() * 700} r={40 + r() * 110} fill="#fff" opacity={0.12 + 0.07 * wave(t, 1, r())} />)}
      <rect y={900} width={W} height={180} fill="url(#ds)" /><ellipse cx={cx} cy={962} rx={520} ry={44} fill="url(#sh)" />
      <path d={`M${cx + 190} 880H1640Q1720 880 1720 800V620Q1720 540 1800 540H1960`} stroke="#7fa9ae" strokeWidth={62} fill="none" />{N(48).map((i) => <path key={i} d={i < 26 ? `M${cx + 200 + i * 14} 849V911` : i < 38 ? `M1689 ${800 - (i - 26) * 15}H1751` : `M${1800 + (i - 38) * 16} 509V571`} stroke="#4f7d83" strokeWidth={4} opacity={0.6} />)}{[0, 1, 2].map((i) => { const p = mod(i / 3 + t * 3), x = p < 0.55 ? cx + 200 + (p / 0.55) * 440 : 1720, y = p < 0.55 ? 880 : 880 - ((p - 0.55) / 0.45) * 330; return <circle key={i} cx={x} cy={y} r={15} fill="#e8fffb" opacity={0.75 * Math.sin(Math.PI * p)} />; })}
      <path d={`M${cx - 330} 930V880Q${cx - 330} 850 ${cx - 300} 850H${cx + 300}Q${cx + 330} 850 ${cx + 330} 880V930Q${cx + 330} 956 ${cx + 300} 956H${cx - 300}Q${cx - 330} 956 ${cx - 330} 930Z`} fill="url(#bx)" /><path d={`M${cx - 330} 916H${cx + 330}V930H${cx - 330}Z`} fill="#2a9a94" />
      <rect x={cx - 226} y={by - 14} width={452} height={30} rx={12} fill="url(#mt)" />
      <rect x={cx - 9} y={210} width={18} height={top - 200} fill="url(#mt)" />
      {N(n).map((i) => { const y = by - i * st, w = 178, k = 150; return <g key={i}><path d={`M${cx - k} ${y}Q${cx} ${y + 26} ${cx + k} ${y}L${cx + w} ${y - st / 2}Q${cx} ${y - st / 2 + 30} ${cx - w} ${y - st / 2}Z`} fill="url(#b2)" /><path d={`M${cx - w} ${y - st / 2}Q${cx} ${y - st / 2 + 30} ${cx + w} ${y - st / 2}L${cx + k} ${y - st}Q${cx} ${y - st + 26} ${cx - k} ${y - st}Z`} fill="url(#bl)" /><path d={`M${cx - w} ${y - st / 2}Q${cx} ${y - st / 2 + 30} ${cx + w} ${y - st / 2}`} stroke="#c9fff6" strokeWidth={3.5} fill="none" opacity={0.55} /></g>; })}
      <path d={`M${cx - 168} ${top}V${top - 26}Q${cx} ${top - 52} ${cx + 168} ${top - 26}V${top}Q${cx} ${top + 28} ${cx - 168} ${top}Z`} fill="url(#mt)" /><ellipse cx={cx} cy={top - 27} rx={168} ry={17} fill="#eef6f7" /><path d={plus(cx, top - 27, 0.1)} />
      <path d={`M${cx - 214} ${by}V236Q${cx - 214} 150 ${cx - 120} 146H${cx + 120}Q${cx + 214} 150 ${cx + 214} 236V${by}Z`} fill="url(#gs)" stroke="#fff" strokeOpacity={0.75} strokeWidth={5} />{N(9).map((i) => <path key={i} d={`M${cx + 160 - (i % 2 ? 0 : 26)} ${790 - i * 62}H${cx + 204}`} stroke="#1f6a70" strokeWidth={i % 2 ? 4 : 7} opacity={0.75} />)}<path d={`M${cx - 178} 780V260Q${cx - 176} 200 ${cx - 140} 184`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} />
      <rect x={cx - 74} y={112} width={148} height={42} rx={14} fill="url(#mt)" /><rect x={cx - 40} y={78} width={80} height={40} rx={12} fill="#2a9a94" />
      <path d={`M${cx + 226} ${top - 27}L${cx + 262} ${top - 45}V${top - 9}Z`} fill="#ff8a4a" />
    </Sv>
  );
};
