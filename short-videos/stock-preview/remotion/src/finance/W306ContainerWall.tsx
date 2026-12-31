import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dinding kontena gaya Bauhaus: setiap baris berpisah ke kiri dan kanan meninggalkan limbungan kosong di tengah, lalu bercantum semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const CO = ['#d8392b', '#1f4e9c', '#f0b323', '#f4ead5', '#1c1c22', '#2f8f83'], CW = 300, CH = 150;
const r = mulberry32(306);
const ROW = Array.from({length: 7}, (_, y) => Array.from({length: 10}, (_, x) => ({c: CO[(x * 2 + y * 3 + Math.floor(r() * 2)) % 6], k: Math.floor(r() * 5), d: CO[(x + y * 2 + 2) % 6]})));
const Cont: React.FC<{x: number; y: number; c: string; d: string; k: number}> = ({x, y, c, d, k}) => {
  const f = d === c ? '#f4ead5' : d;
  return <g transform={`translate(${x} ${y})`}><rect width={CW - 6} height={CH - 6} fill={c} />{Array.from({length: 12}, (_, i) => <rect key={i} x={12 + i * 23} y={12} width={9} height={CH - 30} fill="#000" opacity={0.09} />)}
    {k === 0 && <path d={`M150 ${CH - 6}A72 72 0 0 1 294 ${CH - 6}Z`} fill={f} />}{k === 1 && <circle cx={74} cy={72} r={46} fill={f} />}{k === 2 && <path d={`M0 0H144V144Z`} fill={f} />}{k === 3 && <g fill={f}><rect x={180} width={26} height={144} /><rect x={224} width={26} height={144} /></g>}{k === 4 && <path d="M294 0V144A144 144 0 0 1 150 0Z" fill={f} />}
    <rect width={CW - 6} height={9} fill="#fff" opacity={0.28} /><rect y={CH - 17} width={CW - 6} height={11} fill="#000" opacity={0.28} />{[4, CW - 24].map((q) => <g key={q}><rect x={q} y={2} width={14} height={9} fill="#17171c" /><rect x={q} y={CH - 16} width={14} height={9} fill="#17171c" /></g>)}</g>;
};
export const W306ContainerWall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#efe3c8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="v306" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e6d6b4" /><stop offset=".5" stopColor="#fbf3df" /><stop offset="1" stopColor="#dfcda6" /></linearGradient><linearGradient id="s306" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b2a14" stopOpacity=".5" /><stop offset="1" stopColor="#3b2a14" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#v306)" />
      {/* bentuk di belakang: matahari merah menurun + garis lantai limbungan */}
      <circle cx={960} cy={540 + 60 * wave(t, 1, -0.25)} r={250} fill="none" stroke="#d8392b" strokeWidth={5} opacity={0.35} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${560 + i * 100} 1080V${1050 - (i % 2) * 20}`} stroke="#1c1c22" strokeWidth={6} />)}
      {ROW.map((row, y) => { const d = y * 0.035, o = ss((t - 0.05 - d) / 0.3) * (1 - ss((t - 0.62 - (6 - y) * 0.03) / 0.2)), m = o * (430 + (y % 3) * 90), sh = (y % 2) * 150; return <g key={y}>
        {row.slice(0, 5).map((q, i) => <Cont key={i} x={960 - sh * 1 + (i - 4) * CW - CW - m + sh * 0 + (y % 2 ? 150 : 0)} y={y * CH + 18} {...q} />)}{row.slice(5).map((q, i) => <Cont key={i} x={960 + (y % 2 ? 0 : 0) + i * CW + m} y={y * CH + 18} {...q} />)}
        <rect x={960 - m - 6} y={y * CH + 18} width={34 * Math.min(1, m / 60)} height={CH - 6} fill="url(#s306)" /></g>; })}
      <rect y={0} width={W} height={18} fill="#1c1c22" /><rect y={1066} width={W} height={14} fill="#1c1c22" />
    </svg></AbsoluteFill>
  );
};
