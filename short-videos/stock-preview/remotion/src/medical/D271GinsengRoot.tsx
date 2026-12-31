import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botani vintaj: ginseng dalam keratan tanah, akar halus memanjang dan menyerap titis nutrien, daun bergoyang, buah merah. */
const r = mulberry32(271);
const SOIL = Array.from({length: 120}, () => ({x: r() * W, y: 520 + r() * 540, s: 4 + r() * 22, c: ['#7a5533', '#9c7245', '#5f4026', '#b58a58'][Math.floor(r() * 4)], a: r() * 180}));
type Rt = {d: string; w: number; L: number; p: number; pts: number[][]};
const mk = (x: number, y: number, a0: number, len: number, w: number, seed: number): Rt => {const q = mulberry32(seed), pts = [[x, y]]; let a = a0; for (let i = 0; i < 14; i++) {a += (q() - 0.5) * 0.5 + (Math.PI / 2 - a) * 0.05; x += Math.cos(a) * len / 14; y += Math.sin(a) * len / 14; pts.push([x, y]);} return {d: 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L'), w, L: len, p: q(), pts};};
const FINE = [[-130, 640, 2.7, 330], [-150, 700, 2.3, 300], [-90, 850, 2.2, 260], [-60, 930, 1.9, 190], [40, 940, 1.5, 170], [96, 860, 0.9, 290], [150, 720, 0.7, 330], [128, 640, 0.35, 340], [170, 780, 0.5, 260], [-170, 770, 2.6, 270], [0, 980, 1.2, 130], [-20, 700, 2.9, 380], [30, 760, 0.2, 380]].map(([x, y, a, l], i) => mk(x, y, a, l, 5 + (i % 3) * 2, i + 5));
const BODY = 'M-34 512C-62 540 -92 566 -96 610C-104 660 -150 690 -184 760C-204 806 -190 850 -170 842C-150 834 -152 790 -120 752C-104 736 -84 740 -80 776C-76 830 -104 880 -84 950C-74 990 -50 1000 -44 972C-38 930 -52 890 -26 850C-10 826 14 830 24 862C38 910 28 960 50 984C70 996 82 970 78 936C74 880 58 840 72 784C82 752 104 742 124 764C152 800 158 850 186 852C208 850 206 806 186 766C158 706 112 680 104 616C98 566 70 540 40 512Z';
const LF = 'M0 0C22 -50 64 -98 134 -118C140 -54 96 6 0 0Z';
export const D271GinsengRoot: React.FC = () => {
  const t = useT(), CX = 640;
  const sway = (k: number, p = 0) => wave(t, 2, p) * k;
  const leafs = (x: number, y: number, a: number, s: number, p: number) => <g transform={`translate(${x} ${y}) rotate(${a + sway(3, p)}) scale(${s})`}>{[-74, -36, 0, 36, 74].map((q, i) => <g key={q} transform={`rotate(${q + sway(2.5, p + i * 0.05)}) scale(${i === 2 ? 1.18 : i % 4 ? 1.02 : 0.76})`}><path d={LF} transform="rotate(-49)" fill={['#5d8a3a', '#6f9c45', '#7fae4f', '#6f9c45', '#5d8a3a'][i]} stroke="#36551f" strokeWidth={3.5} strokeLinejoin="round" /><g transform="rotate(-49)" stroke="#36551f" strokeWidth={2} fill="none" opacity={0.75}><path d="M0 0L122 -108M30 -26l6 -30M30 -26l34 2M56 -50l6 -32M56 -50l36 4M82 -74l6 -24M82 -74l28 4" /></g></g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#f4ead0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.5" cy="0.3" r="0.85"><stop offset="0" stopColor="#fbf4e0" /><stop offset="1" stopColor="#e6d3a4" /></radialGradient>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f6539" /><stop offset="0.5" stopColor="#6f4b2a" /><stop offset="1" stopColor="#4a301a" /></linearGradient>
          <linearGradient id="gi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c99a5a" /><stop offset="0.35" stopColor="#fbe9c2" /><stop offset="0.7" stopColor="#edcf98" /><stop offset="1" stopColor="#b5834a" /></linearGradient>
          <clipPath id="b"><path d={BODY} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 293) % W} cy={(i * 97) % 480} r={3 + (i % 6) * 3} fill="#a8854a" opacity={0.08} />)}
        <path d="M0 500C200 484 460 512 700 500S1300 486 1920 506V1080H0Z" fill="url(#so)" /><path d="M0 500C200 484 460 512 700 500S1300 486 1920 506" stroke="#3c2614" strokeWidth={7} fill="none" /><path d="M0 640C400 610 900 670 1920 630M0 810C500 850 1200 780 1920 830" stroke="#4a301a" strokeWidth={4} strokeDasharray="30 14 8 14" fill="none" opacity={0.6} />
        {SOIL.map((s, i) => <path key={i} d="M-1 -0.3L-0.2 -0.8L0.9 -0.4L0.8 0.5L-0.3 0.7Z" transform={`translate(${s.x} ${s.y}) rotate(${s.a}) scale(${s.s})`} fill={s.c} opacity={0.6} />)}
        {Array.from({length: 48}, (_, i) => {const x = i * 41 + ((i * 17) % 20), h = 24 + ((i * 29) % 40); return Math.abs(x - CX) > 60 ? <path key={i} d={`M${x} 504q${sway(5, i * 0.06)} ${-h * 0.6} ${8 + sway(9, i * 0.06)} ${-h}M${x + 7} 504q${8} ${-h * 0.4} ${20 + sway(7, i * 0.06)} ${-h * 0.7}`} stroke={i % 2 ? '#7a9a45' : '#5d7d33'} strokeWidth={4} fill="none" strokeLinecap="round" /> : null;})}
        <g transform={`translate(${CX} 0)`}>
          {/* akar halus memanjang */}
          {FINE.map((q, i) => {const g = 0.62 + 0.38 * (0.5 - 0.5 * Math.cos(TAU * (t + q.p))); return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={q.d} pathLength={100} strokeDasharray={`${g * 100} 100`} stroke="#5b3a1c" strokeWidth={q.w + 5} /><path d={q.d} pathLength={100} strokeDasharray={`${g * 100} 100`} stroke="#ecd09a" strokeWidth={q.w} />{[0, 1, 2].map((k) => {const u = 1 - ((t * 3 + k / 3 + q.p) % 1), v = u * g * 13.9, a = Math.min(12, Math.floor(v)), m = v - a, [x0, y0] = q.pts[a], [x1, y1] = q.pts[a + 1]; return <circle key={k} cx={x0 + (x1 - x0) * m} cy={y0 + (y1 - y0) * m} r={6.5 * Math.sin(u * Math.PI)} fill="#7fd6ee" stroke="#fff" strokeWidth={1.5} />;})}</g>;})}
          <path d={BODY} fill="url(#gi)" stroke="#5b3a1c" strokeWidth={7} strokeLinejoin="round" />
          <g clipPath="url(#b)" stroke="#8a5f30" fill="none" strokeWidth={3} opacity={0.8}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M-120 ${540 + i * 15}Q0 ${556 + i * 15} 120 ${538 + i * 15}`} strokeDasharray={i % 2 ? '40 12 90 20' : '80 14'} />)}{Array.from({length: 26}, (_, i) => <path key={i} d={`M${60 + (i % 2) * 90} ${600 + i * 15}q-22 6 -40 2M${-60 - (i % 2) * 50} ${640 + i * 14}q-18 7 -34 2`} />)}<path d="M-70 600C-90 660 -120 700 -150 760" stroke="#fff6dc" strokeWidth={9} opacity={0.8} /></g>
          <circle cy={560} r={0} />
          {/* batang & daun */}
          <path d={`M-12 516C-8 440 -14 380 ${sway(6)} 330L${12 + sway(6)} 330C6 380 14 440 16 516Z`} fill="#8aa851" stroke="#36551f" strokeWidth={4} />
          <g transform={`translate(${sway(6)} 0)`}>
            {[[-10, 336, -230, 206, -62], [10, 336, 230, 210, 62], [0, 330, -60, 176, -14]].map(([x0, y0, x, y], i) => <path key={i} d={`M${x0} ${y0}Q${x * 0.4} ${y + 74} ${x + sway(5, i * 0.2)} ${y}`} stroke="#36551f" strokeWidth={11} fill="none" strokeLinecap="round" />)}{[[-10, 336, -230, 206], [10, 336, 230, 210], [0, 330, -60, 176]].map(([x0, y0, x, y], i) => <path key={i} d={`M${x0} ${y0}Q${x * 0.4} ${y + 74} ${x + sway(5, i * 0.2)} ${y}`} stroke="#8aa851" strokeWidth={5} fill="none" strokeLinecap="round" />)}
            {leafs(-230 + sway(5, 0), 206, -52, 1.12, 0.1)}{leafs(230 + sway(5, 0.2), 210, 52, 1.12, 0.4)}{leafs(-60 + sway(5, 0.4), 176, -14, 0.72, 0.7)}
            <path d={`M4 330Q30 240 ${76 + sway(8, 0.3)} 172`} stroke="#36551f" strokeWidth={6} fill="none" /><g transform={`translate(${76 + sway(8, 0.3)} 168)`}>{Array.from({length: 16}, (_, i) => {const a = (i / 16) * TAU * 2.4, q = 12 + (i % 4) * 11; return <g key={i}><circle cx={Math.cos(a) * q} cy={Math.sin(a) * q * 0.86} r={13} fill="#d63a2b" stroke="#7d1a12" strokeWidth={3} /><circle cx={Math.cos(a) * q - 4} cy={Math.sin(a) * q * 0.86 - 4} r={3.6} fill="#ffd2c4" /></g>;})}</g>
          </g>
        </g>
        {/* detail kanan: hirisan akar & buah kosong tanpa teks */}
        <g transform="translate(1560 262)"><circle r={112} fill="#fbf4e0" stroke="#5b3a1c" strokeWidth={5} /><circle r={84} fill="#edcf98" stroke="#5b3a1c" strokeWidth={5} /><circle r={62} fill="#fbe9c2" stroke="#a8773f" strokeWidth={3} strokeDasharray="8 5" /><g transform={`rotate(${t * 60})`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0 -22V-56" transform={`rotate(${i * 20})`} stroke="#c99a5a" strokeWidth={4} strokeLinecap="round" />)}</g><circle r={15} fill="#d9ae6a" /></g>
        <path d="M1450 300C1300 400 1100 480 800 620" stroke="#5b3a1c" strokeWidth={2.6} strokeDasharray="10 7" fill="none" opacity={0.7} />
        <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke="#5b3a1c" strokeWidth={4} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke="#5b3a1c" strokeWidth={1.6} />
      </svg>
    </AbsoluteFill>
  );
};
