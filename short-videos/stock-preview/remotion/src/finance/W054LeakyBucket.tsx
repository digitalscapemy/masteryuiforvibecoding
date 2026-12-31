import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Vektor rata: baldi zink di atas bangku batu bocor; syiling memancut dari tiga lubang, melantun dan bergolek pergi. */
const r = mulberry32(154), CX = 1270, GY = 930;
const HO = [{x: -168, y: 560, d: -1, v: 300, n: 9}, {x: 176, y: 640, d: 1, v: 210, n: 8}, {x: -150, y: 700, d: -1, v: 170, n: 7}];
const CO = HO.flatMap((h, q) => Array.from({length: h.n}, (_, i) => ({q, p: i / h.n, j: r(), k: 2})));
const Coin: React.FC<{x: number; y: number; a: number; s?: number; f?: number}> = ({x, y, a, s = 1, f = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * f} ${s})`}><circle r={33} fill="#c9851e" /><circle cx={-2} cy={-2} r={29} fill="#ffc93f" /><circle r={20} fill="none" stroke="#c9851e" strokeWidth={5} /><path d="M-7 -9H7M-7 0H7M-7 9H7" stroke="#c9851e" strokeWidth={4.5} strokeLinecap="round" /><path d="M-21 -13A25 25 0 0 1 -8 -24" stroke="#fff3c4" strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
export const W054LeakyBucket: React.FC = () => {
  const t = useT(), lev = 14 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#f7ead0'}}>
      <svg width={W} height={H}>
        <circle cx={CX} cy={500} r={560} fill="#fbf4e2" /><path d="M0 930H1920V1080H0Z" fill="#7c93a8" /><path d="M0 930H1920V948H0Z" fill="#93a9bc" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 - 60} 1000h110M${i * 160} 1046h80`} stroke="#6a8196" strokeWidth={7} strokeLinecap="round" />)}
        {[[120, 930, 1], [330, 930, 0.7], [1740, 930, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2.5 * wave(t, 1, i * 0.3)})`}><path d="M0 0C-10 -120 -60 -170 -96 -190C-90 -110 -50 -40 0 0ZM0 0C0 -150 40 -220 74 -256C86 -150 50 -50 0 0ZM0 0C30 -80 90 -110 130 -112C110 -50 50 -10 0 0Z" fill={['#8fb996', '#a9cba4', '#8fb996'][i]} /></g>)}
        <g transform={`translate(${CX} 0)`}>
          <path d="M-260 930l26 -120h468l26 120Z" fill="#5c7186" /><path d="M-250 800h500a14 14 0 0 1 14 14v18h-528v-18a14 14 0 0 1 14 -14Z" fill="#7c93a8" />
          <path d={`M-226 300C-250 ${70 + 8 * wave(t, 1)} 250 ${70 + 8 * wave(t, 1)} 226 300`} fill="none" stroke="#3f5468" strokeWidth={15} /><rect x={-44} y={112 + 6 * wave(t, 1)} width={88} height={28} rx={14} fill="#d9804a" />
          <ellipse cy={300} rx={240} ry={50} fill="#33475a" /><clipPath id="w54c"><path d="M-228 302A228 42 0 0 0 228 302V120H-228Z" /></clipPath>
          <g clipPath="url(#w54c)">{Array.from({length: 27}, (_, i) => <Coin key={i} x={-200 + (i % 9) * 50 + ((i * 17) % 23)} y={330 - Math.floor(i / 9) * 26 + lev - Math.abs((i % 9) - 4) * -5 + 4 * wave(t, 3, i * 0.19)} a={(i * 47) % 90 - 45} f={0.86} />)}</g>
          <path d="M-240 300A240 50 0 0 0 240 300L190 776a190 36 0 0 1 -380 0Z" fill="#6f9fc4" /><path d="M60 348A240 50 0 0 0 240 300L190 776a190 36 0 0 1 -110 33Z" fill="#5686ab" /><path d="M-196 352L-160 770a190 36 0 0 0 40 20L-150 360Z" fill="#a5c9e2" />
          {[430, 640].map((y, i) => { const w = 226 - i * 22; return <path key={y} d={`M${-w} ${y}A${w} 44 0 0 0 ${w} ${y}l-2 22A${w - 2} 44 0 0 1 ${-w + 2} ${y + 22}Z`} fill="#4a7596" opacity={0.75} />; })}
          <ellipse cy={300} rx={240} ry={50} fill="none" stroke="#a5c9e2" strokeWidth={14} />{[-1, 1].map((s) => <g key={s}><circle cx={s * 228} cy={322} r={24} fill="#4a7596" /><circle cx={s * 228} cy={322} r={11} fill="#a5c9e2" /></g>)}
          {HO.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y})`}><path d="M-30 -22L-8 -34L16 -26L34 -6L24 22L-4 32L-28 18Z" fill="#2b3c4c" /><path d="M-30 -22L-44 -40M34 -6L52 -12M-4 32L-10 54" stroke="#2b3c4c" strokeWidth={6} strokeLinecap="round" /></g>)}
        </g>
        {CO.map((c, i) => {
          const h = HO[c.q], u = (t * c.k + c.p) % 1, x0 = CX + h.x, y0 = h.y, g = 1500, tf = Math.sqrt((2 * (GY - 33 - y0)) / g) * 1.0, T = u * 2.2; let x: number, y: number;
          if (T < tf) { x = x0 + h.d * h.v * T; y = y0 + 0.5 * g * T * T; } else { const s = T - tf, vb = 380 * (0.8 + c.j * 0.3), b1 = (2 * vb) / g, x1 = x0 + h.d * h.v * T; if (s < b1) y = GY - 33 - vb * s + 0.5 * g * s * s; else { const s2 = s - b1, v2 = vb * 0.45, b2 = (2 * v2) / g; y = s2 < b2 ? GY - 33 - v2 * s2 + 0.5 * g * s2 * s2 : GY - 33; } x = x1 + h.d * s * 90; }
          const R = (x - x0) * 1.74, sc = Math.min(1, u * 12), far = u > 0.9 ? (1 - u) / 0.1 : 1; return <g key={i}><ellipse cx={x} cy={GY + 4} rx={30 * far} ry={6 * far} fill="#4d6377" opacity={Math.max(0, 1 - (GY - 33 - y) / 420) * 0.7} /><Coin x={x} y={y + 33 * (1 - far)} a={R} s={sc * far} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
