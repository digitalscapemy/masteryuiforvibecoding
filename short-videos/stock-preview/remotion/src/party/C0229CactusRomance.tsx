import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

/** belon menghampiri kaktus | teragak-agak maju undur, kaktus condong | gurun kertas | sisi | papercut | terakota, hijau, merah | tengah */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lay: React.FC<{d: string; c: string}> = ({d, c}) => <g><path d={d} fill="#4a1a10" opacity={0.25} transform="translate(0 -9)" /><path d={d} fill={c} /></g>;

export const C0229CactusRomance: React.FC = () => {
  const t = useT();
const a = hold(t, 0.05, 0.3, 0.38, 0.5) * 0.8 + hold(t, 0.52, 0.76, 0.86, 1), bx = 560 + a * 560, by = 470 + wave(t, 3) * 14, ln = -a * 7 + wave(t, 2) * 1.5, shy = pulse(t, 0.36, 0.05) + pulse(t, 0.84, 0.06);
  const spines = (x: number, y0: number, y1: number, w: number) => Array.from({length: Math.floor((y1 - y0) / 34)}, (_, i) => [-1, 0, 1].map((k) => <path key={`${i}${k}`} d={`M${x + k * w * 0.34} ${y0 + i * 34 + (k ? 0 : 16)}l-7 -10m7 10l7 -10`} stroke="#fff3d6" strokeWidth={3.5} strokeLinecap="round" />));
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#fbd9a8" /><g><circle cx={960} cy={330} r={230} fill="#4a1a10" opacity={0.16} transform="translate(8 10)" /><circle cx={960} cy={330} r={230} fill="#fff0cf" /></g>
    {[[320, 180, 1], [1560, 240, 0.8]].map((c, i) => <g key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.4) * 40} ${c[1]}) scale(${c[2]})`}><path d="M-120 20a44 44 0 0 1 40 -56a60 60 0 0 1 112 -8a46 46 0 0 1 78 64Z" fill="#4a1a10" opacity={0.16} transform="translate(6 9)" /><path d="M-120 20a44 44 0 0 1 40 -56a60 60 0 0 1 112 -8a46 46 0 0 1 78 64Z" fill="#fff" /></g>)}
    <Lay d="M0 660L160 560H340L400 640L700 700L1020 640L1180 520H1400L1470 620L1920 660V1080H0Z" c="#eba06b" /><Lay d="M0 780Q360 690 760 760T1480 740T1920 770V1080H0Z" c="#da7a4a" />
    <g transform={`translate(1380 920) rotate(${-ln * 0.9})`}><g>{[['M-66 0V-420A66 66 0 0 1 66 -420V0Z', '#2f8a58'], ['M-60 -170H-150A54 54 0 0 1 -204 -224V-320A40 40 0 0 1 -124 -320V-250H-60Z', '#277a4d'], ['M60 -110H150A54 54 0 0 0 204 -164V-262A40 40 0 0 0 124 -262V-190H60Z', '#277a4d']].reverse().map((p, i) => <g key={i}><path d={p[0]} fill="#4a1a10" opacity={0.28} transform="translate(9 10)" /><path d={p[0]} fill={p[1]} /></g>)}{spines(0, -440, -40, 110)}{spines(-164, -322, -230, 44)}{spines(164, -266, -170, 44)}
      <circle cx={-26} cy={-366} r={9} fill="#12331f" /><circle cx={26} cy={-366} r={9} fill="#12331f" /><path d="M-16 -336Q0 -322 16 -336" stroke="#12331f" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={-44} cy={-342} r={12} fill="#ff9d8a" opacity={0.4 + 0.5 * shy} /><circle cx={44} cy={-342} r={12} fill="#ff9d8a" opacity={0.4 + 0.5 * shy} /><g transform="translate(8 -486)">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-20} rx={13} ry={20} fill="#ff6f9c" transform={`rotate(${r})`} />)}<circle r={11} fill="#ffd25c" /></g></g></g>
    <g transform={`translate(${bx} ${by}) rotate(${-10 + a * 8 + wave(t, 2) * 3})`}><path d={`M0 158Q${30 - a * 30} 260 ${-20 + wave(t, 2, 0.2) * 26} 400`} stroke="#7d2a20" strokeWidth={5} fill="none" /><path d="M0 -140C88 -140 130 -74 126 0C120 78 52 132 0 150C-52 132 -120 78 -126 0C-130 -74 -88 -140 0 -140Z" fill="#4a1a10" opacity={0.25} transform="translate(12 14)" /><path d="M-14 166H14L6 144H-6Z" fill="#b92a26" /><path d="M0 -140C88 -140 130 -74 126 0C120 78 52 132 0 150C-52 132 -120 78 -126 0C-130 -74 -88 -140 0 -140Z" fill="#e63b32" /><path d="M-88 -20C-90 -72 -62 -104 -30 -112C-62 -80 -66 -50 -66 -18Z" fill="#ff8d7d" /><circle cx={24} cy={-8} r={9} fill="#3b0f12" /><circle cx={72} cy={-8} r={9} fill="#3b0f12" /><path d={`M34 ${26 + shy * 3}Q48 ${36 + shy * 10} 64 ${26 + shy * 3}`} stroke="#3b0f12" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    {[0, 1, 2].map((i) => { const u = md((t - 0.34 - i * 0.03) * 2), o = u < 0.24 ? Math.sin((u / 0.24) * Math.PI) : 0; return <path key={i} d={heart(22)} transform={`translate(${1210 + i * 40} ${330 - u * 500 + i * 30}) rotate(${i * 20 - 20}) scale(${o})`} fill="#ff6f9c" />; })}
    <Lay d="M0 920Q420 850 880 912T1700 900T1920 890V1080H0Z" c="#c25a33" /><Lay d="M0 1020Q560 960 1160 1014T1920 990V1080H0Z" c="#9c3f26" />
  </Svg></AbsoluteFill>;
};
