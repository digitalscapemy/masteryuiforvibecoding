import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Tekstil: serangga cochineal putih pada pad nopal; warna karmin meresap ke benang. */
const KA = '#b5123a', G = '#3f8f63';
const SPOT = R(5, 46, (r) => { const a = r() * TAU, q = Math.sqrt(r()) * 0.82; return [Math.cos(a) * q, Math.sin(a) * q, 0.7 + r() * 0.7, r()]; });
const PAD: [number, number, number, number, number][] = [[1260, 720, 250, 320, 0], [1000, 380, 180, 230, -30], [1530, 360, 190, 240, 26], [1290, 250, 150, 190, 2], [840, 700, 150, 190, -50]];
export const G0089CochinealCactus: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f6e3cf'}}><Svg>
      <defs><pattern id="w" width={16} height={16} patternUnits="userSpaceOnUse"><path d="M0 4H8M8 12H16M4 8V16M12 0V8" stroke="#000" strokeWidth={4} opacity={0.07} /></pattern>{lg('pd', [[0, '#7fc48a'], [1, '#2f7a55']], 0.5, 1)}</defs>
      <rect width={W} height={H} fill="#f6e3cf" />
      {Array.from({length: 18}, (_, i) => { const c = [KA, '#e2497a', '#7a0f2e', '#f08aa0', '#c93f2a', '#5a0a26'][i % 6], y = 30 + i * 62, sp = gate(t, 0.05 + i * 0.012, 0.3 + i * 0.012, 0.7, 0.95), e = 120 + sp * 560, w1 = (x: number) => Math.sin(x / 90 + i) * 8 + wave(t, 1, x / 900 + i * 0.05) * 7; return <g key={i}><path d={'M-20 ' + (y + w1(0)) + Array.from({length: 40}, (_, j) => `L${j * 20} ${y + w1(j * 20)}`).join('')} stroke="#fff6e6" strokeWidth={26} fill="none" /><path d={'M-20 ' + (y + w1(0)) + Array.from({length: Math.max(2, Math.ceil(e / 20))}, (_, j) => `L${j * 20} ${y + w1(j * 20)}`).join('')} stroke={c} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={'M-20 ' + (y + w1(0)) + Array.from({length: 40}, (_, j) => `L${j * 20} ${y + w1(j * 20)}`).join('')} stroke="#fff" strokeWidth={22} strokeDasharray="4 12" opacity={0.3} fill="none" /></g>; })}
      <path d="M760 -20V1100" stroke="#7a0f2e" strokeWidth={17} /><path d="M760 -20V1100" stroke="#f2b33a" strokeWidth={6} strokeDasharray="4 18" strokeDashoffset={-t * 22 * 8} strokeLinecap="round" /><rect x={768} width={1160} height={H} fill="#f2b56b" /><circle cx={1620} cy={760} r={210} fill="#f7d08a" />{Array.from({length: 20}, (_, i) => <path key={i} transform={`translate(1620 760) rotate(${i * 18 + t * 36})`} d="M-16 -236L0 -290L16 -236Z" fill="#e2653a" />)}
      <path d="M768 1000C1000 960 1500 980 1940 950V1100H768Z" fill="#a5432a" />
      {PAD.slice().reverse().map(([x, y, a, b, ro], k0) => { const k = 4 - k0; return <g key={k} transform={`translate(${x} ${y}) rotate(${ro + wave(t, 1, k * 0.2) * 1.5} 0 ${b})`}><path d={`M0 ${b}C${-a * 0.5} ${b} ${-a * 1.1} ${b * 0.2} ${-a * 0.95} ${-b * 0.35}C${-a * 0.8} ${-b} ${a * 0.8} ${-b} ${a * 0.95} ${-b * 0.35}C${a * 1.1} ${b * 0.2} ${a * 0.5} ${b} 0 ${b}Z`} fill="url(#pd)" stroke="#1f4f3a" strokeWidth={7} /><path d={`M${-a * 0.7} ${-b * 0.3}C${-a * 0.6} ${-b * 0.75} ${-a * 0.1} ${-b * 0.84} ${a * 0.2} ${-b * 0.82}`} stroke="#c9efc4" strokeWidth={11} opacity={0.6} fill="none" strokeLinecap="round" />
        {Array.from({length: 24}, (_, i) => { const X = ((i % 5) - 2) * a * 0.36 + (Math.floor(i / 5) % 2) * a * 0.16, Y = (Math.floor(i / 5) - 2) * b * 0.36; return (X / a) ** 2 + (Y / b) ** 2 > 0.68 ? null : <path key={i} d={`M${X} ${Y}l-9 -16M${X} ${Y}l3 -20M${X} ${Y}l13 -12`} stroke="#fff3d0" strokeWidth={4} strokeLinecap="round" />; })}
        {SPOT.slice(k * 9, k * 9 + (k ? 9 : 10)).map(([u, v, s, q], i) => { const X = u * a * 0.8, Y = v * b * 0.7, o = gate(t + q, 0.2, 0.34, 0.6, 0.75); return <g key={i} transform={`translate(${X} ${Y}) scale(${s})`}>{o > 0.05 && <circle r={20 + o * 40} fill={KA} opacity={0.55 * (1 - o * 0.5)} />}{[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={Math.cos(j * 1.05 + q * 6) * 15} cy={Math.sin(j * 1.05 + q * 6) * 12} r={13} fill="#fffdf6" />)}<ellipse rx={17 * (0.5 + o * 0.5)} ry={12 * (0.5 + o * 0.5)} fill={KA} stroke="#7a0f2e" strokeWidth={3} /><path d="M-7 -9Q-2 0 -7 9M2 -10Q7 0 2 10" stroke="#f08aa0" strokeWidth={2.5} fill="none" opacity={o} /></g>; })}</g>; })}
      {[[1180, 66, 1], [1400, 78, 0.9], [1650, 130, 1.1], [900, 180, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 44C-44 0 -30 -24 0 -24C30 -24 44 0 34 44C20 60 -20 60 -34 44Z" fill={KA} stroke="#5a0a26" strokeWidth={6} />{[-40, -14, 14, 40].map((a) => <path key={a} transform={`rotate(${a + wave(t, 1, i * 0.2) * 5})`} d="M-15 -14Q0 -66 15 -14Z" fill={Math.abs(a) > 20 ? '#f2b33a' : '#ffd262'} stroke="#8a4a10" strokeWidth={4} />)}</g>)}
      {[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={`M0 -18C14 2 16 16 0 20C-16 16 -14 2 0 -18Z`} transform={`translate(${760} ${80 + i * 330 + u * u * 300}) scale(${1 - u * 0.4})`} fill={KA} stroke="#5a0a26" strokeWidth={3} opacity={1 - u} />; })}
      <rect width={W} height={H} fill="url(#w)" />
    </Svg></AbsoluteFill>
  );
};
