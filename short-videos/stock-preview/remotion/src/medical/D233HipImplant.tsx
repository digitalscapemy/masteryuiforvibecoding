import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view: cawan acetabulum, pelapik, kepala seramik dan batang femoral bergerak terpisah dan bercantum sepanjang paksi. */
const sm = (x: number) => {const k = Math.min(1, Math.max(0, x)); return k * k * k * (k * (k * 6 - 15) + 10);};
export const D233HipImplant: React.FC = () => {
  const t = useT(), c = (t + 0.32) % 1, e = sm((c - 0.06) / 0.26) * (1 - sm((c - 0.62) / 0.26)), sp = t * 360;
  // paksi condong: bahagian bergerak sepanjang (-0.77,-0.64)
  const at = (d: number, b = 0) => `translate(${-(d * e + b) * 0.8} ${-(d * e + b) * 0.6})`;
  const cup = (R: number, a: string, b: string, n: string, tex: boolean) => (
    <g transform="rotate(-53)">
      <path d={`M${-R} 0A${R} ${R * 1.02} 0 0 1 ${R} 0A${R} ${R * 0.32} 0 0 1 ${-R} 0Z`} fill={`url(#${a})`} />
      {tex && Array.from({length: 46}, (_, i) => {const q = (i * 2.399) % TAU, v = Math.sqrt((i + 0.5) / 46), x = Math.cos(q) * v * R * 0.92, y = -Math.abs(Math.sin(q)) * v * R * 0.92 - 6; return <circle key={i} cx={x} cy={y} r={5} fill="#5d7682" opacity={0.5} />;})}
      {tex && [[-60, -92], [30, -112], [92, -56]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={17} ry={14} fill="#33474f" /><ellipse cx={x} cy={y + 2} rx={11} ry={8} fill="#7f98a3" /></g>)}
      <ellipse rx={R} ry={R * 0.32} fill={`url(#${b})`} /><ellipse rx={R * 0.8} ry={R * 0.25} fill={n} /><ellipse cx={0} cy={R * 0.05} rx={R * 0.7} ry={R * 0.17} fill="#000" opacity={0.16} />
      <path d={`M${-R * 0.8} ${-R * 0.36}A${R * 0.92} ${R * 0.92} 0 0 1 ${-R * 0.24} ${-R * 0.84}`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.65} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#d7f0ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.42" r="0.85"><stop offset="0" stopColor="#f2fdfc" /><stop offset="0.55" stopColor="#c3e8e6" /><stop offset="1" stopColor="#7fc2c3" /></radialGradient>
          <radialGradient id="m1" cx="0.34" cy="0.24" r="0.95"><stop offset="0" stopColor="#f4fafc" /><stop offset="0.45" stopColor="#a9bfc9" /><stop offset="1" stopColor="#4f6873" /></radialGradient>
          <linearGradient id="m2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#eef5f7" /><stop offset="0.5" stopColor="#8aa3af" /><stop offset="1" stopColor="#dfe9ed" /></linearGradient>
          <radialGradient id="l1" cx="0.34" cy="0.24" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#d9eef7" /><stop offset="1" stopColor="#7fb1c9" /></radialGradient>
          <linearGradient id="l2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#b9d9e6" /></linearGradient>
          <radialGradient id="ce" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd2ea" /><stop offset="0.35" stopColor="#f27fb4" /><stop offset="1" stopColor="#9c2f6c" /></radialGradient>
          <linearGradient id="st" gradientUnits="userSpaceOnUse" x1="-60" y1="0" x2="130" y2="0"><stop offset="0" stopColor="#6d8794" /><stop offset="0.3" stopColor="#f6fbfd" /><stop offset="0.6" stopColor="#a3b9c4" /><stop offset="1" stopColor="#536b77" /></linearGradient>
          <linearGradient id="fe" gradientUnits="userSpaceOnUse" x1="-110" y1="0" x2="200" y2="0"><stop offset="0" stopColor="#d6bd8d" /><stop offset="0.35" stopColor="#fff3d8" /><stop offset="1" stopColor="#bfa06a" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#1f5a60" stopOpacity="0.4" /><stop offset="1" stopColor="#1f5a60" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => <circle key={i} cx={760} cy={560} r={330 + i * 130 + wave(t, 1, i * 0.2) * 12} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray={i === 1 ? '6 18' : undefined} opacity={0.55} />)}
        <ellipse cx={850} cy={1020} rx={420} ry={26} fill="url(#sh)" />
        <g transform="translate(830 540)">
          <path d={`M${-560 * e - 60} ${-420 * e - 46}L330 248`} stroke="#ef6fa8" strokeWidth={4} strokeDasharray="22 12 4 12" strokeDashoffset={-t * 300} opacity={0.75 * e} />
          {/* femur dengan ruang */}
          <g transform="translate(150 110)">
            <path d="M-60 -10C-30 -60 40 -110 130 -104C200 -96 214 -30 180 40C150 110 138 220 138 560H-20C-20 330 -40 210 -84 130C-110 70 -90 30 -60 -10Z" fill="url(#fe)" stroke="#a5854e" strokeWidth={6} />
            <path d="M-46 0C-20 -40 40 -70 90 -62C112 -20 92 60 88 130L82 420H30C30 250 10 130 -30 60C-46 30 -56 20 -46 0Z" fill="#8a5a3a" opacity={0.85} />{Array.from({length: 30}, (_, i) => <circle key={i} cx={104 + ((i * 17) % 58)} cy={-66 + ((i * 41) % 190)} r={4 + (i % 3) * 2} fill="#c9a86e" opacity={0.6} />)}
            <path d="M-46 0C-20 -40 40 -70 90 -62" stroke="#6f4427" strokeWidth={7} fill="none" />
          </g>
          {/* batang implan: turun ke dalam */}
          <g transform={`translate(${150 - e * 96} ${110 - e * 236})`}>
            <path d="M-128 -106L-98 -140L-20 -76C30 -84 78 -78 88 -52C98 0 84 70 78 140L66 392C62 414 46 414 42 392C36 250 14 120 -30 40C-54 6 -76 -48 -128 -106Z" fill="url(#st)" stroke="#48606b" strokeWidth={5} strokeLinejoin="round" />
            {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-14 + i * 5} ${-34 + i * 24}L${76 - i * 1.4} ${-38 + i * 24}`} stroke="#5d7682" strokeWidth={5} opacity={0.6} />)}<path d="M50 190L55 370" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75} />
            <path d="M-150 -118L-104 -166L-86 -148L-130 -98Z" fill="#dfe9ed" stroke="#48606b" strokeWidth={5} strokeLinejoin="round" />
          </g>
          {/* kepala, pelapik, cawan */}
          <g transform={at(470, 88)}>{cup(176, 'm1', 'm2', '#3d545e', true)}</g>
          <g transform={at(318, 66)}>{cup(148, 'l1', 'l2', '#8fbdd2', false)}</g>
          <g transform={`translate(${30 - e * 176} ${2 - e * 216})`}><circle r={96} fill="url(#ce)" /><ellipse cx={-32} cy={-38} rx={28} ry={17} fill="#fff" opacity={0.85} transform="rotate(-38 -32 -38)" /><path d={`M${-90} 20A92 92 0 0 0 40 84`} stroke="#ffc0de" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" /><g transform={`rotate(${sp})`} opacity={0.35}><path d="M-96 0A96 30 0 0 0 96 0" stroke="#fff" strokeWidth={3} fill="none" strokeDasharray="10 16" /></g></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
