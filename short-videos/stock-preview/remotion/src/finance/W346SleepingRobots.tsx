import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Grid gaya Swiss dari atas: robot gudang bergerak pada lorong grid, bateri habis satu demi satu dan terhenti, kemudian dicas semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const G = 120, LM = '#c8f135', NV = '#0c1838', RD = '#ff4b4b';
// laluan segi empat tertutup: [kol, baris, lebar, tinggi, fasa, arah]
const RB: [number, number, number, number, number, number][] = [[1, 1, 3, 2, 0, 1], [6, 0, 2, 3, 0.4, -1], [10, 1, 4, 1, 0.15, 1], [1, 5, 2, 2, 0.6, -1], [5, 5, 4, 2, 0.3, 1], [11, 4, 3, 3, 0.8, -1], [4, 3, 2, 1, 0.5, 1], [9, 3, 1, 1, 0.1, -1]];
const loop = (w: number, h: number, u: number): [number, number, number] => { const L = 2 * (w + h), d = (((u % 1) + 1) % 1) * L; if (d < w) return [d, 0, 0]; if (d < w + h) return [w, d - w, 90]; if (d < 2 * w + h) return [w - (d - w - h), h, 180]; return [0, h - (d - 2 * w - h), 270]; };
export const W346SleepingRobots: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: NV}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={NV} />{Array.from({length: 17}, (_, x) => <path key={x} d={`M${x * G} 0V1080`} stroke="#1c2d5e" strokeWidth={3} />)}{Array.from({length: 10}, (_, y) => <path key={y} d={`M0 ${y * G}H1920`} stroke="#1c2d5e" strokeWidth={3} />)}
      {Array.from({length: 17}, (_, x) => Array.from({length: 10}, (_, y) => <rect key={`${x}${y}`} x={x * G - 7} y={y * G - 7} width={14} height={14} fill="#2b4080" />))}
      {/* rak: blok pepejal antara lorong */}
      {[[2, 1], [3, 1], [2, 2], [7, 1], [7, 2], [12, 1], [2, 6], [6, 6], [7, 6], [8, 6], [12, 5], [13, 5], [12, 6], [13, 6], [14, 1], [4, 7], [10, 6]].map(([x, y], i) => <g key={i} transform={`translate(${x * G - G / 2 + 0} ${y * G + G / 2 - 0})`} opacity={0.9}><rect x={-34} y={-34} width={68} height={68} fill="#25376f" /><path d="M-34 -34H34L-34 34Z" fill="#30478c" /></g>)}
      {RB.map(([c, q, w, h, ph, dr], i) => {
        const st = 0.12 + ((i * 5) % 8) * 0.062, run = 2, stopU = st, back = 0.76 + i * 0.012;
        // jarak: bergerak hingga st, berhenti, kemudian selesaikan pusingan penuh
        const s = t < stopU ? t : t < back ? stopU : stopU + ss((t - back) / (1 - back)) * (1 - stopU), v0 = s * run, slow = t < stopU ? 1 : 0, dead = ss((t - stopU) / 0.03) * (1 - ss((t - back + 0.03) / 0.05));
        const [dx, dy, a] = loop(w, h, dr * v0 + ph), X = (c + dx) * G, Y = (q + dy) * G + G, bat = t < stopU ? 1 - (t / stopU) * 0.92 + 0 : t < back - 0.1 ? 0.06 : 0.06 + 0.94 * ss((t - back + 0.1) / 0.1), full = t < stopU ? Math.max(0.06, bat) : bat;
        const trail = Array.from({length: 9}, (_, k) => loop(w, h, dr * (v0 - (k + 1) * 0.018) + ph));
        return <g key={i}><rect x={c * G} y={q * G + G} width={w * G} height={h * G} fill="none" stroke={dead > 0.5 ? '#4a2a4a' : '#3a5a2c'} strokeWidth={8} opacity={0.7} strokeDasharray="4 16" strokeLinecap="round" />
          {slow > 0 && trail.map((p, k) => <circle key={k} cx={(c + p[0]) * G} cy={(q + p[1]) * G + G} r={9 - k * 0.8} fill={LM} opacity={(1 - k / 9) * 0.5} />)}
          <g transform={`translate(${X} ${Y})`}>{dead > 0 && <circle r={76 + 14 * wave(t, 6, i * 0.2)} fill={RD} opacity={0.17 * dead} />}<rect x={-46} y={-46} width={92} height={92} rx={20} fill="#050b1e" opacity={0.6} transform="translate(8 10)" /><g transform={`rotate(${dr > 0 ? a : a + 180})`}><rect x={-46} y={-46} width={92} height={92} rx={20} fill={dead > 0.5 ? '#6a7390' : '#f3f6ff'} /><rect x={-34} y={-54} width={34} height={12} rx={6} fill="#8794bb" /><rect x={-34} y={42} width={34} height={12} rx={6} fill="#8794bb" /><path d="M24 -20L40 0L24 20" stroke={dead > 0.5 ? '#3d4663' : NV} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
            <rect x={-34} y={-17} width={52} height={34} rx={8} fill={NV} /><rect x={18} y={-7} width={6} height={14} rx={2} fill={NV} /><rect x={-28} y={-11} width={40 * full} height={22} rx={4} fill={full > 0.35 ? '#7fc12a' : RD} opacity={dead > 0.5 ? 0.55 + 0.45 * wave(t, 8, i * 0.2) : 1} /></g></g>;
      })}
      <rect x={0} y={0} width={W} height={H} fill="none" stroke={LM} strokeWidth={16} /><path d="M8 8H188V32H8Z" fill={LM} />
    </svg></AbsoluteFill>
  );
};
