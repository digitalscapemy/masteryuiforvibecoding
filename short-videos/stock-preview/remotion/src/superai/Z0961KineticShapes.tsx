// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));

/** bentuk geometri kinetik gaya sekolah reka 1920an: bulatan, segi tiga berpusing seimbang. */
export const Z0961KineticShapes: React.FC = () => {
  const t = useT();
  const a = 13 * wave(t, 1), b = 20 * wave(t, 2, 0.1);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f3ead8" /><rect width={1190} height={H} fill="#ece0c8" /><path d="M1190 0V1080" stroke="#1b1a18" strokeWidth={7} />
        <path d="M0 800H1190V1080H0Z" fill="#1b1a18" /><path d="M0 800H1190V816H0Z" fill="#d8342a" />
        <g transform="translate(600 800)"><path d="M-120 0L0 -210L120 0Z" fill="#1c4fa0" /><path d="M0 -210L120 0H0Z" fill="#153d80" /></g>
        <g transform={`translate(600 590) rotate(${a})`}><rect x={-470} y={-13} width={940} height={26} fill="#1b1a18" />
          <g transform={`translate(-360 -13) rotate(${-a * 0.5})`}><circle cy={-132} r={132} fill="#d8342a" /><path d="M0 -264A132 132 0 0 1 0 0Z" fill="#b3241c" /><g transform={`translate(0 -132) rotate(${t * 360})`}><path d="M-76 0A76 76 0 0 1 76 0Z" fill="#f3ead8" /><circle r={19} fill="#1b1a18" /></g></g>
          <g transform="translate(330 -13)"><rect x={-96} y={-192} width={192} height={192} fill="#f2b61f" /><path d="M-96 0L96 -192V0Z" fill="#d99b12" /><g transform={`translate(0 -96) rotate(${-t * 360})`}><path d="M0 -62L54 31H-54Z" fill="#1b1a18" /></g><g transform={`translate(0 -192) rotate(${b})`}><path d="M-9 0H9V-120H-9Z" fill="#1b1a18" /><circle cy={-160} r={56} fill="#1c4fa0" /><circle cy={-160} r={23} fill="#f3ead8" /></g></g>
          <g transform={`translate(-60 13) rotate(${-a + 16 * wave(t, 2)})`}><path d="M0 0V74" stroke="#1b1a18" strokeWidth={6} /><circle cy={98} r={27} fill="#f2b61f" /></g></g>
        <circle cx={600} cy={590} r={29} fill="#f3ead8" stroke="#1b1a18" strokeWidth={11} />
        <g transform={`translate(160 170) rotate(${t * 360})`}>{rg(4, (i) => <path key={i} d="M0 0V-92A92 92 0 0 1 92 0Z" fill={['#1c4fa0', '#f2b61f', '#d8342a', '#1b1a18'][i]} transform={`rotate(${i * 90})`} />)}</g>{rg(5, (i) => <rect key={i} x={330 + i * 38} y={90} width={17} height={110 + 70 * (0.5 + 0.5 * wave(t, 2, i * 0.13))} fill={i === 2 ? '#d8342a' : '#1b1a18'} />)}
        {rg(4, (i) => <circle key={i} cx={1040} cy={170} r={112 - i * 27} fill="none" stroke="#1b1a18" strokeWidth={9} strokeDasharray={i % 2 ? '18 12' : undefined} transform={`rotate(${(i % 2 ? 1 : -1) * t * 360} 1040 170)`} />)}<circle cx={1040 + 86 * Math.cos(TAU * t)} cy={170 + 86 * Math.sin(TAU * t)} r={19} fill="#d8342a" />
        {rg(6, (i) => { const k = fr(t * 2 + i / 6); return <rect key={i} x={-90 + 1280 * k} y={900} width={80} height={80} fill={['#f2b61f', '#1c4fa0', '#d8342a'][i % 3]} transform={`rotate(${k * 360} ${-50 + 1280 * k} 940)`} />; })}<path d="M1190 0h40v1080h-40Z" fill="#f3ead8" /><path d="M1193 0V1080" stroke="#1b1a18" strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
