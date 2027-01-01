import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';
import {Dig, Svg, hold, sm, word} from './kit0104';
/** Lukisan botani: sulur menjalar membentuk 2028 atas kekisi kayu, daun membuka. */
const G = word({y: 270, h: 480, font: 'script', gap: 36}), r0 = mulberry32(55);
const LF = G.flatMap((g) => g.pts(29).slice(0, -1).map((p, i) => ({...p, i: g.i, s: i % 2 ? 1 : -1, k: 0.75 + r0() * 0.5, c: Math.floor(r0() * 3), f: i % 5 === 3, ph: r0()})));
export const N0055VineTrellis: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f4ecd8'}}>
      <Svg>
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 337) % 1920} cy={(i * 191) % 1080} r={40 + (i % 5) * 26} fill="#d9c79c" opacity={0.07} />)}
        {Array.from({length: 17}, (_, i) => <g key={i}><path d={`M${i * 175 - 560} 1090L${i * 175 + 480} -10`} stroke="#b9925e" strokeWidth={17} /><path d={`M${i * 175 - 562} 1087L${i * 175 + 477} -12`} stroke="#dbbb8a" strokeWidth={9} /></g>)}
        {Array.from({length: 17}, (_, i) => <g key={i}><path d={`M${i * 175 - 560} -10L${i * 175 + 480} 1090`} stroke="#a67f4b" strokeWidth={17} /><path d={`M${i * 175 - 558} -13L${i * 175 + 482} 1087`} stroke="#e6c99b" strokeWidth={9} /></g>)}
        <rect width={W} height={H} fill="#f4ecd8" opacity={0.42} />
        {G.map((g) => { const L = g.pts(4).length * 4, k = 1 - hold(t, 0.28 + g.i * 0.03, 0.46 + g.i * 0.03, 0.5 + g.i * 0.03, 0.82 + g.i * 0.03), dash = `${Math.max(1, L * k)} 9999`; return (
          <g key={g.i}><Dig g={[g]} w={19} c="#3a2a14" dx={7} dy={11} opacity={0.22} strokeDasharray={dash} /><Dig g={[g]} w={17} c="#4b5a22" strokeDasharray={dash} /><Dig g={[g]} w={8} c="#8fa045" dx={-3} dy={-3} strokeDasharray={dash} />
            {LF.filter((l) => l.i === g.i).map((l, j) => { const q = sm(0, 0.09, k * 1.1 - l.u), a = (l.a * 180) / Math.PI + l.s * (58 + 7 * wave(t, 2, l.ph * 0.4 - l.x / 1600)); return q > 0.01 && <g key={j} transform={`translate(${l.x} ${l.y}) rotate(${a}) scale(${q * l.k})`}>{l.f ? <g transform="translate(40 0)"><path d="M-40 0H0" stroke="#4b5a22" strokeWidth={6} />{[0, 1, 2, 3, 4].map((m) => <path key={m} d="M0 0C14 -22 44 -24 46 0C44 24 14 22 0 0Z" fill={m % 2 ? '#8f5bb0' : '#a878c8'} stroke="#4a2a66" strokeWidth={3} transform={`rotate(${m * 72})`} />)}<circle r={10} fill="#f4c94c" stroke="#8a5f14" strokeWidth={3} /></g> : <><path d="M0 0Q14 -3 22 0" stroke="#4b5a22" strokeWidth={6} fill="none" /><path d="M18 0C26 -40 62 -46 72 -26C92 -30 106 -12 98 0C106 12 92 30 72 26C62 46 26 40 18 0Z" fill={['#5f8a3a', '#7ba54a', '#487433'][l.c]} stroke="#2c4a1c" strokeWidth={3.4} /><path d="M20 0H92M44 0L66 -22M44 0L66 22M66 0L82 -12M66 0L82 12" stroke="#cfe0a0" strokeWidth={3} fill="none" /></>}</g>; })}
            {[0.2, 0.55, 0.83].map((u, j) => { const p = g.pts(4)[Math.floor(u * (g.pts(4).length - 1))], q = sm(0, 0.1, k * 1.1 - u); return q > 0.01 && <path key={j} d={Array.from({length: 34}, (_, m) => { const a = m * 0.36, r = 3 + m * 0.62; return `${m ? 'L' : 'M'}${(40 - Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('') + 'L0 0'} transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 57.3) + 90 * (j % 2 ? 1 : -1) + 8 * wave(t, 1, j * 0.3)}) scale(${q * 0.9})`} stroke="#6f8433" strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}
          </g>); })}
      </Svg>
    </AbsoluteFill>
  );
};
