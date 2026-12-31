import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const CX = 1230, B = 830, RX = 250, RYY = 52;
/** Dokumen terkurung dalam sangkar emas di pentas: melompat cuba keluar, sangkar bergoyang, cahaya sorot menyapu. */
export const Y057FileCage: React.FC = () => {
  const t = useT(), h = Math.abs(wave(t, 4)), jump = h * 120, dx = wave(t, 2) * 90, lean = wave(t, 2, 0.12) * 12, sw = wave(t, 4, 0.1) * 1.4;
  const sq = 1 - 0.16 * Math.exp(-((h / 0.2) ** 2));
  const bars = (front: boolean) => Array.from({length: 18}, (_, i) => (i / 18) * TAU + 0.17).filter((a) => (Math.sin(a) > 0) === front).map((a) => { const x = CX + Math.cos(a) * RX, y = B + Math.sin(a) * RYY, ty = 390 + Math.sin(a) * RYY * 0.8, k = 0.5 + 0.5 * Math.cos(a - 0.8); return <g key={a} fill="none" strokeLinecap="round"><path d={`M${x} ${y}V${ty}C${x} ${ty - 150} ${CX + Math.cos(a) * 90} 230 ${CX} 216`} stroke="#4a2c0a" strokeWidth={front ? 17 : 12} /><path d={`M${x} ${y}V${ty}C${x} ${ty - 150} ${CX + Math.cos(a) * 90} 230 ${CX} 216`} stroke={front ? `rgb(${190 + 60 * k},${135 + 65 * k},${40 + 60 * k})` : '#8a5f24'} strokeWidth={front ? 11 : 7} />{front && <path d={`M${x - 2} ${y - 20}V${ty + 10}`} stroke="#fff3c8" strokeWidth={3} opacity={0.4 + 0.5 * k} />}</g>; });
  const ring = (y: number, q: number, w: number, fr: boolean) => <g fill="none"><path d={`M${CX - RX * q} ${y}A${RX * q} ${RYY * q} 0 0 ${fr ? 0 : 1} ${CX + RX * q} ${y}`} stroke="#4a2c0a" strokeWidth={w + 6} /><path d={`M${CX - RX * q} ${y}A${RX * q} ${RYY * q} 0 0 ${fr ? 0 : 1} ${CX + RX * q} ${y}`} stroke={fr ? '#f2c75c' : '#8a5f24'} strokeWidth={w} /></g>;
  return (
    <AbsoluteFill style={{background: '#160a26'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120720" /><stop offset="1" stopColor="#3a1a5c" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b0f52" /><stop offset="0.5" stopColor="#7a2a8f" /><stop offset="1" stopColor="#2a0a3d" /></linearGradient>
          <linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.6" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0.08" /></linearGradient>
          <radialGradient id="pl"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e3170" /><stop offset="1" stopColor="#1c0c2c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80 - 20} -10C${i * 80 - 34 + wave(t, 1, i * 0.08) * 8} 300 ${i * 80 + 10 + wave(t, 1, i * 0.08) * 12} 500 ${i * 80 - 20} 800H${i * 80 + 62}C${i * 80 + 84 + wave(t, 1, i * 0.08) * 12} 500 ${i * 80 + 44} 300 ${i * 80 + 62} -10Z`} fill="url(#cu)" opacity={0.6} />)}
        <path d="M0 780H1920V1080H0Z" fill="url(#st)" /><path d="M0 780H1920" stroke="#b06fc8" strokeWidth={5} opacity={0.6} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${960 + (i - 7) * 130} 780L${960 + (i - 7) * 290} 1080`} stroke="#160a26" strokeWidth={4} opacity={0.6} />)}
        {[[260, -0.1], [1700, 0.2]].map(([x, p], i) => { const e = CX + wave(t, 1, p) * 260 * (i ? 1 : -1); return <path key={i} d={`M${x - 30} -20H${x + 30}L${e + 200} 900A200 34 0 0 1 ${e - 200} 900Z`} fill={i ? '#ff9ad8' : '#8fb0ff'} opacity={0.12} />; })}
        <path d={`M${CX - 80} -20H${CX + 80}L${CX + 440} 890A440 80 0 0 1 ${CX - 440} 890Z`} fill="url(#sp)" opacity={0.62 + 0.04 * wave(t, 3)} /><ellipse cx={CX} cy={880} rx={520} ry={96} fill="url(#pl)" opacity={0.75} />
        <g transform={`rotate(${sw} ${CX} ${B + 50})`}>
          <ellipse cx={CX + 10} cy={B + 66} rx={300} ry={48} fill="#0b0414" opacity={0.6} />
          <path d={`M${CX - 276} ${B}V${B + 34}A276 58 0 0 0 ${CX + 276} ${B + 34}V${B}Z`} fill="#8a5f24" stroke="#4a2c0a" strokeWidth={5} /><ellipse cx={CX} cy={B} rx={276} ry={58} fill="#d9a441" stroke="#4a2c0a" strokeWidth={5} /><ellipse cx={CX} cy={B} rx={240} ry={46} fill="#6b4413" />
          {ring(600, 1, 9, false)}{ring(390, 1, 9, false)}{bars(false)}
          {/* dokumen */}
          <ellipse cx={CX + dx} cy={B + 4} rx={90 - jump * 0.25} ry={16} fill="#1c0c05" opacity={0.6} />
          <g transform={`translate(${CX + dx} ${B - 2 - jump}) rotate(${lean}) scale(${2 - sq} ${sq})`} strokeLinejoin="round"><path d="M-92 -250H46L92 -204V-20Q92 0 72 0H-72Q-92 0 -92 -20Z" fill="#fff" stroke="#3a2a6b" strokeWidth={9} /><path d="M46 -250L92 -204H60Q46 -204 46 -218Z" fill="#b9c6ff" stroke="#3a2a6b" strokeWidth={9} /><rect x={-60} y={-206} width={76} height={15} rx={7} fill="#6f8cff" />{[-168, -138, -108].map((y, i) => <rect key={y} x={-60} y={y} width={[120, 120, 84][i]} height={12} rx={6} fill="#cdd6ff" />)}<g transform="translate(0 -50)"><path d="M-14 -8V-20a14 14 0 0 1 28 0V-8" fill="none" stroke="#ff5a78" strokeWidth={8} /><rect x={-24} y={-10} width={48} height={36} rx={8} fill="#ff5a78" /></g><path d="M-80 -20Q-40 -10 0 -12" stroke="#e3e8ff" strokeWidth={6} fill="none" /></g>
          {bars(true)}{ring(600, 1, 12, true)}{ring(390, 1, 12, true)}
          <circle cx={CX} cy={206} r={26} fill="#f2c75c" stroke="#4a2c0a" strokeWidth={5} /><circle cx={CX} cy={152} r={34} fill="none" stroke="#4a2c0a" strokeWidth={19} /><circle cx={CX} cy={152} r={34} fill="none" stroke="#f2c75c" strokeWidth={12} />
          {/* pintu + mangga */}
          <path d={`M${CX - 74} ${B + 48}V560Q${CX} 500 ${CX + 74} 560V${B + 48}`} fill="none" stroke="#4a2c0a" strokeWidth={22} /><path d={`M${CX - 74} ${B + 48}V560Q${CX} 500 ${CX + 74} 560V${B + 48}`} fill="none" stroke="#ffe08a" strokeWidth={14} />
          <g transform={`translate(${CX + 74} 690) rotate(${wave(t, 4, 0.25) * 10})`}><path d="M-17 20V0a17 17 0 0 1 34 0V20" fill="none" stroke="#dfe6f2" strokeWidth={11} /><rect x={-34} y={16} width={68} height={58} rx={13} fill="#ff5a78" stroke="#5e0d28" strokeWidth={5} /><circle cy={40} r={8} fill="#5e0d28" /><rect x={-3.5} y={42} width={7} height={18} fill="#5e0d28" /></g>
        </g>
        {Array.from({length: 40}, (_, i) => { const u = (i * 0.0621 + t) % 1; return <circle key={i} cx={CX - 380 + ((i * 137) % 760) + wave(t, 1, i * 0.3) * 20} cy={880 - u * 860} r={2 + (i % 3)} fill="#ffeec0" opacity={0.7 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
