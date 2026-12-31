import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jejak bintang pendedahan panjang berpusing keliling kutub di atas kubu gurun berlampu. */
const CX = 1220, CY = 400;
const R = mulberry32(77);
const RINGS = Array.from({length: 210}, (_, i) => { const r = 16 + i * 6.7 + R() * 5, m = [6, 5, 4, 6, 8][Math.floor(R() * 5)]; return {r, m, len: 0.35 + R() * 0.5, len2: R() * 0.3, off: R() * 360, w: 0.9 + R() ** 3 * 4.2, c: ['#ffffff', '#cfd8ff', '#ffd9b8', '#b9a4ff', '#f7b7e0', '#9fd4ff'][Math.floor(R() * 6)], o: 0.35 + R() * 0.6}; });
const dune = (y: number, a: number, l: number, p: number) => { let d = `M0 ${H}V${y}`; for (let x = 0; x <= W; x += 30) d += `L${x} ${(y + a * Math.sin(TAU * (x / l + p)) + a * 0.4 * Math.sin(TAU * (x / (l * 0.43) + p * 2))).toFixed(1)}`; return d + `V${H}Z`; };
const Tower: React.FC<{x: number; w: number; h: number; t: number; ph: number}> = ({x, w, h, t, ph}) => (
  <g transform={`translate(${x} 930)`}>
    <path d={`M${-w / 2} 0L${-w * 0.42} ${-h}H${w * 0.42}L${w / 2} 0Z`} fill="url(#wl)" /><path d={`M${-w * 0.48} ${-h}H${w * 0.48}V${-h - 26}H${-w * 0.48}Z`} fill="#4b2c4e" />
    {Array.from({length: 5}, (_, i) => <path key={i} d={`M${-w * 0.48 + i * w * 0.213} ${-h - 26}v-22l${w * 0.054} -12l${w * 0.054} 12v22Z`} fill="#4b2c4e" />)}
    {[0.28, 0.6].map((q, i) => <g key={i}><path d={`M-11 ${-h * q}v-28a11 13 0 0 1 22 0v28Z`} fill="#ffcf7a" opacity={0.85 + 0.15 * wave(t, 3 + i, ph)} /><circle cy={-h * q - 18} r={46} fill="url(#lg)" opacity={0.7 + 0.2 * wave(t, 2, ph + i)} /></g>)}
    <path d={`M${-w * 0.45} ${-h * 0.82}H${w * 0.45}`} stroke="#8a5570" strokeWidth={5} strokeDasharray="10 8" />
  </g>
);

export const M260StarTrailsFort: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#170f35'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0b2b" /><stop offset="0.5" stopColor="#2a1c5a" /><stop offset="0.85" stopColor="#8a4478" /><stop offset="1" stopColor="#e88f72" /></linearGradient>
          <radialGradient id="co"><stop offset="0" stopColor="#a8a2ff" stopOpacity="0.4" /><stop offset="1" stopColor="#a8a2ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5566" /><stop offset="0.4" stopColor="#5b3656" /><stop offset="1" stopColor="#2c1a3c" /></linearGradient>
          <radialGradient id="lg"><stop offset="0" stopColor="#ffbe5c" stopOpacity="0.7" /><stop offset="1" stopColor="#ffbe5c" stopOpacity="0" /></radialGradient>
          <linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7c4468" /><stop offset="1" stopColor="#2e1a40" /></linearGradient>
          <linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2148" /><stop offset="1" stopColor="#110a22" /></linearGradient>
          <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb183" stopOpacity="0" /><stop offset="1" stopColor="#ffb183" stopOpacity="0.4" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={CX} cy={CY} r={760} fill="url(#co)" />
        <g fill="none" strokeLinecap="round">
          {RINGS.map((q, i) => { const s = 1 / q.m, a = q.off + (t * 360) / q.m; return <g key={i} transform={`rotate(${a} ${CX} ${CY})`} stroke={q.c} opacity={q.o * (0.82 + 0.18 * wave(t, 1 + (i % 2), i * 0.13))}><circle cx={CX} cy={CY} r={q.r} strokeWidth={q.w} pathLength={1} strokeDasharray={`${s * q.len} ${s * (1 - q.len)}`} opacity={0.6} /><circle cx={CX} cy={CY} r={q.r} strokeWidth={q.w * 1.5} pathLength={1} strokeDasharray={`${s * q.len * 0.3} ${s * (1 - q.len * 0.3)}`} strokeDashoffset={-s * q.len * 0.7} /></g>; })}
        </g>
        <circle cx={CX} cy={CY} r={5} fill="#fff" /><rect y={600} width={W} height={300} fill="url(#hz)" />
        {/* gunung jauh, kubu, bukit pasir */}
        <path d="M0 860L160 780L300 830L430 760L600 850L760 800L900 850L1100 790L1290 850L1500 770L1640 830L1800 770L1920 820V1000H0Z" fill="#5a3266" opacity={0.75} />
        <g>
          <path d="M900 930V770H1640V930Z" fill="url(#wl)" /><path d={Array.from({length: 22}, (_, i) => `M${904 + i * 34} 770v-20h18v20Z`).join('')} fill="#56324f" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${990 + i * 92} 850v-24a10 12 0 0 1 20 0v24Z`} fill="#ffc56d" opacity={0.6 + 0.3 * wave(t, 2, i * 0.27)} />)}
          <path d="M1218 930V840C1218 800 1262 786 1270 768C1278 786 1322 800 1322 840V930Z" fill="#241433" /><path d="M1236 930V846C1236 816 1264 804 1270 794C1276 804 1304 816 1304 846V930Z" fill="#ffb65a" opacity={0.85} /><circle cx={1270} cy={870} r={150} fill="url(#lg)" />
        </g>
        <Tower x={900} w={130} h={270} t={t} ph={0.1} /><Tower x={1150} w={100} h={210} t={t} ph={0.4} /><Tower x={1390} w={100} h={210} t={t} ph={0.7} /><Tower x={1650} w={140} h={320} t={t} ph={0.9} />
        <path d={dune(905, 16, 1400, 0.35)} fill="url(#d1)" /><path d={dune(975, 24, 1700, 0.8)} fill="url(#d2)" />
        {/* tanglung kecil di laluan pasir */}
        {[[640, 1000, 1.2], [860, 968, 0.9], [1010, 944, 0.7], [1120, 926, 0.55]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-20} r={90} fill="url(#lg)" opacity={0.8 + 0.2 * wave(t, 3, i * 0.3)} /><path d="M-14 0V-32L0 -48L14 -32V0Z" fill="#1c0f28" /><path d="M-9 -4V-30H9V-4Z" fill="#ffd98a" /><circle cy={-54} r={7} fill="none" stroke="#1c0f28" strokeWidth={4} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
