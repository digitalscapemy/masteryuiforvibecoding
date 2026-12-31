import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(28), CX = 1160, CY = 560;
const blob = (q: number, k: number, sd: number) => 'M' + Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU, w = q * (1 + k * (0.05 * Math.sin(5 * a + sd) + 0.04 * Math.sin(8 * a + sd * 2) + 0.025 * Math.sin(13 * a + sd * 3))); return `${(CX + Math.cos(a) * w).toFixed(1)} ${(CY + Math.sin(a) * w).toFixed(1)}`; }).join('L') + 'Z';
const GRN = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, l: 200 + r() * 600, c: r() > 0.5 ? '#3f2616' : '#a9744a', w: 1.5 + r() * 4}));
/** Mohor lilin lubang kunci pada sampul: cap loyang turun menekan lilin merah, naik, kilau bergerak, lilin baharu mengembang. */
export const Y044WaxSeal: React.FC = () => {
  const t = useT(), u = (t + 0.62) % 1;
  const melt = ss(0.0, 0.2, u), dn = ss(0.22, 0.36, u) - ss(0.44, 0.58, u), st = u > 0.36 && u < 0.965 ? 1 : 0, fade = 1 - ss(0.94, 0.995, u), q = (st ? 172 : 150 * melt + 0.01), hot = u < 0.36 ? 1 : 1 - ss(0.4, 0.7, u), lift = 1 - dn;
  const rw = (x: number, y: number) => `${x} ${y}`;
  return (
    <AbsoluteFill style={{background: '#6b4429'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8f5f3c" /><stop offset="1" stopColor="#4a2c18" /></linearGradient>
          <linearGradient id="en" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff8e4" /><stop offset="1" stopColor="#ead7ae" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf0d4" /><stop offset="1" stopColor="#efdcb2" /></linearGradient>
          <radialGradient id="wx" gradientUnits="userSpaceOnUse" cx={CX - 60} cy={CY - 70} r={300}><stop offset="0" stopColor="#ff6a58" /><stop offset="0.4" stopColor="#c81e2a" /><stop offset="1" stopColor="#6e0914" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#d6a040" /><stop offset="1" stopColor="#7a5014" /></linearGradient>
          <radialGradient id="wd" cx="0.36" cy="0.32" r="0.8"><stop offset="0" stopColor="#b8703f" /><stop offset="0.6" stopColor="#6e3517" /><stop offset="1" stopColor="#351505" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.5" stopColor="#1e0d04" stopOpacity="0.55" /><stop offset="1" stopColor="#1e0d04" stopOpacity="0" /></radialGradient>
          <radialGradient id="lg" cx="0.25" cy="0.15" r="1"><stop offset="0" stopColor="#fff2cc" stopOpacity="0.36" /><stop offset="1" stopColor="#1e0d04" stopOpacity="0.36" /></radialGradient>
          <linearGradient id="gs" gradientUnits="userSpaceOnUse" x1={CX - 400 + 800 * t} x2={CX - 280 + 800 * t} y1={CY} y2={CY + 60}><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.4" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {GRN.map((g, i) => <path key={i} d={`M${g.x - g.l / 2} ${g.y}q${g.l / 2} ${(i % 5) * 5 - 10} ${g.l} 0`} stroke={g.c} strokeWidth={g.w} fill="none" opacity={0.22} />)}{[360, 720].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#24120a" strokeWidth={7} opacity={0.6} />)}
        {/* sampul */}
        <g transform={`rotate(-5 ${CX} ${CY})`}><rect x={560} y={190} width={1240} height={760} rx={14} fill="#1e0d04" opacity={0.42} transform="translate(20 26)" /><rect x={560} y={190} width={1240} height={760} rx={14} fill="url(#en)" /><path d={`M560 940L${rw(1060, 520)}H1290L1800 940`} fill="none" stroke="#cbb27e" strokeWidth={5} /><path d="M566 196L1120 640Q1180 684 1240 640L1794 196Z" fill="#a9874e" opacity={0.4} transform="translate(0 14)" /><path d="M566 194L1120 632Q1180 676 1240 632L1794 194Z" fill="url(#fl)" stroke="#d9c18c" strokeWidth={3} strokeLinejoin="round" /><path d="M600 210L1130 624Q1180 660 1230 624L1760 210" fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} /></g>
        {/* ranting lavender dan tali */}
        <g transform="translate(300 860) rotate(-52)">{[-16, 0, 16].map((d, k) => <g key={k} transform={`rotate(${d + wave(t, 1, k * 0.2) * 1.5})`}><path d="M0 0C120 8 260 -6 460 0" stroke="#6f7f4a" strokeWidth={6} fill="none" />{Array.from({length: 11}, (_, i) => <g key={i}><ellipse cx={250 + i * 22} cy={-12} rx={14} ry={9} fill={i % 2 ? '#8f76b8' : '#a893cf'} transform={`rotate(-30 ${250 + i * 22} -12)`} /><ellipse cx={258 + i * 22} cy={12} rx={14} ry={9} fill={i % 2 ? '#a893cf' : '#7a62a6'} transform={`rotate(30 ${258 + i * 22} 12)`} /></g>)}</g>)}<rect x={50} y={-26} width={16} height={52} rx={6} fill="#e3c78f" /></g>
        {/* kayu lilin merah */}
        <g transform="translate(250 240) rotate(24)"><rect x={-150} y={-20} width={330} height={52} rx={10} fill="#1e0d04" opacity={0.4} transform="translate(10 14)" /><rect x={-150} y={-26} width={330} height={52} rx={10} fill="#a5141f" /><rect x={-150} y={-22} width={330} height={13} rx={6} fill="#ff7d6c" opacity={0.7} /><path d="M180 -26C204 -20 206 20 180 26Z" fill="#5e0610" /></g>
        {/* lilin */}
        <g opacity={fade}>
          {q > 1 && <><path d={blob(q * 1.02, 1, 1.3)} fill="#3a0308" opacity={0.45} transform="translate(9 12)" /><path d={blob(q, 1, 1.3)} fill="url(#wx)" /></>}
          {st === 1 && <><circle cx={CX} cy={CY} r={128} fill="#8a0c18" /><circle cx={CX} cy={CY} r={128} fill="none" stroke="#ff7d6c" strokeWidth={5} opacity={0.55} /><circle cx={CX + 3} cy={CY + 4} r={121} fill="#b51a26" />{Array.from({length: 28}, (_, i) => { const a = (i / 28) * TAU; return <g key={i}><circle cx={CX + Math.cos(a) * 104 + 2} cy={CY + Math.sin(a) * 104 + 3} r={6} fill="#5e0610" /><circle cx={CX + Math.cos(a) * 104} cy={CY + Math.sin(a) * 104} r={5.5} fill="#e8424a" /></g>; })}
            <g transform={`translate(${CX} ${CY})`}><path d="M-14 6L-26 62H26L14 6A32 32 0 1 0 -14 6Z" fill="#ff8a78" transform="translate(-3 -4)" opacity={0.7} /><path d="M-14 6L-26 62H26L14 6A32 32 0 1 0 -14 6Z" fill="#5e0610" /></g><path d={blob(q, 1, 1.3)} fill="url(#gs)" /></>}
          {q > 40 && <><path d={`M${CX - q * 0.72} ${CY - q * 0.36}A${q * 0.84} ${q * 0.84} 0 0 1 ${CX - q * 0.1} ${CY - q * 0.82}`} stroke="#ffd0c6" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.6 + 0.35 * hot} />{hot > 0.02 && !st && <ellipse cx={CX - q * 0.2} cy={CY - q * 0.24} rx={q * 0.4} ry={q * 0.22} fill="#fff" opacity={0.28} transform={`rotate(-28 ${CX} ${CY})`} />}</>}
        </g>
        {/* cap */}
        <g transform={`translate(${CX + 470 * lift ** 1.4} ${CY - 330 * lift})`}><ellipse cx={26 + 60 * lift} cy={34 + 120 * lift} rx={190 + 30 * lift} ry={184 + 20 * lift} fill="url(#sh)" opacity={0.95 - 0.4 * lift} /><g transform={`scale(${1 + 0.16 * lift})`}><circle r={150} fill="url(#br)" /><circle r={150} fill="none" stroke="#5e3b0c" strokeWidth={4} /><circle r={134} fill="none" stroke="#fff6d5" strokeWidth={4} opacity={0.7} /><circle r={112} fill="#5e3b0c" opacity={0.4} cx={6} cy={8} /><circle r={108} fill="url(#wd)" />{[84, 60, 36].map((k) => <circle key={k} r={k} fill="none" stroke="#2b1004" strokeWidth={3} opacity={0.35} />)}<ellipse cx={-34} cy={-42} rx={34} ry={20} fill="#fff" opacity={0.36} transform="rotate(-38 -34 -42)" /></g></g>
        {dn > 0.97 && Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU; return <circle key={i} cx={CX + Math.cos(a) * 176} cy={CY + Math.sin(a) * 176} r={9} fill="#c81e2a" />; })}
        <rect width={W} height={H} fill="url(#lg)" />
      </svg>
    </AbsoluteFill>
  );
};
