import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Sampul kecil yang manis di atas meja, tetapi bayangnya di dinding ialah buaya menganga. */
const r0 = mulberry32(107);
const DUST = Array.from({length: 60}, () => ({x: 300 + r0() * 1500, y: 120 + r0() * 760, p: r0(), s: 1 + r0() * 2.6}));

export const Y107CrocShadow: React.FC = () => {
  const t = useT();
  const L = wave(t, 1) * 60, open = 13 + 11 * wave(t, 2, -0.1), sc = 1 + 0.035 * wave(t, 1, 0.25);
  const tooth = (n: number, x0: number, x1: number, y: number, up: number) => Array.from({length: n}, (_, i) => { const x = x0 + ((x1 - x0) * i) / (n - 1); return `M${x - 17} ${y}L${x} ${y + up * (38 + (i % 3) * 12)}L${x + 17} ${y}Z`; }).join('');
  return (
    <AbsoluteFill style={{background: '#1b0d08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wl" gradientUnits="userSpaceOnUse" cx={1080 - L} cy={440} r={1150}><stop offset="0" stopColor="#ffc56b" /><stop offset=".35" stopColor="#ee9238" /><stop offset=".7" stopColor="#8d3d17" /><stop offset="1" stopColor="#2a1009" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8562a" /><stop offset=".12" stopColor="#6f3318" /><stop offset="1" stopColor="#1f0d07" /></linearGradient>
          <linearGradient id="en" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff9ea" /><stop offset="1" stopColor="#f2c98c" /></linearGradient>
          <filter id="bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
          <radialGradient id="pool"><stop offset="0" stopColor="#ffd98f" stopOpacity=".8" /><stop offset="1" stopColor="#ffd98f" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 17}, (_, i) => <rect key={i} x={i * 120 - 10} y={0} width={60} height={870} fill="#5a2108" opacity={0.1} />)}
        {Array.from({length: 17 * 7}, (_, i) => <path key={i} transform={`translate(${(i % 17) * 120 + 80} ${Math.floor(i / 17) * 128 + 40})`} d="M0 -16C9 -6 9 6 0 16C-9 6 -9 -6 0 -16Z" fill="#7a3210" opacity={0.17} />)}
        {/* bayang buaya */}
        <g filter="url(#bl)" transform={`translate(${L * 1.1} 0) translate(1330 870) scale(${sc}) translate(-1330 -870)`} fill="#230b06" opacity={0.93}>
          <path d="M1130 900C1120 760 1150 640 1230 560C1330 470 1480 480 1600 560C1720 640 1840 650 1990 600V900Z" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${1360 + i * 84} ${498 + i * 20}L${1398 + i * 84} ${430 + i * 22}L${1440 + i * 84} ${520 + i * 18}Z`} />)}
          <g transform={`rotate(${open} 1330 600)`}>
            <path d="M1370 640C1320 670 1200 668 1100 664C980 660 860 668 780 650C750 640 748 606 776 598C880 590 1100 604 1230 596Z" />
            <path d={tooth(10, 806, 1180, 604, -1)} transform="translate(0 4)" /></g>
          <g transform={`rotate(${-open * 0.35 + 16} 1330 560)`}>
            <path d="M1400 480C1370 420 1300 396 1250 420C1220 440 1180 470 1100 476C980 484 850 470 772 494C738 508 740 554 776 560C900 568 1100 566 1220 590L1420 640Z" />
            <path d={tooth(10, 800, 1180, 556, 1)} /><path d="M770 500C762 470 800 458 826 480Z" /></g>
        </g>
        <ellipse cx={1262 + L * 1.1} cy={486 - open * 1.6} rx={15 + 3 * wave(t, 2)} ry={10} fill="#ffb347" transform={`rotate(18 ${1262 + L} 486)`} />
        {/* meja */}
        <rect y={866} width={W} height={214} fill="url(#tb)" /><rect y={866} width={W} height={5} fill="#ffc27a" opacity={0.8} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${905 + i * 44}C400 ${895 + i * 46} 900 ${920 + i * 42} 1920 ${900 + i * 47}`} stroke="#2e1208" strokeWidth={3} fill="none" opacity={0.5} />)}
        <ellipse cx={700 - L * 0.5} cy={930} rx={620} ry={90} fill="url(#pool)" />
        <path d={`M590 924H880L${1180 + L} 868H${900 + L}Z`} fill="#1a0804" opacity={0.6} />
        {/* sampul */}
        <g transform={`translate(724 ${922 - Math.abs(wave(t, 2)) * 5}) rotate(${wave(t, 2) * 1.6})`}>
          <rect x={-150} y={-204} width={300} height={204} rx={12} fill="url(#en)" /><path d="M-144 -6L-22 -104M144 -6L22 -104" stroke="#d99f57" strokeWidth={4} />
          <path d="M-149 -196L-14 -88Q0 -78 14 -88L149 -196Q146 -204 138 -204H-138Q-146 -204 -149 -196Z" fill="#fffdf4" stroke="#dca55f" strokeWidth={4} />
          <path d="M0 -62C-40 -92 -34 -122 -14 -122C-4 -122 0 -114 0 -108C0 -114 4 -122 14 -122C34 -122 40 -92 0 -62Z" fill="#e8455a" transform="translate(0 6)" />
        </g>
        {/* lilin */}
        <g transform="translate(330 930)"><ellipse cx={0} cy={4} rx={86} ry={17} fill="#120604" opacity={0.6} /><path d="M-70 0H70L56 -18H-56Z" fill="#c98a3c" /><path d="M-70 0H70" stroke="#ffe0a0" strokeWidth={3} /><rect x={-30} y={-190} width={60} height={174} rx={8} fill="#ffe7bd" /><rect x={8} y={-190} width={22} height={174} rx={8} fill="#e8b36c" opacity={0.6} /><path d="M-30 -184C-24 -150 -20 -130 -26 -96C-36 -100 -32 -150 -30 -184Z" fill="#fff6de" /><path d="M0 -190V-212" stroke="#3a1a0c" strokeWidth={5} />
          <circle cy={-250} r={230} fill="url(#pool)" opacity={0.8 + 0.12 * wave(t, 5)} />
          <path d={`M0 -206C-32 -226 -22 -262 ${wave(t, 3) * 9} ${-312 + wave(t, 7) * 7}C22 -266 32 -226 0 -206Z`} fill="#ffb02e" /><path d={`M0 -208C-15 -222 -10 -244 ${wave(t, 3) * 5} ${-268 + wave(t, 7) * 5}C11 -244 15 -222 0 -208Z`} fill="#fffbe0" /></g>
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 34} cy={d.y + wave(t, 1, d.p + 0.27) * 22} r={d.s} fill="#ffe2a8" opacity={0.28 + 0.24 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
