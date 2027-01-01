import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, LG, RG, Svg} from './N0401Kit';

/** Loceng tiub orkestra: 12 tiub loyang; 12 pukulan dalam 10 s dari kiri ke kanan oleh tukul; tiub dipukul bergetar reda, gelang cahaya merebak. */
const NT = 12, X0 = 640, GAP = 88;
export const N0489TubularChimes: React.FC = () => {
  const t = useT(), q = t * NT, n = Math.floor(q), f = q - n, wind = f < 0.55 ? 1 : 0, next = (n + 1) % NT;
  const ph = f < 0.16 ? f / 0.16 : 1, e = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, (f - 0.16) / 0.6))), xa = X0 + n * GAP, xb = X0 + next * GAP, hx = xa + (xb - xa) * e, strike = f > 0.9 ? (f - 0.9) / 0.1 : f < 0.1 ? 1 - f / 0.1 : 0, back = 1 - strike;
  return (
    <Svg bg="#1d1030">
      <defs><RG i="bg" s={['#5a2f78', '#2f1750@0.5', '#120822']} c={[0.6, 0.35, 0.8]} /><LG i="tb" s={['#5b3a0c', '#d9a440@0.25', '#fff3bf@0.42', '#c98f2c@0.6', '#6b450f@0.9', '#a8782a']} v={[0, 0, 1, 0]} /><LG i="fr" s={['#3a2a4a', '#8a78a0@0.4', '#2a1c38']} v={[0, 0, 1, 0]} /><LG i="fh" s={['#9a88b0', '#4a3a5c@0.5', '#241733']} /><LG i="fl" s={['#4a2a1c', '#1c0e0c']} /><LG i="cu" s={['#3f1f5c/0.9', '#1d1030/0.9']} v={[0, 0, 1, 0]} /><RG i="sp" s={['#ffe9b0/0.35', '#ffe9b0/0']} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${i * 128} 0Q${i * 128 + 22 + 5 * wave(t, 1, i * 0.1)} 450 ${i * 128 + 4} 900H${i * 128 + 74}Q${i * 128 + 90} 450 ${i * 128 + 70} 0Z`} fill="url(#cu)" opacity={0.6} />)}<rect y={890} width={1920} height={190} fill="url(#fl)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 150} 890L${960 + (i - 6) * 330} 1080`} stroke="#0c0606" strokeWidth={4} opacity={0.6} />)}<ellipse cx={1120} cy={960} rx={820} ry={110} fill="url(#sp)" />
      <ellipse cx={1120} cy={985} rx={700} ry={26} fill="#08040c" opacity={0.6} />{[560, 1680].map((x) => <g key={x}><rect x={x - 14} y={120} width={28} height={850} fill="url(#fr)" /><path d={`M${x - 90} 985Q${x} 930 ${x + 90} 985H${x + 60}Q${x} 955 ${x - 60} 985Z`} fill="url(#fr)" /></g>)}
      <rect x={540} y={740} width={1160} height={22} rx={10} fill="url(#fh)" />
      {Array.from({length: NT}, (_, i) => { const x = X0 + i * GAP, len = 690 - i * 24, d = fr((t - i / NT)), dec = Math.exp(-d * 9), a = 2.6 * dec * Math.sin(d * 260), sh = dec * 3 * Math.sin(d * 900), w = 46; return <g key={i} transform={`rotate(${a} ${x} 170)`}><path d={`M${x - 10} 150V176M${x + 10} 150V176`} stroke="#c9b8dc" strokeWidth={3.5} /><rect x={x - w / 2 + sh + 10} y={186} width={w} height={len} rx={6} fill="#08040c" opacity={0.3} /><rect x={x - w / 2 + sh} y={180} width={w} height={len} rx={6} fill="url(#tb)" /><rect x={x - w / 2 - 4 + sh} y={172} width={w + 8} height={42} rx={8} fill="url(#tb)" /><path d={`M${x - w / 2 - 4 + sh} 212h${w + 8}`} stroke="#5b3a0c" strokeWidth={4} /><ellipse cx={x + sh} cy={180 + len} rx={w / 2} ry={7} fill="#3a2408" /><rect x={x - w / 2 + sh} y={180} width={w} height={len} rx={6} fill="#fff6d0" opacity={0.55 * Math.exp(-d * 16)} /></g>; })}
      <rect x={520} y={112} width={1200} height={44} rx={20} fill="url(#fh)" />{[520, 1720].map((x) => <circle key={x} cx={x} cy={134} r={32} fill="url(#fh)" />)}
      {[0, 1, 2].map((k) => { const i = ((n - k) % NT + NT) % NT, u = (k + f) / 2.4; return u < 1 && [0, 0.16].map((o) => { const v = u - o; return v > 0 && <circle key={`${k}${o}`} cx={X0 + i * GAP} cy={196} r={50 + 420 * v} fill="none" stroke="#ffe6a0" strokeWidth={8 * (1 - v)} opacity={0.5 * (1 - v) ** 1.5} />; }); })}
      <g transform={`translate(${hx - 30 * back * 0 - 26 - 74 * back} ${200 - 44 * back}) rotate(${-32 - 26 * back})`}><path d="M-16 20L-9 360Q0 372 9 360L16 20Z" fill="#c98a52" stroke="#4a2810" strokeWidth={4} /><rect x={-58} y={-30} width={116} height={60} rx={24} fill="#8a4a24" stroke="#3b1c0a" strokeWidth={5} /><rect x={34} y={-30} width={24} height={60} rx={10} fill="#f0dcb4" /><rect x={-58} y={-30} width={24} height={60} rx={10} fill="#f0dcb4" /></g>
      {Array.from({length: 22}, (_, i) => { const u = fr(i * 0.618 + t); return <circle key={i} cx={fr(i * 0.377) * 1920 + 40 * Math.sin(TAU * (t + i * 0.13))} cy={900 - 860 * u} r={2 + (i % 3)} fill="#ffe6a0" opacity={0.4 * Math.sin(Math.PI * u)} />; })}{0 * wind * ph}
    </Svg>
  );
};
