import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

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

/** Keratan salur udara: belon cuff tiub pernafasan kembang menutup ruang, udara mengalir melalui tiub sahaja. */
export const D097CuffTube: React.FC = () => {
  const t = useT(), e = win(t, 0.06, 0.3, 0.7, 0.94), cx = 1130, wl = 236, bl = 92 + (wl - 96) * e, K = '#33566e', br = mod(t * 4), dir = br < 0.5 ? 1 : -1;
  return (
    <Sv bg="#e4f0f6">
      <defs><R id="bg" cx={0.4} cy={0.4} r={0.95} s="0 #f9fdff, .6 #dfedf4, 1 #b5cfdd" /><G id="tr" s="0 #f7b9ae, .5 #fbd9d0, 1 #f0a195" /><G id="tb" s="0 #ffffff .95, .3 #d9f0f8 .7, .7 #c4e6f2 .6, 1 #fff .95" /><R id="cf" cx={0.35} cy={0.3} r={0.9} s="0 #ffffff .95, .4 #a9e0f5 .8, 1 #3f9cc9 .85" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[-1, 1].map((s) => <g key={s}><path d={`M${cx + s * wl} -20V1100H${cx + s * (wl + 84)}V-20Z`} fill="url(#tr)" stroke={K} strokeWidth={6} />{N(9).map((i) => <path key={i} d={`M${cx + s * (wl + 18)} ${20 + i * 128}Q${cx + s * (wl + 78)} ${20 + i * 128} ${cx + s * (wl + 78)} ${60 + i * 128}T${cx + s * (wl + 18)} ${102 + i * 128}Q${cx + s * (wl + 4)} ${60 + i * 128} ${cx + s * (wl + 18)} ${20 + i * 128}Z`} fill="#fff" stroke={K} strokeWidth={5} opacity={0.95} />)}</g>)}<rect x={cx - wl} y={-20} width={2 * wl} height={1120} fill="#fdeee9" />
      {N(16).map((i) => { const p = mod(i / 16 + t * 3), y = p * 560 - 40, x = cx + (i % 2 ? 1 : -1) * (120 + ((i * 29) % 80)), o = Math.min(1, p * 6) * (y > 470 ? 1 - e : 1) * (p > 0.9 ? (1 - p) * 10 : 1); return <path key={i} d={`M${x - 11} ${y - 8}l11 13l11 -13`} stroke="#e88a78" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75 * o * (1 - 0.75 * e)} />; })}
      <path d={`M${cx - 92} 420C${cx - bl} 440 ${cx - bl} 500 ${cx - bl} 560S${cx - bl} 680 ${cx - 92} 700H${cx + 92}C${cx + bl} 680 ${cx + bl} 620 ${cx + bl} 560S${cx + bl} 440 ${cx + 92} 420Z`} fill="url(#cf)" stroke={K} strokeWidth={7} /><path d={`M${cx - bl * 0.8} 500Q${cx - bl * 0.86} 560 ${cx - bl * 0.78} 620`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.4 + 0.5 * e} />
      <path d={`M${cx - 88} -20V850Q${cx - 86} 900 ${cx - 40} 910L${cx + 88} 850V-20Z`} fill="#e9f8fd" /><path d={`M${cx - 88} -20V850Q${cx - 86} 900 ${cx - 40} 910L${cx + 88} 850V-20Z`} fill="url(#tb)" stroke={K} strokeWidth={7} strokeLinejoin="round" /><ellipse cx={cx + 40} cy={790} rx={20} ry={32} fill="#fdeee9" stroke={K} strokeWidth={5} />{N(8).map((i) => <path key={i} d={`M${cx + 88} ${60 + i * 46}h${i % 2 ? -18 : -32}`} stroke={K} strokeWidth={5} />)}
      <rect x={cx + 58} y={-20} width={13} height={500} fill={mix('#9fc4d6', '#3fb0e0', e)} opacity={0.8} />
      {N(20).map((i) => { const u = mod(i / 20 + 0.5 - 0.5 * Math.cos(TAU * mod(t * 4)) * 0.5), y = u * 1130 - 40; return <g key={i} transform={`translate(${cx - 8 + 40 * Math.sin(i * 2.100)} ${y})`} opacity={Math.min(1, u * 9, (1 - u) * 9)}><circle cx={-7} r={10} fill="#3fa9dc" /><circle cx={8} r={10} fill="#7fcff2" /></g>; })}
      <path d={`M${cx + 66} -20Q${cx + 66} 0 ${cx + 66} 0`} stroke="none" /><g><path d="M1206 150H1470Q1560 150 1560 240V360" stroke={K} strokeWidth={21} fill="none" /><path d="M1206 150H1470Q1560 150 1560 240V360" stroke={mix('#cfe6f0', '#3fb0e0', e)} strokeWidth={10} fill="none" /><g transform={`translate(1560 440) scale(${0.8 + 0.25 * e} 1)`}><path d="M-50 -80Q-90 0 -50 80H50Q90 0 50 -80Z" fill="url(#cf)" stroke={K} strokeWidth={7} /></g><g transform={`translate(1560 ${600 - 0})`}><rect x={-34} y={-80} width={68} height={60} rx={10} fill="#3fb0e0" stroke={K} strokeWidth={6} /><rect x={-52} y={-20} width={104} height={250} rx={16} fill="#fff" stroke={K} strokeWidth={7} /><rect x={-40} y={-8} width={80} height={226 - 190 * e} fill="#bfe6f5" /><rect x={-46} y={212 - 190 * e} width={92} height={24} rx={8} fill={K} /><rect x={-11} y={230 - 190 * e} width={22} height={190} fill="#d5e2e9" stroke={K} strokeWidth={5} /><rect x={-60} y={414 - 190 * e} width={120} height={24} rx={11} fill="#3fb0e0" stroke={K} strokeWidth={6} /></g></g>
      {dir > 2 && <path d="M0 0" />}
    </Sv>
  );
};
