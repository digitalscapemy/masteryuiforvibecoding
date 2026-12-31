import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pixel art: dewan tuntutan bagasi kosong pada waktu malam, satu bagasi sahaja berpusing atas tali sawat. */
const U = 8, r = mulberry32(349); // 240 × 135 piksel
const R: React.FC<{x: number; y: number; w: number; h: number; c: string; o?: number}> = ({x, y, w, h, c, o}) => <rect x={Math.round(x) * U} y={Math.round(y) * U} width={w * U} height={h * U} fill={c} opacity={o} />;
const STAR = Array.from({length: 34}, () => ({x: Math.floor(r() * 240), y: 30 + Math.floor(r() * 28), p: r()}));
const CITY = Array.from({length: 26}, (_, i) => ({x: i * 10 - 6, h: 6 + Math.floor(r() * 18), w: 8 + Math.floor(r() * 4), l: Array.from({length: 6}, () => r() > 0.6)}));
const DOTS = Array.from({length: 5}, () => Array.from({length: 34}, () => r()));
const Case: React.FC<{x: number; y: number}> = ({x, y}) => <g><R x={x + 9} y={y - 31} w={2} h={7} c="#5a4a88" /><R x={x + 21} y={y - 31} w={2} h={7} c="#5a4a88" /><R x={x + 9} y={y - 32} w={14} h={2} c="#7a68b0" /><R x={x + 1} y={y - 24} w={30} h={22} c="#ffc628" /><R x={x} y={y - 23} w={32} h={20} c="#ffc628" /><R x={x + 1} y={y - 24} w={30} h={2} c="#ffe88a" /><R x={x} y={y - 6} w={32} h={3} c="#d18a14" /><R x={x + 1} y={y - 3} w={30} h={1} c="#a86408" /><R x={x + 6} y={y - 24} w={3} h={22} c="#d18a14" /><R x={x + 23} y={y - 24} w={3} h={22} c="#d18a14" /><R x={x + 13} y={y - 18} w={7} h={7} c="#e8443e" /><R x={x + 14} y={y - 17} w={3} h={3} c="#ff8f7a" /><R x={x + 3} y={y - 2} w={5} h={2} c="#2a1c4c" /><R x={x + 24} y={y - 2} w={5} h={2} c="#2a1c4c" /></g>;
export const W349LoneSuitcase: React.FC = () => {
  const t = useT(), bx = -50 + ((t + 0.42) % 1) * 340 + 0.3, sl = (t * 12 * 20 + 0.3) % 12, pl = -40 + ((t * 1 + 0.1) % 1) * 320 + 0.3;
  return (
    <AbsoluteFill style={{background: '#1d1440'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="crispEdges">
      <R x={0} y={0} w={240} h={135} c="#2a1d5c" /><R x={0} y={0} w={240} h={10} c="#3b2a7a" />{Array.from({length: 12}, (_, i) => <g key={i}><R x={i * 20 + 4} y={3} w={12} h={3} c="#ffe88a" o={i === 7 ? (wave(t, 11) + wave(t, 7) > 0 ? 1 : 0.2) : 1} /><R x={i * 20 + 2} y={6} w={16} h={1} c="#8a6cd0" /></g>)}
      {/* tingkap malam */}
      <R x={0} y={28} w={240} h={46} c="#120c30" /><R x={0} y={58} w={240} h={16} c="#2b1a5a" />{STAR.map((s, i) => <R key={i} x={s.x} y={s.y} w={1} h={1} c="#e8dcff" o={wave(t, 2, s.p) > -0.3 ? 0.9 : 0.25} />)}{CITY.map((c, i) => <g key={i}><R x={c.x} y={74 - c.h} w={c.w} h={c.h} c={i % 2 ? '#241650' : '#1b1142'} />{c.l.map((l, k) => l && k * 3 < c.h - 3 ? <R key={k} x={c.x + 2 + (k % 2) * 3} y={76 - c.h + k * 3} w={1} h={1} c="#ffc628" /> : null)}</g>)}
      {/* pesawat lalu di luar */}<g><R x={pl} y={40} w={14} h={3} c="#b8a8e8" /><R x={pl - 2} y={36} w={3} h={5} c="#b8a8e8" /><R x={pl + 4} y={43} w={5} h={2} c="#8a7ac0" /><R x={pl + 13} y={40} w={2} h={2} c="#ffe88a" /><R x={pl - 2} y={35} w={1} h={1} c={wave(t, 10) > 0 ? '#ff4a4a' : '#5a1a3a'} /></g>
      {[0, 48, 96, 144, 192, 237].map((x) => <R key={x} x={x} y={28} w={3} h={46} c="#4a3690" />)}<R x={0} y={26} w={240} h={2} c="#6a50b8" /><R x={0} y={74} w={240} h={3} c="#6a50b8" />
      {/* paparan tanpa tulisan: grid titik */}
      <R x={150} y={11} w={76} h={16} c="#0d0824" /><R x={150} y={11} w={76} h={1} c="#6a50b8" />{DOTS.map((row, y) => row.map((v, x) => <R key={`${y}${x}`} x={153 + x * 2 + (x > 16 ? 2 : 0)} y={14 + y * 2} w={1} h={1} c={y === Math.floor((t * 5 + 0.05) % 5) ? '#ff5a3c' : '#ffc628'} o={v > 0.42 ? 1 : 0.12} />))}
      {/* dinding bawah + lantai */}
      <R x={0} y={77} w={240} h={14} c="#33246e" /><R x={0} y={91} w={240} h={44} c="#4a3a7c" />{Array.from({length: 9}, (_, y) => Array.from({length: 17}, (_, x) => (x + y) % 2 ? <R key={`${y}${x}`} x={x * 16 - (y % 2) * 4} y={91 + y * 5} w={16} h={5} c="#54438a" /> : null))}
      {/* tiang pembahagi */}{[14, 40].map((x) => <g key={x}><R x={x} y={98} w={2} h={22} c="#ffc628" /><R x={x - 2} y={120} w={6} h={2} c="#d18a14" /></g>)}<R x={16} y={100} w={24} h={2} c="#e8443e" />
      {/* tali sawat */}
      <R x={-4} y={124} w={250} h={2} c="#1a1038" o={0.6} /><R x={0} y={112} w={240} h={13} c="#8f86a8" /><R x={0} y={112} w={240} h={2} c="#c9c2dc" /><R x={0} y={122} w={240} h={3} c="#5f5680" /><R x={0} y={104} w={240} h={8} c="#1c1630" />
      {Array.from({length: 23}, (_, i) => <g key={i}><R x={-14 + i * 12 + sl} y={104} w={1} h={3} c="#4a4068" /><R x={-15 + i * 12 + sl} y={107} w={1} h={3} c="#4a4068" /><R x={-16 + i * 12 + sl} y={110} w={1} h={2} c="#4a4068" /></g>)}<R x={0} y={103} w={240} h={1} c="#5f5680" />{Array.from({length: 12}, (_, i) => <R key={i} x={6 + i * 20} y={116} w={8} h={3} c={i % 2 ? '#ffc628' : '#2a1c4c'} />)}
      <R x={bx + 2} y={108} w={30} h={2} c="#0d0824" o={0.6} /><Case x={bx} y={109} />
      {/* pokok pasu + troli kosong */}
      <g><R x={214} y={84} w={12} h={14} c="#e8443e" /><R x={212} y={82} w={16} h={3} c="#ff8f7a" />{[[216, 66, 3, 16], [222, 62, 3, 20], [210, 72, 4, 3], [226, 70, 5, 3], [212, 66, 3, 6], [228, 64, 3, 6]].map(([x, y, w, h], i) => <R key={i} x={x} y={y} w={w} h={h} c={i % 2 ? '#2f9e7a' : '#46c896'} />)}</g>
      <g><R x={66} y={78} w={2} h={18} c="#b8a8e8" /><R x={62} y={78} w={6} h={2} c="#e8443e" /><R x={68} y={94} w={26} h={2} c="#b8a8e8" /><R x={68} y={86} w={2} h={8} c="#8a7ac0" /><R x={70} y={97} w={3} h={3} c="#1a1038" /><R x={88} y={97} w={3} h={3} c="#1a1038" /></g>
    </svg></AbsoluteFill>
  );
};
