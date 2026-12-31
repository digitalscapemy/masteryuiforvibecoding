import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut berlapis: tsunami gergasi melengkung di atas bandar kewangan kecil; lapisan kertas bergulung perlahan. */
const LY = ['#0b3a4a', '#0f5563', '#15737c', '#2a939a', '#56b3b3', '#93d0c8'];
const r = mulberry32(353);
const BLD = Array.from({length: 19}, (_, i) => ({x: 70 + i * 47, w: 40 + r() * 10, h: 70 + Math.sin((i / 18) * Math.PI) * 120 + r() * 80, k: i % 4}));
const DRP = Array.from({length: 46}, () => ({p: r(), a: r(), s: 5 + r() * 13, v: 0.4 + r() * 0.8}));
export const W353TsunamiSkyline: React.FC = () => {
  const t = useT();
  const crest = (i: number) => { // i 0 = belakang gelap, 5 = depan cerah
    const s = 9 * wave(t, 1, i * 0.12), b = 11 * wave(t, 1, 0.25 + i * 0.12), o = i * 34, cx = 1010 + o * 1.15 + s, ty = 128 + o * 1.05 + b;
    return `M1960 ${40 + o * 1.4}C1700 ${10 + o + b} 1360 ${10 + o + b} ${cx + 130} ${ty - 44}C${cx - 30} ${ty - 6} ${cx - 140} ${ty + 80} ${cx - 118} ${ty + 210}C${cx - 98} ${ty + 150} ${cx - 34} ${ty + 116} ${cx + 32} ${ty + 126}C${cx + 160} ${ty + 150} ${cx + 210} ${ty + 280} ${cx + 172} ${ty + 440}C${cx + 120} ${ty + 640} ${cx - 120} ${880 + o * 0.5} ${520 + o * 2.4} ${900 + o * 0.7}C300 ${912 + o * 0.7} 100 ${896 + o * 0.7 + b} -40 ${906 + o * 0.7}V1120H1960Z`;
  };
  const claw = (i: number) => { const o = i * 34, s = 9 * wave(t, 1, i * 0.12), b = 11 * wave(t, 1, 0.25 + i * 0.12), cx = 1010 + o * 1.15 + s, ty = 128 + o * 1.05 + b; return Array.from({length: 13}, (_, k) => { const u = k / 12, m = 1 - u, bz = (p: number, q: number, v: number, w: number) => m ** 3 * p + 3 * m * m * u * q + 3 * m * u * u * v + u ** 3 * w, x = bz(cx + 130, cx - 30, cx - 140, cx - 118), y = bz(ty - 44, ty - 6, ty + 80, ty + 210), g = 15 + 17 * Math.sin(u * 2.4 + 0.4) + 2.5 * wave(t, 3, u + i * 0.2); return <circle key={k} cx={x + (k % 2 ? 12 : -4)} cy={y + (k % 2 ? 8 : 0)} r={g} fill={i ? '#f6f1e2' : '#cfe3dc'} />; }); };
  return (
    <AbsoluteFill style={{background: '#f4a273'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s353" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9534a" /><stop offset=".5" stopColor="#f2936a" /><stop offset="1" stopColor="#fbd9a6" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s353)" />{[330, 260, 190].map((q, i) => <circle key={q} cx={520} cy={560} r={q + 7 * wave(t, 1, i * 0.2)} fill="#fff0c9" opacity={[0.14, 0.2, 0.95][i]} />)}
      {[0, 1, 2].map((i) => { const x = ((t + i * 0.34) % 1) * (W + 700) - 350, y = 130 + i * 80; return <g key={i}><path d={`M${x} ${y}h260a30 30 0 0 0 -30 -42a56 56 0 0 0 -100 -12a38 38 0 0 0 -70 20a26 26 0 0 0 -60 34Z`} fill="#7a1f2a" opacity={0.2} transform="translate(6 10)" /><path d={`M${x} ${y}h260a30 30 0 0 0 -30 -42a56 56 0 0 0 -100 -12a38 38 0 0 0 -70 20a26 26 0 0 0 -60 34Z`} fill="#ffe3bd" /></g>; })}
      {/* lapisan ombak belakang */}
      {[0, 1].map((i) => <g key={i}><path d={crest(i)} fill="#04161f" opacity={0.3} transform="translate(-11 14)" /><path d={crest(i)} fill={LY[i]} /></g>)}
      {/* bandar */}
      {BLD.map((b, i) => <g key={i}><rect x={b.x + 6} y={912 - b.h + 6} width={b.w} height={b.h} fill="#3a1220" opacity={0.3} />{b.k === 1 ? <path d={`M${b.x} 912V${912 - b.h}L${b.x + b.w / 2} ${882 - b.h}L${b.x + b.w} ${912 - b.h}V912Z`} fill="#6d2338" /> : <rect x={b.x} y={912 - b.h} width={b.w} height={b.h} fill={['#5a1c33', '#6d2338', '#84304a', '#4a1529'][b.k]} />}{b.k === 2 && <path d={`M${b.x + b.w / 2} ${912 - b.h}v-34`} stroke="#84304a" strokeWidth={5} />}{Array.from({length: Math.floor(b.h / 26)}, (_, k) => [0, 1].map((c) => <rect key={`${k}${c}`} x={b.x + 8 + c * 15} y={924 - b.h + k * 24} width={8} height={11} fill="#ffd98f" opacity={(i * 3 + k * 5 + c) % 4 ? 0.95 : 0.25 + 0.2 * wave(t, 2, k * 0.2)} />))}</g>)}
      <path d="M-20 906C200 892 600 900 960 910V960H-20Z" fill="#3a1220" />
      {/* lapisan hadapan */}
      {[2, 3, 4, 5].map((i) => { const o = (i - 2) * 46, p = Array.from({length: 26}, (_, k) => { const x = -60 + k * 82, u = Math.max(0, (x - 380 - o * 1.2) / 1500); return `${x} ${(966 + o * 0.62 - 760 * u ** 1.55 * (1 - (i - 2) * 0.17) + 15 * wave(t, 1, -k * 0.11 + i * 0.27)).toFixed(1)}`; }); return <g key={i}><path d={`M${p.join('L')}V1130H-60Z`} fill="#04161f" opacity={0.28} transform="translate(-10 -9)" /><path d={`M${p.join('L')}V1130H-60Z`} fill={LY[i]} /><path d={`M${p.join('L')}`} fill="none" stroke="#f6f1e2" strokeWidth={i === 5 ? 11 : 6} opacity={0.85} strokeLinejoin="round" /></g>; })}
      {claw(0)}{claw(1)}
      {DRP.map((d, i) => { const q = (t * 2 + d.p) % 1, x = 930 + d.a * 330 - q * 260 * d.v, y = 190 + d.a * 60 + q * 60 + q * q * 560 * d.v; return <g key={i} opacity={Math.min(1, q * 8, (1 - q) * 5)}><path d={`M${x} ${y - d.s}q${d.s} ${d.s * 1.3} 0 ${d.s * 2}q${-d.s} ${-d.s * 0.7} 0 ${-d.s * 2}Z`} fill="#f6f1e2" /></g>; })}<g opacity={0}>{TAU}</g>
    </svg></AbsoluteFill>
  );
};
