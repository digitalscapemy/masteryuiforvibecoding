import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pandangan atas tepat pemisah darah: rotor lapan tiub berputar, sel merah ke luar dan plasma kuning di dalam. */
export const D134CentrifugeSpin: React.FC = () => {
  const t = useT(), rot = 360 * 2 * t, sep = 0.5 - 0.5 * Math.cos(TAU * t);
  const tube = (i: number) => {
    const L = 236, r0 = 128, cell = 96 + 12 * (1 - sep), mix = 1 - sep;
    return (
      <g key={i} transform={`rotate(${i * 45})`}>
        <path d={`M${r0 - 10} -40H${r0 + L - 30}C${r0 + L + 14} -40 ${r0 + L + 14} 40 ${r0 + L - 30} 40H${r0 - 10}Z`} fill="#39444d" /><path d={`M${r0 - 4} -31H${r0 + L - 34}C${r0 + L + 2} -31 ${r0 + L + 2} 31 ${r0 + L - 34} 31H${r0 - 4}Z`} fill="#eef4f4" />
        <clipPath id={`c${i}`}><path d={`M${r0 + 34} -25H${r0 + L - 36}C${r0 + L - 6} -25 ${r0 + L - 6} 25 ${r0 + L - 36} 25H${r0 + 34}Z`} /></clipPath>
        <g clipPath={`url(#c${i})`}><rect x={r0 + 34} y={-30} width={L} height={60} fill={`rgb(${[242 - 60 * mix, 196 - 150 * mix, 92 - 40 * mix].map(Math.round).join()})`} /><rect x={r0 + L - cell - 14} y={-30} width={14} height={60} fill="#fbf1dc" opacity={sep} /><rect x={r0 + L - cell} y={-30} width={cell + 20} height={60} fill={`rgb(${[176, 24 + 10 * mix, 44].map(Math.round).join()})`} />
          {Array.from({length: 12}, (_, k) => { const home = r0 + L - cell + 8 + (k % 4) * 22, far = r0 + 44 + ((k * 53) % 150), x = far + (home - far) * sep; return <ellipse key={k} cx={x} cy={-17 + ((k * 29) % 35)} rx={6.5} ry={4.6} fill="#e4525c" opacity={0.9} />; })}</g>
        <path d={`M${r0 + 36} -18H${r0 + L - 40}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        <rect x={r0 - 8} y={-33} width={44} height={66} rx={8} fill={i % 2 ? '#7c5cc4' : '#2f9c9a'} /><rect x={r0 - 2} y={-26} width={9} height={52} rx={4} fill="#fff" opacity={0.4} />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#dfe5e6'}}>
      <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5f8f8" /><stop offset="1" stopColor="#bcc8cb" /></linearGradient>
          <radialGradient id="bw"><stop offset="0" stopColor="#5b6a75" /><stop offset="0.72" stopColor="#36424c" /><stop offset="0.93" stopColor="#1f2930" /><stop offset="1" stopColor="#5d6b75" /></radialGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#aebbc0" /><stop offset="1" stopColor="#74838b" /></linearGradient>
          <radialGradient id="rt" cx="0.42" cy="0.38"><stop offset="0" stopColor="#dce5e8" /><stop offset="0.6" stopColor="#8d9ca5" /><stop offset="1" stopColor="#5d6c76" /></radialGradient>
          <radialGradient id="nb" cx="0.38" cy="0.34"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#8a99a1" /></radialGradient>
        </defs>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="url(#bg)" />
        <rect x={-640} y={-508} width={1280} height={1050} rx={96} fill="#7d8c93" opacity={0.35} transform="translate(18 26)" /><rect x={-640} y={-508} width={1280} height={1016} rx={96} fill="#f3f6f6" stroke="#b3c0c4" strokeWidth={5} />
        <circle r={480} fill="url(#rm)" /><circle r={456} fill="#2a343c" /><circle r={446} fill="url(#bw)" />
        {[0, 1, 2, 3].map((i) => <circle key={i} r={398 + i * 14} fill="none" stroke="#8fa0ab" strokeWidth={2} opacity={0.3} />)}
        {/* jejak gerakan: lengkok lutsinar mengekori setiap tiub */}
        <g transform={`rotate(${rot})`}>{Array.from({length: 8}, (_, i) => [0, 1, 2].map((k) => { const a0 = (i * 45 - 8 - k * 7) * (Math.PI / 180), a1 = (i * 45 - 1 - k * 7) * (Math.PI / 180), r = 336, p = (a: number) => `${Math.cos(a) * r} ${Math.sin(a) * r}`; return <path key={`${i}${k}`} d={`M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}`} stroke={k ? '#c92c44' : '#e2525e'} strokeWidth={46 - k * 10} opacity={0.3 - k * 0.09} fill="none" />; }))}</g>
        <g transform="translate(10 16)" opacity={0.4}><circle r={372} fill="#0f161b" /></g>
        <g transform={`rotate(${rot})`}>
          <path d={Array.from({length: 96}, (_, i) => { const a = (i / 96) * TAU, r = 336 + 50 * Math.cos(a * 8) ** 3; return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('') + 'Z'} fill="url(#rt)" stroke="#48565f" strokeWidth={5} strokeLinejoin="round" />
          {Array.from({length: 8}, (_, i) => tube(i))}
          {Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos(((i + 0.5) * TAU) / 8) * 236} cy={Math.sin(((i + 0.5) * TAU) / 8) * 236} r={17} fill="#36424c" stroke="#b9c6cb" strokeWidth={3} />)}
          <circle r={112} fill="#5d6c76" /><circle r={102} fill="url(#nb)" stroke="#5d6c76" strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M-16 -96H16L10 -70H-10Z" fill="#62717b" />)}<circle r={42} fill="#36424c" /><path d="M-24 -9H-9V-24H9V-9H24V9H9V24H-9V9H-24Z" fill="#5fd0b8" />
        </g>
        {/* pantulan kaca tetap */}
        <path d="M-392 -130A412 412 0 0 1 -130 -392L-96 -300A316 316 0 0 0 -300 -96Z" fill="#fff" opacity={0.13} /><path d="M300 280A412 412 0 0 1 180 370" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.2} fill="none" />
        {/* panel kawalan */}
        <g transform="translate(-558 408)">{[0, 1, 2].map((i) => <circle key={i} cx={i * 0} cy={-i * 0} r={0} />)}<circle r={40} fill="#36424c" /><path d={`M0 0V-28`} transform={`rotate(${-60 + 120 * sep})`} stroke="#5fd0b8" strokeWidth={8} strokeLinecap="round" /></g>
        <g transform="translate(552 408)">{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-34 + i * 15} y={24 - 12 - i * 8} width={10} height={12 + i * 8} rx={3} fill={sep * 5 > i - 0.2 ? '#c92c44' : '#c5d0d3'} />)}</g>
        <circle cx={-560} cy={-418} r={18} fill="#5fd0b8" opacity={0.6 + 0.4 * wave(t, 8)} /><circle cx={560} cy={-418} r={18} fill="#e7c25c" />
      </svg>
    </AbsoluteFill>
  );
};
