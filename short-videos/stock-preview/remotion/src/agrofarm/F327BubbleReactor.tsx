import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: susunan tiub fotobioreaktor mikroalga, buih berganda naik dan kultur berdenyut cahaya pada malam. */
const TX = [900, 1080, 1260, 1440, 1620], r = mulberry32(88);
const BUB = TX.map(() => Array.from({length: 26}, () => ({ph: r(), k: 2 + Math.floor(r() * 3), x: (r() - 0.5) * 76, s: 4 + r() * 13, w: r()})));
const CELL = TX.map(() => Array.from({length: 34}, () => ({x: (r() - 0.5) * 96, y: r(), s: 2 + r() * 4, ph: r()})));
export const F327BubbleReactor: React.FC = () => {
  const t = useT();
  const T0 = 170, T1 = 890, HH = T1 - T0;
  const loop = `M900 890V950H1080V890M1080 170V110H1260V170M1260 890V950H1440V890M1440 170V110H1620V170`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#070818'}}>
      <defs>
        <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="1260" cy="560" r="1200"><stop offset="0" stopColor="#103a3a" /><stop offset="0.4" stopColor="#15143a" /><stop offset="1" stopColor="#060614" /></radialGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1540" /><stop offset="1" stopColor="#080818" /></linearGradient>
        <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f7a2c" stopOpacity="0.85" /><stop offset="0.35" stopColor="#8dff3a" stopOpacity="0.9" /><stop offset="0.65" stopColor="#4fe03a" stopOpacity="0.85" /><stop offset="1" stopColor="#0c4a2a" stopOpacity="0.9" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#9dff4a" stopOpacity="0.55" /><stop offset="0.5" stopColor="#5dff6a" stopOpacity="0.16" /><stop offset="1" stopColor="#5dff6a" stopOpacity="0" /></radialGradient>
        <radialGradient id="vi"><stop offset="0" stopColor="#b04aff" stopOpacity="0.5" /><stop offset="1" stopColor="#b04aff" stopOpacity="0" /></radialGradient>
        <linearGradient id="pu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4ffb0" stopOpacity="0" /><stop offset="0.5" stopColor="#f4ffb0" stopOpacity="0.75" /><stop offset="1" stopColor="#f4ffb0" stopOpacity="0" /></linearGradient>
        {TX.map((x, i) => <clipPath key={i} id={`t${i}`}><rect x={x - 54} y={T0} width={108} height={HH} rx={26} /></clipPath>)}
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <ellipse cx={330} cy={260} rx={620} ry={420} fill="url(#vi)" opacity={0.55 + 0.12 * wave(t, 1)} />
      {/* dinding heksagon halus */}
      {Array.from({length: 60}, (_, i) => { const c = i % 10, q = Math.floor(i / 10), x = c * 210 + (q % 2) * 105, y = q * 182, o = 0.05 + 0.1 * Math.max(0, wave(t, 1, i * 0.137)); return <path key={i} d={`M${x} ${y - 112}L${x + 97} ${y - 56}V${y + 56}L${x} ${y + 112}L${x - 97} ${y + 56}V${y - 56}Z`} fill="none" stroke="#7a5cff" strokeWidth={3} opacity={o} />; })}
      <path d="M0 960H1920V1080H0Z" fill="url(#fl)" /><path d="M0 960H1920" stroke="#7a5cff" strokeWidth={3} opacity={0.6} />
      {TX.map((x, i) => <g key={i}><ellipse cx={x} cy={540} rx={210} ry={620} fill="url(#gl)" opacity={0.55 + 0.35 * wave(t, 2, -i * 0.14)} /><rect x={x - 50} y={968} width={100} height={112} fill="#7dff4a" opacity={0.13 + 0.06 * wave(t, 2, -i * 0.14)} /></g>)}
      {/* paip sambung */}
      <path d="M560 950H846V890" stroke="#0b2b2c" strokeWidth={0} /><path d={`M640 60V110H900V170${loop}M1620 890V950H1960`} stroke="#0d1c30" strokeWidth={48} fill="none" strokeLinejoin="round" /><path d={`M640 60V110H900V170${loop}M1620 890V950H1960`} stroke="#27e0d0" strokeWidth={40} fill="none" strokeLinejoin="round" opacity={0.25} /><path d={`M640 60V110H900V170${loop}M1620 890V950H1960`} stroke="#5ff5e6" strokeWidth={4} fill="none" strokeLinejoin="round" />
      <path d={`M640 60V110H900V170${loop}M1620 890V950H1960`} stroke="#baff6a" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="26 44" strokeDashoffset={-((t * 12) % 1) * 70} opacity={0.9} />
      {TX.map((x, i) => (
        <g key={i}>
          <rect x={x - 62} y={T0 - 8} width={124} height={HH + 16} rx={32} fill="#0a1626" />
          <g clipPath={`url(#t${i})`}>
            <rect x={x - 54} y={T0} width={108} height={HH} fill="url(#cu)" />
            <rect x={x - 54} y={T0 - 340 + ((t * 2 + i * 0.36) % 1) * (HH + 340)} width={108} height={340} fill="url(#pu)" />
            {CELL[i].map((c, k) => <circle key={k} cx={x + c.x * 0.9 + wave(t, 2, c.ph) * 9} cy={T0 + c.y * HH + wave(t, 1, c.ph * 2) * 26} r={c.s} fill={k % 3 ? '#0e5a2a' : '#e8ff9a'} opacity={0.65} />)}
            {BUB[i].map((b, k) => { const u = (t * b.k + b.ph) % 1, y = T1 + 20 - u * (HH + 20), R = b.s * (0.7 + 0.5 * u); return <g key={k}><circle cx={x + b.x * (0.4 + 0.6 * u) + Math.sin(TAU * (u * 3 + b.w)) * 8} cy={y} r={R} fill="#eaffd0" fillOpacity={0.22} stroke="#f4ffe0" strokeWidth={2.6} /><circle cx={x + b.x * (0.4 + 0.6 * u) + Math.sin(TAU * (u * 3 + b.w)) * 8 - R * 0.35} cy={y - R * 0.35} r={R * 0.24} fill="#fff" /></g>; })}
            <rect x={x - 54} y={T0} width={108} height={30 + wave(t, 4, i * 0.2) * 5} fill="#e9ffb8" opacity={0.5} />
          </g>
          <rect x={x - 54} y={T0} width={108} height={HH} rx={26} fill="none" stroke="#c8ff7a" strokeWidth={5} /><path d={`M${x - 36} ${T0 + 40}V${T1 - 60}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.65} /><path d={`M${x + 40} ${T0 + 60}V${T0 + 260}`} stroke="#d06bff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          {[T0 - 16, T1 - 14].map((y) => <g key={y}><rect x={x - 70} y={y} width={140} height={32} rx={12} fill="#1a1440" stroke="#b04aff" strokeWidth={5} /><path d={`M${x - 50} ${y + 11}H${x + 20}`} stroke="#e2b0ff" strokeWidth={4} strokeLinecap="round" /></g>)}
        </g>
      ))}
      {/* lampu tiub ungu */}
      {[990, 1170, 1350, 1530].map((x, i) => <g key={x}><rect x={x - 5} y={250} width={10} height={560} rx={5} fill="#e2a6ff" opacity={0.75 + 0.25 * wave(t, 2, i * 0.25)} /><rect x={x - 17} y={250} width={34} height={560} rx={17} fill="#b04aff" opacity={0.2 + 0.08 * wave(t, 2, i * 0.25)} /></g>)}
      {Array.from({length: 26}, (_, i) => { const u = (t + i * 0.618) % 1; return <circle key={i} cx={60 + (i * 97) % 760 + wave(t, 1, i * 0.2) * 20} cy={1000 - u * 960} r={2 + (i % 4)} fill={i % 2 ? '#9dff4a' : '#c98bff'} opacity={0.6 * Math.sin(Math.PI * u)} />; })}
    </svg>
  );
};
void H;
