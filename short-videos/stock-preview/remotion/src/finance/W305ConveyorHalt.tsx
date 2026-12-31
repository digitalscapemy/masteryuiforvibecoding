import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Tali sawat isometrik: kotak bergerak, tiba-tiba berhenti dengan lampu amaran merah berpusing, kemudian bergerak semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const P = (x: number, y: number, z: number): [number, number] => [860 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const face = (v: [number, number, number][]) => 'M' + v.map((q) => P(...q).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z, a, b, h, c}) => <g strokeLinejoin="round"><path d={face([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[0]} stroke={c[0]} /><path d={face([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]])} fill={c[1]} stroke={c[1]} /><path d={face([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]])} fill={c[2]} stroke={c[2]} /></g>;
const BX: [string, string, string] = ['#ffc983', '#e8923f', '#bf6a26'], ST: [string, string, string] = ['#c9ede6', '#4aa79d', '#24746e'], DK: [string, string, string] = ['#2b5e63', '#17424a', '#0f3038'];
export const W305ConveyorHalt: React.FC = () => {
  const t = useT(), go = ss(t / 0.34) + ss((t - 0.68) / 0.32), D = 240, s = (go * D) % D, halt = ss((t - 0.27) / 0.06) * (1 - ss((t - 0.68) / 0.06)), a = TAU * t * 6;
  const items = Array.from({length: 11}, (_, i) => -1400 + i * D + s);
  const [lx, ly] = P(40, -90, 420), jam = halt * 4 * Math.sin(TAU * t * 30);
  return (
    <AbsoluteFill style={{background: '#0e7a77'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b305" cx=".4" cy=".45" r=".75"><stop offset="0" stopColor="#2fa79d" /><stop offset=".7" stopColor="#128079" /><stop offset="1" stopColor="#0a5a5b" /></radialGradient><radialGradient id="r305"><stop offset="0" stopColor="#ff5a3c" stopOpacity=".85" /><stop offset=".3" stopColor="#ff4a34" stopOpacity=".35" /><stop offset="1" stopColor="#ff3a2a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b305)" />
      {Array.from({length: 17}, (_, i) => <g key={i} stroke="#fff" strokeOpacity={0.07} strokeWidth={3}><path d={`M${P(-1600, -1200 + i * 200, 0)}L${P(1600, -1200 + i * 200, 0)}`} /><path d={`M${P(-1600 + i * 200, -1400, 0)}L${P(-1600 + i * 200, 1400, 0)}`} /></g>)}
      <path d={face([[-1300, 150, 0], [1000, 150, 0], [1000, 250, 0], [-1300, 250, 0]])} fill="#063f42" opacity={0.45} />
      {/* timbunan kotak belakang */}
      {[[-520, -420, 0], [-380, -420, 0], [-520, -280, 0], [-380, -280, 0], [-450, -350, 120]].map(([x, y, z], i) => <Box key={i} x={x} y={y} z={z} a={126} b={126} h={118} c={BX} />)}
      {/* kaki + badan tali sawat */}
      {[-1100, -700, -300, 100, 500, 860].map((x) => <g key={x}><Box x={x} y={-70} z={0} a={36} b={30} h={150} c={DK} /><Box x={x} y={110} z={0} a={36} b={30} h={150} c={DK} /></g>)}
      <Box x={-1300} y={-90} z={150} a={2300} b={250} h={44} c={ST} /><path d={face([[-1300, -60, 195], [1000, -60, 195], [1000, 130, 195], [-1300, 130, 195]])} fill="#123b44" />
      {Array.from({length: 48}, (_, i) => { const x = -1300 + i * 48 + (go * D % 48); return x < 990 ? <path key={i} d={`M${P(x, -60, 196)}L${P(x, 130, 196)}`} stroke="#3f7f86" strokeWidth={5} /> : null; })}
      {Array.from({length: 16}, (_, i) => { const [x, y] = P(-1230 + i * 145, 160, 172); return <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={9} ry={12} fill="#0f3038" /><path d={`M0 0L${7 * Math.cos(go * TAU * 2 + i)} ${10 * Math.sin(go * TAU * 2 + i)}`} stroke="#c9ede6" strokeWidth={3} /></g>; })}
      {/* kotak bahagian belakang terowong */}
      {items.map((x, i) => x < 0 ? <g key={i}><Box x={x + (x > -260 ? jam : 0)} y={-30} z={197} a={130} b={130} h={112} c={BX} /><path d={face([[x + 52, -30, 310], [x + 78, -30, 310], [x + 78, 100, 310], [x + 52, 100, 310]])} fill="#fff0cf" /><path d={face([[x + 52, 100, 265], [x + 78, 100, 265], [x + 78, 100, 310], [x + 52, 100, 310]])} fill="#f7dcae" /></g> : null)}
      {/* mesin terowong */}
      <Box x={0} y={-130} z={195} a={260} b={40} h={210} c={ST} /><Box x={0} y={140} z={0} a={260} b={60} h={405} c={ST} /><Box x={0} y={-130} z={405} a={260} b={330} h={56} c={['#e7fff9', '#5cb9ae', '#2f8981']} />
      <path d={face([[30, 200, 250], [230, 200, 250], [230, 200, 370], [30, 200, 370]])} fill="#0b2f38" />{[0, 1, 2, 3, 4, 5].map((i) => { const h = (halt > 0.5 ? 92 - i * 15 : 40 + 40 * Math.abs(wave(t, 3, i * 0.13))); return <path key={i} d={face([[46 + i * 29, 201, 260], [64 + i * 29, 201, 260], [64 + i * 29, 201, 260 + h], [46 + i * 29, 201, 260 + h]])} fill={halt > 0.5 ? '#ff6a4d' : '#7ff0d8'} />; })}
      <path d={face([[260, -88, 197], [260, 138, 197], [260, 138, 385], [260, -88, 385]])} fill="#082a31" />
      {items.map((x, i) => x >= 0 && x < 870 ? <g key={i} opacity={x > 780 ? (870 - x) / 90 : 1}><Box x={x + 262 > 262 && x < 262 ? 262 : x} y={-30} z={197} a={x < 262 ? Math.max(1, x + 130 - 262) : 130} b={130} h={112} c={BX} />{x >= 262 && <path d={face([[x + 52, -30, 310], [x + 78, -30, 310], [x + 78, 100, 310], [x + 52, 100, 310]])} fill="#fff0cf" />}</g> : null)}
      {/* lampu amaran */}
      <Box x={90} y={-10} z={461} a={80} b={80} h={18} c={DK} />
      <g transform={`translate(${P(130, 30, 500)[0]} ${P(130, 30, 500)[1]})`}><circle r={430} fill="url(#r305)" opacity={halt * 0.9} />{halt > 0 && [0, Math.PI].map((o) => <path key={o} d={`M0 -14L${Math.cos(a + o) * 640 - 70 * Math.sin(a + o)} ${-14 + Math.sin(a + o) * 300 + 40 * Math.cos(a + o)}L${Math.cos(a + o) * 640 + 70 * Math.sin(a + o)} ${-14 + Math.sin(a + o) * 300 - 40 * Math.cos(a + o)}Z`} fill="#ff7a5a" opacity={halt * 0.22} />)}<path d="M-30 14V-26C-30 -66 30 -66 30 -26V14C30 26 -30 26 -30 14Z" fill={halt > 0.5 ? '#ff4b35' : '#9c3a34'} /><path d="M-16 6V-28C-16 -40 -8 -46 -2 -46" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} fill="none" /></g>
      <rect width={W} height={H} fill="#7a1010" opacity={halt * 0.1 * (1 + wave(t, 12))} /><g opacity={0}>{lx + ly}</g>
    </svg></AbsoluteFill>
  );
};
