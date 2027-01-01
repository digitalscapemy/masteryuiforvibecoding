// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

const BG = [[0, 190, 520, 0], [180, 150, 640, 1], [320, 210, 430, 2], [520, 130, 720, 3], [640, 230, 560, 0], [860, 160, 660, 2], [1010, 240, 470, 1], [1240, 150, 740, 3], [1380, 220, 540, 0], [1590, 140, 640, 2], [1720, 210, 490, 1]];

/** kota hitam kuning kontras tinggi | tingkap terbalik warna bergelombang | bandar | depan | linocut | hitam, kuning | atas */
export const U0484ContrastCity: React.FC = () => {
  const t = useT();
  const wv = (x, y) => Math.sin(TAU * (x / 1500 + y / 1400 - t)) ;
  return (
    <AbsoluteFill style={{background: '#ffd400'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#ffd400" />{A(26, (i) => <path key={i} d={`M${-40} ${40 + i * 34}Q${480 + 40 * wave(t, 1, i / 13)} ${20 + i * 34} 960 ${44 + i * 34}T1960 ${34 + i * 34}`} stroke="#0c0b08" strokeWidth={Math.max(0.5, i * 0.62 - 1)} fill="none" opacity={i > 2 ? 1 : 0} />)}
        <circle cx={1480} cy={230} r={134} fill="#ffd400" stroke="#0c0b08" strokeWidth={12} />{A(10, (i) => <path key={i} d={`M${1480 - 100 + Math.abs(i - 5) * 6} ${150 + i * 18}H${1480 + 20 - i * 6}`} stroke="#0c0b08" strokeWidth={5} opacity={0.7} />)}
        {BG.map(([x, w, h, k], b) => { const y = 1000 - h, n = Math.floor((w - 30) / 38), m = Math.floor((h - 50) / 52), iv = b % 2; return <g key={b}><rect x={x - 7} y={y - 7} width={w + 14} height={h + 100} fill="#ffd400" />{k === 1 && <path d={`M${x + w / 2} ${y - 110}L${x + w / 2 + 34} ${y}H${x + w / 2 - 34}Z`} fill="#0c0b08" stroke="#ffd400" strokeWidth={7} />}{k === 3 && <path d={`M${x + w / 2 - 5} ${y - 130}h10v130h-10Z`} fill="#0c0b08" stroke="#ffd400" strokeWidth={5} />}{k === 2 && <path d={`M${x} ${y}L${x + w} ${y - 60}V${y + 4}H${x}Z`} fill="#0c0b08" />}<rect x={x} y={y} width={w} height={h + 90} fill="#0c0b08" />
          {A(n * m, (i) => { const cx = x + (w - n * 38) / 2 + 19 + (i % n) * 38, cy = y + 44 + Math.floor(i / n) * 52, v = wv(cx, cy), s = ss(-0.35, 0.35, v); return <g key={i}><rect x={cx - 13} y={cy - 18} width={26} height={36} fill="#ffd400" />{s > 0.02 && <rect x={cx - 13 + 4} y={cy - 18 + 4 + 28 * (1 - s)} width={18} height={28 * s} fill="#0c0b08" />}</g>; })}{A(6, (i) => <path key={i} d={`M${x + 4 + i * 3} ${y + 12 + i * (h / 7)}l14 -6`} stroke="#ffd400" strokeWidth={3} />)}</g>; })}
        <rect y={992} width={W} height={90} fill="#0c0b08" /><path d={`M0 1036H1920`} stroke="#ffd400" strokeWidth={9} strokeDasharray="70 50" strokeDashoffset={-120 * 4 * t} />
      </svg>
    </AbsoluteFill>
  );
};
