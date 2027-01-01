import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {dig, ez, fr, lerp, Svg} from './N0401Kit';

/** Komik halftone: magnet ladam masuk dari atas, angkat 7, bawa keluar; kembali dengan 8 dan lepaskan. Serbuk besi ikut medan. */
const FI = (() => { const r = mulberry32(33); return Array.from({length: 120}, () => [300 + r() * 1400, 850 + r() * 150, 8 + r() * 14, r() * 180]); })();
export const N0435MagnetSwap: React.FC = () => {
  const t = fr(useT() + 0.52), X = 1420;
  // fasa: 0.02-0.14 turun, 0.14-0.3 angkat 7 keluar kanan, 0.34-0.5 bawa 8 masuk, 0.5-0.6 magnet naik; balik 0.8-1
  const k: [number, number, number][] = [[0, 1420, -560], [0.13, 1420, 120], [0.17, 1420, 120], [0.3, 2330, -120], [0.33, 2330, -120], [0.46, 1420, 120], [0.5, 1420, 120], [0.6, 1420, -560], [0.72, 1420, -560], [0.8, 1420, 120], [0.82, 1420, 120], [0.88, 2330, -120], [0.9, 2330, -120], [0.965, 1420, 120], [0.975, 1420, 120], [1, 1420, -560]];
  let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const u = ez(t, k[i][0], k[i + 1][0]), mx = lerp(k[i][1], k[i + 1][1], u), my = lerp(k[i][2], k[i + 1][2], u), sw = (k[i][1] !== k[i + 1][1] ? (k[i + 1][1] > k[i][1] ? 1 : -1) * 16 * Math.sin(Math.PI * u) : 0) + 1.5 * wave(t, 5);
  const held = (t > 0.15 && t < 0.315) ? '7' : t >= 0.315 && t < 0.48 ? '8' : t > 0.81 && t < 0.89 ? '8' : t >= 0.89 && t < 0.97 ? '7' : '', floor = t <= 0.15 || t >= 0.97 ? '7' : t >= 0.48 && t <= 0.81 ? '8' : '';
  const num = (c: string, x: number, y: number, col: string, key: string) => <g key={key} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={dig('R', c, x - 84, y, 168, 290)} stroke="#161218" strokeWidth={96} transform="translate(12 14)" /><path d={dig('R', c, x - 84, y, 168, 290)} stroke="#161218" strokeWidth={90} /><path d={dig('R', c, x - 84, y, 168, 290)} stroke={col} strokeWidth={66} /><path d={dig('R', c, x - 84, y, 168, 290)} stroke="#fff" strokeWidth={10} transform="translate(-13 -14)" opacity={0.8} strokeDasharray="120 40 30 900" /></g>;
  const near = Math.max(0, 1 - Math.abs(mx - 1420) / 500) * Math.max(0, 1 - (120 - my) / 500);
  return (
    <Svg bg="#ffd51f">
      <defs><pattern id="h" width={30} height={30} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={15} cy={15} r={7} fill="#ffb300" /></pattern><pattern id="h2" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={11} cy={11} r={5.5} fill="#1b6fd0" /></pattern></defs>
      {Array.from({length: 24}, (_, j) => <path key={j} d={`M960 560L${960 + 1700 * Math.cos((j * TAU) / 24 + (TAU / 24) * 2 * t * 0 + TAU * t / 12)} ${560 + 1700 * Math.sin((j * TAU) / 24 + TAU * t / 12)}L${960 + 1700 * Math.cos(((j + 0.5) * TAU) / 24 + TAU * t / 12)} ${560 + 1700 * Math.sin(((j + 0.5) * TAU) / 24 + TAU * t / 12)}Z`} fill="#ffe14f" />)}<rect width={1920} height={1080} fill="url(#h)" opacity={0.55} />
      <path d="M-10 830H1930V1090H-10Z" fill="#35a7ff" stroke="#161218" strokeWidth={12} /><path d="M-10 940H1930V1090H-10Z" fill="url(#h2)" />
      {FI.map(([x, y, l, a], j) => { const d = Math.atan2(my + 400 - y, mx - x), q = (a * Math.PI) / 180, m = near * Math.max(0, 1 - Math.abs(x - 1420) / 520), an = q + (d - q) * m, up = m * 46 * (1 + 0.2 * wave(t, 20, j * 0.1)); return <path key={j} d={`M${-l} 0H${l}`} transform={`translate(${x} ${y - up}) rotate(${(an * 180) / Math.PI})`} stroke="#161218" strokeWidth={6} strokeLinecap="round" />; })}
      {num('2', 420, 480, '#ff3b3b', 'a')}{num('0', 750, 480, '#ffffff', 'b')}{num('2', 1080, 480, '#ff3b3b', 'c')}{floor && num(floor, X, 480, floor === '8' ? '#ffffff' : '#9fb2c6', 'f')}
      <g transform={`translate(${mx} ${my}) rotate(${sw} 0 -500)`}>{held && num(held, 0, 360, held === '8' ? '#ffffff' : '#9fb2c6', 'h')}
        <path d="M0 -160V-900" stroke="#161218" strokeWidth={20} /><path d="M-190 300V40A190 190 0 0 1 190 40V300H80V46A80 80 0 0 0 -80 46V300Z" fill="#ff3b3b" stroke="#161218" strokeWidth={16} strokeLinejoin="round" /><path d="M-190 300V200H-80V300ZM80 300V200H190V300Z" fill="#f4f6fa" stroke="#161218" strokeWidth={16} strokeLinejoin="round" /><path d="M-158 170V44A158 158 0 0 1 -60 -100" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.85} />
        {[-135, 135].map((x) => [-26, 0, 26].map((a) => <path key={`${x}${a}`} d={`M${x} 330l${a * 0.5} 60`} stroke="#161218" strokeWidth={10} strokeLinecap="round" opacity={held ? 0 : Math.max(0, wave(t, 30, a * 0.01))} />))}</g>
      {t > 0.47 && t < 0.56 && Array.from({length: 10}, (_, j) => { const v = (t - 0.47) / 0.09, a = (j * TAU) / 10 + 0.3; return <path key={j} d={`M${1420 + (230 + 90 * v) * Math.cos(a)} ${630 + (270 + 90 * v) * Math.sin(a)}l${60 * (1 - v) * Math.cos(a)} ${60 * (1 - v) * Math.sin(a)}`} stroke="#161218" strokeWidth={16} strokeLinecap="round" opacity={1 - v} />; })}
      <rect x={14} y={14} width={1892} height={1052} fill="none" stroke="#161218" strokeWidth={28} />
    </Svg>
  );
};
