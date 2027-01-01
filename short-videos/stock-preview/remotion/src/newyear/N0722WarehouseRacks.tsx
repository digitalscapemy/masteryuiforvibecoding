import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const P = (x: number, y: number, z = 0) => { const p = iso(x, y, z); return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`; };
const Bx = ({x, y, z, w, d, h, a, b, c}: any) => <g><path d={`M${P(x, y + d, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x, y + d, z)}Z`} fill={b} /><path d={`M${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x + w, y + d, z)}L${P(x + w, y, z)}Z`} fill={c} /><path d={`M${P(x, y, z + h)}L${P(x + w, y, z + h)}L${P(x + w, y + d, z + h)}L${P(x, y + d, z + h)}Z`} fill={a} /></g>;
const K = 50, CC = [['#ffb765', '#ef8a2c', '#c46a17'], ['#7fd0ea', '#3fa3cc', '#2a7ea6'], ['#ffb765', '#ef8a2c', '#c46a17'], ['#7fd0ea', '#3fa3cc', '#2a7ea6']];
/** Forklift isometrik di gudang dengan rak berisi kotak yang menyusun 2028. */
export const N0722WarehouseRacks: React.FC = () => {
  const t = useT();
  const g = (i: number, j: number) => pulse(t * 2, (i + j) / 30, 0.05), fx = 560 + 430 * wave(t, 1), fd = Math.cos(TAU * t) > 0 ? 1 : -1, lift = 40 + 34 * wave(t, 2, 0.2);
  return (
    <AbsoluteFill style={{background: '#e8edf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f9fb" /><stop offset="1" stopColor="#cdd8e2" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />
<g transform="translate(440 470) scale(0.9)"><path d={`M${P(-120, -60)}L${P(1330, -60)}L${P(1330, 560)}L${P(-120, 560)}Z`} fill="#b9c6d2" /><path d={`M${P(-120, 150)}L${P(1330, 150)}M${P(-120, 430)}L${P(1330, 430)}`} stroke="#ffd24a" strokeWidth={9} strokeDasharray="40 22" />
  {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => <Bx key={'s' + j} x={-10} y={0} z={j * (K + 8) - 8} w={23 * K + 20} d={54} h={7} a="#6f86a0" b="#4f6680" c="#3c5068" />)}{Array.from({length: 7}, (_, r) => Array.from({length: 23}, (_, i) => { const j = 6 - r, hit = CELLS.find((c) => c[0] === i && c[1] === j), q = g(i, r); return hit ? <g key={i + '-' + r} transform={`translate(${-q * 9 * 0.866} ${q * 9 * 0.5 + 0})`}><Bx x={i * K + 4} y={4} z={r * (K + 8)} w={K - 7} d={44} h={K - 7} a={CC[hit[2] as number][0]} b={CC[hit[2] as number][1]} c={CC[hit[2] as number][2]} /><path d={`M${P(i * K + 18, 48, r * (K + 8) + K - 7)}L${P(i * K + 18, 48, r * (K + 8) + 24)}L${P(i * K + 28, 48, r * (K + 8) + 24)}L${P(i * K + 28, 48, r * (K + 8) + K - 7)}Z`} fill="#fff" opacity={0.6} /></g> : null; }))}{Array.from({length: 24}, (_, i) => i % 6 === 5 || i === 0 || i === 23 ? <Bx key={'p' + i} x={(i === 0 ? -0.2 : i === 23 ? 23.05 : i + 0.35) * K} y={50} z={-8} w={10} d={7} h={7 * (K + 8) + 24} a="#ff7a4a" b="#e85a2c" c="#b8401a" /> : null)}
  <g>{[[60, 470], [300, 500], [980, 480]].map(([x, y], i) => <g key={i}><Bx x={x} y={y} z={0} w={86} d={56} h={8} a="#d9a86a" b="#b98646" c="#96682e" /><Bx x={x + 6} y={y + 4} z={8} w={46} d={46} h={40} a={CC[i % 2][0]} b={CC[i % 2][1]} c={CC[i % 2][2]} /></g>)}</g>
  <g><path d={`M${P(fx - 20, 250)}L${P(fx + 210, 250)}L${P(fx + 210, 356)}L${P(fx - 20, 356)}Z`} fill="#5f7286" opacity={0.4} />{fd < 0 && <><Bx x={fx - 76} y={270} z={lift} w={76} d={62} h={6} a="#d9a86a" b="#b98646" c="#96682e" /><Bx x={fx - 70} y={276} z={lift + 6} w={58} d={50} h={52} a="#ffb765" b="#ef8a2c" c="#c46a17" /><Bx x={fx + 4} y={274} z={6} w={9} d={54} h={150} a="#55636f" b="#3c4854" c="#2b353f" /></>}<Bx x={fx + 20} y={336} z={0} w={34} d={14} h={30} a="#2b353f" b="#1d252d" c="#12181e" /><Bx x={fx + 116} y={336} z={0} w={34} d={14} h={30} a="#2b353f" b="#1d252d" c="#12181e" /><Bx x={fx + 14} y={266} z={16} w={146} d={74} h={42} a="#ffdb5c" b="#f2b92c" c="#c9921a" /><Bx x={fx + 104} y={270} z={58} w={54} d={66} h={22} a="#55636f" b="#3c4854" c="#2b353f" />{[[24, 330], [98, 330], [24, 270], [98, 270]].map(([a, b], i) => <Bx key={i} x={fx + a} y={b} z={58} w={6} d={6} h={80} a="#55636f" b="#3c4854" c="#2b353f" />)}<Bx x={fx + 16} y={264} z={138} w={98} d={78} h={7} a="#ffdb5c" b="#f2b92c" c="#c9921a" />{fd > 0 && <><Bx x={fx + 166} y={274} z={6} w={9} d={54} h={150} a="#55636f" b="#3c4854" c="#2b353f" /><Bx x={fx + 180} y={270} z={lift} w={76} d={62} h={6} a="#d9a86a" b="#b98646" c="#96682e" /><Bx x={fx + 188} y={276} z={lift + 6} w={58} d={50} h={52} a="#7fd0ea" b="#3fa3cc" c="#2a7ea6" /></>}<circle cx={iso(fx + 64, 300, 152)[0]} cy={iso(fx + 64, 300, 152)[1]} r={9 + 9 * Math.max(0, wave(t, 10))} fill="#ff6a3c" opacity={0.8} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
