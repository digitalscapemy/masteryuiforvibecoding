import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Siluet pelabuhan senja: kren mengangkat kontena hasil tani dari AGV ke dalam palka kapal. */
const ss = (t: number, a: number, b: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const DK = '#1f1026', DOCK = 640, SHIP = 1290, GY = 880;
const lattice = (x0: number, x1: number, y0: number, y1: number, n: number) => { let d = `M${x0} ${y0}H${x1}M${x0} ${y1}H${x1}`; for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n; d += `M${a} ${y1}L${(a + b) / 2} ${y0}L${b} ${y1}`; } return d; };
const Cont: React.FC<{x: number; y: number; c?: string; o?: string}> = ({x, y, c = '#3a1732', o = '#ff9a5a'}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-125} y={0} width={250} height={92} fill={c} /><path d={Array.from({length: 13}, (_, i) => `M${-114 + i * 19} 9V83`).join('')} stroke={DK} strokeWidth={4} opacity={0.55} /><rect x={-34} y={16} width={68} height={60} fill={c} />
    <path d="M-22 64C-28 34 -4 20 24 22C26 52 8 70 -14 60M-22 68L10 36" stroke={o} strokeWidth={4.5} fill="none" strokeLinecap="round" /><path d="M-125 2H125" stroke={o} strokeWidth={3} opacity={0.6} /></g>
);
const STACK = (() => { const r = mulberry32(4); return Array.from({length: 26}, (_, i) => ({i, h: 1 + Math.floor(r() * 4), c: ['#5d1f3f', '#74264a', '#4a1b3b'][Math.floor(r() * 3)]})); })();

export const F456PortCrane: React.FC = () => {
  const t = useT();
  const tx = DOCK + (SHIP - DOCK) * (ss(t, 0.4, 0.6) - ss(t, 0.84, 1));
  const low = ss(t, 0.14, 0.26) - ss(t, 0.28, 0.4) + 1.12 * (ss(t, 0.6, 0.73) - ss(t, 0.74, 0.86));
  const sy = 366 + low * 390 , hold = t > 0.27 && t < 0.735, onAgv = t <= 0.27 || t > 0.6;
  const agv = t <= 0.45 ? DOCK - 900 * ss(t, 0.3, 0.45) : DOCK - 900 * (1 - ss(t, 0.8, 0.98)), sw = 9 * wave(t, 6) * Math.exp(-(((t - 0.62) / 0.07) ** 2)) + 3 * wave(t, 3);
  const bob = 5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#e2553f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1a4f" /><stop offset="0.35" stopColor="#b3304f" /><stop offset="0.68" stopColor="#f26a3d" /><stop offset="1" stopColor="#ffc067" /></linearGradient>
          <radialGradient id="su"><stop offset="0" stopColor="#fff3c2" /><stop offset="0.3" stopColor="#ffe08e" /><stop offset="0.32" stopColor="#ffc064" stopOpacity="0.6" /><stop offset="1" stopColor="#ff9a4d" stopOpacity="0" /></radialGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f58a48" /><stop offset="0.4" stopColor="#a8324c" /><stop offset="1" stopColor="#35133a" /></linearGradient>
        </defs>
        <rect width={W} height={900} fill="url(#sk)" />
        <circle cx={1010} cy={700} r={430} fill="url(#su)" />
        {[[120, 190, 520], [1240, 130, 620], [700, 300, 380], [1500, 420, 460], [60, 470, 420]].map(([x, y, w], i) => <path key={i} transform={`translate(${24 * wave(t, 1, i * 0.2)} 0)`} d={`M${x} ${y}C${x + w * 0.2} ${y - 16} ${x + w * 0.4} ${y - 26} ${x + w * 0.55} ${y - 12}C${x + w * 0.75} ${y - 22} ${x + w * 0.9} ${y - 6} ${x + w} ${y}C${x + w * 0.7} ${y + 9} ${x + w * 0.3} ${y + 8} ${x} ${y}Z`} fill={i % 2 ? '#ff9c66' : '#d9485a'} opacity={0.5} />)}
        {/* kota silo & kren jauh */}
        <g fill="#c13f4c"><path d="M0 800V730H90V690H140V730H190V660a30 18 0 0 1 60 0V640a34 20 0 0 1 68 0V660a30 18 0 0 1 60 0V800Z" /><path d="M1500 800V700H1560V660H1640V720H1700V640a30 18 0 0 1 60 0a30 18 0 0 1 60 0V700H1920V800Z" /></g>
        <g stroke="#c13f4c" strokeWidth={8} fill="none"><path d="M460 800V600M520 800V600M400 600H640M490 600V540L620 600M490 540L410 600" /><path d="M1410 800V610M1460 800V610M1360 610H1560M1435 610V556L1545 610" /></g>
        <rect y={800} width={W} height={280} fill="url(#wa)" />
        {Array.from({length: 34}, (_, i) => { const y = 812 + (i % 17) * 15, w = 40 + ((i * 67) % 150), x = 1010 + (((i * 173) % 700) - 350) * (0.4 + (y - 800) / 200); return <rect key={i} x={x - (w * (1 + 0.4 * wave(t, 3, i * 0.17))) / 2 + 14 * wave(t, 2, i * 0.31)} y={y} width={w * (1 + 0.4 * wave(t, 3, i * 0.17))} height={4} rx={2} fill="#ffd286" opacity={0.7 - (y - 800) / 420} />; })}
        {/* burung camar */}
        {[[0.0, 300, 230, 1], [0.3, 380, 190, 0.8], [0.6, 250, 270, 0.7]].map(([p, x, y, s], i) => { const f = 16 * wave(t, 8, p); return <path key={i} transform={`translate(${x + 60 * wave(t, 1, p)} ${y + 18 * wave(t, 1, p + 0.25)}) scale(${s})`} d={`M-44 ${-f}Q-20 ${-14 - f * 0.4} 0 4Q20 ${-14 - f * 0.4} 44 ${-f}Q20 ${-6 - f * 0.2} 0 11Q-20 ${-6 - f * 0.2} -44 ${-f}Z`} fill={DK} />; })}
        {/* kapal belakang: kontena atas dek */}
        <g transform={`translate(0 ${bob})`}>
          {STACK.slice(0, 7).map((s) => { const col = [2, 1, 0, 0, 3, 2, 3][s.i]; return Array.from({length: col}, (_, j) => <Cont key={`${s.i}${j}`} x={960 + s.i * 0 + [30, 30, 0, 0, 620, 620, 875][s.i] + (s.i === 1 ? 0 : 0)} y={716 - j * 94} c={s.c} o="#d9553f" />); })}
          <path d="M1760 810V430H1790V390H1850V430H1900V810Z" fill={DK} /><path d="M1770 450h110v18h-110zM1770 500h110v18h-110zM1770 550h110v18h-110z" fill="#ffc067" /><path d="M1820 390V320M1800 340h40" stroke={DK} strokeWidth={6} />
        </g>
        {/* kontena yang sedang diangkat (di belakang lambung kapal) */}
        {hold && <g transform={`rotate(${sw * 0.25} ${tx} 300)`}><Cont x={tx} y={sy + 24} c="#5d1f3f" /></g>}
        <g transform={`translate(0 ${bob})`}><path d="M868 800H1920V1010H960C920 1000 890 900 868 800Z" fill={DK} /><path d="M880 826H1920" stroke="#e2553f" strokeWidth={7} opacity={0.75} /><path d="M930 950H1920" stroke="#8c2a47" strokeWidth={10} opacity={0.7} /></g>
        <path d="M850 1006C1100 990 1500 1000 1920 990V1080H850Z" fill="#4b1a40" /><path d={`M880 ${1010 + 3 * wave(t, 2)}q60 -10 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0`} stroke="#ff9a5a" strokeWidth={4} fill="none" opacity={0.5} />
        {/* dermaga */}
        <path d={`M0 ${GY}H850V1080H0Z`} fill={DK} /><path d={`M0 ${GY}H850`} stroke="#ff8a4d" strokeWidth={5} opacity={0.8} />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={60 + i * 122} y={GY + 34} width={70} height={10} fill="#5d1f3f" />)}
        {[[60, 3], [60, 2], [60, 1], [60, 0], [325, 1], [325, 0]].map(([x, j], i) => <Cont key={i} x={x - 10} y={GY - 92 - j * 94} c={i % 2 ? '#5d1f3f' : '#4a1b3b'} o="#d9553f" />)}
        {/* AGV */}
        <g transform={`translate(${agv} ${GY})`}>{onAgv && <Cont x={0} y={-124} c="#5d1f3f" />}<rect x={-142} y={-32} width={284} height={18} rx={5} fill={DK} />{[-105, -65, 65, 105].map((x) => <circle key={x} cx={x} cy={-13} r={14} fill={DK} />)}<circle cx={134} cy={-24} r={5} fill="#ffe08e" /><circle cx={-134} cy={-24} r={5} fill="#ffe08e" /></g>
        {/* kren */}
        <g stroke={DK} fill="none" strokeLinecap="square">
          <path d={`M420 ${GY}V270M800 ${GY}V270`} strokeWidth={26} /><path d="M420 620H800M420 620L610 480L800 620" strokeWidth={13} /><path d="M420 850h-40v28h80v-28zM800 850h-40v28h80v-28z" strokeWidth={8} fill={DK} />
          <path d={lattice(180, 1660, 240, 290, 26)} strokeWidth={9} /><path d="M610 240V70M560 240L610 70L660 240M610 76L1560 240M610 76L1120 240M610 76L220 240" strokeWidth={8} />
        </g>
        <rect x={230} y={196} width={130} height={50} fill={DK} /><rect x={250} y={208} width={26} height={18} fill="#ffc067" /><circle cx={610} cy={66} r={9} fill="#ff5a4d" opacity={0.5 + 0.5 * wave(t, 5)} />
        <rect x={tx - 62} y={286} width={124} height={26} fill={DK} /><rect x={tx + 66} y={300} width={54} height={54} rx={6} fill={DK} /><rect x={tx + 76} y={318} width={34} height={20} fill="#ffe08e" />
        <g transform={`rotate(${sw * 0.25} ${tx} 300)`}><g clipPath="url(#deck)"><path d={`M${tx - 50} 300L${tx - 90} ${sy}M${tx + 50} 300L${tx + 90} ${sy}M${tx - 20} 300L${tx - 60} ${sy}M${tx + 20} 300L${tx + 60} ${sy}`} stroke={DK} strokeWidth={4} /><rect x={tx - 126} y={Math.min(sy, 790)} width={252} height={16} fill={DK} opacity={sy > 786 ? 0 : 1} /><path d={`M${tx - 118} ${sy + 10}v16M${tx + 118} ${sy + 10}v16`} stroke={DK} strokeWidth={9} opacity={sy > 780 ? 0 : 1} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
