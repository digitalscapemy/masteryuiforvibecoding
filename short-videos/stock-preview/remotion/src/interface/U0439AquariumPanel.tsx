// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
/** Cerah (k > 0) atau gelapkan (k < 0) warna. */
const sh = (c: string, k: number) => col(c, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** akuarium dengan panel cahaya | spektrum lampu berubah, ikan berenang | rumah | depan | papercut | turquoise, koral | kiri */
export const U0439AquariumPanel: React.FC = () => {
  const t = useT();
  const hu = 0.5 - 0.5 * Math.cos(TAU * t), w = (a, b) => col(a, b, hu), X0 = 640, Y0 = 170, TW = 1100, TH = 720;
  const fish = (k, y, s, c, d) => { const u = fr(k + t * d), x = X0 - 120 + u * (TW + 240), yy = y + 22 * wave(t, 2, k); return <g key={`${k}${y}`} transform={`translate(${d > 0 ? x : 2 * X0 + TW - x} ${yy}) scale(${d > 0 ? s : -s} ${s})`}><g fill="#08323c" opacity={0.25} transform="translate(8 12)"><path d="M70 0Q30 -46 -40 -14L-84 -42V42L-40 14Q30 46 70 0Z" /></g><path d={`M-36 0L-86 ${-40 + 10 * wave(t, 8)}V${40 + 10 * wave(t, 8)}Z`} fill={sh(c, -0.18)} /><path d="M70 0Q30 -52 -46 0Q30 52 70 0Z" fill={c} /><path d="M6 -28Q20 0 6 28M-16 -20Q-4 0 -16 20" stroke="#fff" strokeWidth={9} fill="none" opacity={0.75} /><circle cx={42} cy={-7} r={6} fill="#16242b" /></g>; };
  const weed = (x, h, c, n, ph) => <g key={`${x}${c}`}>{A(n, (i) => { const b = (i - (n - 1) / 2) * 26, s = 26 * wave(t, 1, ph + i * 0.1); return <path key={i} d={`M${x + b * 0.5 - 13} ${Y0 + TH}Q${x + b - 20 + s * 0.3} ${Y0 + TH - h * 0.5} ${x + b * 1.6 + s} ${Y0 + TH - h * (1 - 0.12 * Math.abs(i - 1))}Q${x + b + 24 + s * 0.3} ${Y0 + TH - h * 0.5} ${x + b * 0.5 + 13} ${Y0 + TH}Z`} fill={c} />; })}</g>;
  return (
    <AbsoluteFill style={{background: '#f3e3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="tk"><rect x={X0} y={Y0} width={TW} height={TH} rx={30} /></clipPath><LG id="sp" c="#ff7a6b,#ffc857,#7bd88f,#3fb9d6,#7a6bff" /></defs>
        <rect width={W} height={H} fill="#f3e3cf" /><path d="M0 0H460Q380 300 480 560T420 1080H0Z" fill="#ecd6bb" /><rect y={940} width={W} height={140} fill="#cf9a6a" /><rect y={940} width={W} height={14} fill="#e0b388" />
        <rect x={X0 - 20} y={Y0 - 10} width={TW + 60} height={TH + 70} rx={36} fill="#7a5230" opacity={0.22} /><rect x={X0 - 24} y={Y0 - 24} width={TW + 48} height={TH + 68} rx={44} fill="#fffaf1" />
        <g clipPath="url(#tk)"><rect x={X0} y={Y0} width={TW} height={TH} fill={w('#9fe3dc', '#8f9af0')} />{A(4, (i) => <path key={i} d={`M${X0} ${Y0 + 90 + i * 140}` + A(23, (j) => `L${X0 + j * 50} ${(Y0 + 90 + i * 140 + 24 * Math.sin(j * 0.55 + i * 1.3 + TAU * t)).toFixed(0)}`).join('') + `V${Y0 + TH}H${X0}Z`} fill={w(['#82d6d3', '#62c3c9', '#45aebc', '#3299ad'][i], ['#7c86e6', '#6971d8', '#575dc6', '#484bb0'][i])} />)}
          {A(5, (i) => <path key={i} d={`M${X0 + 120 + i * 220} ${Y0}L${X0 + i * 220 - 40} ${Y0 + 620}H${X0 + i * 220 + 90}L${X0 + 190 + i * 220} ${Y0}Z`} fill="#fff" opacity={0.1 + 0.05 * wave(t, 1, i / 5)} />)}
          {fish(0.1, 330, 0.8, '#ffc857', 1)}{fish(0.55, 420, 1, '#fff1dc', -1)}{weed(820, 380, w('#2b8f86', '#5b4fb0'), 4, 0)}{weed(1560, 430, w('#2b8f86', '#5b4fb0'), 4, 0.4)}
          <path d={`M${X0} 800Q900 690 1160 770T1760 720V900H${X0}Z`} fill={w('#f0b48a', '#c98fc4')} />
          <g fill="#ff7f6e">{[[1010, 820, 1], [1440, 830, 1.25]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 60V-40Q-60 -60 -64 -130Q-40 -140 -30 -96L-12 -70V-170Q4 -190 18 -170V-90L44 -130Q66 -140 70 -110Q60 -50 16 -30V60Z" /></g>)}</g>
          {fish(0.3, 560, 1.25, '#ff7f6e', 1)}{fish(0.8, 640, 0.7, '#ffc857', -1)}{fish(0.02, 260, 0.6, '#ff9fb0', -1)}{weed(680, 300, '#1f6f6a', 4, 0.2)}{weed(1690, 260, '#1f6f6a', 3, 0.7)}{weed(1240, 200, '#39a387', 4, 0.5)}
          <path d={`M${X0} 850Q860 790 1080 840T1500 830T1760 850V900H${X0}Z`} fill="#ffe3bd" />{A(9, (i) => { const r = mulberry32(i + 5), k = fr(r() + t * 2); return <circle key={i} cx={1330 + 22 * Math.sin(k * 9 + i) + (i % 3) * 14} cy={850 - k * 660} r={7 + r() * 11} fill="#fff" opacity={0.75 * Math.sin(Math.PI * k)} />; })}</g>
        <g transform="translate(490 530)"><rect x={-80} y={-250} width={160} height={500} rx={50} fill="#7a5230" opacity={0.2} transform="translate(10 16)" /><rect x={-80} y={-250} width={160} height={500} rx={50} fill="#fffaf1" /><rect x={-22} y={-200} width={44} height={300} rx={22} fill="url(#sp)" /><circle cy={mx(30, -0, 0) + mx(0, 60, hu) - 0} r={36} fill="#fff" stroke={w('#3fb9d6', '#7a6bff')} strokeWidth={12} /><circle cy={180} r={34} fill={w('#45aebc', '#575dc6')} /><path d="M-14 180q14 -20 28 0q-14 20 -28 0Z" fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
