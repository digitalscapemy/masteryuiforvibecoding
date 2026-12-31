import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro lawan cahaya: kepala pemercik loyang melontar air berkilau, pelangi dalam kabus, bokeh dan rumput. */
const HX = 560, HY = 720;
const BOK = (() => { const r = mulberry32(28); return Array.from({length: 46}, () => ({x: r() * W, y: r() * 760, r: 24 + r() ** 2 * 100, c: ['#f7e58a', '#c8e07a', '#8fc66a', '#fff3c4', '#ffd27a'][Math.floor(r() * 5)], o: 0.1 + r() * 0.24, p: r(), k: 1 + Math.floor(r() * 2)})); })();
const DR = (() => { const r = mulberry32(35); return Array.from({length: 620}, (_, i) => ({jet: i % 7, k: 4 + Math.floor(r() * 3), p: r(), v: 0.86 + r() * 0.26, sp: r() - 0.5, s: 2 + r() ** 2 * 9, w: r()})); })();
const BL = (() => { const r = mulberry32(48); return Array.from({length: 120}, () => ({x: r() * (W + 100) - 50, h: 90 + r() * 250, l: (r() - 0.5) * 120, w: 9 + r() * 15, p: r(), z: r()})).sort((a, b) => a.z - b.z); })();
const RB = ['#ff4d4d', '#ff9a3c', '#ffe14d', '#6fe06a', '#4dc8ff', '#5a7bff', '#b06bff'];

export const F028SprinklerRainbow: React.FC = () => {
  const t = useT(), sweep = 0.16 * wave(t, 1), kick = 5 * wave(t, 20);
  const jet = (j: number) => (j - 0) * 0.13 - 1.36 + sweep * (0.6 + j * 0.05);
  const ps = (u: number, a: number, v: number): [number, number] => { const sp = 1750 * v; return [HX + 26 + Math.cos(a) * sp * u, HY - 150 + Math.sin(a) * sp * u + 1250 * u * u]; };
  return (
    <AbsoluteFill style={{background: '#24421d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f28b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffeaa0" /><stop offset="0.3" stopColor="#b9c65a" /><stop offset="0.65" stopColor="#4f7f3a" /><stop offset="1" stopColor="#14301a" /></linearGradient>
          <radialGradient id="f28s"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.25" stopColor="#fff1ad" stopOpacity="0.7" /><stop offset="1" stopColor="#ffe48a" stopOpacity="0" /></radialGradient>
          <radialGradient id="f28d" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#fff6cc" stopOpacity="0.85" /><stop offset="1" stopColor="#cfe8a8" stopOpacity="0.35" /></radialGradient>
          <linearGradient id="f28br"><stop offset="0" stopColor="#5a3a12" /><stop offset="0.3" stopColor="#d8a545" /><stop offset="0.45" stopColor="#fff0b8" /><stop offset="0.6" stopColor="#b8812c" /><stop offset="1" stopColor="#4a2e0d" /></linearGradient>
          <linearGradient id="f28m" gradientUnits="userSpaceOnUse" x1="600" y1="560" x2="1700" y2="400"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.55" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></linearGradient>
          <linearGradient id="f28f" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="900"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="f28k"><rect width={W} height={H} fill="url(#f28f)" /></mask>
        </defs>
        <rect width={W} height={H} fill="url(#f28b)" />
        <circle cx={1660} cy={110} r={620} fill="url(#f28s)" opacity={0.9} />
        {BOK.map((b, i) => <g key={i} transform={`translate(${b.x + 14 * wave(t, 1, b.p)} ${b.y + 10 * wave(t, 1, b.p + 0.3)})`} opacity={b.o * (0.72 + 0.28 * wave(t, b.k, b.p))}><circle r={b.r} fill={b.c} /><circle r={b.r - 2} fill="none" stroke="#fffbe0" strokeWidth={4} opacity={0.6} /></g>)}
        {/* sinar */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M1700 60L${300 + i * 260 + 40 * wave(t, 1, i / 4)} 1100h${120 + i * 20}Z`} fill="#fff6c4" opacity={0.09 + 0.03 * wave(t, 1, i * 0.3)} />)}
        {/* pelangi */}
        <g mask="url(#f28k)" fill="none" opacity={0.62 + 0.1 * wave(t, 1, 0.2)}>{RB.map((c, i) => <circle key={c} cx={1010} cy={980} r={640 - i * 21} stroke={c} strokeWidth={24} opacity={0.62} />)}</g>
        {/* tirai kabus */}
        {[0, 1, 2, 3, 4, 5, 6].map((j) => { const a = jet(j), pt = Array.from({length: 24}, (_, i) => ps((i / 23) * 0.95, a, 1)); const up = pt.map((p, i) => `${p[0].toFixed(0)} ${(p[1] - 6 - i * 3.200).toFixed(0)}`), dn = pt.map((p, i) => `${p[0].toFixed(0)} ${(p[1] + 6 + i * 3.200).toFixed(0)}`).reverse(); return <path key={j} d={`M${up.join('L')}L${dn.join('L')}Z`} fill="url(#f28m)" opacity={0.3} />; })}
        {/* titisan */}
        {DR.map((d, i) => { const u = ((d.k * t + d.p) % 1) * 0.98, a = jet(d.jet) + d.sp * 0.1, [x, y] = ps(u, a, d.v); if (y > 1010 || x > W + 20) return null; const [x2, y2] = ps(u + 0.012, a, d.v), an = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI, s = d.s * (0.5 + u) * Math.min(1, u * 14), b = d.w > 0.93 ? 2.6 : 1; return <ellipse key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${an.toFixed(0)})`} rx={s * (1.9 - u * 0.8) * b} ry={s * b} fill="url(#f28d)" opacity={b > 1 ? 0.34 : 0.92} />; })}
        {/* kepala pemercik */}
        <g>
          <rect x={HX - 24} y={HY} width={48} height={400} fill="url(#f28br)" /><path d={`M${HX - 44} ${HY - 6}H${HX + 44}L${HX + 36} ${HY + 44}H${HX - 36}Z`} fill="url(#f28br)" />{[-30, -10, 10, 30].map((x) => <path key={x} d={`M${HX + x} ${HY - 4}V${HY + 42}`} stroke="#4a2e0d" strokeWidth={3} opacity={0.6} />)}
          <path d={`M${HX - 30} ${HY - 6}V${HY - 110}Q${HX - 30} ${HY - 140} ${HX} ${HY - 140}H${HX + 34}V${HY - 6}Z`} fill="url(#f28br)" />
          <g transform={`translate(${HX + 8} ${HY - 138}) rotate(${-36 + 9 * wave(t, 1)})`}><path d="M-10 -26L96 -18V18L-10 26Z" fill="#c8923a" /><path d="M-10 -26L96 -18V-8L-10 -10Z" fill="#fff0b8" opacity={0.85} /><rect x={90} y={-14} width={20} height={28} rx={4} fill="#7a5119" /></g>
          <g transform={`translate(${HX} ${HY - 170}) rotate(${kick})`}><path d="M-150 -14C-120 -30 -60 -26 0 -18L70 -24L92 -44L104 -36L88 -4L0 8C-60 6 -120 14 -150 6Z" fill="#a87429" /><path d="M-146 -12C-110 -24 -60 -20 0 -13L72 -19" stroke="#fff0b8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          <path d={`M${HX - 14} ${HY - 196}h28v44h-28Z`} fill="#7a5119" /><path d={Array.from({length: 5}, (_, i) => `M${HX - 20} ${HY - 192 + i * 9}l40 5`).join('')} stroke="#ffe39a" strokeWidth={4} /><circle cx={HX} cy={HY - 200} r={15} fill="url(#f28br)" />
          <circle cx={HX + 90} cy={HY - 208} r={70} fill="url(#f28s)" opacity={0.7} />
        </g>
        {/* rumput: belakang terang ke depan gelap */}
        {BL.map((b, i) => { const s = b.l + 16 * wave(t, 2, b.p) + 6 * wave(t, 5, b.p * 3), c = b.z > 0.75 ? '#12301a' : b.z > 0.4 ? '#2d6128' : '#7fae3e', y = 1100; const hh = b.h * (b.z > 0.75 ? 1.050 : 0.8); return <g key={i}><path d={`M${b.x - b.w} ${y}Q${b.x + s * 0.2} ${y - hh * 0.6} ${b.x + s} ${y - hh}Q${b.x + b.w + s * 0.3} ${y - hh * 0.5} ${b.x + b.w} ${y}Z`} fill={c} /><path d={`M${b.x + b.w * 0.4} ${y}Q${b.x + b.w * 0.6 + s * 0.3} ${y - hh * 0.5} ${b.x + s} ${y - hh}`} stroke="#f4f0a0" strokeWidth={2.600} fill="none" opacity={0.55} />{i % 5 === 0 ? <circle cx={b.x + s * 0.93} cy={y - hh * 0.93} r={7 + 2 * wave(t, 2, b.p)} fill="url(#f28d)" /> : null}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
