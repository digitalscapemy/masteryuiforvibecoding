import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Neon malam: papan tapak kaki, tulang dan ikan klinik haiwan, kucing di kaki lima, pantulan lopak hujan. Ruang teks kiri. */
const PAW = 'M0 96C-66 96 -92 52 -46 22C-16 -4 16 -4 46 22C92 52 66 96 0 96ZM-86 4C-116 -10 -108 -60 -78 -54C-48 -48 -52 14 -86 4ZM86 4C116 -10 108 -60 78 -54C48 -48 52 14 86 4ZM-34 -34C-66 -48 -52 -108 -22 -100C6 -92 0 -26 -34 -34ZM34 -34C66 -48 52 -108 22 -100C-6 -92 0 -26 34 -34Z';
const FISH = 'M-90 0C-50 -52 30 -52 64 0C30 52 -50 52 -90 0ZM64 0L116 -40V40ZM-56 -8V-6M-20 -30Q0 0 -20 30M10 -26Q28 0 10 26', BONE = 'M-70 -14C-90 -44 -56 -58 -52 -28H52C56 -58 90 -44 70 -14C90 16 56 30 52 0H-52C-56 30 -90 16 -70 -14Z';
const Tube: React.FC<{d: string; c: string; o: number; w?: number}> = ({d, c, o, w = 11}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#2a2438" strokeWidth={w * 1.2} transform="translate(9 11)" opacity={0.7} />{[8.5, 6, 4, 2.5].map((k, i) => <path key={k} d={d} stroke={c} strokeWidth={w * k} opacity={(0.045 + i * 0.03) * o} />)}<path d={d} stroke={c} strokeWidth={w} opacity={0.25 + 0.75 * o} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} opacity={0.12 + 0.85 * o} /></g>;
const RAIN = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => ({x: r() * (W + 200) - 100, p: r(), k: 3 + Math.floor(r() * 3), l: 26 + r() * 50, o: 0.1 + r() * 0.25})); })();
export const D444VetNeon: React.FC = () => {
  const t = useT(), fl = (c: number) => (pulse(t, c, 0.006) + pulse(t, c + 0.018, 0.004) + pulse(t, c + 0.034, 0.005)) * 0.8, a = Math.max(0.1, 1 - fl(0.3)) * (0.93 + 0.07 * wave(t, 20)), on = (i: number) => 0.4 + 0.6 * Math.min(1, pulse((t * 3) % 1, i / 3 + 0.1, 0.17) * 1.25), tail = wave(t, 3) * 16, bl = 1 - Math.min(1, pulse(t, 0.2, 0.012) + pulse(t, 0.7, 0.012));
  const Sign = <g><Tube d={PAW} c="#ff8a2b" o={a} w={13} /></g>;
  const Row = <g>{[FISH, BONE, FISH].map((d, i) => <g key={i} transform={`translate(${(i - 1) * 270} 0) scale(0.92)`}><Tube d={d} c={i === 1 ? '#ffd23f' : '#27e0d0'} o={on(i)} w={9} /></g>)}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c0a18" /><stop offset="0.6" stopColor="#231a33" /><stop offset="1" stopColor="#120e20" /></linearGradient><radialGradient id="g1"><stop offset="0" stopColor="#ff8a2b" stopOpacity="0.5" /><stop offset="1" stopColor="#ff8a2b" stopOpacity="0" /></radialGradient><radialGradient id="g2"><stop offset="0" stopColor="#27e0d0" stopOpacity="0.4" /><stop offset="1" stopColor="#27e0d0" stopOpacity="0" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1526" /><stop offset="1" stopColor="#07060e" /></linearGradient><clipPath id="pd"><path d="M640 960C760 910 1180 900 1500 922C1720 936 1800 980 1640 1020C1400 1070 900 1070 700 1030C590 1010 570 984 640 960Z" /></clipPath></defs>
      <rect width={W} height={870} fill="url(#wl)" />{Array.from({length: 17}, (_, j) => Array.from({length: 17}, (_, i) => <rect key={`${i}${j}`} x={i * 124 - 40 + (j % 2) * 62} y={j * 52} width={118} height={46} rx={4} fill={(i * 5 + j * 3) % 4 ? '#3a2c4c' : '#4a3658'} opacity={0.32} />))}
      <ellipse cx={1290} cy={330} rx={720} ry={520} fill="url(#g1)" opacity={a} />{[0, 1, 2].map((i) => <ellipse key={i} cx={1290 + (i - 1) * 260} cy={600} rx={420} ry={260} fill="url(#g2)" opacity={(on(i) - 0.3) * 0.95} />)}
      {/* pintu */}
      <rect x={350} y={420} width={270} height={450} fill="#0a0814" /><rect x={370} y={440} width={230} height={430} fill="#142830" /><path d="M370 870V440H600L370 700Z" fill="#27e0d0" opacity={0.09} /><rect x={392} y={462} width={186} height={230} rx={8} fill="#ffcf8a" opacity={0.34 + 0.03 * wave(t, 2)} /><path d="M485 462V692M392 577H578" stroke="#0a0814" strokeWidth={9} /><circle cx={578} cy={730} r={10} fill="#ff8a2b" />
      <path d="M330 400H640L620 424H350Z" fill="#2c2140" />
      <path d="M1290 0V130M1000 0V540M1580 0V540" stroke="#0a0814" strokeWidth={7} />
      <g transform="translate(1290 320) scale(1.75)">{Sign}</g><g transform="translate(1290 620)">{Row}</g>
      {/* lantai */}
      <rect y={866} width={W} height={214} fill="url(#gd)" /><rect y={862} width={W} height={11} fill="#4a3658" />
      <path d="M640 960C760 910 1180 900 1500 922C1720 936 1800 980 1640 1020C1400 1070 900 1070 700 1030C590 1010 570 984 640 960Z" fill="#12101f" /><g clipPath="url(#pd)"><g transform={`translate(1290 1012) scale(1.5 -0.42) skewX(${wave(t, 3) * 1.6})`} opacity={0.75}>{Sign}</g><g transform="translate(1290 940) scale(1 -0.36)" opacity={0.7}>{Row}</g>{[[900, 970, 0], [1420, 1000, 0.3], [1180, 940, 0.6], [1600, 960, 0.8]].map(([x, y, p], i) => { const u = (t * 5 + p) % 1; return <ellipse key={i} cx={x} cy={y} rx={u * 90} ry={u * 18} fill="none" stroke="#ffd9b0" strokeWidth={3} opacity={0.7 * (1 - u)} />; })}</g>
      {/* kucing */}
      <g transform="translate(800 912)"><ellipse cy={4} rx={110} ry={13} fill="#000" opacity={0.6} /><path d={`M70 -20C120 -20 ${150 + tail} -60 ${140 + tail} -110C${136 + tail} -140 ${160 + tail} -150 ${166 + tail * 1.3} -132`} stroke="#0b0914" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M78 -28C124 -28 ${158 + tail} -64 ${150 + tail} -112`} stroke="#ff8a2b" strokeWidth={4} fill="none" opacity={0.8 * a} strokeLinecap="round" />
        <path d="M-60 0C-70 -90 -56 -150 -20 -168C40 -170 86 -90 84 -30C84 -8 76 0 60 0Z" fill="#0b0914" /><path d="M-8 -168C46 -160 88 -92 85 -32" stroke="#ff8a2b" strokeWidth={6} fill="none" opacity={0.9 * a} strokeLinecap="round" />
        <g transform={`translate(-26 -196) rotate(${wave(t, 1) * 6})`}><path d="M-52 6C-58 -20 -54 -64 -48 -72L-22 -46H20L46 -72C52 -60 56 -18 50 8C40 44 -40 44 -52 6Z" fill="#0b0914" /><path d="M20 -46L46 -72C52 -60 56 -18 50 8C44 26 28 34 8 36" stroke="#ff8a2b" strokeWidth={5} fill="none" opacity={0.9 * a} strokeLinecap="round" strokeLinejoin="round" />{[-22, 20].map((x) => <g key={x} transform={`translate(${x} -8) scale(1 ${Math.max(0.08, bl)})`}><ellipse rx={11} ry={12} fill="#7dffb0" /><ellipse rx={3.4} ry={11} fill="#0b0914" /></g>)}<path d="M-6 12H4L-1 18Z" fill="#ff9fae" /></g></g>
      {/* mangkuk */}<g transform="translate(990 912)"><path d="M-46 -30H46L58 4H-58Z" fill="#1b6f74" /><ellipse cy={-30} rx={46} ry={10} fill="#8a4a2a" /><path d="M-46 -30H46L50 -20H-50Z" fill="#27e0d0" opacity={0.5} /></g>
      {RAIN.map((r, i) => { const u = (r.p + t * r.k) % 1, y = -60 + u * 1160; return <path key={i} d={`M${r.x - u * 80} ${y}l${-r.l * 0.07} ${r.l}`} stroke={r.x > 900 ? '#ffc48a' : '#9fb4e8'} strokeWidth={2.4} opacity={r.o} strokeLinecap="round" />; })}
    </svg></AbsoluteFill>
  );
};
