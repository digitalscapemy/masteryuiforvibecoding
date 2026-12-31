import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Ros makro: kelopak lahir di tengah, naik umur 8 indeks setiap loop dan mengembang keluar (filotaksis). */
const K = 8, N = 46, GA = 137.508, TW = ((K * GA) % 360) > 180 ? ((K * GA) % 360) - 360 : (K * GA) % 360;
const PET = 'M-22 40C-120 20 -178 -60 -166 -142C-154 -214 -78 -246 0 -236C78 -246 154 -214 166 -142C178 -60 120 20 22 40Z';
const LIP = 'M-166 -142C-154 -214 -78 -246 0 -236C78 -246 154 -214 166 -142C150 -186 80 -212 0 -204C-80 -212 -150 -186 -166 -142Z';
const drops = (() => { const r = mulberry32(9); return Array.from({length: K * 3}, (_, i) => ({n: i % K, x: (r() - 0.5) * 210, y: -190 + r() * 90, r: 5 + r() * 9})); })();

export const F162RoseUnfurl: React.FC = () => {
  const t = useT(), items = [];
  for (let j = N; j > -K; j--) {
    const a = j - 1 + t * K; // umur; j+K pada t=0 == j pada t=1
    if (a < 0 || a > N - 1) continue;
    const s = 0.1 + 0.052 * Math.pow(a, 1.02), rad = 7 * Math.pow(a, 1.18), ang = j * GA + t * TW;
    items.push({j, a, s, rad, ang, o: Math.min(1, a * 1.2, (N - 1 - a) / 3)});
  }
  return (
    <AbsoluteFill style={{background: '#23040b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="p1" gradientUnits="userSpaceOnUse" cx="0" cy="30" r="290"><stop offset="0" stopColor="#3a0210" /><stop offset="0.36" stopColor="#8d0a26" /><stop offset="0.72" stopColor="#cf1f3f" /><stop offset="0.93" stopColor="#ef5165" /><stop offset="1" stopColor="#ff8d92" /></radialGradient>
          <radialGradient id="p2" gradientUnits="userSpaceOnUse" cx="0" cy="30" r="290"><stop offset="0" stopColor="#300110" /><stop offset="0.4" stopColor="#7a0722" /><stop offset="0.76" stopColor="#b9152f" /><stop offset="1" stopColor="#ea5a68" /></radialGradient>
          <radialGradient id="sh" gradientUnits="userSpaceOnUse" cx="0" cy="-70" r="250"><stop offset="0.55" stopColor="#1a0008" stopOpacity="0.8" /><stop offset="1" stopColor="#1a0008" stopOpacity="0" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9c8" stopOpacity="0.3" /><stop offset="0.42" stopColor="#ffd9c8" stopOpacity="0" /><stop offset="0.6" stopColor="#12000a" stopOpacity="0" /><stop offset="1" stopColor="#12000a" stopOpacity="0.75" /></linearGradient>
          <linearGradient id="cs" x1="0" x2="1"><stop offset="0.52" stopColor="#1d020a" stopOpacity="0" /><stop offset="1" stopColor="#1d020a" stopOpacity="0.9" /></linearGradient>
          <radialGradient id="dw" cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.35" stopColor="#ffb3ba" stopOpacity="0.35" /><stop offset="1" stopColor="#5a0014" stopOpacity="0.55" /></radialGradient>
        </defs>
        <g transform={`translate(760 560) rotate(${wave(t, 1) * 1.5})`}>
          {items.map((p) => (
            <g key={p.j} opacity={p.o} transform={`rotate(${p.ang}) translate(0 ${-p.rad}) scale(${p.s * (1.02 + 0.015 * wave(t, 2, p.j * 0.125))} ${p.s})`}>
              <ellipse cx={6} cy={-84} rx={214} ry={196} fill="url(#sh)" />
              <path d={PET} fill={p.j % 2 ? 'url(#p1)' : 'url(#p2)'} />
              {[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M${k * 7} 30C${k * 26} -50 ${k * 38} -120 ${k * 40} -196`} stroke="#4d0418" strokeWidth={2.4} fill="none" opacity={0.28} />)}
              <path d={LIP} fill="#ff9a9c" opacity={0.62} /><path d="M-160 -154C-146 -214 -78 -242 0 -233C78 -242 146 -214 160 -154" stroke="#ffd2cd" strokeWidth={4} fill="none" opacity={0.75} />
              {p.a > 12 && drops.filter((d) => d.n === ((p.j % K) + K) % K).map((d, i) => <g key={i} transform={`translate(${d.x} ${d.y}) scale(${Math.min(1, (p.a - 12) / 4)})`}><circle r={d.r} fill="url(#dw)" /><circle cx={-d.r * 0.3} cy={-d.r * 0.35} r={d.r * 0.2} fill="#fff" /></g>)}
            </g>
          ))}
        </g>
        <rect width={W} height={H} fill="url(#lt)" /><rect width={W} height={H} fill="url(#cs)" />
      </svg>
    </AbsoluteFill>
  );
};
