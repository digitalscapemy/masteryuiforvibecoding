// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** gudang pita dengan robot pengambil | lengan bergerak, kaset dimasukkan | silo bulat | atas | mekanikal flat | ungu, perak | sudut */
export const U0519TapeCarousel: React.FC = () => {
  const t = useT();
  const X = 720, Y = 540, N = 36, ST = [3, 21, 12, 21, 3], q = t * 4, n = Math.floor(q + 1e-6) % 4, f = q - Math.floor(q + 1e-6), d0 = ((ST[n + 1] - ST[n] + N * 1.5) % N) - N / 2, mv = ss(0.3, 0.72, f), an = (ST[n] + (ST[n + 1] - ST[n]) * mv) * 360 / N, rch = Math.max(1 - ss(0.1, 0.28, f), ss(0.76, 0.94, f));
  const occ = (i) => i === 21 ? (n === 0 ? f >= 0.95 : n === 3 ? f <= 0.05 : true) : i === 3 ? (n === 0 ? f <= 0.05 : n === 3 ? f >= 0.95 : false) : i !== 30;
  return (
    <AbsoluteFill style={{background: '#2a2047'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.38" cy="0.5" r="0.8" c="#4a3a7c,#2a2047,#150f28" /><LG id="ar" c="#eef1f7,#aab2c6,#737c94" /><RG id="hb" cx="0.4" cy="0.35" r="0.8" c="#ffffff,#b9c1d4,#5f6880" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={X + 18} cy={Y + 26} r={506} fill="#0c0819" opacity={0.5} /><circle cx={X} cy={Y} r={500} fill="#8d96b0" /><circle cx={X} cy={Y} r={488} fill="#3a2f63" /><circle cx={X} cy={Y} r={370} fill="#241b40" /><circle cx={X} cy={Y} r={370} fill="none" stroke="#8d96b0" strokeWidth={6} /><circle cx={X} cy={Y} r={210} fill="none" stroke="#4b3e7d" strokeWidth={36} /><circle cx={X} cy={Y} r={210} fill="none" stroke="#6a5aa8" strokeWidth={4} strokeDasharray="10 14" />
        {A(N, (i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${i * 360 / N})`}><rect x={-32} y={-476} width={64} height={100} rx={8} fill="#1a1330" />{occ(i) && <g><rect x={-26} y={-470} width={52} height={88} rx={7} fill={i === 3 || i === 21 ? '#e0a94a' : ['#7d6bd6', '#9a8ae8', '#6a58c4'][i % 3]} /><rect x={-18} y={-412} width={36} height={22} rx={4} fill="#f4f1ff" /><rect x={-14} y={-462} width={28} height={6} rx={3} fill="#fff" opacity={0.4} /></g>}<circle cy={-358} r={5} fill={i === ST[n] || i === ST[n + 1] ? '#7dffb0' : '#5a4b92'} /></g>)}
        <g transform={`translate(${X} ${Y}) rotate(${an})`}><g transform="translate(14 20)" fill="#0c0819" opacity={0.4}><rect x={-34} y={-300 - 60 * rch} width={68} height={420} rx={20} /></g><rect x={-34} y={-240} width={68} height={380} rx={22} fill="#59628a" /><rect x={-20} y={-320 - 68 * rch} width={40} height={240} rx={10} fill="url(#ar)" />{A(8, (i) => <rect key={i} x={-20} y={-300 - 68 * rch + i * 24} width={40} height={4} fill="#59628a" opacity={0.6} />)}
          {(n === 0 || n === 3) && f > 0.05 && f < 0.95 && <g transform={`translate(0 ${(1 - rch) * 68})`}><rect x={-26} y={-470} width={52} height={88} rx={7} fill="#e0a94a" /><rect x={-18} y={-412} width={36} height={22} rx={4} fill="#f4f1ff" /></g>}
          <g transform={`translate(0 ${-68 * rch})`}><path d="M-40 -322H40V-300H-40Z" fill="#ff8a5c" /><path d="M-40 -322V-392H-28V-322ZM40 -322V-392H28V-322Z" fill="#ff8a5c" /></g><circle r={74} fill="url(#hb)" /><circle r={42} fill="#59628a" /><circle r={18} fill="#ff8a5c" />{A(6, (i) => <circle key={i} cx={58 * Math.cos(i * TAU / 6)} cy={58 * Math.sin(i * TAU / 6)} r={6} fill="#59628a" />)}</g>
        <g transform="translate(1480 820)">{A(5, (i) => <rect key={i} x={i * 66} y={-40 - i * 0} width={48} height={80} rx={8} fill={i <= n ? '#e0a94a' : '#4b3e7d'} opacity={0} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
