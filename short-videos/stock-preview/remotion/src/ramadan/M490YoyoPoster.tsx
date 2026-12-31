import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster Swiss: yoyo bintang turun dan naik pada talinya, bentuk geometri membesar mengikut rentak. */
const RD = '#e0342b', IV = '#f5eedf', BK = '#18181b', SX = 640, R = 178;
const star = (r: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU, k = i % 2 ? r * q : r; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
/** Kedudukan yoyo dalam satu kitaran: jatuh, berputar di hujung tali, naik semula. */
const pos = (u: number) => { const v = ((u % 1) + 1) % 1; return v < 0.36 ? (v / 0.36) ** 1.7 : v < 0.6 ? 1 + 0.028 * Math.sin(((v - 0.36) / 0.24) * Math.PI * 4) * (1 - (v - 0.36) / 0.24) : v < 0.96 ? 1 - (1 - (1 - (v - 0.6) / 0.36) ** 1.7) : 0.0; };
const Y0 = -40, Y1 = 742;
const Yo: React.FC<{a: number; o?: boolean}> = ({a, o}) => o ? <circle r={R} fill="none" stroke={RD} strokeWidth={5} /> : (
  <g><circle r={R} fill={RD} /><circle r={R - 13} fill="none" stroke={IV} strokeWidth={5} /><g transform={`rotate(${a})`}><path d={star(142, 0.76, 8)} fill={IV} /><path d={star(100, 0.76, 8)} fill={BK} /><path d="M10 -52A54 54 0 1 0 50 28A43 43 0 1 1 10 -52Z" fill={RD} transform="translate(-4 2)" />{[0, 90, 180, 270].map((q) => <circle key={q} transform={`rotate(${q + 22.5})`} cx={152} r={9} fill={q ? IV : '#f3b53f'} />)}</g><circle r={13} fill={IV} /><path d={`M${-R * 0.72} ${-R * 0.5}A${R * 0.88} ${R * 0.88} 0 0 1 ${-R * 0.1} ${-R * 0.87}`} stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.5} /></g>
);

export const M490YoyoPoster: React.FC = () => {
  const t = useT(), u = t * 2 + 0.3, p = pos(u), y = Y0 + (Y1 - Y0) * p, v = ((u % 1) + 1) % 1, hit = Math.exp(-(((v - 0.38 + 1) % 1) ** 2) / 0.012);
  const spin = 360 * 7 * t * 2, sw = 7 * Math.sin(TAU * t * 2) * p;
  return (
    <AbsoluteFill style={{background: IV}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pp" cx=".3" cy=".2" r="1"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#cbb893" stopOpacity=".35" /></radialGradient><clipPath id="hf"><rect x={0} y={0} width={SX} height={H} /></clipPath></defs>
        <rect width={W} height={H} fill={IV} />
        {/* susun atur grid */}
        <rect x={0} y={0} width={SX} height={H} fill={BK} />
        <g clipPath="url(#hf)"><circle cx={SX} cy={Y1} r={430 + 26 * hit} fill="#2a2a2f" /><circle cx={SX} cy={Y1} r={310 + 18 * hit} fill="#3a3a40" />{[0, 1].map((k) => { const q = (v - 0.36 + 1 + k * 0.08) % 1; return q < 0.5 ? <circle key={k} cx={SX} cy={Y1} r={R + q * 1100} fill="none" stroke={RD} strokeWidth={16 * (1 - q * 2)} /> : null; })}</g>
        <g><path d={`M${SX} ${Y1 - 430 - 26 * hit}A${430 + 26 * hit} ${430 + 26 * hit} 0 0 1 ${SX} ${Y1 + 430 + 26 * hit}Z`} fill="#eadfc8" /><path d={`M${SX} ${Y1 - 310 - 18 * hit}A${310 + 18 * hit} ${310 + 18 * hit} 0 0 1 ${SX} ${Y1 + 310 + 18 * hit}Z`} fill="#dccdb0" /></g>
        {/* jaluran masa: deretan jejak */}
        {[0.03, 0.06, 0.09, 0.12].map((d, i) => { const q = pos(u - d); return Math.abs(q - p) > 0.012 ? <g key={i} transform={`rotate(${7 * Math.sin(TAU * (t * 2 - d)) * q} ${SX} -60) translate(${SX} ${Y0 + (Y1 - Y0) * q})`} opacity={0.5 - i * 0.11}><Yo a={0} o /></g> : null; })}
        {/* irama garis kanan */}
        <g fill={RD}>{Array.from({length: 9}, (_, i) => { const q = pos(u - i * 0.035); return <rect key={i} x={1740 + (i % 1)} y={96 + i * 30} width={90 * (0.25 + 0.75 * q)} height={12} />; })}</g>
        <g transform={`translate(1785 ${930}) rotate(${45 * t * 2})`}><path d={star(62, 0.76, 8)} fill={BK} /><path d={star(34, 0.76, 8)} fill={IV} /></g><rect x={1230} y={984} width={440} height={7} fill={BK} /><rect x={1230} y={984} width={440 * p} height={7} fill={RD} />
        <g transform="translate(150 150)"><circle r={62} fill={RD} /><circle cx={25} cy={-12} r={52} fill={BK} /></g>
        <g transform={`rotate(${sw} ${SX} -60)`}>
          <path d={`M${SX} -80V${y}`} stroke={IV} strokeWidth={9} /><path d={`M${SX} -80V${y}`} stroke={RD} strokeWidth={5} />
          <g transform={`translate(${SX + 24} ${y + 30})`} opacity={0.22}><circle r={R} fill="#000" /></g>
          <g transform={`translate(${SX} ${y}) scale(${1 + 0.05 * hit} ${1 - 0.05 * hit})`}><Yo a={spin} /></g>
        </g>
        <rect width={W} height={H} fill="url(#pp)" opacity={0.35 + 0.03 * wave(t, 1)} style={{mixBlendMode: 'multiply'}} />
      </svg>
    </AbsoluteFill>
  );
};
