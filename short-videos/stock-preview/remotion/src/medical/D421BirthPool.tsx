import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bilik bersalin air: kolam bulat bercahaya, riak dan wap, lilin LED berkelip, bola bersalin. Ruang teks dinding kiri. */
const CX = 1160, CY = 700;
const Candle: React.FC<{x: number; y: number; h: number; t: number; p: number}> = ({x, y, h, t, p}) => { const f = 1 + 0.1 * wave(t, 7, p) + 0.07 * wave(t, 11, p * 2); return <g transform={`translate(${x} ${y})`}><circle cy={-h - 24} r={150 * f} fill="url(#cg)" /><ellipse cy={4} rx={50} ry={11} fill="#1c3f58" opacity={0.4} /><path d={`M-34 0V${-h}H34V0A34 9 0 0 1 -34 0Z`} fill="url(#cw)" /><ellipse cy={-h} rx={34} ry={9} fill="#fff3d2" /><path d={`M0 ${-h}V${-h - 10}`} stroke="#5a4030" strokeWidth={4} /><path transform={`translate(0 ${-h - 8}) scale(${0.9 + (f - 1) * 0.6} ${f})`} d="M0 0C-16 -8 -12 -28 0 -50C12 -28 16 -8 0 0Z" fill="#ffb03a" /><path transform={`translate(0 ${-h - 8}) scale(0.5 ${f * 0.6})`} d="M0 0C-16 -8 -12 -28 0 -50C12 -28 16 -8 0 0Z" fill="#fffbe0" /></g>; };
export const D421BirthPool: React.FC = () => {
  const t = useT(), bx = wave(t, 1) * 14;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6a86" /><stop offset="0.55" stopColor="#1f4e6c" /><stop offset="1" stopColor="#163a56" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6248" /><stop offset="1" stopColor="#4a3230" /></linearGradient>
        <radialGradient id="cg"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient><linearGradient id="cw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4dc" /><stop offset="1" stopColor="#d9a970" /></linearGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfe6ee" /><stop offset="0.28" stopColor="#fff" /><stop offset="0.7" stopColor="#a7c9d8" /><stop offset="1" stopColor="#5e8ea6" /></linearGradient><radialGradient id="wt" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#c8fbf4" /><stop offset="0.45" stopColor="#5fd0d6" /><stop offset="1" stopColor="#1f86a4" /></radialGradient>
        <radialGradient id="bl" cx="0.34" cy="0.28" r="0.85"><stop offset="0" stopColor="#ffd9e0" /><stop offset="0.4" stopColor="#f28fa6" /><stop offset="1" stopColor="#a8456a" /></radialGradient><radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#d5dfe6" /></linearGradient><clipPath id="wc"><ellipse cx={CX} cy={CY - 22} rx={440} ry={132} /></clipPath><clipPath id="wn"><rect x={1500} y={110} width={300} height={360} rx={150} /></clipPath>
      </defs>
      <rect width={W} height={800} fill="url(#wl)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V760`} stroke="#fff" strokeWidth={2} opacity={0.05} />)}
      <rect y={740} width={W} height={340} fill="url(#fl)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${i * 300 - 560} 1080L${i * 190 + 10} 740`} stroke="#3a2524" strokeWidth={3} opacity={0.5} />)}<rect y={728} width={W} height={14} fill="#d8c3a5" />
      {/* tingkap bulan */}
      <g clipPath="url(#wn)"><rect x={1500} y={110} width={300} height={360} fill="#0f2c4c" /><circle cx={1690} cy={210} r={42} fill="#fff1c9" />{Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 5); return <circle key={i} cx={1500 + r() * 300} cy={110 + r() * 300} r={1 + r() * 2.2} fill="#fff" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), r())} />; })}<path d="M1480 470C1560 390 1640 400 1700 430C1760 400 1800 400 1840 440V490H1480Z" fill="#1d4a5c" /></g><rect x={1500} y={110} width={300} height={360} rx={150} fill="none" stroke="#e7d3b4" strokeWidth={16} /><path d="M1650 110V470" stroke="#e7d3b4" strokeWidth={9} />
      {/* langsir */}
      {[0, 1].map((k) => <g key={k}>{[0, 1, 2, 3, 4].map((i) => { const x = (k ? 1800 : 1400) + i * 24, s = wave(t, 1, i * 0.12 + k * 0.4) * 9; return <path key={i} d={`M${x} 70H${x + 26}C${x + 30 + s * 0.4} 300 ${x + 20 + s} 480 ${x + 30 + s} 640H${x - 4 + s}C${x - 6 + s} 480 ${x - 2 + s * 0.4} 300 ${x} 70Z`} fill={i % 2 ? '#e8d5c4' : '#f8eadb'} opacity={0.94} />; })}</g>)}<path d="M1370 70H1940" stroke="#d8b98c" strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={CX} cy={960} rx={640} ry={80} fill="#22161c" opacity={0.5} /><ellipse cx={CX} cy={690} rx={760} ry={330} fill="url(#cg)" opacity={0.4} />
      <Candle x={690} y={800} h={90} t={t} p={0} /><Candle x={1690} y={800} h={120} t={t} p={0.5} /><Candle x={1772} y={820} h={74} t={t} p={0.8} />
      {/* kolam */}
      <path d={`M${CX - 490} ${CY - 20}C${CX - 490} ${CY + 180} ${CX - 420} ${CY + 280} ${CX} ${CY + 284}C${CX + 420} ${CY + 280} ${CX + 490} ${CY + 180} ${CX + 490} ${CY - 20}Z`} fill="url(#tb)" /><path d={`M${CX - 474} ${CY + 80}C${CX - 300} ${CY + 210} ${CX + 300} ${CY + 210} ${CX + 474} ${CY + 80}`} stroke="#7fb0c4" strokeWidth={7} fill="none" opacity={0.6} />
      <ellipse cx={CX} cy={CY - 20} rx={490} ry={156} fill="#fff" /><ellipse cx={CX} cy={CY - 14} rx={462} ry={140} fill="#8fb9cb" /><g clipPath="url(#wc)"><ellipse cx={CX} cy={CY - 22} rx={450} ry={140} fill="url(#wt)" />
        {Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1; return <ellipse key={i} cx={CX - 60} cy={CY - 30} rx={30 + u * 480} ry={9 + u * 150} fill="none" stroke="#eafffb" strokeWidth={5} opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        {Array.from({length: 26}, (_, i) => { const r = mulberry32(i + 60), a = r() * TAU, q = Math.sqrt(r()); return <ellipse key={i} cx={CX + Math.cos(a) * q * 400 + wave(t, 1, r()) * 22} cy={CY - 22 + Math.sin(a) * q * 116} rx={24 + r() * 40} ry={4} fill="#fff6d6" opacity={0.4 + 0.35 * wave(t, 2, r())} />; })}</g>
      {[[-230, -6, 0], [120, 40, 0.3], [260, -40, 0.6], [-60, 66, 0.8]].map(([x, y, p], i) => <g key={i} transform={`translate(${CX + x + wave(t, 1, p) * 26} ${CY + y - 20 + wave(t, 2, p) * 4}) rotate(${wave(t, 1, p) * 20}) scale(0.9 0.5)`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-24 -12 -22 -44 0 -54C22 -44 24 -12 0 0Z" fill={i % 2 ? '#fff' : '#ffc2cf'} stroke="#e78ea4" strokeWidth={2} />)}<circle r={9} fill="#ffd166" /></g>)}
      {/* tuala di tepi */}
      <path d={`M${CX + 200} ${CY + 104}C${CX + 260} ${CY + 96} ${CX + 330} ${CY + 80} ${CX + 380} ${CY + 60}L${CX + 372} ${CY + 236}C${CX + 320} ${CY + 256} ${CX + 260} ${CY + 270} ${CX + 206} ${CY + 274}Z`} fill="url(#tw)" /><path d={`M${CX + 206} ${CY + 222}C${CX + 260} ${CY + 218} ${CX + 320} ${CY + 204} ${CX + 373} ${CY + 186}`} stroke="#f28fa6" strokeWidth={13} fill="none" />
      {/* bola bersalin */}
      <g transform={`translate(${440 + bx} 850)`}><ellipse cy={146} rx={150} ry={20} fill="#22161c" opacity={0.5} /><circle r={150} fill="url(#bl)" /><g transform={`rotate(${bx * 0.38})`} fill="none" stroke="#fff" opacity={0.22} strokeWidth={5}><ellipse rx={150} ry={42} /><ellipse cy={-50} rx={138} ry={36} /><ellipse cy={52} rx={138} ry={36} /><ellipse cy={-96} rx={112} ry={26} /><ellipse cy={98} rx={112} ry={26} /></g><ellipse cx={-54} cy={-76} rx={38} ry={22} fill="#fff" opacity={0.55} transform="rotate(-34 -54 -76)" /></g>
      {Array.from({length: 9}, (_, i) => { const u = (t + i / 9) % 1, r = mulberry32(i + 8), x = CX - 300 + r() * 600; return <ellipse key={i} cx={x + wave(t, 1, r()) * 60} cy={CY - 60 - u * 430} rx={110 + u * 130} ry={60 + u * 90} fill="url(#st)" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
