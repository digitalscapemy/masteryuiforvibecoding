import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Peta tinta: sungai berliku di kanan, terusan tulang ikan; paras pasang bergerak masuk dan keluar. */
const rx = (y: number) => 1420 + 110 * Math.sin(y / 190) + 40 * Math.sin(y / 73), MY = 560, r = mulberry32(40);
const BR = R(20, (i) => ({x: 470 + Math.floor(i / 2) * 88, s: i % 2 ? 1 : -1}));
const TUF = R(150, () => ({x: r() * W, y: r() * H, s: 0.6 + r() * 0.7})).filter((p) => p.x > rx(p.y) + 120 || (p.x < 360 && p.y > 620) );
export const G0628TidalPaddy: React.FC = () => {
  const t = useT();
  const tide = 0.5 - 0.5 * Math.cos(TAU * t), head = mix(1380, 300, ss(0, 1, tide * 1.15));
  const INK = '#3b2618', BL = '#3f8f98';
  return (
    <Sv bg="#ecdcb4">
      <defs><G id="p" r c={['#f8ecca', '#ecdcb2', '#cfae74']} u="0.45 0.45 0.8" /></defs>
      <rect width={W} height={H} fill="url(#p)" />{R(40, (i) => <ellipse key={i} cx={(i * 397) % W} cy={(i * 241) % H} rx={30 + (i % 5) * 24} ry={18 + (i % 4) * 12} fill="#a87c45" opacity={0.06} />)}
      {/* petak sawah */}
      {BR.map((b, i) => <g key={i}><path d={`M${b.x + 10} ${MY + b.s * 26}h68v${b.s * 290}h-68z`} fill={i % 3 ? '#b9c67c' : '#a0b566'} opacity={0.75} stroke={INK} strokeWidth={2.5} />{R(12, (j) => R(3, (k) => { const wet = ss(0, 1, tide * 1.4 - 0.2) ; return <path key={`${j}${k}`} d={`M${b.x + 22 + k * 20} ${MY + b.s * (50 + j * 22)}q${-3 + 2 * wave(t, 2, j * 0.1 + i * 0.07)} -9 -6 -14m6 14q2 -9 1 -17m-1 17q4 -8 8 -12`} stroke={k % 2 ? '#4f6b2c' : '#6b7f34'} strokeWidth={2.4} fill="none" opacity={0.75 + 0.25 * wet} />; }))}</g>)}
      {/* terusan: tinta + air pasang */}
      {BR.map((b, i) => { const k = ss(b.x + 30, b.x - 260, head), L = 300 * k; return <g key={i}><path d={`M${b.x} ${MY}v${b.s * 318}`} stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d={`M${b.x} ${MY}v${b.s * 318}`} stroke="#d9c08a" strokeWidth={11} strokeLinecap="round" />{L > 2 && <path d={`M${b.x} ${MY}v${b.s * L}`} stroke={BL} strokeWidth={11} strokeLinecap="round" />}{L > 20 && <path d={`M${b.x} ${MY}v${b.s * L}`} stroke="#d9f0ea" strokeWidth={3.5} strokeDasharray="14 18" strokeDashoffset={-t * 32 * 7} />}</g>; })}
      <path d={`M300 ${MY}H1420`} stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d={`M300 ${MY}H1420`} stroke="#d9c08a" strokeWidth={34} strokeLinecap="round" /><path d={`M${head} ${MY}H1420`} stroke={BL} strokeWidth={34} strokeLinecap="round" />{[-9, 1, 10].map((o, i) => <path key={i} d={`M1410 ${MY + o}H${head + 14}`} stroke="#d9f0ea" strokeWidth={4} strokeDasharray="34 40" strokeDashoffset={-74 * wave(t, 1, i * 0.1) * 4} strokeLinecap="round" />)}
      {/* sungai */}
      {(() => { const w = 74 + 20 * tide, L = R(41, (i) => [rx(i * 28 - 10) - w, i * 28 - 10]), Q = R(41, (i) => [rx(1110 - i * 28) + w, 1110 - i * 28]), d = pa([...L, ...Q]); return <g><path d={d} fill={BL} stroke={INK} strokeWidth={9} />{[-0.6, -0.2, 0.2, 0.6].map((o, i) => <path key={i} d={pa(R(41, (k) => [rx(k * 28 - 10) + o * w + 5 * Math.sin(k + TAU * t), k * 28 - 10]), '')} stroke="#d9f0ea" strokeWidth={4} fill="none" strokeDasharray={`${50 + i * 14} ${70 - i * 14}`} strokeDashoffset={t * 120 * (3 + (i % 2))} strokeLinecap="round" />)}</g>; })()}
      {[1, 2, 3].map((k) => <path key={k} d={pa(R(41, (i) => [rx(i * 28 - 10) + 110 + k * 13, i * 28 - 10]), '')} stroke={INK} strokeWidth={2} fill="none" opacity={0.5 - k * 0.1} />)}
      {/* bakau */}
      {TUF.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`} stroke={INK} strokeWidth={3} fill="#8ea562"><path d="M0 14V-4M-7 14Q-5 4 0 0M7 14Q5 4 0 0" fill="none" /><path d={`M-20 -4Q-26 -22 -8 -24Q0 -38 10 -25Q27 -22 20 -4Q0 2 -20 -4Z`} transform={`rotate(${3 * wave(t, 1, i * 0.05)})`} /></g>)}
      {/* perahu kecil + mawar angin tanpa huruf */}
      <g transform={`translate(${rx(560 - 300 * wave(t, 1))} ${560 - 300 * wave(t, 1)}) rotate(${Math.cos(TAU * t) > 0 ? 0 : 0})`}><path d="M0 -46Q20 -16 14 34H-14Q-20 -16 0 -46Z" fill="#c26a3a" stroke={INK} strokeWidth={5} /><path d="M-13 0H13M-12 16H12" stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(190 220)"><circle r={104} fill="none" stroke={INK} strokeWidth={3} /><circle r={92} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="4 6" />{R(8, (i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M0 ${i % 2 ? -58 : -90}L13 -13L0 0Z`} fill={INK} /><path d={`M0 ${i % 2 ? -58 : -90}L-13 -13L0 0Z`} fill="#f3e6c2" stroke={INK} strokeWidth={2.5} /></g>)}<circle r={9} fill="#c26a3a" stroke={INK} strokeWidth={3} /></g>
      <rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={INK} strokeWidth={7} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={INK} strokeWidth={2} />
    </Sv>
  );
};
