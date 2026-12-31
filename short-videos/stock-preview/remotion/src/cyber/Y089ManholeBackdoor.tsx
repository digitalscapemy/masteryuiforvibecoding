import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(189), CX = 980, CY = 670;
const COB: {x: number; y: number; w: number; h: number; c: number; q: number}[] = []; for (let j = 0; j < 13; j++) { const z = 0.5 + j * 0.075, y = 330 + j * 44 + j * j * 1.9, w = 118 * z; for (let i = -1; i * w < W + 80; i++) COB.push({x: i * w + (j % 2) * w * 0.5 + (r() - 0.5) * 6 - 20, y, w: w - 8, h: 42 + j * 3.6, c: Math.floor(r() * 5), q: r()}); }
const WASH = Array.from({length: 34}, () => [r() * W, r() * H, 90 + r() * 230, 40 + r() * 120, Math.floor(r() * 3), 0.1 + r() * 0.16]);
/** Pintu belakang: penutup lurang di jalan basah terangkat perlahan, mata merah mengintip dan melirik, wap keluar; gaya cat air. */
export const Y089ManholeBackdoor: React.FC = () => {
  const t = useT(), u = (t + 0.4) % 1, o = ss(0.1, 0.3, u) - ss(0.7, 0.8, u), h = 214 * o + 4 * wave(t, 6) * o, tilt = -13 * o + wave(t, 3) * 1.2 * o, look = wave(t, 2) * 16, bl = Math.abs(((t * 4) % 1) - 0.5) < 0.035 ? 0.1 : 1;
  const RX = 300, RY = 118;
  return (
    <AbsoluteFill style={{background: '#e9e8e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {['#7d97ab', '#c9b79c', '#5f7f8f'].map((c, i) => <radialGradient key={c} id={`w${i}`}><stop offset="0" stopColor={c} stopOpacity="0.7" /><stop offset="0.8" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          {['#a9b9c4', '#93a7b5', '#bcc4c6', '#7f98a8', '#a3aeb0'].map((c, i) => <linearGradient key={c} id={`c${i}`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor={['#d3dde2', '#c2cfd8', '#dfe3e2', '#aebfca', '#cbd2d2'][i]} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={['#76899a', '#647b8c', '#8b9599', '#546c7e', '#737f84'][i]} /></linearGradient>)}
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b7a2" /><stop offset="1" stopColor="#8a7f7c" /></linearGradient>
          <linearGradient id="ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a9a96" /><stop offset="0.5" stopColor="#5a5f62" /><stop offset="1" stopColor="#33393e" /></linearGradient>
          <radialGradient id="rd"><stop offset="0" stopColor="#ff4632" stopOpacity="0.75" /><stop offset="1" stopColor="#ff4632" stopOpacity="0" /></radialGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <linearGradient id="lp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.75" /><stop offset="1" stopColor="#ffe3a0" stopOpacity="0" /></linearGradient>
        </defs>
        {/* dinding dan kaki lima */}
        <rect width={W} height={300} fill="url(#wl)" />{Array.from({length: 70}, (_, i) => <rect key={i} x={(i % 14) * 146 - (Math.floor(i / 14) % 2) * 73} y={Math.floor(i / 14) * 58 - 10} width={138} height={51} rx={5} fill={['#d9b79a', '#c49a80', '#b88a72', '#cfa98c'][(i * 7) % 4]} opacity={0.55} />)}
        {[[260, 1], [1460, 0]].map(([x, k]) => <g key={x}><rect x={x} y={-20} width={190} height={270} fill="#6b5a54" /><rect x={x + 14} y={-20} width={162} height={256} fill={k ? '#5f8a94' : '#8a5a4a'} /><path d={`M${x + 95} -20V236M${x + 14} 110H${x + 176}`} stroke="#4a3f3a" strokeWidth={8} /></g>)}<path d="M0 250H1920V316H0Z" fill="#cfd0c8" /><path d="M0 316H1920V338H0Z" fill="#7f8584" /><path d="M0 252H1920" stroke="#fff" strokeWidth={5} opacity={0.6} />
        <rect y={330} width={W} height={760} fill="#5c7080" />
        {COB.map((c, i) => <path key={i} d={`M${c.x + 10} ${c.y}Q${c.x + c.w / 2} ${c.y - 6 + c.q * 6} ${c.x + c.w - 10} ${c.y + 2}Q${c.x + c.w + 2} ${c.y + c.h / 2} ${c.x + c.w - 9} ${c.y + c.h}Q${c.x + c.w / 2} ${c.y + c.h + 5} ${c.x + 8} ${c.y + c.h - 1}Q${c.x - 3} ${c.y + c.h / 2} ${c.x + 10} ${c.y}Z`} fill={`url(#c${c.c})`} />)}
        {WASH.map(([x, y, a, b, k, q], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} fill={`url(#w${k})`} opacity={q * 1.7} />)}
        {/* lopak dengan pantulan */}
        {[[320, 880, 260, 62], [1610, 800, 220, 48], [1500, 1010, 330, 60]].map(([x, y, a, b], i) => <g key={i}><path d={`M${x - a} ${y}C${x - a} ${y - b} ${x - a * 0.3} ${y - b * 1.1} ${x} ${y - b * 0.8}C${x + a * 0.5} ${y - b * 1.2} ${x + a} ${y - b * 0.5} ${x + a} ${y}C${x + a * 0.9} ${y + b} ${x + a * 0.2} ${y + b * 0.9} ${x - a * 0.1} ${y + b}C${x - a * 0.7} ${y + b * 1.1} ${x - a} ${y + b * 0.6} ${x - a} ${y}Z`} fill="#6f9ab0" opacity={0.85} /><path d={`M${x - a * 0.7} ${y - b * 0.2}q${a * 0.3} -10 ${a * 0.6} 0M${x} ${y + b * 0.4}q${a * 0.2} -8 ${a * 0.5} 0`} stroke="#eaf5f8" strokeWidth={5} fill="none" opacity={0.8} />{[0, 1, 2].map((k) => { const v = (t * 4 + k / 3 + i * 0.3) % 1; return <ellipse key={k} cx={x + (k - 1) * a * 0.42} cy={y + (k % 2) * 14 - 4} rx={64 * v} ry={17 * v} fill="none" stroke="#fff" strokeWidth={3.5} opacity={1 - v} />; })}</g>)}
        {/* lubang */}
        <ellipse cx={CX} cy={CY + 8} rx={RX + 46} ry={RY + 26} fill="#4a545a" /><ellipse cx={CX} cy={CY} rx={RX + 40} ry={RY + 21} fill="#8f9a9c" /><ellipse cx={CX} cy={CY} rx={RX + 6} ry={RY + 3} fill="#0d1216" />
        <ellipse cx={CX} cy={CY} rx={430} ry={250} fill="url(#rd)" opacity={0.75 * o} />
        <clipPath id="ho"><path d={`M${CX - RX} ${CY - 400}H${CX + RX}V${CY}A${RX} ${RY} 0 0 1 ${CX - RX} ${CY}Z`} /></clipPath>
        {o > 0.02 && <g clipPath="url(#ho)"><path d={`M${CX - 210} ${CY + 140}V${CY + 30 - 60 * o}Q${CX - 200} ${CY - 60 * o - 40} ${CX} ${CY - 70 * o - 46}Q${CX + 200} ${CY - 60 * o - 40} ${CX + 210} ${CY + 30 - 60 * o}V${CY + 140}Z`} fill="#1c1418" />{[-1, 1].map((s) => <g key={s} transform={`translate(${CX + s * 74} ${CY + 40 - 62 * o}) scale(1 ${bl})`}><circle r={78} fill="url(#rd)" /><path d={`M${-46} ${s * -8 - 8}Q0 ${-38} 46 ${s * 8 - 8}Q30 32 0 32T-46 ${s * -8 - 8}Z`} fill="#ff5a3c" /><ellipse cx={look} cy={2} rx={10} ry={20} fill="#1a0505" /><circle cx={look + 7} cy={-8} r={5} fill="#fff" /></g>)}</g>}
        {/* penutup */}
        <ellipse cx={CX + 20} cy={CY + 40} rx={RX} ry={RY * 0.8} fill="#0d1216" opacity={0.28 * (1 - o)} />
        <g transform={`translate(${CX} ${CY - h}) rotate(${tilt})`}><path d={`M${-RX} 0V26A${RX} ${RY} 0 0 0 ${RX} 26V0Z`} fill="#262b2f" /><ellipse rx={RX} ry={RY} fill="url(#ir)" /><ellipse rx={RX - 24} ry={RY - 10} fill="none" stroke="#c9ccc6" strokeWidth={6} opacity={0.6} />
          {[0.28, 0.52, 0.76].map((k, j) => Array.from({length: 8 + j * 8}, (_, i) => { const n = 8 + j * 8, a = ((i + (j % 2) * 0.5) / n) * TAU; return <ellipse key={`${k}${i}`} cx={Math.cos(a) * RX * k} cy={Math.sin(a) * RY * k} rx={20} ry={8.5} fill="#262b2f" stroke="#a9aca6" strokeWidth={2.5} />; }))}<ellipse rx={30} ry={12} fill="#c9ccc6" opacity={0.7} /><path d={`M${-RX + 20} -20A${RX} ${RY} 0 0 1 ${-40} ${-RY + 4}`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.5} strokeLinecap="round" /></g>
        {/* wap */}
        {Array.from({length: 13}, (_, i) => { const v = (i / 13 + t * 2) % 1; return <ellipse key={i} cx={CX + (i % 2 ? 1 : -1) * (150 + (i % 4) * 46) + 50 * Math.sin(TAU * (v + i * 0.2)) + v * 60} cy={CY - 30 - v * 460} rx={50 + 130 * v} ry={40 + 100 * v} fill="url(#st)" opacity={Math.sin(Math.PI * v) * (0.4 + 0.6 * o)} />; })}
        {/* hujan */}
        {Array.from({length: 60}, (_, i) => { const v = (i * 0.0717 + t * 6) % 1, x = ((i * 191) % 2000) - v * 60; return <path key={i} d={`M${x} ${-90 + v * 1240}l-5 70`} stroke="#e6f2f8" strokeWidth={3} opacity={0.42} strokeLinecap="round" />; })}
        <path d="M1640 -10H1760L1900 1080H1180Z" fill="url(#lp)" opacity={0.32 + 0.04 * wave(t, 5)} /><rect width={W} height={H} fill="none" stroke="#f5f3ea" strokeWidth={34} opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
