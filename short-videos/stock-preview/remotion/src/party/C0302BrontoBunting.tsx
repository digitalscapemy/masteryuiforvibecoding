import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** dua brontosaurus memegang bunting antara mulut | leher mengayun, bunting beralun | lembah | sisi lebar | papercut | biru, pic, kuning | tengah atas */
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Topi parti kon: asal di tengah tapak. */
const Hat: React.FC<{x: number; y: number; s: number; c: string; c2: string; a?: number}> = ({x, y, s, c, c2, a = 0}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M-40 0Q0 14 40 0L3 -104Q0 -110 -3 -104Z" fill={c} /><path d="M-33 -18Q4 -4 34 -17L29 -32Q2 -20 -27 -35ZM-21 -52Q2 -40 23 -50L17 -66Q2 -58 -15 -69Z" fill={c2} /><path d="M8 11Q26 8 40 0L3 -104Z" fill="#000" opacity={0.13} /><circle cy={-108} r={15} fill={c2} /><circle cx={-4} cy={-112} r={6} fill="#fff" opacity={0.5} /></g>;
const Ly: React.FC<{d: string; c: string; tr?: string}> = ({d, c, tr}) => <g transform={tr}><path d={d} fill="#1a2a4a" opacity={0.2} transform="translate(6 10)" /><path d={d} fill={c} /></g>;

export const C0302BrontoBunting: React.FC = () => {
  const t = useT();
const s1 = wave(t, 1) * 26, s2 = wave(t, 1, 0.3) * 26;
  const Br = ({s, c, d, p}: {s: number; c: string; d: string; p: number}) => { const hx = 300 + s, hy = -470 + Math.abs(s) * 0.5; return <g><Ly d={`M-330 -150C-430 -150 -520 ${-90 + wave(t, 2, p) * 26} -600 ${-190 + wave(t, 2, p + 0.1) * 40}C-540 ${-50 + wave(t, 2, p) * 20} -420 -40 -320 -60Z`} c={c} />{[-230, 40].map((x, i) => <Ly key={i} d={`M${x} -90V6H${x + 70}V-90Z`} c={d} />)}<Ly d={`M-350 -120C-340 -240 -200 -290 -60 -270C60 -250 120 -260 170 -330C210 -390 ${hx - 90} ${hy + 40} ${hx - 40} ${hy - 20}C${hx - 10} ${hy - 60} ${hx + 90} ${hy - 50} ${hx + 120} ${hy - 6}C${hx + 124} ${hy + 30} ${hx + 60} ${hy + 46} ${hx + 20} ${hy + 40}C${hx - 30} ${hy + 90} ${250 + s * 0.3} -300 210 -210C170 -110 120 -60 20 -50C-120 -40 -350 -30 -350 -120Z`} c={c} />{[-170, 104].map((x, i) => <Ly key={i} d={`M${x} -100V12H${x + 76}V-100Z`} c={c} />)}{[[-230, -190, 26], [-140, -220, 34], [-40, -190, 24], [60, -200, 28]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2]} fill={d} />)}<circle cx={hx + 34} cy={hy - 18} r={10} fill="#1c2340" /><circle cx={hx + 31} cy={hy - 21} r={3.5} fill="#fff" /><circle cx={hx + 50} cy={hy + 14} r={12} fill="#ff8fa0" opacity={0.7} /><Hat x={hx + 14} y={hy - 42} s={0.62} c={p ? '#ffcf3a' : '#ff6f7f'} c2="#ffffff" a={-8} /></g>; };
  const A = [520 + 420 + s1 - 86, 900 - 462], BB = [1400 - 420 + 86 - s2 + 0, 900 - 462]; const ax = 400 + (300 + s1 + 112) * 0.9, ay = 920 + (-470 + Math.abs(s1) * 0.5) * 0.9 + 10, bx = 1520 - (300 + s2 + 112) * 0.9, by = 920 + (-470 + Math.abs(s2) * 0.5) * 0.9 + 10; void A; void BB;
  const N = 9, sag = 120 - (bx - ax - 300) * 0.12, pt = (u: number) => [ax + (bx - ax) * u, ay + (by - ay) * u + sag * 4 * u * (1 - u)];
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#ffd9b8" /><circle cx={960} cy={300} r={170} fill="#fff1d2" /><Ly d="M0 560L220 380L420 520L640 330L900 560L1160 360L1380 530L1640 340L1920 560V1080H0Z" c="#f5b394" /><Ly d="M0 660Q300 560 620 640T1240 620T1920 650V1080H0Z" c="#9ac7c4" />
    {[[200, 160, 1], [1560, 130, 1.2], [960, 120, 0.7]].map((c, i) => <Ly key={i} d="M-120 20a44 44 0 0 1 40 -56a60 60 0 0 1 112 -8a46 46 0 0 1 78 64Z" c="#fff" tr={`translate(${c[0] + wave(t, 1, i * 0.3) * 40} ${c[1]}) scale(${c[2]})`} />)}
    <Ly d="M0 800Q480 730 960 780T1920 790V1080H0Z" c="#6fb0a8" />
    <g transform="translate(400 920) scale(0.9)"><Br s={s1} c="#5a8fd0" d="#3f6fb4" p={0} /></g><g transform="translate(1520 920) scale(-0.9 0.9)"><Br s={s2} c="#8fc0e8" d="#5f9fd4" p={0.4} /></g>
    <path d={pl(Array.from({length: 25}, (_, i) => pt(i / 24)), false)} stroke="#3a3a5a" strokeWidth={6} fill="none" />{Array.from({length: N}, (_, i) => { const a = pt((i + 0.15) / N), b = pt((i + 0.85) / N), m = [(a[0] + b[0]) / 2 + wave(t, 3, i * 0.1) * 6, (a[1] + b[1]) / 2 + 62]; return <g key={i}><path d={pl([a, b, m])} fill="#1a2a4a" opacity={0.2} transform="translate(4 7)" /><path d={pl([a, b, m])} fill={['#ff6f7f', '#ffcf3a', '#fff', '#4fb89a'][i % 4]} /></g>; })}
    <Ly d="M0 960Q480 890 1000 944T1920 930V1080H0Z" c="#3f8a84" />{many(16, 4, (r) => [r() * W, 975 + r() * 50, 0.6 + r() * 0.6]).map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${p[2]})`}>{[-50, -20, 10, 40].map((a, j) => <path key={j} d="M-8 0Q-20 -60 0 -104Q20 -60 8 0Z" fill={j % 2 ? '#2a6a66' : '#5aa89e'} transform={`rotate(${a + wave(t, 2, i * 0.1) * 4})`} />)}</g>)}
  </Svg></AbsoluteFill>;
};
