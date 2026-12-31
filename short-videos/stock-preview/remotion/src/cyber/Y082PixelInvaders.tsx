import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {H, mulberry32, W} from '../lib';

const N = 120, r = mulberry32(182);
const SPR = [
  [['....11....', '1..1111..1', '.11.11.11.', '..111111..', '111.11.111', '..111111..', '.11.11.11.', '1...11...1'], ['....11....', '...1111...', '111.11.111', '..111111..', '.11.11.11.', '1.111111.1', '..1.11.1..', '.1..11..1.']],
  [['.1..11..1.', '..111111..', '.11111111.', '111.11.111', '111.11.111', '.11111111.', '..111111..', '.1..11..1.'], ['1...11...1', '.11111111.', '..111111..', '.11.11.11.', '111.11.111', '..111111..', '.11111111.', '1...11...1']],
  [['..........', '.111......', '11.11.....', '11111..111', '..111.1111', '...1111.11', '....11..11', '..........'], ['..........', '..111.....', '.11.11....', '.111111..1', '....111.11', '....111111', '.....111.1', '..........']]];
const COL = ['#ff4fa8', '#7dff6a', '#4fe0ff'], ST = Array.from({length: 80}, () => [Math.floor(r() * 192), Math.floor(r() * 108), 1 + Math.floor(r() * 2), r()]);
const INV = Array.from({length: 4 * 9}, (_, i) => ({c: i % 9, w: Math.floor(i / 9)}));
const KILL: [number, number][] = [[24, 31], [48, 21], [66, 34], [84, 12], [102, 25]];
const Spr: React.FC<{m: string[]; x: number; y: number; f: string}> = ({m, x, y, f}) => <path d={m.map((row, j) => [...row].map((c, i) => (c === '1' ? `M${x + i} ${y + j}h1v1h-1Z` : '')).join('')).join('')} fill={f} />;
const SHIP = ['......11......', '.....1..1.....', '..1111111111..', '.111111111111.', '.111111111111.', '.111111111111.', '..1111111111..', '....111111....'];
/** Penceroboh malware pixel art: barisan melangkah kiri kanan, kapal perisai menembak dan meletupkan pepijat, deretan pelayan dilindungi. */
export const Y082PixelInvaders: React.FC = () => {
  const q = Math.floor((useCurrentFrame() + 4) / 5) % N, st = Math.floor(q / 5) % 24, ph = st < 12 ? st : 24 - st, ox = 20 + ph * 3, an = Math.floor(q / 5) % 2;
  const pos = (i: number, k: number) => { const s2 = Math.floor(k / 5) % 24, p2 = s2 < 12 ? s2 : 24 - s2; return [20 + p2 * 3 + INV[i].c * 14 + (INV[i].w % 2) * 7, 12 + INV[i].w * 12]; };
  // kapal bergerak ke sasaran seterusnya
  let sx = 0; for (let k = 0; k < KILL.length; k++) { const a = KILL[k], b = KILL[(k + 1) % KILL.length], t0 = a[0], t1 = b[0] + (k === KILL.length - 1 ? N : 0), qq = q < KILL[0][0] ? q + N : q; if (qq >= t0 && qq < t1) { const xa = pos(a[1], a[0])[0] + 5, xb = pos(b[1], b[0])[0] + 5, u = Math.min(1, Math.max(0, (qq - t0 + 6) / (t1 - t0 - 6))); sx = Math.round(xa + (xb - xa) * Math.min(1, u)); } }
  return (
    <AbsoluteFill style={{background: '#07060f'}}>
      <svg viewBox="0 0 192 108" width={W} height={H} shapeRendering="crispEdges">
        <rect width={192} height={108} fill="#0a0818" /><rect y={70} width={192} height={38} fill="#110d2a" /><rect y={88} width={192} height={20} fill="#1a1440" />
        {ST.map(([x, y, k, p], i) => <rect key={i} x={x} y={(y + Math.floor((q * k * 108) / N)) % 108} width={1} height={1} fill={p > 0.6 ? '#8f86ff' : p > 0.3 ? '#fff' : '#4a4590'} />)}
        {/* bumi litar */}
        <rect y={101} width={192} height={7} fill="#1f8f5a" /><rect y={101} width={192} height={1} fill="#7dff6a" />{Array.from({length: 24}, (_, i) => <g key={i}><rect x={i * 8 + 2} y={103} width={4} height={1} fill="#0f5a38" /><rect x={i * 8 + ((q + i * 3) % 8)} y={105} width={2} height={1} fill="#c9ff9a" /></g>)}
        {INV.map((v, i) => { const k = KILL.find((x) => x[1] === i), d = k ? q - k[0] : -1, dead = k && d >= 0 && q < 112, x = ox + v.c * 14 + (v.w % 2) * 7, y = 12 + v.w * 12, back = k && q >= 112 && q < 118 && q % 2 === 0;
          if (dead && d < 6) return <g key={i}>{[[0, 0], [8, 1], [2, 6], [7, 7], [4, 3], [-1, 4], [10, 4], [5, -2]].map(([a, b], n) => <rect key={n} x={x + a + Math.round((a - 4) * d * 0.25)} y={y + b + Math.round((b - 3) * d * 0.25)} width={d < 3 ? 2 : 1} height={d < 3 ? 2 : 1} fill={n % 2 ? '#fff27a' : '#ff7a3c'} />)}</g>;
          if (dead || back) return null; const s = v.w === 0 ? 2 : v.w === 1 ? 0 : v.w === 2 ? 1 : 0; return <Spr key={i} m={SPR[s][an]} x={x} y={y} f={COL[v.w === 3 ? 0 : s === 2 ? 2 : s]} />; })}
        {/* tembakan */}
        {KILL.map(([k, i], n) => { const [x, y] = pos(i, k), d = k - q, T = 10; return d > 0 && d <= T && <g key={n}><rect x={x + 5} y={y + 8 + Math.round((d / T) * (88 - y - 8))} width={1} height={4} fill="#fff" /><rect x={x + 4} y={y + 9 + Math.round((d / T) * (88 - y - 8))} width={3} height={2} fill="#4fe0ff" opacity={0.6} /></g>; })}
        {/* peluru musuh */}
        {[[14, 3], [54, 7], [90, 1]].map(([k, c], n) => { const d = q - k, x = pos(27 + c, k)[0] + 5; return d >= 0 && d < 18 && <g key={n}><rect x={x + (d % 2)} y={56 + d * 2} width={1} height={2} fill="#ff4fa8" /><rect x={x + ((d + 1) % 2)} y={58 + d * 2} width={1} height={2} fill="#ffb0da" /></g>; })}
        {/* kubu */}
        {[18, 62, 106, 150].map((x, i) => <g key={x}><rect x={x} y={78} width={16} height={9} fill="#3a4a9a" /><rect x={x} y={78} width={16} height={1} fill="#8fa0ff" />{[0, 1].map((k) => <g key={k}><rect x={x + 1} y={80 + k * 4} width={14} height={2} fill="#161c48" /><rect x={x + 2} y={80 + k * 4} width={1} height={1} fill={(q + i * 7 + k * 11) % 20 < 12 ? '#7dff6a' : '#2f7a3a'} /><rect x={x + 5} y={80 + k * 4} width={7} height={1} fill="#5f70c8" /></g>)}</g>)}
        <Spr m={SHIP} x={sx - 7} y={92} f="#4fe0ff" /><rect x={sx - 1} y={92} width={2} height={5} fill="#fff" /><rect x={sx - 5} y={98} width={2} height={1} fill="#1f7fb0" /><rect x={sx + 3} y={98} width={2} height={1} fill="#1f7fb0" />
        {/* bar nyawa dan perisai */}
        {[0, 1, 2].map((i) => <Spr key={i} m={['.11.11.', '1111111', '1111111', '.11111.', '..111..', '...1...']} x={5 + i * 9} y={3} f="#ff4f6a" />)}<rect x={140} y={4} width={47} height={4} fill="#2a2458" /><rect x={141} y={5} width={22 + (q >= 24 ? 4 : 0) + (q >= 48 ? 4 : 0) + (q >= 66 ? 4 : 0) + (q >= 84 ? 4 : 0) + (q >= 102 ? 6 : 0)} height={2} fill="#7dff6a" />
      </svg>
    </AbsoluteFill>
  );
};
