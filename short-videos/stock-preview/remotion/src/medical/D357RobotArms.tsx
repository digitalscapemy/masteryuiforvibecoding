import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor gelap: empat lengan robot bedah dari tiang siling, kinematik songsang dua ruas, hujung alat menari serentak di atas pad jahitan. */
const TG = [[-250, 0], [-85, 0.25], [85, 0.5], [250, 0.75]];
const BX = 960, BY = 250;

export const D357RobotArms: React.FC = () => {
  const t = useT();
  const arm = (i: number) => {
    const [ox, ph] = TG[i], tx = BX + ox * 0.62 + 34 * wave(t, 2, ph), ty = 700 + 30 * wave(t, 2, ph + 0.25), sx = BX + ox * 1.15, sy = BY + Math.abs(ox) * 0.1, d = Math.sign(ox);
    // bahu -> siku -> pergelangan (atas alat)
    const wx = tx + ox * 0.42, wy = ty - 196, L1 = 250, L2 = 250, dx = wx - sx, dy = wy - sy, D = Math.min(L1 + L2 - 2, Math.hypot(dx, dy)), a = Math.atan2(dy, dx), b = Math.acos((D * D) / (2 * L1 * D)), ex = sx + Math.cos(a - d * b) * L1, ey = sy + Math.sin(a - d * b) * L1;
    const seg = (x1: number, y1: number, x2: number, y2: number, w: number) => <g strokeLinecap="round"><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#0a1f26" strokeWidth={w + 12} /><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#dfeaec" strokeWidth={w} /><path d={`M${x1 - w * 0.22} ${y1}L${x2 - w * 0.22} ${y2}`} stroke="#fff" strokeWidth={w * 0.24} /><path d={`M${x1 + (x2 - x1) * 0.3} ${y1 + (y2 - y1) * 0.3}L${x1 + (x2 - x1) * 0.7} ${y1 + (y2 - y1) * 0.7}`} stroke="#2fd0c4" strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 6} /></g>;
    const jt = (x: number, y: number, R: number) => <g transform={`translate(${x} ${y})`}><circle r={R + 6} fill="#0a1f26" /><circle r={R} fill="#93adb3" /><circle r={R * 0.62} fill="#17343d" /><circle r={R * 0.34} fill="#2fd0c4" opacity={0.6 + 0.4 * wave(t, 2, ph)} /></g>;
    const g = 9 + 8 * wave(t, 4, ph), an = (Math.atan2(ty - wy, tx - wx) * 180) / Math.PI - 90;
    return <g key={i}>{seg(sx, sy, ex, ey, 58)}{seg(ex, ey, wx, wy, 44)}{jt(sx, sy, 44)}{jt(ex, ey, 36)}
      <g transform={`translate(${wx} ${wy}) rotate(${an})`}><rect x={-36} y={-44} width={72} height={104} rx={18} fill="#0a1f26" /><rect x={-30} y={-38} width={60} height={92} rx={14} fill="#f4fafb" /><rect x={-30} y={16} width={60} height={12} fill="#2fd0c4" /><rect x={-8} y={56} width={16} height={122} fill="#93adb3" /><rect x={-8} y={56} width={5} height={122} fill="#fff" />{i === 1 ? <><circle cy={184} r={15} fill="#17343d" stroke="#93adb3" strokeWidth={5} /><path d="M-13 192L-96 330H96L13 192Z" fill="#fff3c0" opacity={0.16} /></> : <><path d="M0 176L-9 212L-1 226" stroke="#dfeaec" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${g} 0 176)`} /><path d="M0 176L9 212L1 226" stroke="#dfeaec" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${-g} 0 176)`} /></>}</g></g>;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.5" cy="0.62" r="0.75"><stop offset="0" stopColor="#1f5a62" /><stop offset="0.55" stopColor="#0f3039" /><stop offset="1" stopColor="#061418" /></radialGradient><radialGradient id="lt" cx="0.5" cy="0.4"><stop offset="0" stopColor="#d9fffa" stopOpacity="0.6" /><stop offset="1" stopColor="#d9fffa" stopOpacity="0" /></radialGradient><linearGradient id="dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fb5ae" /><stop offset="1" stopColor="#13525a" /></linearGradient><linearGradient id="cn"><stop offset="0" stopColor="#d7a4ff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      {[-1, 1].map((d) => [0, 1, 2].map((k) => <rect key={`${d}${k}`} x={d < 0 ? 70 + k * 130 : 1530 + k * 130 - 10} y={330 + k * (d < 0 ? 40 : -40) + (d < 0 ? 0 : 80)} width={110} height={420} rx={14} fill="#0b252c" stroke="#1f5a62" strokeWidth={4} />))}
      {[-1, 1].map((d) => Array.from({length: 7}, (_, k) => <rect key={`${d}${k}`} x={(d < 0 ? 96 : 1796) - (d > 0 ? 260 : 0) + (k % 2) * 34} y={400 + k * 40} width={20 + 26 * (0.5 + 0.5 * wave(t, 2, k * 0.17))} height={12} rx={6} fill={k % 3 ? '#2fd0c4' : '#ff9f6b'} opacity={0.65} />))}
      <path d="M700 -20L380 1080H1540L1220 -20Z" fill="url(#lt)" opacity={0.28} />
      {/* meja + kain + pad jahitan */}
      <ellipse cx={BX} cy={1000} rx={760} ry={70} fill="#03090b" opacity={0.7} />
      <path d="M330 830Q330 780 400 780H1520Q1590 780 1590 830L1650 1080H270Z" fill="url(#dr)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${400 + i * 112} 850C${390 + i * 112} 930 ${410 + i * 116} 1000 ${370 + i * 118} 1080`} stroke={i % 2 ? '#0f434a' : '#7fdcd4'} strokeWidth={7} fill="none" opacity={0.45} />)}
      <ellipse cx={BX} cy={830} rx={330} ry={62} fill="#0f434a" /><ellipse cx={BX} cy={822} rx={310} ry={54} fill="#ffc9b0" /><ellipse cx={BX} cy={816} rx={280} ry={42} fill="#ffdcca" /><path d={`M${BX - 170} 820Q${BX} ${812 + 3 * wave(t, 2)} ${BX + 170} 820`} stroke="#d9785f" strokeWidth={8} strokeLinecap="round" fill="none" />{Array.from({length: 11}, (_, i) => { const q = Math.max(0, Math.min(1, (0.5 - 0.5 * Math.cos(TAU * t)) * 12 - i)); return <path key={i} d={`M${BX - 150 + i * 30} ${806}l8 ${26 * q}`} stroke="#2456a8" strokeWidth={6} strokeLinecap="round" opacity={q > 0 ? 1 : 0} />; })}
      {/* tiang */}
      <rect x={BX - 70} y={-20} width={140} height={170} fill="#93adb3" /><rect x={BX - 70} y={-20} width={46} height={170} fill="#dfeaec" /><path d={`M${BX - 390} 170Q${BX - 390} 126 ${BX - 340} 126H${BX + 340}Q${BX + 390} 126 ${BX + 390} 170V230Q${BX + 390} 284 ${BX + 330} 284H${BX - 330}Q${BX - 390} 284 ${BX - 390} 230Z`} fill="#0a1f26" /><path d={`M${BX - 378} 172Q${BX - 378} 138 ${BX - 340} 138H${BX + 340}Q${BX + 378} 138 ${BX + 378} 172V200H${BX - 378}Z`} fill="#f4fafb" /><path d={`M${BX - 378} 200H${BX + 378}V228Q${BX + 378} 272 ${BX + 330} 272H${BX - 330}Q${BX - 378} 272 ${BX - 378} 228Z`} fill="#b5cacf" /><rect x={BX - 120} y={160} width={240} height={18} rx={9} fill="#2fd0c4" opacity={0.6 + 0.4 * wave(t, 2)} />
      {arm(0)}{arm(3)}{arm(1)}{arm(2)}
    </svg>
  );
};
