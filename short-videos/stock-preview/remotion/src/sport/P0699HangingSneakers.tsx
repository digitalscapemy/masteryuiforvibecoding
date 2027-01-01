import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, Sv} from './P0601StartCorral';

const K = '#150b22', r = mulberry32(531), ST = seq(50, () => [r() * W, r() * 420, 0.8 + r() * 1.5, r()]);
const sag = (u: number, y0: number, y1: number, d: number) => lerp(y0, y1, u) + d * 4 * u * (1 - u);
/** Kasut tergantung pada wayar di lorong kota senja; siluet dari bawah. */
export const P0699HangingSneakers: React.FC = () => {
  const t = useT(), wind = (p: number) => 7 * wave(t, 2, p) + 3 * wave(t, 3, p * 1.7);
  const Shoe = ({a, f}: {a: number; f: number}) => <g transform={`rotate(${a}) scale(${f} 1)`}><path d="M10 -26C-10 -20 -26 10 -28 44C-30 80 -24 130 -8 158C6 176 28 172 34 152C40 126 36 96 44 66C50 40 46 4 34 -16C28 -28 18 -30 10 -26Z" fill={K} transform="rotate(-6)" /><path d="M44 62C38 96 42 126 36 152C32 168 18 176 6 172L12 182C30 186 46 174 50 154C54 128 50 98 56 70C62 42 58 0 42 -24L34 -16C46 4 50 36 44 62Z" fill="#3a1f45" transform="rotate(-6)" />{[10, 30, 50].map((y) => <path key={y} d={`M-20 ${y}L12 ${y - 8}`} stroke="#ffb27a" strokeWidth={5} opacity={0.5} strokeLinecap="round" transform="rotate(-6)" />)}</g>;
  const Pair = ({x, y, p, s = 1}: {x: number; y: number; p: number; s?: number}) => { const a = wind(p), b = wind(p - 0.06) + 5; return <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`rotate(${a + 4})`}><path d="M0 0Q-8 60 -14 118" stroke={K} strokeWidth={6} fill="none" /><g transform="translate(-16 140)"><Shoe a={8 + a * 0.5} f={1} /></g></g><g transform={`rotate(${b - 9})`}><path d="M0 0Q10 50 12 88" stroke={K} strokeWidth={6} fill="none" /><g transform="translate(12 110)"><Shoe a={-10 + b * 0.5} f={-1} /></g></g><circle r={10} fill={K} /></g>; };
  const W1 = (u: number) => sag(u, 190, 250, 110 + 8 * wave(t, 2)), W2 = (u: number) => sag(u, 330, 150, 130 + 8 * wave(t, 2, 0.3)), W3 = (u: number) => sag(u, 90, 120, 70 + 5 * wave(t, 1)), wire = (f: (u: number) => number, w: number) => <path d={'M' + seq(41, (i) => `${(i / 40) * W} ${f(i / 40).toFixed(1)}`).join('L')} stroke={K} strokeWidth={w} fill="none" />;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#33206b'], [0.4, '#a13f8a'], [0.72, '#ff7a5c'], [1, '#ffc46b']]} /><G id="sn" r s={[[0, '#fff0b8', 0.95], [0.3, '#ffd07a', 0.5], [1, '#ffb05c', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.3 + 0.3 * wave(t, 2, p)} />)}
      <circle cx={960} cy={900} r={480} fill="url(#sn)" /><circle cx={960} cy={900} r={120} fill="#fff3c9" />
      {seq(5, (i) => <rect key={i} x={[200, 620, 1100, 1380, 760][i] + 60 * wave(t, 1, i / 5)} y={[560, 640, 590, 690, 740][i]} width={[420, 300, 380, 300, 460][i]} height={12} rx={6} fill="#ffb27a" opacity={0.4} />)}
      {seq(15, (i) => <rect key={i} x={520 + i * 62} y={1000 - 90 * fr(i * 0.618) - (i > 3 && i < 11 ? 0 : 50)} width={58} height={200} fill="#8a3566" />)}
      {/* bangunan kiri dan kanan */}
      {[-1, 1].map((d) => <g key={d} transform={d > 0 ? `translate(${W} 0) scale(-1 1)` : ''}><path d="M0 0H210L260 1080H0Z" fill={K} /><path d="M210 0L260 1080L420 1080L300 300L230 0Z" fill="#24123a" /><path d="M0 560H330V600H0ZM0 820H370V862H0Z" fill={K} />{seq(6, (i) => seq(2, (j) => { const on = fr(i * 0.37 + j * 0.61 + (d > 0 ? 0.3 : 0)) > 0.45; return <rect key={`${i}${j}`} x={38 + j * 92} y={60 + i * 170} width={58} height={96} fill={on ? '#ffc46b' : '#2f1a48'} opacity={on ? 0.75 + 0.2 * wave(t, 1 + (i % 2), i * 0.2) : 1} />; }))}{seq(8, (i) => <path key={i} d={`M${214 + i * 18} 600V${560}M${250 + i * 15} 862v-44`} stroke={K} strokeWidth={6} />)}<path d="M232 600L360 820M360 600L240 820" stroke={K} strokeWidth={7} opacity={0.9} /></g>)}
      {wire(W3, 5)}{wire(W1, 8)}{wire(W2, 8)}
      {[[0.36, W1, 0, 1], [0.5, W1, 0.2, 1.15], [0.62, W2, 0.45, 0.92]].map(([u, f, p, s], i) => <Pair key={i} x={(u as number) * W} y={(f as (u: number) => number)(u as number)} p={p as number} s={s as number} />)}
      {/* burung */}
      {[[0.25, W3, 0], [0.29, W3, 1], [0.71, W1, 2], [0.745, W1, 3], [0.55, W3, 4]].map(([u, f, k], i) => { const x = (u as number) * W, y = (f as (u: number) => number)(u as number), h = Math.max(0, wave(t, 2, i * 0.23)) ** 6 * 12, d = i % 2 ? -1 : 1; return <g key={i} transform={`translate(${x} ${y - h}) scale(${d * 1.1} 1.1)`}><path d="M-34 -8C-20 -14 -14 -40 10 -44C26 -46 32 -34 30 -24C26 -8 8 0 -8 0L-52 16Z" fill={K} /><path d="M28 -36L44 -31L29 -27Z" fill={K} /><path d={`M-2 0v${8 + h}M8 -2v${10 + h}`} stroke={K} strokeWidth={3.5} /><circle cx={19} cy={-34} r={2.5} fill="#ffc46b" />{k === 4 && <path d={`M-10 -22Q-40 ${-40 - 16 * Math.max(0, wave(t, 6))} -60 -20L-20 -8Z`} fill={K} />}</g>; })}
      {[0, 0.5].map((o, i) => { const u = fr(t + o), x = lerp(1760, 160, u), y = 480 + i * 60 - 120 * u, w = 15 * wave(t, 9, o); return <path key={i} d={`M${x - 36} ${y - w}Q${x - 14} ${y - 10} ${x} ${y}Q${x + 14} ${y - 10} ${x + 36} ${y - w}Q${x + 12} ${y + 2} ${x} ${y + 9}Q${x - 12} ${y + 2} ${x - 36} ${y - w}Z`} fill={K} opacity={Math.min(1, u * 8, (1 - u) * 8)} />; })}
      <path d={`M0 ${H}`} opacity={TAU * 0} />
    </Sv>
  );
};
