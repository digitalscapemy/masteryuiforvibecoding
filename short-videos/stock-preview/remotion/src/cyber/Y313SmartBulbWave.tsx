import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Barisan mentol pintar tergantung: riak amber dari kiri ke kanan, kemudian satu mentol merah menulari jiran. */
const B = (() => { const r = mulberry32(41); return Array.from({length: 11}, (_, i) => ({x: 110 + i * 170, l: 250 + 110 * Math.sin(i * 1.15) + r() * 60, s: 0.86 + r() * 0.3, p: r()})); })();
const BACK = (() => { const r = mulberry32(17); return Array.from({length: 16}, () => ({x: r() * W, y: 60 + r() * 330, s: 20 + r() * 44, p: r()})); })();
const HIT = 6;

export const Y313SmartBulbWave: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#120b0a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0708" /><stop offset="0.7" stopColor="#24130f" /><stop offset="1" stopColor="#3a1e14" /></linearGradient>
          <radialGradient id="am"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.95" /><stop offset="0.18" stopColor="#ffb347" stopOpacity="0.5" /><stop offset="0.5" stopColor="#ff8a2a" stopOpacity="0.14" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
          <radialGradient id="rd"><stop offset="0" stopColor="#ff7d86" stopOpacity="0.95" /><stop offset="0.18" stopColor="#ff2440" stopOpacity="0.55" /><stop offset="0.5" stopColor="#e00828" stopOpacity="0.17" /><stop offset="1" stopColor="#e00828" stopOpacity="0" /></radialGradient>
          <radialGradient id="gl" cx="0.36" cy="0.32" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.35" stopColor="#d9c4b0" stopOpacity="0.1" /><stop offset="0.85" stopColor="#d9b48c" stopOpacity="0.13" /><stop offset="1" stopColor="#ffe6c4" stopOpacity="0.5" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b2412" /><stop offset="0.3" stopColor="#e0ae63" /><stop offset="0.5" stopColor="#8b5f2c" /><stop offset="1" stopColor="#2a180b" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b3320" /><stop offset="1" stopColor="#1d0f0a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M${i * 66} 0V880`} stroke="#000" strokeWidth={3} opacity={0.28} />)}
        {BACK.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill="#ff9d3f" opacity={0.05 + 0.05 * wave(t, 1 + (i % 2), b.p)} />)}
        <path d="M0 880H1920V1080H0Z" fill="url(#tb)" /><path d="M0 881H1920" stroke="#a8683f" strokeWidth={3} opacity={0.7} />
        {B.map((b, i) => {
          const amb = Math.max(pulse(t, 0.04 + i * 0.03, 0.055), pulse(t, 0.88 + (i * 0.02), 0.05) * 0.8), bad = Math.min(1, pulse(t, 0.56 + Math.abs(i - HIT) * 0.034, 0.11) * 1.4), fl = 0.86 + 0.14 * wave(t, 23, i * 0.3);
          const on = Math.min(1, 0.22 + amb), sw = (wave(t, 1, b.p) * 1.7 + wave(t, 2, b.p * 3) * 0.7), y = b.l + 120;
          return (
            <g key={i}>
              <ellipse cx={b.x} cy={930} rx={230 * b.s} ry={36} fill={bad > 0.4 ? 'url(#rd)' : 'url(#am)'} opacity={Math.max(on * (1 - bad), bad * fl) * 0.75} />
              <g transform={`rotate(${sw} ${b.x} -20)`}>
                <path d={`M${b.x} -20V${b.l - 40}`} stroke="#0a0505" strokeWidth={7} /><path d={`M${b.x - 1.5} -20V${b.l - 40}`} stroke="#8a5a36" strokeWidth={1.6} />
                <g transform={`translate(${b.x} ${b.l}) scale(${b.s})`}>
                  <circle cy={100} r={330} fill="url(#am)" opacity={on * (1 - bad)} /><circle cy={100} r={350} fill="url(#rd)" opacity={bad * fl} />
                  <path d="M-23 -46H23V6H-23Z" fill="url(#br)" /><path d="M-28 -50Q0 -62 28 -50V-40H-28Z" fill="url(#br)" /><path d="M-24 -28H24M-24 -14H24M-24 0H24" stroke="#20120a" strokeWidth={3} />
                  <rect x={-7} y={-36} width={14} height={8} rx={4} fill={bad > 0.4 ? '#ff2f49' : '#6dffb0'} />
                  <path d="M-6 6L-9 52M6 6L9 52" stroke="#c9a06a" strokeWidth={2.4} />
                  <path d={`M-34 96L-22 48L-10 98L0 48L10 98L22 48L34 96`} fill="none" stroke={bad > 0.4 ? '#ff5a6b' : '#ffb84d'} strokeWidth={9} strokeLinejoin="round" opacity={0.25 + 0.5 * Math.max(on, bad)} /><path d={`M-34 96L-22 48L-10 98L0 48L10 98L22 48L34 96`} fill="none" stroke={bad > 0.4 ? '#ffe0e3' : '#fff3cf'} strokeWidth={3.4} strokeLinejoin="round" opacity={0.35 + 0.65 * Math.max(on, bad * fl)} />
                  <path d="M-21 6C-24 34 -72 56 -72 108A72 72 0 0 0 72 108C72 56 24 34 21 6Z" fill="url(#gl)" stroke="#ffe3bd" strokeWidth={1.6} strokeOpacity={0.5} /><path d="M-52 92C-50 66 -34 54 -26 44" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.55} /><circle cx={42} cy={136} r={5} fill="#fff" opacity={0.4} />
                </g>
              </g>
              {bad > 0.05 && [0, 1].map((k) => { const q = (t * 6 + k / 2) % 1; return <circle key={k} cx={b.x} cy={y} r={80 + q * 90} fill="none" stroke="#ff4055" strokeWidth={3} opacity={bad * Math.sin(Math.PI * q) * 0.6} />; })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
