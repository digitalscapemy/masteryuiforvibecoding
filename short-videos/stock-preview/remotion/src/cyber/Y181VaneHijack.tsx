import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: petunjuk angin di bumbung berpusing dari ikon pelayan hijau ke arah gelap ungu (laluan dirampas). */
const blob = (cx: number, cy: number, rx: number, ry: number, sd: number, n = 16, k = 0.2) => { const q = mulberry32(sd), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = 1 - k + q() * k * 2; return [cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d]; }); return 'M' + p.map((c, i) => { const b = p[(i + 1) % n]; return `${i ? `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ` : ''}${((c[0] + b[0]) / 2).toFixed(1)} ${((c[1] + b[1]) / 2).toFixed(1)}`; }).join('') + `Q${p[0].map((v) => v.toFixed(1)).join(' ')} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; };
const r0 = mulberry32(181);
const CL = Array.from({length: 26}, (_, i) => ({x: r0() * 2400, y: 40 + r0() * 620, rx: 130 + r0() * 240, ry: 40 + r0() * 80, sd: i + 11, c: ['#9aa7d6', '#7a78b8', '#b9a6d6', '#8fc0b4', '#5b5a94'][i % 5], o: 0.13 + r0() * 0.17, k: 1}));
const SPL = Array.from({length: 70}, () => [r0() * W, r0() * H, 1 + r0() ** 3 * 8]);
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const Y181VaneHijack: React.FC = () => {
  const t = useT();
  // sudut putaran sekitar tiang: 0 = tepat ke kanan (hijau); π = kiri (ungu gelap)
  const turn = ss(0.2, 0.42, t) + ss(0.7, 0.94, t), dec = (a: number) => (t > a ? Math.exp(-(t - a) * 13) * Math.sin((t - a) * 60) * 0.26 : 0) * (t < 0.98 ? 1 : 0);
  const th = Math.PI * turn + dec(0.4) * (1 - ss(0.62, 0.7, t)) + wave(t, 3) * 0.05, c = Math.cos(th), dk = ss(0.24, 0.42, t) - ss(0.72, 0.92, t);
  const X = 1230, Y = 330;
  return (
    <AbsoluteFill style={{background: '#eef1f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a5f9c" /><stop offset=".42" stopColor="#c9c2de" /><stop offset="1" stopColor="#d9efd9" /></linearGradient><linearGradient id="rf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6f8f7a" /><stop offset="1" stopColor="#35544c" /></linearGradient><linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb8a0" /><stop offset="1" stopColor="#3f6b5c" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="#3a2f6b" opacity={dk * 0.24} />
        {CL.map((k, i) => { const x = ((k.x - t * 2400 * k.k) % 2400 + 2400) % 2400 - 280; return <path key={i} d={blob(0, 0, k.rx, k.ry, k.sd)} transform={`translate(${x} ${k.y})`} fill={k.c} opacity={k.o * Math.min(1, (x + 280) / 200, (2120 - x) / 200)} />; })}
        {/* kampung jauh */}
        <path d={blob(400, 960, 900, 170, 90, 22, 0.08)} fill="#7f9a94" opacity={0.5} /><path d={blob(1500, 990, 1000, 170, 91, 22, 0.08)} fill="#8fb59a" opacity={0.55} />
        {[[120, 800, 1], [300, 830, 0.8], [470, 812, 0.9], [650, 850, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.75}><path d="M-60 90V-10L0 -64L62 -8V90Z" fill="#e6ddd6" /><path d="M-76 0L0 -72L78 2L66 12L0 -48L-64 12Z" fill="#7a6a9c" /><rect x={-14} y={20} width={28} height={32} fill="#f6d58a" opacity={0.6 + 0.4 * wave(t, 2, i * 0.3)} /></g>)}
        {/* bumbung */}
        <path d="M560 1100L1190 690Q1236 664 1280 692L1960 1100Z" fill="url(#rf)" /><path d={blob(1080, 930, 330, 120, 55, 14, 0.2)} fill="#a9c9ac" opacity={0.28} /><path d={blob(1500, 960, 260, 90, 56, 14, 0.2)} fill="#1f3a3a" opacity={0.25} />
        {Array.from({length: 8}, (_, r) => Array.from({length: 4 + r * 2}, (_, k) => { const y = 742 + r * 50, n = 4 + r * 2, hw = (y - 678) * 1.6, x = 1236 - hw + ((k + 0.5) / n) * hw * 2; return <path key={`${r}${k}`} d={`M${x - hw / n} ${y - 12}q${hw / n} ${30 + (k % 3) * 4} ${(hw * 2) / n} 0`} fill="none" stroke="#24423e" strokeWidth={3.4} opacity={0.42} />; }))}
        <path d="M560 1100L1190 690Q1236 664 1280 692L1960 1100" fill="none" stroke="#24423e" strokeWidth={5} opacity={0.5} />
        <g transform="translate(1540 760)"><path d="M-46 130V-60H46V180Z" fill="#a8705c" opacity={0.9} /><path d="M-58 -78H58V-54H-58Z" fill="#8a5648" />{[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} d={blob(-u * 160, -90 - u * 190, 24 + u * 56, 20 + u * 40, 200 + i, 11, 0.18)} fill="#fff" opacity={0.5 * Math.sin(Math.PI * u)} />; })}</g>
        {/* tiang + salib arah */}
        <path d={`M${X - 9} 700L${X - 5} ${Y}H${X + 5}L${X + 9} 700Z`} fill="#2f4f48" /><path d={blob(X, 676, 34, 22, 57, 12, 0.1)} fill="#3f6b5c" /><circle cx={X} cy={560} r={21} fill="#d9a94e" /><circle cx={X - 6} cy={553} r={6} fill="#fff" opacity={0.8} />
        {/* simbol arah statik: hijau pelayan (kanan), ungu cangkuk gelap (kiri) */}
        <g><path d={`M${X - 170} 486H${X + 170}`} stroke="#2f4f48" strokeWidth={9} strokeLinecap="round" />
          <g transform={`translate(${X + 218} 486)`}><circle r={52 + 5 * (1 - dk) * wave(t, 3)} fill="#5fb286" opacity={0.35 + 0.5 * (1 - dk)} />{[-1, 0, 1].map((i) => <rect key={i} x={-25} y={i * 18 - 7} width={50} height={13} rx={4} fill="#fff" />)}{[-1, 0, 1].map((i) => <circle key={i} cx={16} cy={i * 18} r={3.4} fill="#2f7a58" />)}</g>
          <g transform={`translate(${X - 218} 486)`}><circle r={52 + 5 * dk * wave(t, 3)} fill="#4a3a7c" opacity={0.4 + 0.55 * dk} /><path d="M0 -26L26 20H-26Z" fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" /><path d="M0 -8V6" stroke="#fff" strokeWidth={6} strokeLinecap="round" /><circle cy={13} r={3.4} fill="#fff" /></g></g>
        {/* anak panah berpusing (pemendekan perspektif) */}
        <g transform={`translate(${X} ${Y}) scale(${Math.abs(c) < 0.05 ? (c < 0 ? -0.05 : 0.05) : c} 1)`}>
          <path d="M-250 -12L-330 -74L-216 -58L-190 -14H190V-52L322 2L190 56V16H-190L-216 62L-330 78L-250 16Z" fill="url(#br)" stroke="#24423e" strokeWidth={5} strokeLinejoin="round" /><path d="M-300 -56L-220 -44L-196 -6H180" fill="none" stroke="#d6f0dc" strokeWidth={6} opacity={0.6} strokeLinecap="round" /><path d={blob(-60, 4, 120, 13, 58, 12, 0.2)} fill="#c77f4e" opacity={0.4} />
          {/* ayam jantan */}
          <path d="M-86 -20C-150 -60 -176 -140 -150 -206C-128 -176 -110 -160 -84 -150C-60 -110 -20 -106 14 -124C24 -160 28 -196 58 -206C64 -226 82 -226 84 -208C98 -220 110 -208 100 -192C114 -180 116 -168 134 -160L104 -152C102 -96 74 -40 10 -20Z" fill="url(#br)" stroke="#24423e" strokeWidth={5} strokeLinejoin="round" /><path d="M58 -206C64 -226 82 -226 84 -208C98 -220 110 -208 100 -192Z" fill="#b85a4a" /><path d="M96 -150C106 -138 104 -120 92 -118C84 -126 86 -142 96 -150Z" fill="#b85a4a" /><circle cx={86} cy={-178} r={5.4} fill="#1c302c" /><path d="M-64 -96C-30 -60 20 -70 40 -100C30 -50 -30 -40 -64 -96Z" fill="#2f5a4c" opacity={0.7} /><path d="M-24 -22V-8M18 -22V-8" stroke="#24423e" strokeWidth={9} />
        </g>
        <path d={`M${X - 5} ${Y + 14}V${Y - 26}`} stroke="#2f4f48" strokeWidth={11} strokeLinecap="round" /><circle cx={X} cy={Y - 30} r={11} fill="#d9a94e" />
        {/* garis angin */}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 3 + i * 0.21) % 1; return <path key={i} d={`M${1850 - u * 1700} ${150 + i * 105}q-70 -26 -140 0t-140 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * u) * (0.3 + 0.7 * dk)} />; })}
        {SPL.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? '#5b5a94' : '#4f8f6c'} opacity={0.2} />)}
      </svg>
    </AbsoluteFill>
  );
};
