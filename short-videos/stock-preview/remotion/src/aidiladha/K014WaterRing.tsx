import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan atas: biri-biri minum mengelilingi palung bulat, riak air bertindih dari setiap muncung. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const O = {x: 760, y: 545}, R = 236, N = 11;
const DUST = (() => { const r = mulberry32(31); return Array.from({length: 520}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 5, c: ['#c79a66', '#f0d3a4', '#b5854f', '#e2bd87'][Math.floor(r() * 4)]})); })();
const bump = (rx: number, ry: number, n: number, k: number, ph: number) => { const p = Array.from({length: n}, (_, i): Pt => [Math.cos((i / n) * TAU + ph) * rx, Math.sin((i / n) * TAU + ph) * ry]); return `M${f1(p[0][0])} ${f1(p[0][1])}` + p.map((a, i) => { const b = p[(i + 1) % n], r = (Math.hypot(b[0] - a[0], b[1] - a[1]) / 2) * k; return `A${f1(r)} ${f1(r)} 0 0 1 ${f1(b[0])} ${f1(b[1])}`; }).join('') + 'Z'; };
const Sheep: React.FC<{c: string; c2: string; f: string; dip: number; t: number; ph: number}> = ({c, c2, f, dip, t, ph}) => {
  const hx = -106 - dip * 26, tw = wave(t, 3, ph) * 4;
  return (
    <g>
      <g transform="translate(26 30)" opacity={0.3}><path d={bump(112, 72, 14, 1.15, 0)} transform="translate(60 0)" fill="#5a3413" /><ellipse cx={hx + 12} rx={48} ry={26} fill="#5a3413" /></g>
      {[[-6, -66], [-6, 66], [128, -58], [128, 58]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={17} ry={11} fill={f} />)}
      <path d={tube([[160, 0], [186, tw * 1.4], [208, tw * 3]], [36, 30, 12])} fill={c2} />
      <path d={bump(112, 72, 14, 1.15, 0)} transform="translate(60 0)" fill={c} />
      <path d={bump(78, 46, 11, 1.15, 0.3)} transform="translate(54 -8)" fill="#fff" opacity={0.42} />
      {[[10, -20], [46, 26], [92, -18], [110, 24], [66, -2]].map(([x, y], i) => <path key={i} d={`M${x} ${y}a13 13 0 1 1 13 13`} stroke={c2} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(${hx} 0) rotate(${tw * 0.6})`}>
        <path d={tube([[92, 0], [56, 0], [30, 0]], [84, 66, 50])} fill={c} />
        {[-1, 1].map((s) => <path key={s} d={tube([[24, s * 18], [36, s * 40], [48 + wave(t, 4, ph) * 4, s * 58]], [14, 22, 6])} fill={f} />)}
        <path d={curve([[-44, 0], [-34, -16], [0, -23], [30, -24], [42, 0], [30, 24], [0, 23], [-34, 16]])} fill={f} />
        <path d={curve([[14, 0], [26, -18], [48, -16], [52, 0], [48, 16], [26, 18]])} fill={c} /><circle cx={2} cy={-17} r={4.5} fill="#fff" /><circle cx={2} cy={17} r={4.5} fill="#fff" />
      </g>
    </g>
  );
};
export const K014WaterRing: React.FC = () => {
  const t = useT();
  const S = Array.from({length: N}, (_, i) => ({a: (i / N) * TAU + 0.12, dip: Math.max(0, 0.5 + 0.8 * wave(t, 2, -i / N * 2)) ** 0.7, c: ['#fbf3e2', '#f3e4c8', '#fffaf0', '#8c5a3a'][i % 4], c2: ['#d9c19a', '#cfae80', '#dccbae', '#643c26'][i % 4], f: ['#3b2a26', '#8a5a3c', '#2e2624', '#c79a72'][i % 4]}));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gd" cx=".4" cy=".5" r=".8"><stop offset="0" stopColor="#ecca95" /><stop offset=".7" stopColor="#d9ae75" /><stop offset="1" stopColor="#b98750" /></radialGradient>
          <radialGradient id="wt"><stop offset="0" stopColor="#0f8f9a" /><stop offset=".7" stopColor="#2bb8b6" /><stop offset="1" stopColor="#8be3d2" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf0df" /><stop offset="1" stopColor="#a08872" /></linearGradient><clipPath id="wc"><circle cx={O.x} cy={O.y} r={R} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#gd)" />
        {DUST.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.s} ry={d.s * 0.6} fill={d.c} opacity={0.6} />)}
        {Array.from({length: 40}, (_, i) => { const a = i * 2.39, r = 560 + (i % 6) * 60; return <path key={i} transform={`translate(${O.x + Math.cos(a) * r} ${O.y + Math.sin(a) * r}) rotate(${(a * 360) / TAU})`} d="M0 -8q9 -6 14 2M0 8q9 6 14 -2" stroke="#a9773f" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />; })}
        <circle cx={O.x + 22} cy={O.y + 28} r={R + 44} fill="#5a3413" opacity={0.35} />
        <circle cx={O.x} cy={O.y} r={R + 40} fill="url(#st)" />
        {Array.from({length: 26}, (_, i) => <path key={i} transform={`translate(${O.x} ${O.y}) rotate(${(i * 360) / 26})`} d={`M${R + 2} 0H${R + 40}`} stroke="#7d6550" strokeWidth={4} />)}
        <circle cx={O.x} cy={O.y} r={R + 8} fill="#6d5644" />
        <circle cx={O.x} cy={O.y} r={R} fill="url(#wt)" />
        <g clipPath="url(#wc)">
          <circle cx={O.x + 20} cy={O.y + 24} r={R + 10} fill="none" stroke="#06535f" strokeWidth={34} opacity={0.35} />
          {S.flatMap((s, i) => [0, 1, 2].map((k) => { const u = (t * 4 + k / 3 + i * 0.27) % 1; return <circle key={i + '-' + k} cx={O.x + Math.cos(s.a) * (R - 40)} cy={O.y + Math.sin(s.a) * (R - 40)} r={10 + u * 120} fill="none" stroke="#e9fff8" strokeWidth={5 * (1 - u)} opacity={(1 - u) * Math.min(1, s.dip * 1.2) * 0.85} />; }))}
          {Array.from({length: 14}, (_, i) => { const a = i * 2.4 + wave(t, 1, i * 0.1) * 0.2, r = (i * 47) % 170; return <path key={i} d={`M${O.x + Math.cos(a) * r} ${O.y + Math.sin(a) * r}q22 ${-10 + wave(t, 2, i * 0.13) * 7} 46 0`} stroke="#d8fff4" strokeWidth={5} opacity={0.4} fill="none" strokeLinecap="round" />; })}
          <path d={`M${O.x - 190} ${O.y - 90}Q${O.x - 130} ${O.y - 200} ${O.x - 10} ${O.y - 214}`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.5} />
          <g transform={`translate(${O.x + wave(t, 1) * 24} ${O.y + wave(t, 1, 0.25) * 24}) rotate(${t * 360})`}><path d="M0 0C24 -26 60 -22 74 0C60 22 24 26 0 0Z" fill="#7cb342" /><path d="M4 0H66" stroke="#4f7d22" strokeWidth={3} /></g>
        </g>
        {S.map((s, i) => { const d = R + 122; return <g key={i} transform={`translate(${O.x + Math.cos(s.a) * d} ${O.y + Math.sin(s.a) * d}) rotate(${(s.a * 360) / TAU}) scale(.98)`}><Sheep {...s} t={t} ph={i * 0.31} /></g>; })}
        {/* anak biri-biri berjalan mendekati */}
        <g transform={`translate(${1560 + wave(t, 1) * 60} ${840 + wave(t, 1, 0.25) * 30}) rotate(${22 + wave(t, 1, 0.25) * 10}) scale(.62)`}><Sheep c="#fffaf0" c2="#dccbae" f="#3b2a26" dip={0.2 + 0.2 * wave(t, 6)} t={t} ph={0.4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
