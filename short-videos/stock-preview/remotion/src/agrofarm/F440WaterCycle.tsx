import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pulau voxel isometrik: laut menyejat, awan terbentuk, hujan di gunung, sungai kembali ke laut melalui ladang. */
const N = 22, TW = 27, TH = 14.5, CX = 960, CY = 330;
const r = mulberry32(440);
type Cell = {i: number; j: number; h: number; k: string; v: number};
const noise = (i: number, j: number) => 0.6 * Math.sin(i * 0.9 + j * 0.4) + 0.5 * Math.sin(j * 1.1 - i * 0.3) + 0.4 * Math.sin((i + j) * 0.7);
// sungai: dari gunung (5,5) ke laut depan kanan
const RIV = new Map<string, number>(); { const p = [[5, 5], [6, 6], [6, 7], [7, 7], [8, 8], [8, 9], [9, 9], [10, 9], [10, 10], [11, 10], [12, 10], [12, 11], [13, 11], [13, 12], [14, 12], [15, 12], [15, 13], [16, 13], [17, 13], [17, 14]]; p.forEach(([a, b], n) => { RIV.set(`${a},${b}`, n); }); }
const CELLS: Cell[] = [];
for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
  const d = Math.hypot(i - 5, j - 5), sea = i + j * 0.42 + noise(i, j) * 0.7 > 21.5, m = 178 * Math.exp(-((d / 4.1) ** 2)) + noise(i, j) * 5 * Math.exp(-((d / 7) ** 2)); let h = 24 + m + Math.max(0, 9 - d) * 3, k = 'grass';
  if (sea) { h = 12; k = 'sea'; } else if (i + j * 0.42 + noise(i, j) * 0.7 > 19.9) { h = 20; k = 'sand'; } else if (h > 158) k = 'snow'; else if (h > 88) k = 'rock';
  else if (i < 17 && i > 9 && j > 13 && j < 21) k = (Math.floor((i - 10) / 3) + Math.floor((j - 14) / 3)) % 2 ? 'wheat' : 'soil';
  if (RIV.has(`${i},${j}`) && !sea) { k = 'river'; h -= 7; }
  CELLS.push({i, j, h: Math.round(h / 4) * 4, k, v: r()});
}
CELLS.sort((a, b) => a.i + a.j - b.i - b.j || a.i - b.i);
const C: Record<string, [number[], number[], number[]]> = {grass: [[134, 200, 92], [84, 146, 70], [108, 170, 78]], sea: [[82, 180, 222], [38, 116, 174], [56, 144, 200]], sand: [[246, 222, 160], [206, 168, 106], [226, 194, 130]], snow: [[250, 253, 255], [178, 200, 224], [214, 230, 246]], rock: [[160, 156, 170], [104, 100, 122], [130, 126, 146]], wheat: [[246, 206, 92], [204, 150, 54], [224, 178, 72]], soil: [[166, 112, 76], [112, 70, 48], [138, 90, 60]], river: [[116, 212, 240], [52, 140, 196], [80, 172, 220]]};
const css = (c: number[], k = 0) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v + k)))).join(',')})`;
const iso = (i: number, j: number): [number, number] => [CX + (i - j) * TW, CY + (i + j) * TH];
const TREES = new Map<string, number>(); CELLS.filter((c) => c.k === 'grass' && (c.v > 0.62)).forEach((c) => TREES.set(`${c.i},${c.j}`, 0.7 + r() * 0.6));
const Cloud: React.FC<{s: number; o: number; dark: number}> = ({s, o, dark}) => <g transform={`scale(${s})`} opacity={o}>{[[-86, 8, 40], [-44, -20, 52], [16, -32, 62], [70, -8, 46], [104, 14, 32], [0, 14, 56], [-40, 18, 44], [50, 20, 44]].map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q} fill={css([255 - 70 * dark, 255 - 58 * dark, 255 - 36 * dark])} /></g>)}<path d="M-124 20C-90 44 -40 46 0 56C50 64 100 56 134 20C140 44 110 62 50 70C-20 76 -110 66 -124 20Z" fill={css([176 - 40 * dark, 198 - 40 * dark, 226 - 30 * dark])} opacity={0.75} />{[[-60, -40], [2, -66], [58, -30]].map(([x, y], i) => <path key={i} d={`M${x - 14} ${y + 4}q14 -16 32 -8`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />)}</g>;

export const F440WaterCycle: React.FC = () => {
  const t = useT(), sm = (x: number) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#f4fbff" /><stop offset="0.6" stopColor="#cbe8f7" /><stop offset="1" stopColor="#93c7e6" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1f5a86" stopOpacity="0.5" /><stop offset="1" stopColor="#1f5a86" stopOpacity="0" /></radialGradient>
          <linearGradient id="vp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={CX} cy={1000} rx={680} ry={76} fill="url(#sh)" />
        {CELLS.map((c) => {
          const [x, y] = iso(c.i, c.j), n = RIV.get(`${c.i},${c.j}`) ?? 0; let h = c.h, k = (c.v - 0.5) * 14; const base = 52;
          if (c.k === 'sea') { const w = wave(t, 3, -(c.i * 0.9 + c.j * 0.4) / 9); h += 4 * w; k += 20 * w; } if (c.k === 'river') { k += 34 * wave(t, 6, -n / 6); h += 1.5 * wave(t, 6, -n / 6); }
          const [a, b, d] = C[c.k], top = y - h, tr = TREES.get(`${c.i},${c.j}`), L = c.j === N - 1 || true ? base : 0;
          return <g key={`${c.i}-${c.j}`}>
            <path d={`M${x - TW} ${top}L${x} ${top + TH}V${y + TH + L}L${x - TW} ${y + L}Z`} fill={css(b, k * 0.6)} /><path d={`M${x + TW} ${top}L${x} ${top + TH}V${y + TH + L}L${x + TW} ${y + L}Z`} fill={css(d, k * 0.6)} />
            {c.k !== 'sea' && c.k !== 'river' && c.h < 60 && <><path d={`M${x - TW} ${top + 13}L${x} ${top + TH + 13}V${y + TH + L}L${x - TW} ${y + L}Z`} fill="#8a5a3c" /><path d={`M${x + TW} ${top + 13}L${x} ${top + TH + 13}V${y + TH + L}L${x + TW} ${y + L}Z`} fill="#a87450" /></>}
            <path d={`M${x} ${top - TH}L${x + TW} ${top}L${x} ${top + TH}L${x - TW} ${top}Z`} fill={css(a, k)} stroke={css(a, k)} strokeWidth={0.7} />
            {c.k === 'river' && (n + Math.floor(t * 40)) % 1 === 0 && <path d={`M${x - 9} ${top + 1}l9 5`} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" opacity={0.35 + 0.35 * wave(t, 6, -n / 6)} />}
            {c.k === 'sea' && c.v > 0.7 && <path d={`M${x - 10} ${top}q5 -4 10 0t10 0`} stroke="#fff" strokeWidth={2.2} fill="none" opacity={0.45 + 0.35 * wave(t, 3, c.v)} />}
            {c.k === 'wheat' && [[-9, 0], [0, -4], [9, 0], [0, 5]].map(([u, v], q) => <path key={q} d={`M${x + u} ${top + v}l${2.5 * wave(t, 3, -c.i / 8 + q * 0.05)} -15`} stroke={q % 2 ? '#e6a93a' : '#ffe08a'} strokeWidth={4.4} strokeLinecap="round" />)}
            {c.k === 'soil' && [[-9, 0], [3, -5], [8, 3]].map(([u, v], q) => <g key={q}><circle cx={x + u} cy={top + v - 4} r={5.6} fill="#5fae4e" /><circle cx={x + u - 1.6} cy={top + v - 6} r={2.6} fill="#a5df7c" /></g>)}
            {tr && <g transform={`translate(${x} ${top}) scale(${tr})`}><path d="M-3 0V-16H3V0Z" fill="#7a4d36" /><path d="M-15 -11L0 -44L15 -11L0 -4Z" fill="#2f8060" /><path d="M0 -44L15 -11L0 -4Z" fill="#1f624e" /><path d="M-12 -26L0 -56L12 -26L0 -20Z" fill="#46a06f" /><path d="M0 -56L12 -26L0 -20Z" fill="#2b7a5a" /></g>}
            {c.i === 9 && c.j === 17 && <g transform={`translate(${x} ${top + 4})`}><path d="M-24 -10L0 2V-22L-24 -34Z" fill="#e8dccb" /><path d="M24 -10L0 2V-22L24 -34Z" fill="#fff6e6" /><path d="M-30 -32L-12 -56L12 -44L0 -18Z" fill="#c9493a" /><path d="M0 -18L12 -44L30 -32Z" fill="#fff6e6" /><path d="M8 -4V-16L16 -20V-8Z" fill="#7a4d36" /></g>}
          </g>;
        })}
        {/* sejatan */}
        {[[18, 6], [19, 11], [20, 4], [18.5, 16], [20, 14], [16.5, 19.5]].map(([i, j], k) => { const [x, y] = iso(i, j); return Array.from({length: 2}, (_, m) => { const p = (t * 3 + k * 0.17 + m * 0.5) % 1; return <path key={`${k}${m}`} transform={`translate(${x} ${y - 30 - p * 190})`} d={`M0 60C${14 * Math.sin(p * 6)} 40 -14 24 0 4S14 -30 0 -52`} stroke="url(#vp)" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * p)} />; }); })}
        {/* awan: lahir atas laut, bergerak ke gunung sambil gelap, hujan, hilang */}
        {[0, 0.34, 0.67].map((o, k) => {
          const p = (t + o) % 1, s = sm(p / 0.2) * (1 - 0.35 * sm((p - 0.8) / 0.2)), [x0, y0] = iso(19, 7 + k * 2), [x1, y1] = iso(5.5, 5 + k * 1.2), q = sm((p - 0.1) / 0.5), x = x0 + (x1 - x0) * q, y = y0 - 240 + (y1 - 236 - (y0 - 240)) * q - 40 * Math.sin(Math.PI * q), rn = sm((p - 0.5) / 0.1) * (1 - sm((p - 0.88) / 0.1)), op = sm(p / 0.1) * (1 - sm((p - 0.9) / 0.1));
          return <g key={k}>{rn > 0.02 && Array.from({length: 20}, (_, i) => { const v = (t * 12 + i * 0.381) % 1, dx = -80 + ((i * 37) % 170); return <path key={i} d={`M${x + dx} ${y + 50 + v * 130}l-3 20`} stroke="#3f9ad9" strokeWidth={4.4} strokeLinecap="round" opacity={rn * Math.sin(Math.PI * v)} />; })}<g transform={`translate(${x} ${y})`}><Cloud s={0.3 + 0.75 * s} o={op} dark={sm((p - 0.35) / 0.2) * (1 - 0.5 * sm((p - 0.8) / 0.2))} /></g></g>;
        })}
        {[0, 1, 2].map((i) => { const a = TAU * (t + i / 3), x = CX + 560 * Math.cos(a), y = 300 + 90 * Math.sin(a), f = Math.abs(wave(t, 14, i * 0.2)) * 12; return <path key={i} d={`M${x - 20} ${y - f}Q${x - 8} ${y - 6} ${x} ${y}Q${x + 8} ${y - 6} ${x + 20} ${y - f}`} stroke="#41648a" strokeWidth={4.6} fill="none" strokeLinecap="round" opacity={0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
