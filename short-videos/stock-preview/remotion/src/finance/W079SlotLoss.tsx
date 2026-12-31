import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Neon kasino: mesin slot tiga gelendong; ikon syiling pecah, anak panah turun dan bar runtuh; tuil ditarik, lampu berkejaran. */
const CX = 640, CH = 190, ICO = 6, r = mulberry32(179);
const BG = Array.from({length: 34}, () => ({x: r() * W, y: r() * H, s: 20 + r() * 100, h: [320, 275, 40][Math.floor(r() * 3)], p: r(), o: 0.05 + r() * 0.13}));
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v; };
// kedudukan gelendong: berputar kemudian berhenti dengan sedikit lantunan; jumlah putaran integer x 6 ikon
const spin = (t: number, s: number, e: number, n: number) => { const u = ez((t - s) / (e - s)), q = u < 0.75 ? u * 1.18 : 0.885 + 0.115 * Math.sin(((u - 0.75) / 0.25) * Math.PI / 2) + 0.012 * Math.sin(((u - 0.75) / 0.25) * Math.PI) ; return q * n * ICO; };
const Icon: React.FC<{k: number}> = ({k}) => k === 0 ? <g><circle r={62} fill="#7a4a0e" cy={5} /><path d="M-62 0A62 62 0 0 1 20 -58L-4 -20L18 6L-10 60A62 62 0 0 1 -62 0Z" fill="#ffcf4d" transform="translate(-9 0) rotate(-6)" /><path d="M20 -58A62 62 0 0 1 -10 60L18 6L-4 -20Z" fill="#f0a92e" transform="translate(11 4) rotate(8)" /></g>
  : k === 1 ? <path d="M0 62L-56 -4H-24V-60H24V-4H56Z" fill="#ff4a6b" stroke="#ffb3c4" strokeWidth={6} strokeLinejoin="round" />
  : k === 2 ? <g><rect x={-58} y={-46} width={28} height={104} fill="#38d6c4" /><rect x={-20} y={-8} width={28} height={66} fill="#38d6c4" /><rect x={18} y={26} width={28} height={32} fill="#ff4a6b" /><path d="M-62 -60L-18 -26L0 -40L52 16" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  : k === 3 ? <g><circle r={56} cy={8} fill="#5a3fd6" /><path d="M-30 -20L-8 -4M-8 -20L-30 -4M8 -20L30 -4M30 -20L8 -4" stroke="#fff" strokeWidth={8} strokeLinecap="round" transform="translate(0 6)" /><path d="M-24 40Q0 18 24 40" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
  : k === 4 ? <g><path d="M-50 -30H50L36 54H-36Z" fill="#b87aff" /><path d="M-50 -30L-20 -60L0 -34L22 -60L50 -30Z" fill="#e6c9ff" /><path d="M-4 -30L10 0L-10 18L6 54" stroke="#3b1a6b" strokeWidth={7} fill="none" /></g>
  : <g><path d="M0 -62L18 -20L64 -16L28 14L40 58L0 34L-40 58L-28 14L-64 -16L-18 -20Z" fill="#ffd84a" /><path d="M-14 -14L6 4L-8 22" stroke="#8a5a0e" strokeWidth={7} fill="none" /></g>;
const STR = [[0, 3, 1, 5, 2, 4], [1, 4, 0, 2, 5, 3], [2, 1, 5, 3, 0, 4]];
export const W079SlotLoss: React.FC = () => {
  const t = useT(), pull = Math.exp(-(((t - 0.1) / 0.03) ** 2)), pos = [spin(t, 0.12, 0.5, 5), spin(t, 0.14, 0.62, 7), spin(t, 0.16, 0.74, 9)], v = [0, 1, 2].map((i) => { const a = [[0.12, 0.5, 5], [0.14, 0.62, 7], [0.16, 0.74, 9]][i]; return (spin(t + 0.002, a[0], a[1], a[2]) - spin(t, a[0], a[1], a[2])) / 0.002; }), lose = t > 0.75 && t < 0.98 ? 0.5 + 0.5 * Math.sign(wave(t, 20)) : 0;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 34% 50%, #4a1466 0%, #1f0a38 55%, #0b0418 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          {[320, 275, 40].map((h) => <radialGradient key={h} id={'w79' + h}><stop offset="0" stopColor={`hsl(${h} 95% 66%)`} /><stop offset=".8" stopColor={`hsl(${h} 95% 60%)`} stopOpacity=".7" /><stop offset="1" stopColor={`hsl(${h} 95% 60%)`} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="w79b"><stop offset="0" stopColor="#fff8dc" /><stop offset=".35" stopColor="#ffd05a" /><stop offset="1" stopColor="#ff7a3a" stopOpacity="0" /></radialGradient>
          <linearGradient id="w79c" x1="0" x2="1"><stop offset="0" stopColor="#6e0f2c" /><stop offset=".3" stopColor="#e2305a" /><stop offset=".7" stopColor="#b81c44" /><stop offset="1" stopColor="#560a22" /></linearGradient>
          <linearGradient id="w79r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c0d2c" stopOpacity=".9" /><stop offset=".25" stopColor="#1c0d2c" stopOpacity="0" /><stop offset=".75" stopColor="#1c0d2c" stopOpacity="0" /><stop offset="1" stopColor="#1c0d2c" stopOpacity=".9" /></linearGradient>
          <linearGradient id="w79g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2b0" /><stop offset=".5" stopColor="#e3a336" /><stop offset="1" stopColor="#8f5a12" /></linearGradient>
          {[0, 1, 2].map((i) => <clipPath id={'w79k' + i} key={i}><rect x={CX - 292 + i * 200} y={330} width={184} height={400} rx={14} /></clipPath>)}
        </defs>
        {BG.map((b, i) => <circle key={i} cx={b.x} cy={b.y + 16 * wave(t, 1, b.p)} r={b.s} fill={`url(#w79${b.h})`} opacity={b.o * (0.75 + 0.25 * wave(t, 2, b.p))} />)}
        <path d="M0 1000H1920V1080H0Z" fill="#12061f" /><ellipse cx={CX} cy={1004} rx={560} ry={30} fill="#ff3f8a" opacity={0.25} />
        <g><rect x={CX + 390} y={560} width={56} height={170} rx={20} fill="url(#w79g)" /><path d={`M${CX + 418} 600L${CX + 446 + 14 * pull} ${330 + 300 * pull}`} stroke="#d9dfe8" strokeWidth={24} strokeLinecap="round" /><circle cx={CX + 446 + 14 * pull} cy={320 + 300 * pull} r={48} fill="#e2305a" /><circle cx={CX + 430 + 14 * pull} cy={303 + 300 * pull} r={14} fill="#fff" opacity={0.7} /></g>
        <path d={`M${CX - 400} 300Q${CX - 400} 60 ${CX} 60T${CX + 400} 300V960a40 40 0 0 1 -40 40H${CX - 360}a40 40 0 0 1 -40 -40Z`} fill="url(#w79c)" /><path d={`M${CX - 360} 290Q${CX - 360} 100 ${CX} 100T${CX + 360} 290Z`} fill="#2a0c3c" stroke="url(#w79g)" strokeWidth={12} />
        {[34, 20, 11].map((w, i) => <path key={i} d={`M${CX - 150} 160L${CX - 60} 224L${CX} 190L${CX + 150} 262M${CX + 96} 264H${CX + 152}V206`} fill="none" stroke={i === 2 ? '#ffe3ec' : '#ff3f6b'} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={[0.25, 0.7, 1][i] * (lose ? 1 : 0.55 + 0.3 * wave(t, 4))} />)}
        {Array.from({length: 25}, (_, i) => { const a = Math.PI + (i / 24) * Math.PI, x = CX + 380 * Math.cos(a), y = 292 + 212 * Math.sin(a), b = lose ? lose : 0.5 + 0.5 * wave(t, 8, -i / 6); return <g key={i} transform={`translate(${x} ${y})`}><circle r={34} fill="url(#w79b)" opacity={b} /><circle r={11} fill={b > 0.5 ? '#fff8dc' : '#a8602a'} /></g>; })}
        <rect x={CX - 330} y={304} width={660} height={452} rx={30} fill="url(#w79g)" /><rect x={CX - 310} y={322} width={620} height={416} rx={20} fill="#1c0d2c" />
        {[0, 1, 2].map((i) => { const x = CX - 200 + i * 200, off = pos[i] % ICO, sp = Math.min(1, v[i] / 60); return <g key={i} clipPath={`url(#w79k${i})`}><rect x={x - 92} y={330} width={184} height={400} fill="#fdf4e4" />{[-3, -2, -1, 0, 1, 2, 3].map((j) => { const id = (((j - Math.floor(off)) % ICO) + ICO) % ICO, y = 530 + (j + (off % 1)) * CH; return y > 200 && y < 860 && <g key={j} transform={`translate(${x} ${y}) scale(1 ${1 + 0.35 * sp})`} opacity={1 - 0.45 * sp}><Icon k={STR[i][id]} /></g>; })}<rect x={x - 92} y={330} width={184} height={400} fill="url(#w79r)" /></g>; })}
        <path d={`M${CX - 322} 530H${CX - 296}M${CX + 296} 530H${CX + 322}`} stroke="#ff3f6b" strokeWidth={16} strokeLinecap="round" /><path d={`M${CX - 300} 530H${CX + 300}`} stroke="#ff3f6b" strokeWidth={5} opacity={0.2 + 0.6 * lose} />
        <rect x={CX - 330} y={788} width={660} height={74} rx={18} fill="#2a0c3c" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={CX - 300 + i * 124} y={802} width={104} height={46} rx={14} fill={['#38d6c4', '#ffd05a', '#ff6b9a', '#b87aff', '#ff4a4a'][i]} opacity={0.65 + 0.35 * wave(t, 3, i / 5)} /><rect x={CX - 290 + i * 124} y={808} width={60} height={8} rx={4} fill="#fff" opacity={0.6} /></g>)}
        <path d={`M${CX - 250} 890H${CX + 250}L${CX + 220} 972H${CX - 220}Z`} fill="#12061f" stroke="url(#w79g)" strokeWidth={9} strokeLinejoin="round" /><path d={`M${CX - 372} 330V940`} stroke="#ff9ab4" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
