import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** 2028 poster Swiss senget: jalur merah meluncur silang. */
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
const L = yr(0, -250, 300, 500, 120, 3.4);

export const N0904SwissDiagonal: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#e0261b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#e0261b" />
<g transform="translate(1040 560) rotate(-14)">
<rect x={-1500} y={-470} width={3200} height={150} fill="#b81a12" />
{rep(9, (i) => { const y = -420 + i * 104, l = 500 + ((i * 7) % 5) * 190, x = -2100 + md(((i * 37) % 10) / 10 + t * (1 + (i % 2)) * (i % 3 === 2 ? -1 : 1)) * 4200; return <rect key={i} x={x - l / 2} y={y} width={l} height={i % 3 ? 14 : 34} fill={i % 2 ? '#111111' : '#ffffff'} />; })}
<g fill="none" strokeWidth={100} strokeLinejoin="miter" strokeMiterlimit={3}>{L.map((g, i) => <g key={i} transform={`translate(${14 * wave(t, 1, i * 0.12)} 0)`}><path d={dp(g)} stroke="#111111" transform="translate(16 18)" /><path d={dp(g)} stroke="#ffffff" /></g>)}</g>
<rect x={-1500} y={330} width={3200} height={10} fill="#ffffff" /><circle cx={-1000 + 120 * wave(t, 1)} cy={420} r={44} fill="#111111" /></g>
<path d="M110 120H520V134H110ZM110 156H400V170H110ZM110 192H460V206H110Z" fill="#fff" opacity={0.95} /><path d="M1810 900V980H1730" stroke="#fff" strokeWidth={12} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
