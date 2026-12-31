import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tong kompos berpusing: muka depan lutsinar, sisa dapur dibawa naik oleh sirip kemudian runtuh dan bertukar jadi kompos. */
const CX = 1270, CY = 520, R = 340;
const r = mulberry32(427);
const KIND = ['peel', 'leaf', 'core', 'carrot', 'shell', 'stick', 'soil', 'soil', 'soil'];
const bits = Array.from({length: 170}, (_, i) => ({k: KIND[i % KIND.length], p: ((i * 47) % 170) / 170, d: r(), n: r() > 0.6 ? 3 : 2, s: 0.7 + r() * 0.55, a: r() * 360, j: r()}));
const Bit: React.FC<{k: string; j: number}> = ({k, j}) => {
  switch (k) {
    case 'peel': return <g><path d="M-34 8C-20 -26 24 -28 36 6C18 -8 -16 -8 -34 8Z" fill="#ffd34d" /><path d="M-34 8C-16 -8 18 -8 36 6C20 0 -18 0 -34 8Z" fill="#fff2b8" /><path d="M-6 -16L-2 -30H6L6 -17Z" fill="#a9852f" /></g>;
    case 'leaf': return <g><path d="M-36 0C-18 -26 20 -26 38 0C20 24 -18 24 -36 0Z" fill={j > 0.5 ? '#d9803a' : '#7dbb4a'} /><path d="M-36 0H34M-10 0L4 -13M-10 0L4 13M10 0L20 -9M10 0L20 9" stroke="#fff3d0" strokeOpacity={0.6} strokeWidth={2.4} fill="none" /></g>;
    case 'core': return <g><path d="M-18 -32C-6 -40 10 -38 18 -30C6 -14 6 12 18 30C6 38 -8 38 -18 30C-6 12 -6 -14 -18 -32Z" fill="#fff0c4" /><path d="M-20 -32C-6 -42 10 -40 20 -30C10 -24 -10 -24 -20 -32ZM-20 31C-8 24 8 24 20 31C8 42 -8 42 -20 31Z" fill="#e2493f" /><ellipse cx={-1} cy={2} rx={4} ry={8} fill="#5b2f1a" /><path d="M0 -38L6 -54" stroke="#6b4426" strokeWidth={5} strokeLinecap="round" /></g>;
    case 'carrot': return <g><path d="M-30 -12C-20 -20 30 -8 44 4C24 12 -22 16 -30 10Z" fill="#f58a2e" /><path d="M-28 -4L-54 -18M-28 0L-58 0M-28 4L-52 16" stroke="#5da544" strokeWidth={7} strokeLinecap="round" /><path d="M-12 -12l3 9M6 -9l2 8" stroke="#c9621a" strokeWidth={3} /></g>;
    case 'shell': return <g><path d="M-26 -4L-14 -12L-6 -2L4 -13L14 -3L26 -8C26 18 12 30 0 30C-14 30 -26 16 -26 -4Z" fill="#fbf3e6" /><path d="M-26 -4C-22 14 -8 24 6 28C-14 32 -26 16 -26 -4Z" fill="#dccbb4" /></g>;
    case 'stick': return <path d="M-44 5L40 -7L48 -20M10 -3L22 12" stroke="#8d6240" strokeWidth={8} strokeLinecap="round" fill="none" />;
    default: return <g><path d="M-26 6C-34 -14 -12 -26 4 -22C24 -24 34 -4 26 10C16 24 -16 24 -26 6Z" fill={j > 0.5 ? '#5b3a28' : '#472b1e'} /><circle cx={-6} cy={-8} r={5} fill="#8a5f42" /><circle cx={11} cy={2} r={4} fill="#2c1912" /></g>;
  }
};

export const F427CompostTumbler: React.FC = () => {
  const t = useT(), rot = t * 360;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f5a8" /><stop offset="0.55" stopColor="#c0e070" /><stop offset="1" stopColor="#84b94a" /></linearGradient>
          <radialGradient id="in" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#59686b" /><stop offset="1" stopColor="#222d33" /></radialGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d7f86" /><stop offset="0.5" stopColor="#36454d" /><stop offset="1" stopColor="#1a2429" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.34" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.03" /><stop offset="1" stopColor="#fff" stopOpacity="0.12" /></linearGradient>
          <clipPath id="cp"><circle cx={CX} cy={CY} r={R} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[180, 640, 250], [520, 700, 210], [1720, 640, 260], [900, 720, 180]].map(([x, y, s], i) => <g key={i} opacity={0.4}><circle cx={x + 6 * wave(t, 1, i * 0.2)} cy={y} r={s} fill="#8fc65a" /><circle cx={x + s * 0.7} cy={y + 50} r={s * 0.7} fill="#8fc65a" /></g>)}
        {Array.from({length: 17}, (_, i) => <g key={i}><path d={`M${i * 118 - 20} 860V640L${i * 118 + 22} 604L${i * 118 + 64} 640V860Z`} fill="#f7fbe0" opacity={0.85} /><path d={`M${i * 118 + 48} 860V626L${i * 118 + 64} 640V860Z`} fill="#c3d894" /></g>)}<path d="M0 700H1920V722H0ZM0 790H1920V812H0Z" fill="#e2efb8" />
        <path d="M0 850C500 820 1300 836 1920 850V1080H0Z" fill="#6da53f" /><path d="M0 930C600 900 1200 950 1920 910V1080H0Z" fill="#558c34" />
        {Array.from({length: 90}, (_, i) => { const x = i * 21.6 + 5, y = 880 + ((i * 71) % 190), b = 5 * wave(t, 2, -x / 800 + y / 500); return <path key={i} d={`M${x - 5} ${y}Q${x - 2} ${y - 16} ${x - 8 + b} ${y - 26}M${x} ${y}Q${x} ${y - 20} ${x + b} ${y - 34}M${x + 5} ${y}Q${x + 4} ${y - 14} ${x + 11 + b} ${y - 24}`} stroke={i % 2 ? '#8fc65a' : '#3f7429'} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
        <ellipse cx={CX + 20} cy={1000} rx={470} ry={40} fill="#23410f" opacity={0.5} />
        {/* kaki belakang */}
        <path d={`M${CX + 40} ${CY}L${CX + 270} 990M${CX - 20} ${CY}L${CX - 240} 990`} stroke="#22302f" strokeWidth={30} strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={R + 26} fill="url(#rm)" /><circle cx={CX} cy={CY} r={R} fill="url(#in)" />
        <g clipPath="url(#cp)">
          <g transform={`translate(${CX} ${CY}) rotate(${rot})`}>{Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><path d={`M-10 ${-R}L-7 ${-R + 74}H7L10 ${-R}Z`} fill="#8b9da3" /><path d={`M0 ${-R}L0 ${-R + 74}H7L10 ${-R}Z`} fill="#4b5c63" /></g>)}{Array.from({length: 24}, (_, i) => <circle key={i} cx={Math.cos((i / 24) * TAU) * (R - 20)} cy={Math.sin((i / 24) * TAU) * (R - 20)} r={5} fill="#93a5ab" />)}</g>
          {/* timbunan tetap di bawah kanan */}
          <path d={`M${CX - 330} ${CY + 170}C${CX - 200} ${CY + 176 + 8 * wave(t, 3)} ${CX - 90} ${CY + 130} ${CX + 40} ${CY + 60 + 10 * wave(t, 3, 0.2)}C${CX + 160} ${CY - 10} ${CX + 260} ${CY - 90} ${CX + 340} ${CY - 130}V${CY + 380}H${CX - 340}Z`} fill="#3d261b" />
          {bits.map((b, i) => {
            const p = (t * b.n + b.p) % 1, rad = (R - 34) * (1 - 0.74 * b.d ** 1.5 - 0.03);
            let x: number, y: number, an: number; const A0 = 2.55, A1 = -0.42 - 0.12 * b.j;
            if (p < 0.56) { const q = p / 0.56, a = A0 + (A1 - A0) * q; x = Math.cos(a) * rad; y = Math.sin(a) * rad; an = b.a - q * 170; } else { const q = (p - 0.56) / 0.44, x0 = Math.cos(A1) * rad, y0 = Math.sin(A1) * rad, x1 = Math.cos(A0) * rad, y1 = Math.sin(A0) * rad; x = x0 + (x1 - x0) * q; y = y0 + (y1 - y0) * (0.35 * q + 0.65 * q * q) - Math.sin(Math.PI * q) * (46 + 60 * b.j) + Math.abs(Math.sin(q * 9)) * 8 * q; an = b.a - 170 - q * (190); }
            return <g key={i} transform={`translate(${CX + x} ${CY + y}) rotate(${an}) scale(${b.s * 1.12})`}><Bit k={b.k} j={b.j} /></g>;
          })}
          {Array.from({length: 14}, (_, i) => { const p = (t * 2 + i / 14) % 1; return <circle key={i} cx={CX - 60 + ((i * 67) % 240) + 26 * Math.sin(p * 6 + i)} cy={CY + 20 - p * 300} r={(16 + (i % 4) * 9) * (0.5 + p)} fill="#eaf6d8" opacity={0.14 * Math.sin(Math.PI * p)} />; })}
        </g>
        <circle cx={CX} cy={CY} r={R} fill="url(#gs)" /><path d={`M${CX - 270} ${CY - 120}A${R - 44} ${R - 44} 0 0 1 ${CX - 90} ${CY - 280}`} stroke="#fff" strokeOpacity={0.6} strokeWidth={18} fill="none" strokeLinecap="round" />
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}>{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos((i / 12) * TAU) * (R + 13)} cy={Math.sin((i / 12) * TAU) * (R + 13)} r={7} fill="#a9bbc0" />)}<path d="M-13 0L-9 -250H9L13 0Z" fill="#f28c38" /><path d="M0 0L0 -250H9L13 0Z" fill="#c9621a" /><rect x={-20} y={-300} width={40} height={74} rx={18} fill="#2b373c" /><rect x={-13} y={-294} width={9} height={60} rx={4} fill="#6d7f86" /></g>
        <circle cx={CX} cy={CY} r={36} fill="#2b373c" /><circle cx={CX} cy={CY} r={22} fill="#f28c38" /><circle cx={CX - 5} cy={CY - 6} r={8} fill="#ffc48a" />
        <path d={`M${CX} ${CY + 30}L${CX + 210} 1010M${CX} ${CY + 30}L${CX - 210} 1010`} stroke="#3b4b50" strokeWidth={34} strokeLinecap="round" /><path d={`M${CX - 8} ${CY + 40}L${CX - 214} 1000M${CX - 4} ${CY + 40}L${CX + 202} 1000`} stroke="#7e9197" strokeWidth={7} strokeLinecap="round" /><path d={`M${CX - 172} 926H${CX + 172}`} stroke="#3b4b50" strokeWidth={20} />
        {/* baldi kompos siap */}
        <g transform="translate(770 960)"><ellipse cy={44} rx={120} ry={18} fill="#23410f" opacity={0.45} /><path d="M-88 -60C-60 -118 60 -118 88 -60Z" fill="#4a2d1f" />{[[-40, -84], [6, -98], [46, -80], [-8, -76]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={i % 2 ? '#6d4630' : '#2f1b13'} />)}<path d="M-98 -62H98L76 46H-76Z" fill="#5aa7a0" /><path d="M20 -62H98L76 46H30Z" fill="#3c7f7c" /><path d="M-104 -72H104V-54H-104Z" fill="#7cc4ba" /><g transform={`translate(4 -98) rotate(${4 * wave(t, 2)})`}><path d="M0 4V-52" stroke="#4f8f35" strokeWidth={7} /><path d="M0 -46C-44 -50 -54 -86 -48 -104C-16 -98 0 -78 0 -46ZM0 -50C40 -56 54 -88 48 -108C18 -102 2 -82 0 -50Z" fill="#6fb545" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
