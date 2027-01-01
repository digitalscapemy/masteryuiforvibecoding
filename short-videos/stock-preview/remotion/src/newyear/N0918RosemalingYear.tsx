import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** 2028 berhias bunga gulung rakyat Nordik: sulur tumbuh dan bergoyang. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 330, 230, 400, 130, 2, 0.45);
const sc = (x: number, y: number, r: number, s: number, f: number, c: string, c2: string) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * f} ${s})`}><path d="M0 0C60 -80 170 -70 180 10C188 76 110 96 96 46C88 14 126 6 132 30C110 20 112 50 130 50C160 40 150 -20 104 -24C60 -26 30 0 0 0Z" fill={c} /><path d="M10 -6C60 -66 150 -58 164 4" stroke={c2} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M36 -40C20 -90 60 -110 76 -66C64 -60 48 -52 36 -40ZM90 -64C90 -112 136 -112 130 -58C118 -62 104 -66 90 -64Z" fill={c2} /></g>;
const fl = (x: number, y: number, s: number, a: number) => <g key={`f${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{rep(8, (i) => <path key={i} d="M0 0C-24 -30 -22 -66 0 -74C22 -66 24 -30 0 0Z" transform={`rotate(${i * 45})`} fill={i % 2 ? '#d1453b' : '#e8695a'} stroke="#fdf3df" strokeWidth={3} />)}<circle r={22} fill="#f0b94a" stroke="#fdf3df" strokeWidth={3} />{rep(8, (i) => <circle key={i} cx={Math.cos(i * 0.785) * 13} cy={Math.sin(i * 0.785) * 13} r={2.6} fill="#8a4a1a" />)}</g>;

export const N0918RosemalingYear: React.FC = () => {
  const t = useT();
const w = (p: number) => 4 * wave(t, 1, p);
  return (
    <AbsoluteFill style={{background: '#17365c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#17365c" />{rep(8, (i) => <g key={i}><rect x={i * 240} width={236} height={H} fill={i % 2 ? '#193b64' : '#163459'} /><path d={`M${i * 240 + 60} 0q30 540 -10 1080M${i * 240 + 150} 0q-30 500 20 1080`} stroke="#0f2947" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
<rect x={50} y={50} width={1820} height={980} rx={40} fill="none" stroke="#f0b94a" strokeWidth={7} /><rect x={70} y={70} width={1780} height={940} rx={30} fill="none" stroke="#fdf3df" strokeWidth={2.5} strokeDasharray="4 14" />
{[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b], i) => <g key={i} transform={`translate(960 540) scale(${a} ${b}) translate(-960 -540)`}>{sc(960, 205, -6 + w(0), 1.15, 1, '#d98a7a', '#fdf3df')}{sc(1180, 190, 8 + w(0.2), 1, 1, '#6fa58a', '#cfe6d3')}{sc(1400, 170, 4 + w(0.4), 1.05, 1, '#f0b94a', '#fdf3df')}{sc(1620, 190, 50 + w(0.6), 1, 1, '#6fa58a', '#cfe6d3')}{sc(1740, 360, 84 + w(0.8), 1, 1, '#d98a7a', '#fdf3df')}</g>)}
{[[960, 200, 1.2], [960, 880, 1.2], [1730, 210, 0.9], [190, 210, 0.9], [1730, 870, 0.9], [190, 870, 0.9]].map(([x, y, s], i) => fl(x, y, s * (1 + 0.06 * wave(t, 2, i * 0.2)), 22 * wave(t, 1, i * 0.1)))}
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{Y.map((g, i) => <g key={i}><path d={dp(g)} stroke="#0d2340" strokeWidth={92} transform="translate(6 9)" /><path d={dp(g)} stroke="#fdf3df" strokeWidth={88} /><path d={dp(g)} stroke="#c13a32" strokeWidth={74} /><path d={dp(g)} stroke="#f0b94a" strokeWidth={9} strokeDasharray="0.1 26" strokeDashoffset={-26 * md(t * 4)} /><path d={dp(g)} stroke="#fdf3df" strokeWidth={2.5} strokeDasharray="14 12" transform="translate(-20 -20)" opacity={0.8} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
