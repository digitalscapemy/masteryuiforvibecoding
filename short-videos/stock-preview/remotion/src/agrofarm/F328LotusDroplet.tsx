import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Daun teratai besar dalam ladang teratai: titisan air bergolek mengelilingi pusat daun, bercantum dan berkilau. */
const L = {x: 770, y: 590, a: 690, b: 400};
const edge = (a: number, t: number, k = 1) => { const w = 1 + 0.035 * Math.sin(a * 5 + 1) + 0.025 * Math.sin(a * 9) + 0.008 * Math.sin(a * 3 + TAU * t); return [L.x + Math.cos(a) * L.a * w * k, L.y + Math.sin(a) * L.b * w * k + (Math.sin(a) > 0 ? 0 : -18 * Math.abs(Math.cos(a)) * k)]; };
const r = mulberry32(27);
const DEW = Array.from({length: 46}, () => ({a: r() * TAU, k: 0.3 + r() * 0.62, s: 3 + r() * 10}));
const Drop: React.FC<{x: number; y: number; s: number; sq?: number; a?: number}> = ({x, y, s, sq = 0, a = 0}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
    <ellipse cx={s * 0.3} cy={s * 0.62} rx={s * 1.12} ry={s * 0.5} fill="#0f4a3a" opacity={0.38} /><ellipse cx={s * 0.42} cy={s * 0.5} rx={s * 0.6} ry={s * 0.22} fill="#e8ffd9" opacity={0.75} />
    <g transform={`rotate(${a}) scale(${1 + sq} ${0.84 - sq * 0.5})`}><circle r={s} fill="url(#dr)" /><circle r={s * 0.97} fill="none" stroke="#e9fffb" strokeWidth={s * 0.05} opacity={0.7} /></g>
    <ellipse cx={-s * 0.36} cy={-s * 0.4} rx={s * 0.24} ry={s * 0.15} fill="#fff" transform={`rotate(-30 ${-s * 0.36} ${-s * 0.4})`} /><circle cx={s * 0.34} cy={s * 0.34} r={s * 0.09} fill="#fff" opacity={0.85} />
  </g>
);
export const F328LotusDroplet: React.FC = () => {
  const t = useT();
  const outline = (k: number) => `M${Array.from({length: 121}, (_, i) => edge((i / 120) * TAU, t, k).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
  const small = (cx: number, cy: number, s: number, f: string, ph: number, o = 1) => <g transform={`translate(${cx + wave(t, 1, ph) * 8} ${cy + wave(t, 1, ph + 0.25) * 5}) scale(${s} ${s * 0.45})`} opacity={o}><circle r={150} fill="#0c4a4a" opacity={0.35} cx={14} cy={36} /><path d="M0 0L148 -26A150 150 0 1 0 148 26Z" fill={f} />{Array.from({length: 13}, (_, i) => { const a = 0.4 + (i / 12) * (TAU - 0.8); return <path key={i} d={`M0 0L${Math.cos(a) * 140} ${Math.sin(a) * 140}`} stroke="#d6f5c8" strokeWidth={3.5} opacity={0.5} />; })}</g>;
  const Petal: React.FC<{a: number; l: number; w: number; f: string}> = ({a, l, w, f}) => <path transform={`rotate(${a})`} d={`M0 0C${-w} ${-l * 0.3} ${-w * 0.9} ${-l * 0.75} 0 ${-l}C${w * 0.9} ${-l * 0.75} ${w} ${-l * 0.3} 0 0Z`} fill={f} stroke="#f7a3bf" strokeWidth={2.5} />;
  // titisan utama: orbit elips sudut 1 pusingan, dua kecil mengejar dan bercantum
  const orb = (u: number, k: number) => { const a = TAU * u; return [L.x + Math.cos(a) * L.a * k * (1 + 0.12 * Math.sin(a * 2)), L.y + 14 + Math.sin(a) * L.b * k * (1 + 0.1 * Math.cos(a * 3))]; };
  const cat = 0.5 - 0.5 * Math.cos(TAU * 2 * t); // jarak kejar
  const M = orb(t, 0.44), S1 = orb(t - 0.045 - 0.12 * cat, 0.44), S2 = orb(t + 0.5, 0.62), S3 = orb(-t + 0.2, 0.2);
  const near = Math.exp(-((cat / 0.12) ** 2));
  const op = 0.5 - 0.5 * Math.cos(TAU * t);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#2f8f86'}}>
      <defs>
        <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe9d8" /><stop offset="0.45" stopColor="#5fb5a6" /><stop offset="1" stopColor="#1f6f70" /></linearGradient>
        <radialGradient id="lf" gradientUnits="userSpaceOnUse" cx={L.x} cy={L.y} r="700" gradientTransform={`translate(0 ${L.y * 0.42}) scale(1 0.58)`}><stop offset="0" stopColor="#d3f2b8" /><stop offset="0.16" stopColor="#8fd39a" /><stop offset="0.6" stopColor="#4fae86" /><stop offset="1" stopColor="#2a8571" /></radialGradient>
        <radialGradient id="dr" cx="0.36" cy="0.3" r="0.78"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#d6fbf0" stopOpacity="0.55" /><stop offset="0.72" stopColor="#6fc9b6" stopOpacity="0.5" /><stop offset="0.93" stopColor="#1f7a6d" stopOpacity="0.75" /><stop offset="1" stopColor="#d9fff4" stopOpacity="0.9" /></radialGradient>
        <linearGradient id="p1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff1ee" /><stop offset="1" stopColor="#f58bb0" /></linearGradient><linearGradient id="p2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ffe6ea" /><stop offset="1" stopColor="#e8659a" /></linearGradient>
        <radialGradient id="sun"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.8" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wt)" /><ellipse cx={1500} cy={60} rx={900} ry={420} fill="url(#sun)" />
      {Array.from({length: 24}, (_, i) => { const y = 60 + i * 44, x = (i * 433) % 1900, w = wave(t, 1, i * 0.17) * 30; return <path key={i} d={`M${x + w} ${y}q60 -10 120 0t120 0`} stroke="#eafff4" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35} />; })}
      {small(1440, 190, 0.8, '#6dbb8c', 0.1, 0.85)}{small(1760, 300, 1, '#5aae84', 0.4, 0.9)}{small(1210, 110, 0.6, '#83c99a', 0.7, 0.75)}{small(260, 120, 0.9, '#6dbb8c', 0.3, 0.85)}{small(620, 90, 0.6, '#83c99a', 0.9, 0.7)}{small(1790, 960, 1.5, '#3f9a7c', 0.6)}
      {/* bunga teratai kanan */}
      <g transform={`translate(${1580 + wave(t, 1) * 6} 690)`}>
        <path d={`M-10 400C-20 250 ${-14} 120 0 0`} stroke="#4f9a6a" strokeWidth={20} fill="none" />
        <g transform="scale(1.12)">
          {[-76, 76, -52, 52].map((a, i) => <Petal key={i} a={a * (0.92 + 0.12 * op)} l={210} w={62} f="url(#p2)" />)}{[-30, 30, 0].map((a, i) => <Petal key={i} a={a * (0.9 + 0.16 * op)} l={230} w={66} f="url(#p1)" />)}
          <ellipse cx={0} cy={-62} rx={46} ry={22} fill="#f7d25c" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${-42 + i * 6} -62l${(i - 7) * 2.2} -30`} stroke="#ffe99a" strokeWidth={4} strokeLinecap="round" />)}<ellipse cx={0} cy={-76} rx={30} ry={13} fill="#a9cf62" />{[-16, 0, 16].map((x) => <circle key={x} cx={x} cy={-77} r={4} fill="#5a8f3a" />)}
          {[-62, 62].map((a, i) => <Petal key={i} a={a * (1.18 + 0.12 * op)} l={150} w={60} f="url(#p1)" />)}{[-20, 24].map((a, i) => <Petal key={i} a={a * (1.3 + 0.14 * op)} l={124} w={58} f="url(#p1)" />)}<Petal a={1} l={92} w={54} f="url(#p2)" />
        </g>
      </g>
      {/* daun utama */}
      <path d={outline(1)} fill="#0c4a4a" opacity={0.42} transform="translate(36 62)" /><path d={outline(1)} fill="#23705f" transform="translate(4 16)" /><path d={outline(1)} fill="url(#lf)" />
      {Array.from({length: 22}, (_, i) => { const a = (i / 22) * TAU + 0.1, p = edge(a, t, 0.95), m = edge(a, t, 0.62), b1 = edge(a - 0.1, t, 0.93), b2 = edge(a + 0.1, t, 0.93); return <g key={i} stroke="#d9f7c6" fill="none" strokeLinecap="round"><path d={`M${L.x + Math.cos(a) * 34} ${L.y + Math.sin(a) * 20}L${p}`} strokeWidth={5} opacity={0.6} /><path d={`M${m}L${b1}M${m}L${b2}`} strokeWidth={3} opacity={0.42} /><path d={`M${L.x + Math.cos(a) * 34} ${L.y + Math.sin(a) * 20 + 5}L${p[0]} ${p[1] + 5}`} stroke="#1f6a58" strokeWidth={3} opacity={0.3} /></g>; })}
      <path d={outline(0.985)} fill="none" stroke="#c9f0b4" strokeWidth={5} opacity={0.65} /><ellipse cx={L.x} cy={L.y} rx={42} ry={25} fill="#e9f9c9" /><ellipse cx={L.x} cy={L.y} rx={26} ry={14} fill="#b7dc8a" />
      {DEW.map((d, i) => { const p = [L.x + Math.cos(d.a) * L.a * d.k, L.y + Math.sin(d.a) * L.b * d.k]; return <Drop key={i} x={p[0]} y={p[1]} s={d.s} />; })}
      <Drop x={S2[0]} y={S2[1]} s={44} sq={0.05 * wave(t, 6)} /><Drop x={S3[0]} y={S3[1]} s={26} sq={0.05 * wave(t, 7)} />
      {near > 0.02 && <path d={`M${M[0]} ${M[1]}L${S1[0]} ${S1[1]}`} stroke="#9fe0cf" strokeWidth={56 * near} strokeLinecap="round" opacity={0.7 * near} />}
      <Drop x={S1[0]} y={S1[1]} s={40} sq={0.07 * wave(t, 6, 0.3)} /><Drop x={M[0]} y={M[1]} s={82 + 7 * near} sq={0.04 * wave(t, 5) + 0.05 * near} a={20} />
      {/* pepatung */}
      {(() => { const x = 1280 + wave(t, 1) * 90, y = 250 + wave(t, 2, 0.1) * 36, f = Math.abs(wave(t, 30)); return <g transform={`translate(${x} ${y}) rotate(${-14 + wave(t, 1, 0.25) * 8})`}>{[-1, 1].map((s) => [18, -10].map((d, k) => <ellipse key={`${s}${k}`} cx={-6 + d} cy={s * (8 + 48 * (0.55 + 0.45 * f))} rx={15} ry={50 * (0.55 + 0.45 * f)} fill="#f2fffa" opacity={0.6} stroke="#2a6a72" strokeWidth={2} transform={`rotate(${s * d * 0.8})`} />))}<path d="M34 0C20 -9 4 -8 -4 -4L-118 -3V3L-4 4C4 8 20 9 34 0Z" fill="#d8456f" /><circle cx={38} cy={0} r={11} fill="#7a1f45" /></g>; })()}
    </svg>
  );
};
void H;
