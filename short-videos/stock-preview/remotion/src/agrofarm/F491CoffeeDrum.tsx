import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas: dram pemanggang berputar, biji kopi dibawa naik oleh sirip lalu jatuh, api gas di bawah. */
const CX = 690, CY = 500, R = 318, K = 3, VN = 6; // K pusingan setiap loop
type B = {p: number; r: number; k: number; s: number; a: number; c: string; rel: number};
const BEANS: B[] = (() => { const r = mulberry32(91); return Array.from({length: 210}, () => ({p: r(), r: R - 26 - r() ** 1.6 * 120, k: 5 + Math.floor(r() * 3), s: 0.85 + r() * 0.4, a: r() * 360, c: ['#5b3019', '#6e3d20', '#4a2613', '#7f4a28', '#8d5a32'][Math.floor(r() * 5)], rel: 0.4 + r() * 0.22})); })();
const G = 2150;
const pos = (b: B, t: number) => { // naik dinding dari bawah (sudut 0) ke titik lepas, kemudian balistik kembali ke bawah
  const u = (t * b.k + b.p) % 1, th = b.rel * TAU, v = th * b.r / 0.62 * 0.5; // sudut diukur dari bawah, arah putaran dram
  if (u < 0.62) { const q = u / 0.62, a = -0.42 + (th + 0.42) * q; return {x: CX - Math.sin(a) * b.r, y: CY + Math.cos(a) * b.r, a: b.a + (a * 360) / TAU, f: 0}; }
  const s = (u - 0.62) / 0.38, x0 = CX - Math.sin(th) * b.r, y0 = CY + Math.cos(th) * b.r, x1 = CX + Math.sin(0.42) * b.r, y1 = CY + Math.cos(0.42) * b.r, h = 60 + (b.rel - 0.4) * 340; void v; void G;
  return {x: x0 + (x1 - x0) * s, y: y0 + (y1 - y0) * s * s - h * 4 * s * (1 - s) * 0.42, a: b.a + (th * 360) / TAU + s * 420, f: 1};
};
const Bean: React.FC<{b: B; t: number}> = ({b, t}) => { const p = pos(b, t); return <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.a.toFixed(1)}) scale(${b.s})`}><ellipse rx={17} ry={11.5} fill={b.c} /><path d="M-15 0C-6 -5 5 5 15 0" stroke="#20100a" strokeWidth={3} fill="none" /><path d="M-10 -6C-4 -9 4 -9 9 -6" stroke="#d49a63" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.75} /></g>; };
const fl = (x: number, w: number, h: number, t: number, p: number, k: number) => { const a = wave(t, k, p), b = wave(t, k + 5, p * 2.1), hh = h * (1 + 0.16 * a + 0.08 * b), Y = 962; return `M${x - w} ${Y}C${x - w} ${Y - hh * 0.5} ${x - w * 0.3 + w * 0.3 * b} ${Y - hh * 0.6} ${x + w * 0.3 * a} ${Y - hh}C${x + w * 0.4 + w * 0.3 * b} ${Y - hh * 0.6} ${x + w} ${Y - hh * 0.5} ${x + w} ${Y}Z`; };

export const F491CoffeeDrum: React.FC = () => {
  const t = useT(), rot = -t * 360 * K * -1;
  return (
    <AbsoluteFill style={{background: '#1b1512'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.36" cy="0.5" r="0.85"><stop offset="0" stopColor="#6b3b22" /><stop offset="0.45" stopColor="#33201a" /><stop offset="1" stopColor="#120d0c" /></radialGradient>
          <radialGradient id="in" cx="0.5" cy="0.72" r="0.75"><stop offset="0" stopColor="#a3562a" /><stop offset="0.5" stopColor="#4d2716" /><stop offset="1" stopColor="#1d100b" /></radialGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9b0" /><stop offset="0.35" stopColor="#d98652" /><stop offset="0.7" stopColor="#8a4423" /><stop offset="1" stopColor="#e09a68" /></linearGradient>
          <linearGradient id="ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4c4a50" /><stop offset="0.5" stopColor="#2a282d" /><stop offset="1" stopColor="#141316" /></linearGradient>
          <linearGradient id="st"><stop offset="0" stopColor="#8f979d" /><stop offset="0.35" stopColor="#f7fafb" /><stop offset="1" stopColor="#5f676e" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.65" /><stop offset="1" stopColor="#ff7a1c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M1130 ${120 * i + 40}H1920`} stroke="#000" strokeWidth={5} opacity={0.22} />)}{Array.from({length: 40}, (_, i) => <path key={i} d={`M${1130 + ((i % 8) * 110) + (Math.floor(i / 8) % 2) * 55} ${40 + Math.floor(i / 8) * 240}v120`} stroke="#000" strokeWidth={5} opacity={0.22} />)}
        {/* corong + cerobong */}
        <path d="M400 -20H620L560 130H460Z" fill="url(#cu)" /><path d="M420 -20L470 110" stroke="#fff0dc" strokeWidth={9} opacity={0.5} strokeLinecap="round" /><path d="M850 -20H960V170H850Z" fill="url(#st)" /><rect x={836} y={70} width={138} height={22} rx={6} fill="url(#cu)" />
        {/* badan */}
        <path d={`M250 1020V520C250 270 440 90 690 90C940 90 1130 270 1130 520V1020Z`} fill="url(#ir)" /><path d={`M274 1020V520C274 284 454 114 690 114C926 114 1106 284 1106 520V1020`} fill="none" stroke="#6b6870" strokeWidth={5} opacity={0.6} />
        {Array.from({length: 19}, (_, i) => { const a = Math.PI + (i / 18) * Math.PI; return <circle key={i} cx={CX + Math.cos(a) * 420} cy={512 + Math.sin(a) * 408} r={9} fill="url(#cu)" />; })}
        {/* penebat keratan */}
        <circle cx={CX} cy={CY} r={R + 66} fill="#c9853f" /><circle cx={CX} cy={CY} r={R + 66} fill="none" stroke="#0f0b0a" strokeWidth={6} />{Array.from({length: 90}, (_, i) => { const a = (i / 90) * TAU; return <path key={i} d={`M${CX + Math.cos(a) * (R + 34)} ${CY + Math.sin(a) * (R + 34)}L${CX + Math.cos(a + 0.09) * (R + 63)} ${CY + Math.sin(a + 0.09) * (R + 63)}`} stroke="#7a4a1c" strokeWidth={5} />; })}
        {/* ruang api */}
        <path d={`M${CX - 260} 990V880C${CX - 200} 930 ${CX + 200} 930 ${CX + 260} 880V990Z`} fill="#160c08" /><circle cx={CX} cy={930} r={330} fill="url(#gl)" opacity={0.8 + 0.12 * wave(t, 8)} />
        {Array.from({length: 11}, (_, i) => <g key={i}><path d={fl(CX - 220 + i * 44, 25, 92 + (i % 3) * 12, t, i * 0.23, 6 + (i % 4))} fill="#ff7a22" opacity={0.85} /><path d={fl(CX - 220 + i * 44, 15, 60, t, i * 0.31, 8 + (i % 3))} fill="#ffd35c" /><path d={fl(CX - 220 + i * 44, 9, 28, t, i * 0.4, 9)} fill="#6fc7ff" opacity={0.9} /></g>)}<rect x={CX - 250} y={960} width={500} height={22} rx={8} fill="url(#st)" />
        {/* dram */}
        <circle cx={CX} cy={CY} r={R + 26} fill="#17100d" /><circle cx={CX} cy={CY} r={R + 20} fill="url(#cu)" /><circle cx={CX} cy={CY} r={R} fill="url(#in)" />
        <g transform={`rotate(${rot} ${CX} ${CY})`}>{Array.from({length: 48}, (_, i) => <circle key={i} cx={CX + Math.cos((i / 48) * TAU) * (R + 10)} cy={CY + Math.sin((i / 48) * TAU) * (R + 10)} r={4.6} fill="#3a1c0f" />)}
          {Array.from({length: VN}, (_, i) => <g key={i} transform={`rotate(${i * 60} ${CX} ${CY})`}><path d={`M${CX - 12} ${CY + R}L${CX - 34} ${CY + R - 78}Q${CX - 30} ${CY + R - 92} ${CX - 14} ${CY + R - 84}L${CX + 14} ${CY + R}Z`} fill="url(#cu)" stroke="#3a1c0f" strokeWidth={3} /></g>)}
          {[0, 120, 240].map((a) => <path key={a} d={`M${CX - 9} ${CY - 30}V${CY - R + 4}H${CX + 9}V${CY - 30}Z`} fill="#5f676e" stroke="#1d100b" strokeWidth={3} transform={`rotate(${a} ${CX} ${CY})`} opacity={0.75} />)}</g>
        {BEANS.map((b, i) => <Bean key={i} b={b} t={t} />)}
        <circle cx={CX} cy={CY} r={38} fill="url(#cu)" stroke="#1d100b" strokeWidth={5} /><g transform={`rotate(${rot} ${CX} ${CY})`}>{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={CX} cy={CY - 22} r={5} fill="#3a1c0f" transform={`rotate(${a} ${CX} ${CY})`} />)}</g><circle cx={CX} cy={CY} r={9} fill="#ffe9d0" />
        <path d={`M${CX - 268} ${CY - 130}A300 300 0 0 1 ${CX - 110} ${CY - 276}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.12} />
        {/* tolok suhu */}
        <g transform="translate(1012 220)"><circle r={62} fill="url(#cu)" /><circle r={50} fill="#fdf5e6" />{Array.from({length: 13}, (_, i) => <path key={i} d="M0 -46V-36" stroke="#3a1c0f" strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${-120 + i * 20})`} />)}<path d="M-6 12L0 -38L6 12Z" fill="#d93f24" transform={`rotate(${58 + 14 * wave(t, 1) + 3 * wave(t, 6)})`} /><circle r={8} fill="#3a1c0f" /></g>
        <path d="M220 1016H1160V1090H220Z" fill="#141316" /><path d="M220 1016H1160" stroke="#8a8790" strokeWidth={5} opacity={0.5} />
        {/* wap & aroma */}
        {Array.from({length: 6}, (_, i) => { const q = (i / 6 + t) % 1; return <path key={i} d={`M${1210 + i * 26} ${900 - q * 640}c60 -50 -50 -100 10 -160s50 -90 0 -140`} stroke="#ffd9b0" strokeWidth={10 + q * 12} fill="none" strokeLinecap="round" opacity={0.09 * Math.sin(Math.PI * q)} />; })}
        {[[1290, 1010, 20], [1350, 1034, -40], [1420, 1006, 70], [1490, 1036, 10], [1255, 1044, -10], [1570, 1020, 40], [1660, 1042, -24]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(2)`}><ellipse cx={2} cy={5} rx={18} ry={11} fill="#000" opacity={0.4} transform={`rotate(${-a})`} /><ellipse rx={17} ry={11.5} fill="#6e3d20" /><path d="M-15 0C-6 -5 5 5 15 0" stroke="#20100a" strokeWidth={3} fill="none" /><path d="M-10 -6C-4 -9 4 -9 9 -6" stroke="#d49a63" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.8} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
