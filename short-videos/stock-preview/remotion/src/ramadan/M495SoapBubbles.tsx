import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buih sabun iridesen lahir dari gelung bintang, terapung melintasi taman pagi, kemudian pecah menjadi titisan. */
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const N = 13;
const BB = (() => { const r = mulberry32(37); return Array.from({length: N}, (_, i) => ({p: i / N, R: 48 + ((i * 5) % N) / N * 96 + r() * 14, vx: 760 + r() * 660, vy: -240 - r() * 420 + (i % 3) * 210, h: r(), q: r(), l: 0.74 + r() * 0.18})); })();
const BOK = (() => { const r = mulberry32(14); return Array.from({length: 40}, () => ({x: r() * W, y: 60 + r() * 900, s: 30 + r() * 90, c: ['#fff7d0', '#d9f7c9', '#ffffff', '#b7efd8'][Math.floor(r() * 4)], o: 0.12 + r() * 0.22, p: r()})); })();
const GR = (() => { const r = mulberry32(6); return Array.from({length: 120}, () => ({x: r() * W, h: 60 + r() * 150, w: 6 + r() * 8, p: r(), c: ['#3f9a6a', '#5fb87a', '#2f7f5c', '#86cf86'][Math.floor(r() * 4)]})); })();
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const WX = 330, WY = 560;
const Bub: React.FC<{R: number; h: number; t: number; wob: number}> = ({R, h, t, wob}) => (
  <g transform={`scale(${((R / 100) * (1 + wob)).toFixed(4)} ${((R / 100) * (1 - wob)).toFixed(4)})`}>
    <circle r={100} fill="url(#fi)" />
    <g transform={`rotate(${(360 * (h + t)).toFixed(1)})`}><circle r={93} fill="none" stroke="url(#i1)" strokeWidth={13} opacity={0.62} /><path d="M-80 18C-56 66 10 88 62 58C30 70 -28 56 -80 18Z" fill="#ff8fd0" opacity={0.42} /><path d="M-70 -34C-30 -84 40 -84 78 -32C40 -62 -20 -66 -70 -34Z" fill="#7fe6ff" opacity={0.45} /><path d="M52 -58C86 -20 84 34 50 70C68 28 70 -18 52 -58Z" fill="#ffe27a" opacity={0.5} /></g>
    <circle r={98} fill="none" stroke="#fff" strokeWidth={3} opacity={0.85} />
    <path d="M-66 -44C-56 -66 -36 -78 -14 -82L-16 -56C-32 -52 -46 -44 -52 -30Z" fill="#fff" opacity={0.85} /><path d="M-40 -74L-34 -42M-62 -52L-30 -58" stroke="#a8e6d8" strokeWidth={3} opacity={0.7} /><path d="M48 60Q66 44 74 20" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} /><circle cx={-60} cy={-12} r={5} fill="#fff" opacity={0.8} />
  </g>
);

export const M495SoapBubbles: React.FC = () => {
  const t = useT();
  const parts = BB.map((b, i) => { const u = (((t - b.p) % 1) + 1) % 1, G = 0.075; if (u < G) { const q = sm(u / G); return {i, b, x: WX + 34 * q + b.R * 0.8 * q, y: WY, R: b.R * (0.15 + 0.85 * q), pop: 0, wob: 0.16 * (1 - q) * -1, o: Math.min(1, u * 60)}; } const v = (u - G) / (1 - G), L = b.l, w = Math.min(v, L), e = 1 - (1 - w) ** 1.5; return {i, b, x: WX + 34 + b.R * 0.8 + b.vx * 1.15 * e + 24 * wave(t, 2, b.q) * sm(v * 5), y: WY + b.vy * w * 1.1 + 22 * wave(t, 3, b.q) * sm(v * 5), R: b.R, pop: v > L ? (v - L) / 0.06 : 0, wob: 0.05 * Math.sin(TAU * v * 9) * Math.exp(-v * 7) + 0.014 * wave(t, 4, b.q), o: 1}; });
  return (
    <AbsoluteFill style={{background: '#bdeed9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dff8f0" /><stop offset=".55" stopColor="#b4ead2" /><stop offset="1" stopColor="#5fbf8f" /></linearGradient>
          <radialGradient id="su" cx=".8" cy=".08" r=".9"><stop offset="0" stopColor="#fffbe0" stopOpacity=".95" /><stop offset=".4" stopColor="#fff6c0" stopOpacity=".3" /><stop offset="1" stopColor="#fff6c0" stopOpacity="0" /></radialGradient>
          <radialGradient id="fi"><stop offset="0" stopColor="#fff" stopOpacity=".05" /><stop offset=".7" stopColor="#e6fbff" stopOpacity=".14" /><stop offset=".9" stopColor="#d9c9ff" stopOpacity=".4" /><stop offset="1" stopColor="#a8f0ff" stopOpacity=".6" /></radialGradient>
          <linearGradient id="i1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7fd1" /><stop offset=".25" stopColor="#ffd86a" /><stop offset=".5" stopColor="#6fe8c2" /><stop offset=".75" stopColor="#6fb4ff" /><stop offset="1" stopColor="#c58aff" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff6f91" /><stop offset=".4" stopColor="#ffb3c4" /><stop offset="1" stopColor="#d9446c" /></linearGradient>
          <radialGradient id="bk"><stop offset=".7" stopColor="#fff" stopOpacity=".75" /><stop offset=".95" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g opacity={0.4}><path d="M0 860Q300 700 640 800T1260 770T1920 820V1080H0Z" fill="#7fd0a4" /><path d="M1240 800V640C1240 560 1300 540 1340 480C1380 540 1440 560 1440 640V800Z" fill="#9adcc0" /><rect x={1196} y={560} width={24} height={240} fill="#9adcc0" /><rect x={1460} y={560} width={24} height={240} fill="#9adcc0" /><path d="M1192 560L1208 510L1224 560ZM1456 560L1472 510L1488 560Z" fill="#9adcc0" /></g>
        {BOK.map((b, i) => <circle key={i} cx={b.x} cy={b.y + 12 * wave(t, 1, b.p)} r={b.s} fill={b.c} opacity={b.o * (0.8 + 0.3 * wave(t, 2, b.p))} />)}
        <rect width={W} height={H} fill="url(#su)" />
        <path d="M0 960Q480 900 960 960T1920 940V1080H0Z" fill="#4aa876" />{GR.map((g, i) => { const s = 16 * wave(t, 2, g.p - g.x / 1900); return <path key={i} d={`M${g.x - g.w} 1090Q${g.x} ${1080 - g.h * 0.6} ${g.x + s} ${1070 - g.h}Q${g.x + g.w * 0.8} ${1080 - g.h * 0.5} ${g.x + g.w} 1090Z`} fill={g.c} opacity={0.85} />; })}
        {Array.from({length: 11}, (_, i) => { const x = 60 + i * 178, y = 930 + (i * 37) % 70, s = 8 * wave(t, 2, i * 0.17 - x / 1900); return <g key={i} transform={`translate(${x + s} ${y})`}><path d={`M0 0Q${-s * 0.4} 70 ${-s} 150`} stroke="#2f7f5c" strokeWidth={6} fill="none" />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-17} rx={9} ry={16} fill={['#fff', '#ffd0dd', '#fff3b0'][i % 3]} />)}<circle r={9} fill="#f3b53f" /></g>; })}
        {/* gelung */}
        <g transform={`rotate(${2.4 * wave(t, 1)} ${WX - 120} 1100)`}><path d={`M${WX} ${WY + 92}C${WX - 6} 760 ${WX - 60} 900 ${WX - 110} 1120`} stroke="#c23a60" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M${WX} ${WY + 92}C${WX - 6} 760 ${WX - 60} 900 ${WX - 110} 1120`} stroke="#ff9fb5" strokeWidth={14} fill="none" strokeLinecap="round" />
          <g transform={`translate(${WX} ${WY}) scale(.72 1)`}><path d={st(112, 0.8, 8)} fill="url(#i1)" opacity={0.26 + 0.08 * wave(t, 4)} /><path d={st(112, 0.8, 8)} fill="none" stroke="#c23a60" strokeWidth={24} strokeLinejoin="round" /><path d={st(112, 0.8, 8)} fill="none" stroke="url(#hd)" strokeWidth={15} strokeLinejoin="round" /></g><circle cx={WX} cy={WY + 98} r={17} fill="#f3b53f" /></g>
        {parts.sort((a, b) => a.b.R - b.b.R).map((p) => p.pop > 0 ? (p.pop < 1 ? <g key={p.i} transform={`translate(${p.x} ${p.y})`} fill="#fff"><circle r={p.R * (1 + p.pop * 0.35)} fill="none" stroke="#fff" strokeWidth={5 * (1 - p.pop)} strokeDasharray="14 22" opacity={1 - p.pop} />{Array.from({length: 12}, (_, k) => { const a = (k / 12) * TAU, r = p.R * (0.95 + p.pop * 0.7); return <circle key={k} cx={Math.cos(a) * r} cy={Math.sin(a) * r + 30 * p.pop * p.pop} r={5.5 * (1 - p.pop)} />; })}</g> : null) : <g key={p.i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`} opacity={p.o}><Bub R={p.R} h={p.b.h} t={t} wob={p.wob} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
