import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pinggan Iznik: motif tumbuh dari tengah ke tepi seperti dilukis, kemudian kembali ke glaze putih. */
const CX = 1300, CY = 540, R = 452, K = '#15489c', K2 = '#2f7fd0', TQ = '#1fa7ae', RD = '#d23b28', GR = '#2f8a57';
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const VEIN = (() => { const r = mulberry32(31); return Array.from({length: 9}, (_, i) => { let x = r() * 900 - 200, y = -40, d = `M${x} ${y}`; for (let k = 0; k < 7; k++) { x += 60 + r() * 220; y += 90 + r() * 150; d += `Q${x - 90 * r()} ${y - 90} ${x} ${y}`; } return {d, w: 1.5 + r() * 5, o: 0.12 + r() * 0.22, k: i}; }); })();

const Tulip: React.FC<{g: number; c: string}> = ({g, c}) => (
  <g transform={`scale(${g})`}>
    <path d="M0 0C-40 -20 -44 -74 -22 -128C-14 -104 -8 -92 0 -84C8 -92 14 -104 22 -128C44 -74 40 -20 0 0Z" fill={c} stroke={K} strokeWidth={4} strokeLinejoin="round" />
    <path d="M0 -4C-16 -40 -14 -96 0 -140C14 -96 16 -40 0 -4Z" fill={c} stroke={K} strokeWidth={4} /><path d="M0 -22C-5 -50 -4 -84 0 -106" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
const Carn: React.FC<{g: number}> = ({g}) => (
  <g transform={`scale(${g})`}>
    <path d="M-12 0C-18 -20 -14 -34 0 -40C14 -34 18 -20 12 0Z" fill={GR} stroke={K} strokeWidth={3.5} />
    <path d={`M0 -30L${Array.from({length: 13}, (_, i) => { const a = -Math.PI * (0.04 + (0.92 * i) / 12), r = i % 2 ? 74 : 92; return `${(Math.cos(a) * r).toFixed(1)} ${(-30 + Math.sin(a) * r).toFixed(1)}`; }).join('L')}Z`} fill={RD} stroke={K} strokeWidth={4} strokeLinejoin="round" />
    {[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`translate(0 -30) rotate(${a})`} d="M0 -18V-62" stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
  </g>
);
const Saz: React.FC<{g: number}> = ({g}) => (
  <g transform={`scale(${g})`}><path d="M0 0C-56 -30 -62 -100 -18 -164C-14 -150 -8 -140 4 -132C2 -118 6 -108 18 -98C14 -84 16 -72 24 -60C10 -52 6 -30 0 0Z" fill={K2} stroke={K} strokeWidth={4} strokeLinejoin="round" /><path d="M0 -6C-24 -50 -28 -100 -18 -146" stroke="#fff" strokeWidth={4} fill="none" /></g>
);

export const M155IznikPlate: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const g = (s: number) => sm((t - 0.03 - s * 0.36) / 0.14) * (1 - sm((t - 0.76 - (1 - s) * 0.06) / 0.14));
  const stem = (s: number) => ({pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - g(s)});
  const turn = wave(t, 1) * 5;
  return (
    <AbsoluteFill style={{background: '#dfe5e3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="mb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7f6f1" /><stop offset="1" stopColor="#cfd8d6" /></linearGradient>
          <radialGradient id="pl" cx="0.42" cy="0.36" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f3f6f8" /><stop offset="1" stopColor="#d3dfe8" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.82" stopColor="#1c2f3d" stopOpacity="0.5" /><stop offset="1" stopColor="#1c2f3d" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#mb)" />{VEIN.map((v) => <path key={v.k} d={v.d} stroke="#7f979b" strokeWidth={v.w} opacity={v.o} fill="none" />)}
        {/* pigmen */}
        {[[250, 880, RD], [420, 930, K], [590, 890, TQ]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={14} cy={18} rx={76} ry={74} fill="#25404c" opacity={0.22} /><circle r={70} fill="#fbfaf6" /><circle r={70} fill="none" stroke="#c5cfcf" strokeWidth={4} /><circle r={52} fill={c as string} /><path d={`M${-34 + wave(t, 1, i / 3) * 6} -20A40 40 0 0 1 14 -36`} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} /></g>)}
        <circle cx={CX + 34} cy={CY + 40} r={R + 70} fill="url(#sh)" /><circle cx={CX} cy={CY} r={R} fill="url(#pl)" stroke="#b4c5d1" strokeWidth={3} />
        <g transform={`translate(${CX} ${CY}) rotate(${turn})`}>
          {/* rim ombak-batu */}
          {Array.from({length: 36}, (_, i) => { const s = g(0.62 + (0.38 * i) / 36); return <g key={i} transform={`rotate(${i * 10}) translate(0 -408) scale(${s})`}><path d="M-30 24C-26 -10 -4 -26 16 -18C28 -10 20 8 6 4C2 14 16 24 30 18" stroke={K} strokeWidth={5.5} fill={i % 2 ? '#cfe3f3' : '#a9d8da'} strokeLinecap="round" /><circle cx={22} cy={-26} r={5} fill={RD} /></g>; })}
          <circle r={440} fill="none" stroke={K} strokeWidth={5} {...stem(0.8)} transform="rotate(-90)" /><circle r={366} fill="none" stroke={K} strokeWidth={5} {...stem(0.6)} transform="rotate(-90)" /><circle r={356} fill="none" stroke={TQ} strokeWidth={5} {...stem(0.66)} transform="rotate(90)" />
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0 -60C-14 -110 10 -150 0 -196" stroke={GR} strokeWidth={7} fill="none" {...stem(0.12 + i * 0.02)} /><g transform="translate(0 -192)"><Tulip g={g(0.34 + i * 0.03)} c={i % 2 ? RD : K2} /></g>
              <g transform="rotate(30)"><path d="M0 -64C20 -110 -16 -160 0 -216" stroke={GR} strokeWidth={7} fill="none" {...stem(0.16 + i * 0.02)} /><g transform="translate(0 -214)"><Carn g={g(0.44 + i * 0.03) * 0.98} /></g></g>
              <g transform="rotate(15) translate(0 -96)"><g transform="rotate(-8)"><Saz g={g(0.24 + i * 0.03) * 0.72} /></g></g>
              <g transform="rotate(45) translate(0 -100)"><g transform="scale(-1 1) rotate(-6)"><Saz g={g(0.27 + i * 0.03) * 0.66} /></g></g>
            </g>
          ))}
          {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30}) scale(${g(0.02 + i * 0.01)})`} d="M0 -26C-15 -42 -13 -60 0 -72C13 -60 15 -42 0 -26Z" fill={i % 2 ? RD : K2} stroke={K} strokeWidth={3.5} />)}
          <circle r={26 * g(0)} fill={TQ} stroke={K} strokeWidth={4} /><circle r={11 * g(0)} fill="#fff" />
        </g>
        <circle cx={CX} cy={CY} r={350} fill="none" stroke="#8fa9bb" strokeOpacity={0.35} strokeWidth={10} />
        <path d={`M${CX - 330} ${CY - 170}A372 372 0 0 1 ${CX - 60} ${CY - 366}L${CX - 70} ${CY - 330}A336 336 0 0 0 ${CX - 296} ${CY - 156}Z`} fill="url(#gl)" /><circle cx={CX} cy={CY} r={R - 6} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} strokeDasharray={`${R * 1.1} ${R * TAU}`} transform={`rotate(${-160 + wave(t, 1) * 16} ${CX} ${CY})`} />
      </svg>
    </AbsoluteFill>
  );
};
