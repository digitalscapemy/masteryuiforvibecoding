import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Panel art deco simetri: krokus safron membuka, benang merah naik, pancaran emas berputar. */
const G = '#d9ae5a', D = '#1a0f33';
const Pet: React.FC<{a: number; s?: number; f: string; v?: boolean}> = ({a, s = 1, f, v = true}) => (
  <g transform={`rotate(${a}) scale(${s})`}>
    <path d="M0 0C-70 -90 -128 -250 -84 -370C-60 -432 -22 -470 0 -500C22 -470 60 -432 84 -370C128 -250 70 -90 0 0Z" fill={f} stroke={G} strokeWidth={5} />
    {v && [-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M0 -20C${k * 18} -150 ${k * 24} -290 ${k * 13} ${-450 + Math.abs(k) * 26}`} stroke="#4a1f7c" strokeWidth={3} opacity={0.6} fill="none" />)}
  </g>
);
const Bloom: React.FC<{o: number; t: number}> = ({o, t}) => (
  <g>
    <Pet a={-20 - 40 * o} f="url(#p2)" /><Pet a={20 + 40 * o} f="url(#p2)" /><Pet a={0} f="url(#p1)" s={1.03} />
    {[-1, 0, 1].map((k) => {
      const l = 0.35 + 0.75 * o, x = k * (24 + 120 * o), sw = wave(t, 2, k * 0.15) * 8;
      return (
        <g key={k}>
          <path d={`M${k * 5} -60C${k * 10} ${-220 * l} ${x * 0.6} ${-330 * l} ${x + sw} ${-430 * l - (k ? 0 : 60)}`} stroke="#a3130f" strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d={`M${k * 5} -60C${k * 10} ${-220 * l} ${x * 0.6} ${-330 * l} ${x + sw} ${-430 * l - (k ? 0 : 60)}`} stroke="#ff5a2a" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path transform={`translate(${x + sw} ${-430 * l - (k ? 0 : 60)}) rotate(${k * 24 * o})`} d="M-7 6C-12 -14 -22 -26 -20 -42L-8 -34L0 -48L8 -34L20 -42C22 -26 12 -14 7 6Z" fill="#ff6a30" stroke="#ffd27a" strokeWidth={2.5} />
        </g>
      );
    })}
    <Pet a={-10 - 22 * o} s={0.78} f="url(#p3)" /><Pet a={10 + 22 * o} s={0.78} f="url(#p3)" />
    <path d="M-34 -60C-18 -20 -14 60 -12 150H12C14 60 18 -20 34 -60C14 -34 -14 -34 -34 -60Z" fill="#efe0ff" stroke={G} strokeWidth={4} />
  </g>
);

export const F155SaffronDeco: React.FC = () => {
  const t = useT(), o = 0.5 + 0.5 * Math.cos(TAU * t), o2 = 0.5 + 0.5 * Math.cos(TAU * (t + 0.35));
  return (
    <AbsoluteFill style={{background: D}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.75" r="0.85"><stop offset="0" stopColor="#5b2c8f" /><stop offset="0.45" stopColor="#2c1756" /><stop offset="1" stopColor="#120a26" /></radialGradient>
          <linearGradient id="p1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#5f2a9d" /><stop offset="0.6" stopColor="#a86be0" /><stop offset="1" stopColor="#dcb8ff" /></linearGradient>
          <linearGradient id="p2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#431b78" /><stop offset="0.7" stopColor="#8448c4" /><stop offset="1" stopColor="#b98af0" /></linearGradient>
          <linearGradient id="p3" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#6d36ab" /><stop offset="0.6" stopColor="#bb86ec" /><stop offset="1" stopColor="#f0dcff" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0bf" /><stop offset="0.35" stopColor="#d9a94e" /><stop offset="0.65" stopColor="#8d5f1e" /><stop offset="1" stopColor="#f3d487" /></linearGradient>
          <clipPath id="arch"><path d="M560 1080V560A400 440 0 0 1 1360 560V1080Z" /></clipPath>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffcf73" stopOpacity="0.7" /><stop offset="1" stopColor="#ffcf73" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1].map((m) => (
          <g key={m} transform={m ? `translate(${W} 0) scale(-1 1)` : ''} fill="none" stroke={G}>
            {Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${1080 - i * 34}H${470 - i * 58}V1080`} strokeWidth={i % 2 ? 2 : 4} opacity={0.75 - i * 0.05} />)}
            {Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${i * 30 + 30}H${380 - i * 50}V0`} strokeWidth={i % 2 ? 2 : 4} opacity={0.7 - i * 0.06} />)}
            <g transform="translate(330 1040) scale(0.42)"><path d="M0 100V0" strokeWidth={14} stroke="#3f7d55" /><Bloom o={o2} t={t} /></g>
          </g>
        ))}
        <g clipPath="url(#arch)">
          <rect x={540} y={0} width={840} height={1080} fill="#170c30" />
          <g transform={`translate(960 860) rotate(${t * 20})`}>{Array.from({length: 36}, (_, i) => <path key={i} transform={`rotate(${i * 10})`} d="M0 0L-34 -1100H34Z" fill={i % 2 ? '#3b1f6d' : '#c99a44'} opacity={i % 2 ? 0.9 : 0.42} />)}</g>
          <circle cx={960} cy={640} r={420} fill="url(#gl)" opacity={0.45 + 0.4 * o} />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={960} cy={860} r={170 + ((t * 2 + k) % 4) * 190} fill="none" stroke="#ffe0a0" strokeWidth={3} opacity={0.5 * Math.sin((Math.PI * ((t * 2 + k) % 4)) / 4)} />)}
        </g>
        <path d="M560 1080V560A400 440 0 0 1 1360 560V1080" fill="none" stroke="url(#gd)" strokeWidth={16} />
        <path d="M530 1080V555A430 470 0 0 1 1390 555V1080" fill="none" stroke={G} strokeWidth={4} /><path d="M588 1080V565A372 410 0 0 1 1332 565V1080" fill="none" stroke={G} strokeWidth={3} />
        <g transform="translate(960 860)">
          {[-1, 1].map((d) => [0, 1, 2].map((k) => <path key={`${d}${k}`} transform={`rotate(${d * (26 + k * 17 + wave(t, 1, k * 0.1) * 2)} 0 200)`} d={`M-9 200C-14 0 -8 ${-160 + k * 60} 0 ${-250 + k * 70}C8 ${-160 + k * 60} 14 0 9 200Z`} fill={k % 2 ? '#2f7a56' : '#1f5d48'} stroke={G} strokeWidth={3} />))}
          <Bloom o={o} t={t} />
        </g>
        <path d="M560 1080L700 1010H1220L1360 1080Z" fill="url(#gd)" /><path d="M640 1080L740 1034H1180L1280 1080Z" fill={D} />
        {Array.from({length: 11}, (_, i) => <circle key={i} cx={760 + i * 40} cy={1058} r={8} fill={G} opacity={0.5 + 0.5 * wave(t, 2, -i / 11)} />)}
      </svg>
    </AbsoluteFill>
  );
};
