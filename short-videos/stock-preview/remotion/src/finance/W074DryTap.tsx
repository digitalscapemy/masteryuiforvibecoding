import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Minimal grafik: paip terakota menitiskan titisan emas yang menjadi syiling, jatuh ke dasar bekas yang retak kering. */
const r = mulberry32(174), DX = 1150;
const CRK = ['M700 905L770 880L800 930L880 900L930 960L1010 930', 'M1010 930L1080 890L1160 935L1230 900L1330 940L1420 896', 'M880 900L900 850L960 830', 'M1160 935L1180 1000L1260 1030', 'M930 960L900 1030L950 1090', 'M1230 900L1250 846L1320 830'];
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const PEB = Array.from({length: 24}, () => ({x: 640 + r() * 900, y: 860 + r() * 170, s: 5 + r() * 12}));
export const W074DryTap: React.FC = () => {
  const t = useT(), n = 3;
  return (
    <AbsoluteFill style={{background: '#f6efe4'}}>
      <svg width={W} height={H}>
        <defs><linearGradient id="w74g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe69a" /><stop offset=".5" stopColor="#f0b63c" /><stop offset="1" stopColor="#c07c18" /></linearGradient></defs>
        {Array.from({length: 8}, (_, j) => Array.from({length: 14}, (_, i) => <rect key={`${i}-${j}`} x={i * 140 + 5} y={j * 104 + 5 - 30} width={130} height={94} rx={8} fill={(i * 3 + j * 5) % 11 === 0 ? '#e9dcc7' : '#fbf6ed'} />))}
        <circle cx={DX} cy={470} r={420} fill="#f3c9a8" opacity={0.42} />
        <path d="M0 800H1920V1080H0Z" fill="#c8643c" /><path d="M0 800H1920V826H0Z" fill="#dd8056" />
        <path d="M600 842H1560L1500 1090H660Z" fill="#8f3f24" /><path d="M560 818H1600a16 16 0 0 1 0 32H560a16 16 0 0 1 0 -32Z" fill="#e79a72" />
        <path d="M618 850H1542L1490 1090H670Z" fill="#a8502e" />
        {PEB.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y + 20} rx={p.s} ry={p.s * 0.5} fill="#8f3f24" />)}
        {CRK.map((d, i) => { const k = 0.7 + 0.3 * wave(t, 1, i * 0.12); return <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#c9704a" strokeWidth={17} transform="translate(3 6)" /><path d={d} stroke="#5a2212" strokeWidth={11 * k + 3} /></g>; })}
        <g>
          <path d="M1920 250H1340Q1230 250 1230 330H1070Q1070 120 1290 120H1920Z" fill="#c8643c" /><path d="M1920 146H1290Q1110 146 1096 300" fill="none" stroke="#eba27c" strokeWidth={24} strokeLinecap="round" /><path d="M1920 232H1340Q1262 236 1236 290" fill="none" stroke="#9a4526" strokeWidth={22} />
          <rect x={1050} y={318} width={200} height={44} rx={14} fill="#9a4526" /><rect x={1050} y={318} width={90} height={44} rx={14} fill="#dd8056" />
          <rect x={1420} y={60} width={64} height={80} fill="#9a4526" /><g transform={`rotate(${9 * wave(t, 3)} 1452 50)`}><rect x={1330} y={28} width={244} height={44} rx={22} fill="#1f5f66" /><rect x={1350} y={36} width={150} height={12} rx={6} fill="#5aa3a8" /></g><rect x={1700} y={96} width={48} height={178} rx={10} fill="#9a4526" />
        </g>
        {[0].map((i) => {
          const u = (t * n + 0.6) % 1; // satu titisan setiap kitaran
          const g = ez(u / 0.42), f = Math.max(0, (u - 0.42) / 0.36), y = 372 + 26 * g + (u > 0.42 ? 500 * f * f : 0), m = ez((u - 0.46) / 0.12), land = u > 0.78, b = land ? (u - 0.78) / 0.22 : 0, yy = land ? 872 - 74 * Math.abs(Math.sin(b * Math.PI * 1.5)) * (1 - b) : Math.min(872, y), s = u < 0.42 ? g : 1, c = Math.cos(f * 9), o = land ? 1 - ez((b - 0.55) / 0.45) : 1;
          return <g key={i} transform={`translate(${DX} ${yy - 14}) scale(1.35)`} opacity={o}>
            <path d={`M0 ${-46 * s}C${10 * s} ${-14 * s} ${34 * s} ${-2 * s} ${34 * s} ${24 * s}A${34 * s} ${34 * s} 0 0 1 ${-34 * s} ${24 * s}C${-34 * s} ${-2 * s} ${-10 * s} ${-14 * s} 0 ${-46 * s}Z`} fill="url(#w74g)" opacity={1 - m} />
            {m > 0 && <g opacity={m} transform={`rotate(${land ? b * 40 : 0}) scale(${land ? 1 : Math.max(0.2, Math.abs(c))} ${land ? 0.42 + 0.5 * (1 - b) : 1})`}><circle r={46} cy={land ? 10 : 0} fill="#a8640f" /><circle r={46} fill="url(#w74g)" /><circle r={32} fill="none" stroke="#c07c18" strokeWidth={6} /><rect x={-11} y={-11} width={22} height={22} rx={3} fill="#c07c18" /><path d="M-30 -20A36 36 0 0 1 -8 -36" stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" fill="none" /></g>}
          </g>;
        })}
        {(() => { const u = (t * n + 0.6) % 1, b = (u - 0.77) / 0.23; return b > 0 && <g>{[-1, 1].map((d) => [0, 1, 2, 3].map((i) => <ellipse key={`${d}${i}`} cx={DX + d * (50 + i * 30 + 120 * b)} cy={886 - 50 * Math.sin(b * Math.PI) * (1 - i * 0.18)} rx={22 * (1 - b)} ry={14 * (1 - b)} fill="#e79a72" />))}</g>; })()}
        {[[300, 330, 1, 0], [200, 520, 0.7, 0.4], [430, 560, 0.55, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y + 10 * wave(t, 1, p)}) scale(${s})`} opacity={0.32}><path d="M0 -60C14 -20 46 0 46 34A46 46 0 0 1 -46 34C-46 0 -14 -20 0 -60Z" fill="none" stroke="#c8643c" strokeWidth={9} strokeDasharray="16 14" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
