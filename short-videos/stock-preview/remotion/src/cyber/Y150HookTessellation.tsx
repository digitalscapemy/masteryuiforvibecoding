import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tessellation: petak bertukar menjadi ikan saling kunci; seekor dalam setiap kumpulan menelan mata kail. */
const TW = 260, TH = 170;
type P = [number, number];
// Tepi atas (0→TW) dan tepi kiri (0→TH); tepi bertentangan ialah salinan teranjak, jadi jubin sentiasa rapat.
const TOP: P[] = [[0, 0], [0.12, 0.02], [0.24, -0.1], [0.34, -0.3], [0.46, -0.34], [0.56, -0.2], [0.68, -0.08], [0.84, -0.03], [1, 0]];
const LEFT: P[] = [[0, 0], [0.13, 0.14], [0.26, 0.32], [0.33, 0.5], [0.26, 0.68], [0.13, 0.86], [0, 1]];
const curve = (p: P[]) => p.slice(1, -1).map((q, i) => { const n = p[i + 2], e = i === p.length - 3 ? n : [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2]; return `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; }).join('');

export const Y150HookTessellation: React.FC = () => {
  const t = useT();
  const COLS = ['#ff7f61', '#f7e4c6', '#23456e', '#2f7f93'];
  const dx = t * TW * 4;
  const tile = (m: number) => {
    const top = TOP.map(([a, b]) => [a * TW, b * TH * m] as P), left = LEFT.map(([a, b]) => [a * TW * m, b * TH] as P);
    const right = left.map(([x, y]) => [x + TW, y] as P), bot = top.map(([x, y]) => [x, y + TH] as P).reverse(), lr = [...left].reverse();
    return `M0 0${curve(top)}${curve(right)}${curve(bot)}${curve(lr)}Z`;
  };
  const cells: [number, number][] = []; for (let r = -2; r < 9; r++) for (let c = -7; c < 9; c++) cells.push([c, r]);
  return (
    <AbsoluteFill style={{background: '#152a47'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".14" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#0a1526" stopOpacity=".4" /></linearGradient></defs>
        <g transform="rotate(-10 960 540)">
          {[0, 1].map((pass) => cells.map(([c, r]) => {
            const x = c * TW + dx - 200, y = r * TH - 60, k = (((c + r * 2) % 4) + 4) % 4;
            // morf bergantung pada kedudukan skrin supaya jubin jiran sentiasa berkongsi m yang sama
            const m = 0.56 + 0.44 * wave(t, 1), f = Math.max(0, (m - 0.3) / 0.7), col = COLS[k], ink = k === 1 ? '#c9563c' : '#152a47', pale = k === 1 ? '#ff7f61' : '#fdf3e0';
            const ex = TW * (1 + 0.1 * m), my = TH * 0.5;
            return (
              <g key={`${pass},${c},${r}`} transform={`translate(${x} ${y})`}>
                {pass === 0 && <path d={tile(m)} fill={col} stroke="#152a47" strokeWidth={5} strokeLinejoin="round" />}
                {pass === 1 && <g opacity={f}>
                  <circle cx={ex - 4} cy={my - 24} r={12} fill={pale} /><circle cx={ex} cy={my - 24} r={6} fill="#152a47" />
                  <path d={`M${ex - 50} ${my - 58}Q${ex - 78} ${my} ${ex - 50} ${my + 60}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />
                  {[0, 1, 2].map((i) => <path key={i} d={`M${148 - i * 26} ${my - 32 + (i % 2) * 6}q-17 16 0 32M${148 - i * 26} ${my + 6 + (i % 2) * 6}q-17 16 0 32`} stroke={ink} strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />)}
                  <path d={`M${TW * 0.36} ${-TH * 0.18 * m}L${TW * 0.42} ${TH * 0.04}M${TW * 0.44} ${-TH * 0.22 * m}L${TW * 0.48} ${TH * 0.03}`} stroke={ink} strokeWidth={5} strokeLinecap="round" />
                </g>}
                {pass === 1 && k === 0 && <g transform={`translate(${ex + 30} ${my + 6}) rotate(${wave(t, 2, r * 0.17) * 7}) scale(${0.62 + 0.38 * f})`}><path d="M-34 0H26C62 0 62 48 26 48H18" fill="none" stroke="#152a47" strokeWidth={17} strokeLinecap="round" /><path d="M-34 0H26C62 0 62 48 26 48H18" fill="none" stroke="#ffd166" strokeWidth={8} strokeLinecap="round" /><path d="M24 34L-6 48L24 62Z" fill="#ffd166" stroke="#152a47" strokeWidth={5} strokeLinejoin="round" /></g>}
              </g>
            );
          }))}
        </g>
        <rect width={W} height={H} fill="url(#sh)" />
      </svg>
    </AbsoluteFill>
  );
};
