import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botol attar kristal berfaset atas cermin: cahaya menyapu faset, cecair ambar berpusar, biasan warna di lantai. */
const CX = 720, BASE = 850;
// mesh faset badan botol (heksagon tinggi): baris titik [y, separuh lebar]
const ROW: [number, number, number][] = [[-430, 78, 5], [-370, 168, 6], [-262, 238, 7], [-130, 262, 8], [-28, 226, 7], [0, 176, 6]];
const pts = ROW.map(([y, w, n]) => Array.from({length: n}, (_, i) => { const a = (i / (n - 1)) * 2 - 1; return [Math.sin(a * Math.PI / 2) * w, y + (1 - a * a) * 9] as [number, number]; }));
const TRI = (() => {
  const o: [number, number][][] = [];
  for (let r = 0; r < pts.length - 1; r++) { const a = pts[r], b = pts[r + 1]; let i = 0, j = 0; while (i < a.length - 1 || j < b.length - 1) { if (j < b.length - 1 && (i === a.length - 1 || (j + 1) / (b.length - 1) <= (i + 1) / (a.length - 1))) { o.push([a[i], b[j], b[j + 1]]); j++; } else { o.push([a[i], a[i + 1], b[j]]); i++; } } }
  return o;
})();
const OUT = (() => { const l = pts.map((r) => r[0]), rr = pts.map((r) => r[r.length - 1]).reverse(); return 'M' + [...l, ...rr].map((p) => p.join(' ')).join('L') + 'Z'; })();
const BUB = (() => { const r = mulberry32(8); return Array.from({length: 34}, () => ({x: (r() - 0.5) * 340, p: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 6})); })();
const RAIN = ['#ff9a8b', '#ffd36e', '#b8f2c8', '#8fd6ff', '#c9a4ff'];

const Bottle: React.FC<{t: number}> = ({t}) => {
  const surf = (x: number) => -262 + 15 * Math.sin(x / 95 + TAU * t * 2) + 6 * Math.sin(x / 40 - TAU * t * 3);
  let s = `M-300 40`; for (let x = -300; x <= 300; x += 12) s += `L${x} ${surf(x).toFixed(1)}`; s += 'L300 40Z';
  return (
    <g>
      <path d={OUT} fill="url(#glass)" />
      <g clipPath="url(#bod)">
        <path d={s} fill="url(#oil)" />
        {/* pusaran minyak */}
        {[0, 1, 2, 3, 4].map((k) => { const u = (t + k / 5) % 1, y = -40 - 190 * k / 5, w = 190 - Math.abs(k - 2) * 26; return <g key={k}><path d={`M${-w} ${y}C${-w * 0.4} ${y + 60 * Math.cos(TAU * (u * 1))} ${w * 0.4} ${y - 60 * Math.cos(TAU * u)} ${w} ${y - 14}C${w * 0.5} ${y - 6 - 40 * Math.sin(TAU * u)} ${-w * 0.5} ${y + 44 * Math.sin(TAU * u)} ${-w} ${y}Z`} fill={k % 2 ? '#fff0c0' : '#a8432a'} opacity={0.34} /></g>; })}
        {BUB.map((b, i) => { const u = (t * b.k + b.p) % 1; return <circle key={i} cx={b.x * (1 - u * 0.3) + 10 * Math.sin(TAU * (u * 2 + b.p))} cy={-20 - u * 225} r={b.s * Math.sin(Math.PI * u)} fill="#fff6da" opacity={0.7} />; })}
        <path d={s} fill="none" stroke="#fff3cd" strokeWidth={6} opacity={0.85} />
      </g>
      {TRI.map((p, i) => { const cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3, l = Math.sin(TAU * (t - cx / 640 - cy / 900 + ((i * 7) % 5) * 0.09)), v = Math.max(0, l) ** 3; return <path key={i} d={`M${p.map((q) => q.join(' ')).join('L')}Z`} fill={l > 0 ? '#ffffff' : '#3d1f66'} opacity={l > 0 ? v * 0.62 : l * l * 0.22} stroke="#fff" strokeWidth={1.8} strokeOpacity={0.75} strokeLinejoin="round" />; })}
      <path d={OUT} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} strokeLinejoin="round" />
      {/* leher + kolar emas */}
      <path d="M-62 -512H62L70 -430H-70Z" fill="url(#gold)" /><path d="M-78 -444H78V-424H-78ZM-70 -524H70V-506H-70Z" fill="#fbe3a8" /><path d="M-50 -500L-54 -448M-20 -500L-22 -448M12 -500L13 -448M42 -500L46 -448" stroke="#8a5a20" strokeWidth={4} opacity={0.6} />
      {/* penyumbat kristal */}
      {(() => { const q: [number, number][] = [[-34, -526], [34, -526], [96, -600], [118, -676], [66, -752], [0, -792], [-66, -752], [-118, -676], [-96, -600]], c: [number, number] = [-8, -664]; return q.map((a, i) => { const b = q[(i + 1) % q.length], l = 0.5 + 0.5 * Math.sin(TAU * (t * 1 + i / 9)); return <path key={i} d={`M${a}L${b}L${c}Z`} fill={i % 2 ? '#d9c2ff' : '#fff'} opacity={0.32 + 0.6 * l * l} stroke="#fff" strokeWidth={3} strokeLinejoin="round" />; }); })()}
    </g>
  );
};

export const M006AttarBottle: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cdb6e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8d6cc4" /><stop offset="0.45" stopColor="#c9aee6" /><stop offset="1" stopColor="#f6ddcc" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0d6df" /><stop offset="1" stopColor="#a789cf" /></linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4ebff" stopOpacity="0.85" /><stop offset="0.5" stopColor="#c9b0ee" stopOpacity="0.5" /><stop offset="1" stopColor="#7a56b4" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="oil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd27a" /><stop offset="0.5" stopColor="#ee8d3e" /><stop offset="1" stopColor="#a53b3a" /></linearGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9a6423" /><stop offset="0.3" stopColor="#ffe9b0" /><stop offset="0.6" stopColor="#d09a42" /><stop offset="1" stopColor="#7c4a16" /></linearGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="#fff4e2" stopOpacity="0.95" /><stop offset="1" stopColor="#fff4e2" stopOpacity="0" /></radialGradient>
          <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="m"><rect x={0} y={BASE} width={W} height={320} fill="url(#fade)" /></mask>
          <clipPath id="bod"><path d={OUT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={CX + 40} cy={430} r={620 + 20 * wave(t, 1)} fill="url(#halo)" opacity={0.8} />
        {/* panel lengkung latar */}
        <path d="M330 790V330C330 120 540 40 720 -30C900 40 1110 120 1110 330V790Z" fill="#fff" opacity={0.2} /><path d="M400 790V350C400 180 580 110 720 50C860 110 1040 180 1040 350V790Z" fill="#fff" opacity={0.17} />
        <path d="M0 790H1920V1080H0Z" fill="url(#fl)" /><path d="M0 790H1920" stroke="#fff" strokeWidth={3} opacity={0.6} />
        {/* biasan pelangi */}
        {[0, 1, 2].map((g) => <g key={g} transform={`translate(${CX + 230} ${BASE + 6}) skewX(${-34}) rotate(${g * 8 - 4 + wave(t, 1, g * 0.3) * 6})`}>{RAIN.map((c, i) => <path key={c} d={`M0 ${i * 7 - 14}L${620 - g * 130} ${i * 27 - 40 + g * 24}L${620 - g * 130} ${i * 27 - 13 + g * 24}L0 ${i * 7 - 7}Z`} fill={c} opacity={0.34 + 0.22 * wave(t, 2, g * 0.33 + i * 0.05)} />)}</g>)}
        <ellipse cx={CX} cy={BASE + 4} rx={250} ry={22} fill="#50308a" opacity={0.45} />
        <g mask="url(#m)"><g transform={`translate(${CX} ${BASE + 4}) scale(1 -1)`}><Bottle t={t} /></g></g>
        <g transform={`translate(${CX} ${BASE})`}><Bottle t={t} /></g>
        {/* kilau bintang */}
        {[[CX - 178, 500, 0], [CX + 190, 620, 0.4], [CX - 40, 96, 0.7], [CX + 96, 300, 0.2]].map(([x, y, p], i) => { const s = Math.max(0, wave(t, 2, p)) ** 2 * 1.3; return <path key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 90})`} d="M0 -52L6 -6L52 0L6 6L0 52L-6 6L-52 0L-6 -6Z" fill="#fff" />; })}
        {/* kelopak ros */}
        {[[360, 900, -20, 1], [430, 950, 40, 0.8], [1010, 960, 12, 0.9], [280, 990, 80, 1.1]].map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, i * 0.2) * 5}) scale(${s})`}><ellipse cx={6} cy={16} rx={56} ry={12} fill="#50308a" opacity={0.25} /><path d="M-54 6C-40 -40 20 -46 56 -8C40 20 -20 34 -54 6Z" fill="#e77a9b" /><path d="M-54 6C-30 -14 20 -20 56 -8C30 -2 -20 4 -54 6Z" fill="#ffb6c4" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
