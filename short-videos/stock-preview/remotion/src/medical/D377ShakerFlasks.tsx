import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Top-down minimal: penggoncang orbital; platform berorbit bulatan, cecair dalam 9 kelalang berkumpul mengikut daya empar. */
const CX = 640, CY = 540, K = 10; // 10 orbit setiap loop
const FL = Array.from({length: 9}, (_, i) => ({x: ((i % 3) - 1) * 262, y: (Math.floor(i / 3) - 1) * 262, c: [['#ff9db6', '#e8507c'], ['#ffd35c', '#e8a01f'], ['#ffb38a', '#ee7443']][(i + Math.floor(i / 3)) % 3]}));

export const D377ShakerFlasks: React.FC = () => {
  const t = useT(), a = TAU * K * t, ox = 21 * Math.cos(a), oy = 21 * Math.sin(a);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="a" cx="0.3" cy="0.4" r="1"><stop offset="0" stopColor="#fff3ee" /><stop offset="1" stopColor="#f3cbbf" /></radialGradient><radialGradient id="sh"><stop offset="0.7" stopColor="#8a4a44" stopOpacity="0.32" /><stop offset="1" stopColor="#8a4a44" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      {/* badan mesin */}
      <rect x={CX - 470} y={CY - 440} width={940} height={920} rx={90} fill="#a85f58" opacity={0.22} /><rect x={CX - 490} y={CY - 470} width={960} height={920} rx={90} fill="#fff" /><rect x={CX - 466} y={CY - 446} width={912} height={872} rx={74} fill="#f7ddd5" />
      {/* platform berorbit */}
      <g transform={`translate(${CX - 10 + ox} ${CY - 10 + oy})`}><rect x={-410} y={-410} width={830} height={830} rx={54} fill="#8a4a44" opacity={0.25} /><rect x={-424} y={-424} width={830} height={830} rx={54} fill="#5f7f8a" /><rect x={-424} y={-424} width={830} height={14} rx={7} fill="#a9c4cc" opacity={0.7} />
        {Array.from({length: 49}, (_, i) => <circle key={i} cx={((i % 7) - 3) * 131} cy={(Math.floor(i / 7) - 3) * 131} r={10} fill="#41606b" />)}
        {FL.map((f, i) => {
          const th = a - 0.7, lx = Math.cos(th), ly = Math.sin(th); // cecair tertinggal fasa
          const liq = Array.from({length: 48}, (_, k) => { const q = (k / 48) * TAU, d = Math.cos(q - th), R = 100 * (0.76 + 0.24 * d) + 2.5 * Math.sin(q * 6 - a * 2); return `${k ? 'L' : 'M'}${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`; }).join('') + 'Z';
          return <g key={i} transform={`translate(${f.x} ${f.y})`}><circle cx={16} cy={20} r={132} fill="url(#sh)" />{[45, 135, 225, 315].map((q) => <path key={q} d="M0 -118V-92" transform={`rotate(${q})`} stroke="#dfe9ec" strokeWidth={26} strokeLinecap="round" />)}<circle r={114} fill="#eaf4f6" /><circle r={106} fill="#fff" opacity={0.7} /><path d={liq} fill={f.c[1]} /><path d={liq} fill={f.c[0]} transform={`translate(${-lx * 7} ${-ly * 7}) scale(.9)`} /><path d={`M${Math.cos(th - 0.9) * 82} ${Math.sin(th - 0.9) * 82}A82 82 0 0 1 ${Math.cos(th + 0.5) * 82} ${Math.sin(th + 0.5) * 82}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} />
            {[0, 1, 2, 3, 4].map((k) => { const q = a * (k % 2 ? 1 : 1) + k * 1.3 + i, R = 30 + k * 11; return <circle key={k} cx={Math.cos(q) * R + lx * 16} cy={Math.sin(q) * R + ly * 16} r={4 + (k % 3)} fill="#fff" opacity={0.7} />; })}
            <circle r={111} fill="none" stroke="#fff" strokeWidth={6} opacity={0.95} /><circle r={46} fill="#fff" opacity={0.35} stroke="#fff" strokeWidth={5} /><circle r={39} fill="#f5efe9" /><circle r={39} fill="none" stroke="#d9cbc0" strokeWidth={4} strokeDasharray="7 6" /><circle cx={-8} cy={-9} r={16} fill="#fff" /><path d="M-84 -46A96 96 0 0 1 -46 -84" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" /></g>;
        })}</g>
      {/* panel */}
      <g transform="translate(1210 560)"><rect x={-26} y={-150} width={210} height={300} rx={46} fill="#a85f58" opacity={0.2} transform="translate(12 16)" /><rect x={-30} y={-154} width={210} height={300} rx={46} fill="#fff" /><rect x={0} y={-126} width={150} height={92} rx={18} fill="#41606b" /><path d={Array.from({length: 26}, (_, i) => `${i ? 'L' : 'M'}${12 + i * 5} ${(-80 + 24 * Math.sin(i * 0.5 - a)).toFixed(1)}`).join('')} stroke="#ffd35c" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={75} cy={46} r={62} fill="#f7ddd5" /><circle cx={75} cy={43} r={52} fill="#e8507c" /><path d="M75 43V6" stroke="#fff" strokeWidth={10} strokeLinecap="round" transform={`rotate(${40 * wave(t, 1)} 75 43)`} /></g>
      <g transform={`translate(1560 800)`} opacity={0.9}>{[0, 1, 2].map((k) => { const q = (t * 2 + k / 3) % 1; return <circle key={k} r={30 + 110 * q} fill="none" stroke="#e8507c" strokeWidth={5 * (1 - q)} opacity={1 - q} />; })}<g transform={`rotate(${(a * 180) / Math.PI / 5})`}><circle cx={52} r={15} fill="#e8507c" /></g><circle r={52} fill="none" stroke="#e8507c" strokeWidth={5} strokeDasharray="4 13" strokeLinecap="round" /></g>
    </svg>
  );
};
