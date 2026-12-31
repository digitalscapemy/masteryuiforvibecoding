import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bingkai manuskrip: sulur bunga tumbuh mengelilingi margin lapis lazuli, muka tengah kosong. */
const X0 = 118, Y0 = 108, X1 = W - 118, Y1 = H - 108; // garis tengah margin
const w = X1 - X0, h = Y1 - Y0, RC = 60, PERI = 2 * (w + h);
const base = (s: number): [number, number, number] => {
  let q = ((s % PERI) + PERI) % PERI;
  if (q < w) return [X0 + q, Y0, 0]; q -= w; if (q < h) return [X1, Y0 + q, 90]; q -= h; if (q < w) return [X1 - q, Y1, 180]; q -= w; return [X0, Y1 - q, 270];
};
const NW = 40, LEN = PERI / NW; // 40 separuh gelombang
const NODES = (() => { const r = mulberry32(17), o: {s: number; k: number; side: number; r: number; ph: number}[] = []; for (let i = 0; i < NW; i++) { const s = (i + 0.5) * LEN, near = [0, w, w + h, 2 * w + h, PERI].some((c) => Math.abs(c - s) < 96); if (!near) o.push({s, k: i % 4, side: i % 2 ? 1 : -1, r: r(), ph: i / NW}); } return o; })();
const BL = ['#e2553f', '#f4c9c2', '#e9a53a', '#7ec8c4'], BD = ['#8c1f22', '#b9565d', '#9c5a10', '#1d6c74'];
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

const Flower: React.FC<{k: number; r: number}> = ({k, r}) => k === 2 ? (
  // khatai / kudup
  <g><path d="M0 26C-34 16 -40 -20 -14 -42C-8 -30 -4 -28 0 -48C4 -28 8 -30 14 -42C40 -20 34 16 0 26Z" fill={BL[2]} stroke="#ffe9a8" strokeWidth={2.5} /><path d="M0 22C-14 6 -12 -14 0 -30C12 -14 14 6 0 22Z" fill="#fff3d2" /><path d="M-18 20Q0 40 18 20L0 32Z" fill="#3f8f5a" /></g>
) : (
  <g transform={`rotate(${r * 60})`}>{Array.from({length: k === 1 ? 5 : 8}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / (k === 1 ? 5 : 8)})`} d={k === 1 ? 'M0 0C-26 -14 -24 -44 -8 -42C-4 -46 4 -46 8 -42C24 -44 26 -14 0 0Z' : 'M0 0C-14 -14 -13 -34 0 -42C13 -34 14 -14 0 0Z'} fill={BL[k]} stroke={BD[k]} strokeWidth={2.4} />)}
    {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45 + 22})`} d="M0 -8V-22" stroke={BD[k]} strokeWidth={2.4} />)}<circle r={11} fill="#ffd877" stroke={BD[k]} strokeWidth={2.5} /><circle r={4} fill={BD[k]} /></g>
);

export const M017IlluminatedMargin: React.FC = () => {
  const t = useT();
  // kewujudan pada s: dua hadapan tumbuh, dua hujung layu mengelilingi bingkai
  const liv = (s: number) => { const u = ((((t * 1 - s / PERI) * 2) % 1) + 2) % 1; return ease(u / 0.16) * (1 - ease((u - 0.9) / 0.1)); };
  const stem: React.ReactNode[] = [];
  const SEG = NW * 10;
  for (let i = 0; i < SEG; i++) { const s = (i / SEG) * PERI, e = ((i + 1.15) / SEG) * PERI, v = liv(s); if (v < 0.02) continue; const P = (q: number) => { const [x, y, a] = base(q), o = 27 * Math.sin((q / LEN) * Math.PI), rr = (a * Math.PI) / 180; return [x - Math.sin(rr) * o, y + Math.cos(rr) * o]; }; stem.push(<path key={i} d={`M${P(s)}L${P(e)}`} stroke="#f3cf73" strokeWidth={6.5 * v} strokeLinecap="round" />); }
  return (
    <AbsoluteFill style={{background: '#efdcae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.45" cy="0.4" r="0.75"><stop offset="0" stopColor="#fdf6e0" /><stop offset="0.7" stopColor="#f6e6bf" /><stop offset="1" stopColor="#e3c88c" /></radialGradient>
          <linearGradient id="au" gradientUnits="userSpaceOnUse" x1={1200 * t} y1={1400 * t} x2={600 + 1200 * t} y2={700 + 1400 * t} spreadMethod="reflect"><stop offset="0" stopColor="#a8731e" /><stop offset="0.5" stopColor="#e0ad48" /><stop offset="1" stopColor="#fff0b4" /></linearGradient>
          <pattern id="lp" width={24} height={24} patternUnits="userSpaceOnUse"><rect width={24} height={24} fill="#173a86" /><circle cx={6} cy={6} r={1.7} fill="#4f78cc" /><circle cx={18} cy={18} r={1.7} fill="#4f78cc" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#b98f4c" /><rect x={14} y={14} width={W - 28} height={H - 28} fill="url(#pg)" />
        <path fillRule="evenodd" d={`M34 34H${W - 34}V${H - 34}H34ZM206 196V${H - 196}H${W - 206}V196Z`} fill="url(#au)" />
        <path fillRule="evenodd" d={`M50 46H${W - 50}V${H - 46}H50ZM190 180V${H - 180}H${W - 190}V180Z`} fill="url(#lp)" />
        <g fill="none"><rect x={42} y={40} width={W - 84} height={H - 80} stroke="#8c1f22" strokeWidth={4} /><rect x={198} y={188} width={W - 396} height={H - 376} stroke="#8c1f22" strokeWidth={4} /><rect x={222} y={212} width={W - 444} height={H - 424} stroke="#173a86" strokeWidth={2.5} /><rect x={234} y={224} width={W - 468} height={H - 448} stroke="#c2913e" strokeWidth={5} /></g>
        {/* tompok awan emas statik (hatai) di belakang */}
        {Array.from({length: 60}, (_, i) => { const [x, y, a] = base((i / 60) * PERI + 30); return <path key={i} transform={`translate(${x} ${y}) rotate(${a}) translate(0 ${i % 2 ? 44 : -44})`} d="M-20 0C-14 -9 -6 -9 0 -3C6 -9 14 -9 20 0C12 5 6 4 0 1C-6 4 -12 5 -20 0Z" fill="#2f5bb4" />; })}
        <g fill="none">{stem}</g>
        {NODES.map((n, i) => {
          const v = liv(n.s), [x, y, a] = base(n.s), sway = wave(t, 2, n.r) * 5;
          if (v < 0.01) return null;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${n.side})`}>
            {/* tangkai pilin dari puncak gelombang ke lembah bertentangan */}
            <path pathLength={1} strokeDasharray={`${v} 2`} d="M-34 14C-46 -20 -20 -54 8 -46C30 -38 26 -10 6 -12C-6 -14 -6 -28 4 -28" stroke="#f3cf73" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={n.k === 3 ? 1 : 0} />
            <g transform={`translate(0 ${-24}) scale(${v * (n.k === 3 ? 0.62 : 0.94)}) rotate(${sway})`}><Flower k={n.k} r={n.r} /></g>
            {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 46} ${-4}) rotate(${d * (38 + sway)}) scale(${v * d} ${v})`}><path d="M0 0C10 -20 34 -24 52 -10C38 6 14 10 0 0Z" fill="#58b07a" stroke="#1c5c3c" strokeWidth={2.4} /><path d="M4 -1C18 -8 32 -10 46 -9" stroke="#d3f0c2" strokeWidth={2} fill="none" /></g>)}
            <circle cx={30} cy={-46} r={5 * v} fill="#ffd877" /><circle cx={-30} cy={-46} r={4 * v} fill="#e2553f" />
          </g>;
        })}
        {/* medalion penjuru */}
        {[[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><g transform={`rotate(${(i % 2 ? -1 : 1) * t * 90})`}>
          {Array.from({length: 8}, (_, k) => <path key={k} transform={`rotate(${k * 45})`} d="M0 -80C16 -66 26 -54 30 -34H-30C-26 -54 -16 -66 0 -80Z" fill={k % 2 ? '#f6d27a' : '#d99f3a'} stroke="#8c1f22" strokeWidth={3} />)}<circle r={48} fill="#8c1f22" stroke="#ffe08a" strokeWidth={5} />
          {Array.from({length: 8}, (_, k) => <path key={k} transform={`rotate(${k * 45})`} d="M0 -6C-12 -16 -11 -32 0 -40C11 -32 12 -16 0 -6Z" fill={k % 2 ? '#7ec8c4' : '#fff3d2'} />)}<circle r={9} fill="#ffd877" /></g></g>)}
        {/* sinar halus muka kosong */}
        <path d={`M${300 + 900 * t} 240l160 0l-360 600l-160 0Z`} fill="#fff" opacity={0.28 * Math.sin(Math.PI * t) ** 2} />
        <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#7c5520" strokeWidth={3} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
