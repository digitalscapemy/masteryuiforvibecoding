import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(41), CW = 520, CH = 300, GAP = 560;
const HOLES = [0, 1].map(() => Array.from({length: 14 * 7}, () => r() > 0.52));
/** Mesin kad tebuk zaman pertengahan abad: kad melalui pembaca, lampu membaca lubang, gulungan pita berputar. */
export const Y037PunchCard: React.FC = () => {
  const t = useT(), sh = (t * 2 * GAP) % (GAP * 2), RX = 960;
  const card = (k: number, x: number) => (
    <g key={k + '-' + x} transform={`translate(${x} 560)`}>
      <path d={`M10 12H${CW - 40}L${CW + 10} 62V${CH + 14}H10Z`} fill="#0b2f36" opacity={0.3} /><path d={`M0 0H${CW - 50}L${CW} 50V${CH}H0Z`} fill="#fbf0d3" /><path d={`M0 0H${CW - 50}L${CW} 50V62L${CW - 56} 12H0Z`} fill={k ? '#e8553d' : '#e9a92c'} />
      {HOLES[k].map((h, i) => { const hx = 38 + (i % 14) * 33, hy = 44 + Math.floor(i / 14) * 35; return h ? <rect key={i} x={hx} y={hy} width={14} height={24} rx={3} fill="#123f47" /> : <rect key={i} x={hx + 4} y={hy + 9} width={6} height={6} rx={3} fill="#d9c79a" />; })}
    </g>);
  const xs = [-2, -1, 0, 1, 2, 3, 4].map((n) => ({k: ((n % 2) + 2) % 2, x: n * GAP + sh - GAP}));
  const lit = (row: number) => { let v = 0; for (const c of xs) { const u = (RX - c.x - 45) / 33, i = Math.round(u); if (i >= 0 && i < 14 && Math.abs(u - i) < 0.32 && HOLES[c.k][row * 14 + i]) v = 1; } return v; };
  return (
    <AbsoluteFill style={{background: '#2b8a8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3aa39d" /><stop offset="1" stopColor="#1f7277" /></linearGradient><linearGradient id="lb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe58a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe58a" stopOpacity="0.1" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* corak atom mid-century */}
        {[[210, 180, 84], [1700, 130, 60], [1500, 300, 40], [520, 90, 44]].map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 90 * (i % 2 ? -1 : 1)})`}>{[0, 45, 90, 135].map((a, k) => <path key={a} d={`M${-q * (k % 2 ? 0.6 : 1)} 0H${q * (k % 2 ? 0.6 : 1)}`} stroke="#fbf0d3" strokeWidth={5} opacity={0.5} transform={`rotate(${a})`} />)}{[0, 90, 180, 270].map((a) => <circle key={a} cx={q} r={9} fill="#e9a92c" transform={`rotate(${a})`} />)}<circle r={12} fill="#e8553d" /></g>)}
        {/* sawat */}
        <rect y={900} width={W} height={44} fill="#123f47" /><rect y={900} width={W} height={8} fill="#5cc0b6" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={i * 80 - 20} cy={922} r={15} fill="#e9a92c" />)}{Array.from({length: 26}, (_, i) => <path key={i} d="M-11 0H11" stroke="#8a5f10" strokeWidth={4} transform={`translate(${i * 80 - 20} 922) rotate(${t * 360 * 6})`} />)}
        <rect y={944} width={W} height={136} fill="#195a60" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 944l80 136h80l-80 -136Z`} fill="#1f6b70" />)}
        {xs.map((c) => card(c.k, c.x))}
        {/* mesin pembaca */}
        <path d={`M${RX - 210} 900V330Q${RX - 210} 250 ${RX - 130} 250H${RX + 130}Q${RX + 210} 250 ${RX + 210} 330V900H${RX + 60}V${530}H${RX - 60}V900Z`} fill="#0b2f36" opacity={0.35} transform="translate(16 18)" />
        <path d={`M${RX - 210} 900V330Q${RX - 210} 250 ${RX - 130} 250H${RX + 130}Q${RX + 210} 250 ${RX + 210} 330V900H${RX + 150}V540H${RX - 150}V900Z`} fill="#fbf0d3" /><path d={`M${RX - 210} 900V330Q${RX - 210} 250 ${RX - 130} 250H${RX - 90}Q${RX - 170} 270 ${RX - 170} 350V900Z`} fill="#fff" opacity={0.7} /><path d={`M${RX + 210} 900V330Q${RX + 210} 250 ${RX + 130} 250H${RX + 110}Q${RX + 180} 280 ${RX + 180} 350V900Z`} fill="#d9c79a" />
        <rect x={RX - 150} y={300} width={300} height={190} rx={22} fill="#123f47" />
        {Array.from({length: 7}, (_, i) => { const v = lit(i); return <g key={i}><circle cx={RX - 108 + (i % 4) * 72 + (i > 3 ? 36 : 0)} cy={350 + Math.floor(i / 4) * 86} r={38} fill="#ffe58a" opacity={0.4 * v} /><circle cx={RX - 108 + (i % 4) * 72 + (i > 3 ? 36 : 0)} cy={350 + Math.floor(i / 4) * 86} r={22} fill={v ? '#ffe58a' : '#e8553d'} /><circle cx={RX - 115 + (i % 4) * 72 + (i > 3 ? 36 : 0)} cy={343 + Math.floor(i / 4) * 86} r={7} fill="#fff" opacity={0.75} /></g>; })}
        <path d={`M${RX - 26} 540H${RX + 26}V900H${RX - 26}Z`} fill="url(#lb)" opacity={0.65 + 0.15 * wave(t, 12)} /><rect x={RX - 60} y={520} width={120} height={28} rx={8} fill="#e8553d" />
        {/* unit pita */}
        <g transform="translate(1540 470)"><rect x={-190} y={-150} width={380} height={580} rx={30} fill="#e8553d" opacity={0} /></g>
        {[-1, 1].map((s) => <g key={s} transform={`translate(${RX + s * 118} 150)`}><circle r={92} fill="#0b2f36" opacity={0.3} cx={8} cy={10} /><circle r={92} fill="#e8553d" /><circle r={70} fill="#123f47" /><g transform={`rotate(${t * 360 * 3})`}>{[0, 120, 240].map((a) => <path key={a} d="M20 -16A70 70 0 0 1 62 -22A64 64 0 0 1 62 22A70 70 0 0 1 20 16Z" fill="#fbf0d3" transform={`rotate(${a})`} />)}<circle r={15} fill="#e9a92c" /></g></g>)}
        <path d={`M${RX - 118} 242Q${RX} 300 ${RX + 118} 242`} fill="none" stroke="#123f47" strokeWidth={10} /><circle cx={RX} cy={0} r={0} fill="none" strokeDashoffset={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
