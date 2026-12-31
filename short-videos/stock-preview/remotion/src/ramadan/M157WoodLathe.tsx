import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro: batang kayu berputar pada larik, pahat merayap sepanjang manik, tatal melingkar jatuh. */
const Y = 640, X0 = 430, X1 = 1490;
const prof = (x: number) => {
  const p = (x - X0) / (X1 - X0), b = (c: number, w: number, h: number) => { const d = (p - c) / w; return Math.abs(d) < 1 ? h * Math.sqrt(1 - d * d) : 0; };
  return Math.max(44, b(0.13, 0.075, 88), b(0.27, 0.06, 112), b(0.4, 0.055, 78), b(0.5, 0.05, 134), b(0.6, 0.055, 78), b(0.73, 0.06, 112), b(0.87, 0.075, 88), p < 0.045 || p > 0.955 ? 96 : 0);
};
const XS = Array.from({length: 180}, (_, i) => X0 + (i / 179) * (X1 - X0));
const edge = (k: number) => XS.map((x) => `${x.toFixed(1)} ${(Y + prof(x) * k).toFixed(1)}`).join('L');
const BODY = `M${edge(-1)}L${XS.map((x) => `${x.toFixed(1)} ${(Y + prof(x)).toFixed(1)}`).reverse().join('L')}Z`;
const INK = '#1e3336';

const Curl: React.FC<{s: number; r: number; c: string}> = ({s, r, c}) => (
  <g transform={`rotate(${r}) scale(${s})`}><path d="M0 0C40 -46 96 -30 92 14C88 50 34 52 30 18C28 -4 60 -8 64 12" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M0 0C40 -46 96 -30 92 14C88 50 34 52 30 18C28 -4 60 -8 64 12" fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" /><path d="M8 -6C44 -42 86 -26 86 12" fill="none" stroke="#fff3d2" strokeWidth={4} strokeLinecap="round" /></g>
);

export const M157WoodLathe: React.FC = () => {
  const t = useT(), tx = 960 + 400 * Math.sin(TAU * t), r = prof(tx), rot = t * 8;
  return (
    <AbsoluteFill style={{background: '#2f7f7b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <clipPath id="b"><path d={BODY} /></clipPath>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0.05" stopColor="#8b4a22" /><stop offset="0.28" stopColor="#e09a4e" /><stop offset="0.4" stopColor="#f4c47c" /><stop offset="0.62" stopColor="#b96a30" /><stop offset="1" stopColor="#5f2d14" /></linearGradient>
          <pattern id="hf" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="2.6" fill={INK} opacity="0.16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#e9b949" />
        <g transform={`translate(960 ${Y})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 30})`} d="M0 0L-105 -1700H105Z" fill={i % 2 ? '#f3d27c' : '#e9b949'} />)}</g>
        <circle cx={960} cy={Y} r={520} fill="#f7e3b0" /><circle cx={960} cy={Y} r={520} fill="url(#hf)" /><circle cx={960} cy={Y} r={490} fill="none" stroke="#c6552f" strokeWidth={10} />
        {/* bangku */}
        <path d={`M0 900H${W}V1080H0Z`} fill="#23615f" /><path d={`M0 900H${W}V922H0Z`} fill="#4aa39c" /><path d={`M150 816H1770V900H150Z`} fill={INK} /><path d="M166 830H1754V856H166Z" fill="#c6552f" /><path d="M166 856H1754V886H166Z" fill="#94391e" />
        {/* kepala larik */}
        <g><path d="M170 816V500C170 460 200 440 240 440H330L372 520V816Z" fill={INK} /><path d="M184 806V506C184 470 208 454 242 454H322L358 524V806Z" fill="#3a8c87" /><path d="M184 806V506C184 470 208 454 242 454H262V806Z" fill="#62b8b0" />
          <circle cx={270} cy={Y} r={78} fill={INK} /><circle cx={270} cy={Y} r={66} fill="#e9b949" />{Array.from({length: 6}, (_, i) => <path key={i} transform={`translate(270 ${Y}) rotate(${i * 60 + rot * 60})`} d="M-7 -16L-9 -60H9L7 -16Z" fill="#94391e" />)}<circle cx={270} cy={Y} r={18} fill={INK} />
          <path d={`M366 ${Y - 62}H428V${Y + 62}H366Z`} fill={INK} />{Array.from({length: 7}, (_, i) => { const a = (i / 7 + rot) * TAU; return Math.cos(a) > -0.1 ? <rect key={i} x={374} y={Y + Math.sin(a) * 52 - 5} width={46} height={10 * Math.max(0.2, Math.cos(a))} fill="#e8dcc0" /> : null; })}</g>
        <g><path d={`M1560 816V560H1510L1494 ${Y}L1510 720H1560ZM1560 540H1740C1764 540 1770 560 1770 580V816H1560Z`} fill={INK} /><path d="M1574 806V556H1736C1750 556 1756 566 1756 582V806Z" fill="#3a8c87" /><path d="M1574 806V556H1610V806Z" fill="#62b8b0" /><path d={`M1494 ${Y}L1560 ${Y - 34}V${Y + 34}Z`} fill="#e8dcc0" /><path d={`M1756 ${Y - 12}H1820V${Y + 12}H1756Z`} fill={INK} /><g transform={`translate(1826 ${Y}) `}><rect x={-14} y={-74} width={28} height={148} rx={14} fill={INK} /><rect x={-6} y={-64} width={12} height={128} rx={6} fill="#c6552f" /></g></g>
        {/* batang berputar */}
        <path d={BODY} fill={INK} stroke={INK} strokeWidth={14} strokeLinejoin="round" /><path d={BODY} fill="url(#wd)" />
        <g clipPath="url(#b)">
          {Array.from({length: 12}, (_, i) => { const a = (i / 12 + rot) * TAU, c = Math.cos(a), s = Math.sin(a); return c > 0 ? <path key={i} d={`M${XS.filter((_, k) => k % 3 === 0).map((x) => `${x.toFixed(1)} ${(Y + s * prof(x) + Math.sin(x / 37 + i * 2) * 5).toFixed(1)}`).join('L')}`} stroke={i % 3 ? '#5f2d14' : '#ffe2a6'} strokeWidth={3 + 5 * c} strokeOpacity={0.55 * c} fill="none" /> : null; })}
          {XS.filter((x, k) => k > 1 && k < 178 && prof(x) <= 46 && prof(XS[k + 1]) > 46 || (k > 1 && k < 178 && prof(XS[k - 1]) > 46 && prof(x) <= 46)).map((x) => <path key={x} d={`M${x} ${Y - 140}V${Y + 140}`} stroke={INK} strokeWidth={5} opacity={0.7} />)}
        </g>
        {/* tatal */}
        {Array.from({length: 16}, (_, i) => { const p = (t * 2 + i / 16) % 1, born = ((t - p / 2) % 1 + 1) % 1, bx = 960 + 400 * Math.sin(TAU * born), dir = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${bx + dir * p * (110 + (i % 5) * 34)} ${Y + 40 + -Math.sin(Math.PI * Math.min(1, p * 1.3)) * 120 + p * p * 330})`} opacity={p < 0.92 ? 1 : (1 - p) / 0.08}><Curl s={0.36 + (i % 4) * 0.12} r={p * 420 * dir + i * 50} c={['#f0b765', '#d98a3e', '#f7d596', '#c6713a'][i % 4]} /></g>; })}
        {/* pahat pada rehat */}
        <path d={`M500 790H1420V816H500Z`} fill={INK} /><path d="M510 794H1410V803H510Z" fill="#8fd0c6" />
        <g transform={`translate(${tx} ${Y + r - 6}) rotate(${10 * Math.cos(TAU * t)})`}>
          <path d="M-20 26L16 -4L26 20V190H-20Z" fill={INK} /><path d="M-11 30L14 9L17 22V186H-11Z" fill="#dfe9e6" /><path d="M-11 30L0 20V186H-11Z" fill="#9fb8b6" />
          <path d="M-26 176H32V206H-26Z" fill={INK} /><path d="M-18 183H24V198H-18Z" fill="#e9b949" /><path d="M-30 204H36C50 270 44 360 30 460H-24C-38 360 -44 270 -30 204Z" fill={INK} /><path d="M-20 214H26C36 280 32 360 20 450H-14C-28 360 -32 280 -20 214Z" fill="#c6552f" /><path d="M-14 222C-22 290 -18 370 -8 440" stroke="#f09a6c" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
        {/* longgokan tatal */}
        {Array.from({length: 26}, (_, i) => <g key={i} transform={`translate(${330 + i * 52 + (i * 37) % 30} ${1040 + ((i * 29) % 40) + wave(t, 1, i / 26) * 2})`}><Curl s={0.5 + (i % 3) * 0.14} r={i * 77} c={['#f0b765', '#d98a3e', '#f7d596'][i % 3]} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
