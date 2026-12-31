import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Etalase pasar emas: kalung bertingkat dan gelang atas pentas baldu berputar perlahan, kilauan cahaya menyapu. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const CRS = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
const r = mulberry32(3901), DU = N(60, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.6, p: r(), k: 1 + Math.floor(r() * 2)}));
const Spark: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -30L3 -3L30 0L3 3L0 30L-3 3L-30 0L-3 -3Z" fill="#fffbe6" opacity={o} />;
const Neck: React.FC<{x: number; y: number; s: number; t: number; ph: number; gem: string[]; k: number}> = ({x, y, s, t, ph, gem, k}) => {
  const rows = [{R: 118, H: 150, n: 21}, {R: 150, H: 236, n: 27}, {R: 176, H: 330, n: 31}], a0 = wave(t, 1, ph) * 0.42, sh = Math.sin(a0) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* patung leher baldu */}
      <ellipse cx={20} cy={520} rx={250} ry={34} fill="#050308" opacity={0.75} /><path d="M-70 -120C-74 -20 -80 20 -190 70C-250 104 -262 230 -210 400C-190 470 -150 510 -140 516H140C150 510 190 470 210 400C262 230 250 104 190 70C80 20 74 -20 70 -120Z" fill={`url(#vl${k})`} /><ellipse cy={-120} rx={70} ry={17} fill="#5a1a30" /><path d="M-60 -100C-64 0 -80 40 -178 84C-226 112 -236 220 -196 370" stroke="#b8506e" strokeWidth={9} fill="none" opacity={0.42} strokeLinecap="round" />
      {rows.map((q, ri) => N(q.n, (i) => {
        const u = i / (q.n - 1), th = (u - 0.5) * 2.5, px = Math.sin(th) * q.R + sh * Math.cos(th) * (0.4 + ri * 0.2), py = -40 + (Math.cos(th) - Math.cos(1.25)) / (1 - Math.cos(1.25)) * q.H * (1 - 0.0) + 44 + ri * 6, mid = Math.abs(i - (q.n - 1) / 2), g = Math.max(0, Math.sin(TAU * (t * 2 - u * 0.8 - ri * 0.17 + ph))) ** 8, big = ri === 2 ? 17 : ri === 1 ? 13 : 10;
        return <g key={ri + '-' + i} transform={`translate(${px} ${py}) rotate(${-th * 40})`}>{ri === 2 && i % 2 === 0 ? <g><path d={`M0 -8L15 14L0 ${50 - mid * 0.7}L-15 14Z`} fill="url(#gd)" stroke="#7a4c10" strokeWidth={2} /><circle cy={15} r={7.4} fill={gem[0]} /><circle cx={-2} cy={13} r={2.4} fill="#fff" opacity={0.9} /></g> : ri === 1 && i % 3 === 1 ? <g><circle r={15} fill="url(#gd)" stroke="#7a4c10" strokeWidth={2} /><circle r={9} fill={gem[1]} /><circle cx={-3} cy={-3} r={3} fill="#fff" opacity={0.9} /></g> : <circle r={big * 0.72} fill="url(#gd)" stroke="#7a4c10" strokeWidth={1.8} />}<circle cx={-2} cy={-3} r={big * 0.5} fill="#fffbe0" opacity={0.25 + 0.75 * g} /></g>;
      }))}
      {/* loket besar */}
      <g transform={`translate(${sh * 1.0} 392) rotate(${wave(t, 1, ph + 0.2) * 5})`}><path d="M0 -36V0" stroke="#e0a83c" strokeWidth={7} /><circle cy={50} r={62} fill="#5a3408" opacity={0.6} cx={5} />{N(12, (i) => <circle key={i} cx={Math.cos(i / 12 * TAU) * 60} cy={50 + Math.sin(i / 12 * TAU) * 60} r={11} fill="url(#gd)" stroke="#7a4c10" strokeWidth={2} />)}<circle cy={50} r={56} fill="url(#gd)" /><circle cy={50} r={44} fill={gem[2]} />{k === 1 ? <path transform="translate(-3 50) scale(0.3) rotate(-20)" d={CRS} fill="#ffe08a" stroke="#7a4c10" strokeWidth={5} /> : <path transform="translate(0 50)" d="M0 -34L9 -21L24 -24L21 -9L34 0L21 9L24 24L9 21L0 34L-9 21L-24 24L-21 9L-34 0L-21 -9L-24 -24L-9 -21Z" fill="#ffe08a" stroke="#7a4c10" strokeWidth={2} />}<path d="M-34 26A40 40 0 0 1 -4 10" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6 + 0.3 * wave(t, 2, ph)} />{N(5, (i) => <g key={i} transform={`translate(${-40 + i * 20} ${112 - Math.abs(i - 2) * 11})`}><path d="M0 -8V9" stroke="#e0a83c" strokeWidth={3.4} /><path d="M0 7L8 21L0 36L-8 21Z" fill="url(#gd)" stroke="#7a4c10" strokeWidth={1.6} /></g>)}</g>
    </g>
  );
};
const Bangles: React.FC<{x: number; y: number; t: number; ph: number}> = ({x, y, t, ph}) => { const RX = 104; return <g transform={`translate(${x} ${y})`}><ellipse cx={10} cy={46} rx={150} ry={26} fill="#050308" opacity={0.7} /><path d="M-134 -10V28A134 30 0 0 0 134 28V-10Z" fill="#3a0f22" /><ellipse cy={-10} rx={134} ry={30} fill="#6d1f3a" /><path d="M-64 -200V-14A64 15 0 0 0 64 -14V-200Z" fill="#541730" /><ellipse cy={-200} rx={64} ry={15} fill="#7a2744" />{N(6, (j) => { const yy = -26 - j * 29; return <g key={j}><path d={`M${-RX} ${yy}A${RX} 25 0 0 1 ${RX} ${yy}`} stroke="#8a5a14" strokeWidth={15} fill="none" transform="translate(0 0)" opacity={0} /><ellipse cy={yy} rx={RX - 24} ry={18} fill="none" stroke="#6d430e" strokeWidth={21} /><ellipse cy={yy - 2} rx={RX - 24} ry={18} fill="none" stroke="url(#gd)" strokeWidth={16} />{N(14, (i) => { const a = (i / 14) * TAU + t * TAU / 14 * (j % 2 ? 2 : -2), z = Math.sin(a); return z > 0 ? <circle key={i} cx={Math.cos(a) * (RX - 24)} cy={yy + z * 18} r={5.4} fill={j % 2 ? '#e02850' : '#1fa87a'} stroke="#fff0b0" strokeWidth={1.8} /> : null; })}<path d={`M${-(RX - 24)} ${yy}A${RX - 24} 18 0 0 0 ${RX - 24} ${yy}`} stroke="#fffbe0" strokeWidth={5} fill="none" strokeDasharray="26 300" strokeDashoffset={-((t * 2 + j * 0.09 + ph) % 1) * 326} strokeLinecap="round" /></g>; })}<path d="M-64 -192A64 15 0 0 0 64 -192" stroke="#a84a68" strokeWidth={4} fill="none" /></g>; };
export const M390GoldSouk: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#140812'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.3" r="0.8"><stop offset="0" stopColor="#5a1c3c" /><stop offset="0.6" stopColor="#270d20" /><stop offset="1" stopColor="#0d050c" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.4" stopColor="#f0b840" /><stop offset="1" stopColor="#a8690f" /></linearGradient>{[0, 1, 2].map((k) => <linearGradient key={k} id={`vl${k}`} x1="0" x2="1"><stop offset="0" stopColor="#7a2440" /><stop offset={0.35 + 0.08 * wave(t, 1, k * 0.2)} stopColor="#4a1228" /><stop offset="1" stopColor="#1f0612" /></linearGradient>)}<radialGradient id="sp"><stop offset="0" stopColor="#ffe6a8" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gerbang emas belakang */}
        {[320, 960, 1600].map((x, i) => { const w = i === 1 ? 290 : 240, y = i === 1 ? 40 : 130; return <g key={x}><path d={`M${x - w} 860V${y + w * 0.9}C${x - w} ${y + w * 0.4} ${x - w * 0.4} ${y + w * 0.34} ${x} ${y}C${x + w * 0.4} ${y + w * 0.34} ${x + w} ${y + w * 0.4} ${x + w} ${y + w * 0.9}V860`} fill="#1a0815" stroke="url(#gd)" strokeWidth={9} /><path d={`M${x - w + 22} 860V${y + w * 0.92}C${x - w + 22} ${y + w * 0.48} ${x - w * 0.36} ${y + w * 0.42} ${x} ${y + 34}C${x + w * 0.36} ${y + w * 0.42} ${x + w - 22} ${y + w * 0.48} ${x + w - 22} ${y + w * 0.92}V860`} fill="none" stroke="#a8690f" strokeWidth={3} /><ellipse cx={x} cy={430} rx={w * 1.05} ry={410} fill="url(#sp)" opacity={0.8 + 0.12 * wave(t, 1, i * 0.3)} /></g>; })}
        {N(17, (i) => <g key={i} transform={`translate(${i * 120} 0)`}><path d="M0 0L60 58L120 0Z" fill="#1a0815" stroke="url(#gd)" strokeWidth={4} /><circle cx={60} cy={66} r={7} fill="url(#gd)" /></g>)}
        {/* pentas */}
        <path d="M0 870H1920V1090H0Z" fill="#200a1a" /><path d="M0 870H1920V884H0Z" fill="url(#gd)" /><path d="M0 884H1920V900H0Z" fill="#7a4c10" />{N(24, (i) => <path key={i} transform={`translate(${i * 84 + 10} 985)`} d="M0 -44L30 0L0 44L-30 0Z" fill="none" stroke="#a8690f" strokeWidth={4} opacity={0.6} />)}
        <Neck x={330} y={390} s={0.86} t={t} ph={0.3} gem={['#1fa87a', '#1fa87a', '#0f5f48']} k={0} /><Neck x={1590} y={390} s={0.86} t={t} ph={0.7} gem={['#2f6fe0', '#2f6fe0', '#173a80']} k={2} />
        <Bangles x={660} y={880} t={t} ph={0} /><Bangles x={1260} y={880} t={t} ph={0.4} />
        <Neck x={960} y={330} s={1.06} t={t} ph={0} gem={['#e02850', '#e02850', '#80122e']} k={1} />
        {/* sinar menyapu */}
        <path d={`M${-500 + t * 2900} -20h170L${-430 + t * 2900} 1100h-170Z`} fill="#fff6d0" opacity={0.07} />
        {N(26, (i) => { const u = (t * 2 + i * 0.618) % 1, g = Math.max(0, Math.sin(u * Math.PI)) ** 10; return <Spark key={i} x={[960, 860, 1060, 330, 250, 420, 1590, 1500, 1680, 660, 1260, 600, 1320, 910, 1010, 960, 350, 1610, 720, 1200, 780, 1140, 300, 1560, 960, 1040][i]} y={[790, 560, 540, 720, 540, 560, 730, 550, 540, 700, 720, 800, 790, 640, 660, 480, 460, 470, 760, 690, 480, 500, 620, 640, 720, 760][i]} s={0.5 + g * 1.1} o={g} />; })}
        {DU.map((d, i) => { const u = (t * d.k + d.p) % 1; return <circle key={i} cx={d.x + Math.sin(u * TAU) * 20} cy={d.y - u * 90} r={d.s} fill="#ffe6a8" opacity={0.6 * Math.sin(u * Math.PI)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
