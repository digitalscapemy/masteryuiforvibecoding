import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** kertas dinding bunga enam puluhan dengan 2028: bunga mengembang bergilir. */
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
const L = yr(960, 300, 260, 480, 120, 2, 0.45);
const K = [['#f0a32f', '#d9541e', '#7a2d12'], ['#f6d98a', '#c6862b', '#5b3a14'], ['#e9783a', '#f7d27c', '#8f2f16']];
const FL = (() => { const o: {x: number; y: number; k: number; i: number}[] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) o.push({x: i * 240 + (j % 2) * 120, y: j * 216, k: (i + j * 2) % 3, i: i + j}); return o; })();

export const N0923RetroWallpaperYear: React.FC = () => {
  const t = useT();
const fl = (k: string[], p: number) => <>{rep(8, (i) => <path key={i} d="M0 0C-44 -36 -40 -96 0 -104C40 -96 44 -36 0 0Z" transform={`rotate(${i * 45}) scale(${1 + 0.1 * wave(t, 2, p)})`} fill={k[0]} stroke={k[2]} strokeWidth={3} />)}{rep(8, (i) => <path key={i} d="M0 0C-26 -22 -24 -60 0 -66C24 -60 26 -22 0 0Z" transform={`rotate(${i * 45 + 22.5}) scale(${1 + 0.16 * wave(t, 2, p + 0.1)})`} fill={k[1]} />)}<circle r={26} fill={k[2]} /><circle r={14} fill={k[0]} /></>;
  return (
    <AbsoluteFill style={{background: '#6f7d2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#6f7d2c" />{rep(9, (i) => <rect key={i} x={i * 240 - 60} width={120} height={H} fill="#7b8a33" />)}
<path d={rep(9, (i) => `M${i * 240} -20C${i * 240 + 120} 140 ${i * 240 - 120} 290 ${i * 240} 450S${i * 240 - 120} 760 ${i * 240} 900S${i * 240 + 60} 1050 ${i * 240} 1120`).join('')} stroke="#4f5b1c" strokeWidth={8} fill="none" />
{FL.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${22.5 * wave(t, 1, f.i * 0.11)})`}><g transform="rotate(20)"><path d="M90 20C130 -10 170 10 180 50C140 60 105 50 90 20Z" fill="#a9b64a" stroke="#4f5b1c" strokeWidth={3} /></g>{fl(K[f.k], f.i * 0.13)}</g>)}
<rect x={130} y={196} width={1660} height={688} rx={344} fill="#f7e6bd" stroke="#7a2d12" strokeWidth={10} /><rect x={156} y={222} width={1608} height={636} rx={318} fill="none" stroke="#d9541e" strokeWidth={5} />
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{L.map((g, i) => { const k = K[[0, 2, 0, 2][i]]; return <g key={i}><path d={dp(g)} stroke={k[2]} strokeWidth={96} /><path d={dp(g)} stroke={k[0]} strokeWidth={82} /><path d={dp(g)} stroke={k[1]} strokeWidth={50} /><path d={dp(g)} stroke="#f7e6bd" strokeWidth={22} /><path d={dp(g)} stroke="#7a2d12" strokeWidth={8} strokeDasharray="0.1 30" strokeDashoffset={-30 * md(t * 3)} /></g>; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
