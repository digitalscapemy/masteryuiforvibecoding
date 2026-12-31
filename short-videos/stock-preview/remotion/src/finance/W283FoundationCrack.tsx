import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lakaran keratan: rumah di atas asas retak, celah tanah membuka, akar menjalar dan titisan air meresap. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const HT = many(3, 420, (r) => ({x: r() * W, y: 560 + r() * 520, l: 16 + r() * 50, a: r() > 0.5 ? 32 : -28, o: 0.12 + r() * 0.3}));
const ST = many(5, 60, (r, i) => ({x: r() * W, y: 660 + r() * 400, w: 16 + r() * 44, h: 10 + r() * 24, a: r() * 40 - 20, k: i}));
const wob = (seed: number, p: number[][], j = 5) => { const r = mulberry32(seed); let s = ''; p.forEach((q, i) => { if (!i) { s = `M${q[0]} ${q[1]}`; return; } const o = p[i - 1], n = Math.max(1, Math.round(Math.hypot(q[0] - o[0], q[1] - o[1]) / 70)); for (let k = 1; k <= n; k++) s += `L${(o[0] + (q[0] - o[0]) * k / n + (r() - 0.5) * j).toFixed(1)} ${(o[1] + (q[1] - o[1]) * k / n + (r() - 0.5) * j).toFixed(1)}`; }); return s; };
const CK = [[1250, 470], [1236, 540], [1262, 600], [1228, 660], [1268, 730], [1224, 810], [1262, 900], [1240, 990], [1256, 1090]];
const RT = (seed: number, x: number, y: number, a: number, n: number) => { const r = mulberry32(seed), p = [[x, y]]; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * 46; y += Math.sin(a) * 40; p.push([x, y]); } return p; };
const RTS = [RT(2, 1640, 580, 2.2, 11), RT(4, 1650, 580, 1.8, 10), RT(6, 1660, 580, 1.2, 8), RT(9, 1630, 580, 2.6, 9), RT(12, 1520, 700, 2.8, 6)];
const DP = many(8, 16, (r) => ({p: r(), k: 1 + Math.floor(r() * 2), o: (r() - 0.5) * 16, s: 5 + r() * 6}));

export const W283FoundationCrack: React.FC = () => {
  const t = useT();
  const op = 0.42 + 0.58 * (0.5 - 0.5 * Math.cos(TAU * t)), K = '#3a2c20', tl = op * 2.6;
  const wd = (y: number) => op * (7 + Math.max(0, y - 470) * 0.045), L2 = CK.map(([x, y]) => [x - wd(y), y]), R2 = CK.map(([x, y]) => [x + wd(y), y]).reverse();
  return (
    <AbsoluteFill style={{background: '#ecdfc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('pp', '#f7eeda', '#e8d9ba .7', '#c9b48c')}{L('so', 1, '#c9ac7c', '#9a7a50 .5', '#6b5236')}{L('wt', 1, '#8fb0b8', '#5f8a96')}
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />{seq(5).map((i) => <path key={i} d={`M${-100 + fr(i * 0.23 + t) * 2200} ${90 + i * 62}q70 -26 150 0t150 -8`} stroke={K} strokeWidth={3.4} fill="none" opacity={0.25} strokeLinecap="round" />)}
        <path d="M-10 562Q500 546 1000 560T1940 556V1100H-10Z" fill="url(#so)" opacity={0.85} /><path d="M-10 690Q400 660 900 700T1940 680V760Q1300 790 800 760T-10 770Z" fill="#7a5c3a" opacity={0.3} /><path d="M-10 900Q600 860 1100 910T1940 890V1100H-10Z" fill="#4a3824" opacity={0.3} />
        {HT.map((h, i) => <path key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} d={`M0 0h${h.l}`} stroke={K} strokeWidth={2.4} opacity={h.o} />)}{ST.map((s, i) => Math.abs(s.x - 1244) > 90 ? <ellipse key={i} cx={s.x} cy={s.y} rx={s.w} ry={s.h} transform={`rotate(${s.a} ${s.x} ${s.y})`} fill={i % 2 ? '#d9c49a' : '#a98c62'} stroke={K} strokeWidth={3.4} opacity={0.8} /> : null)}
        <path d="M-10 1010Q400 994 900 1016T1940 1004V1100H-10Z" fill="url(#wt)" opacity={0.75} />{seq(9).map((i) => <path key={i} d={`M${(i * 233) % 1900 + wave(t, 1, i * 0.17) * 30} ${1034 + (i % 3) * 16}q40 -12 80 0t80 0`} stroke="#eef6f4" strokeWidth={4} fill="none" opacity={0.7} />)}
        {RTS.map((p, i) => { const g = 0.72 + 0.28 * (0.5 - 0.5 * Math.cos(TAU * (t - i * 0.06))); return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={wob(i + 3, p, 8)} pathLength={1} strokeDasharray="1 1.01" strokeDashoffset={1 - g} stroke={K} strokeWidth={17 - i * 2} /><path d={wob(i + 3, p, 8)} pathLength={1} strokeDasharray="1 1.01" strokeDashoffset={1 - g} stroke="#8a6238" strokeWidth={10 - i * 1.4} /></g>; })}
        <g stroke={K} strokeWidth={5} strokeLinejoin="round"><path d={wob(21, [[820, 560], [820, 640], [1700, 640], [1700, 560]], 4) + 'Z'} fill="#c9c2b4" stroke="none" />{seq(22).map((i) => <path key={i} d={`M${836 + i * 40} 566l-14 66`} strokeWidth={2.4} opacity={0.5} />)}{seq(16).map((i) => <circle key={i} cx={840 + (i * 131) % 840} cy={580 + (i * 29) % 50} r={4} fill={K} opacity={0.4} strokeWidth={0} />)}<path d={wob(22, [[800, 560], [800, 640], [1720, 640], [1720, 560], [800, 560]], 5)} fill="none" /></g>
        {[0, 1].map((s) => <g key={s} transform={`rotate(${s ? tl : -tl} ${s ? 1700 : 820} 560)`}><clipPath id={`c${s}`}><path d={s ? `M1250 40L1262 170L1236 250L1264 330L1240 420L1252 562H1900V0H1250Z` : `M1250 40L1262 170L1236 250L1264 330L1240 420L1252 562H600V0H1250Z`} /></clipPath><g clipPath={`url(#c${s})`}>
          <path d="M860 560V260H1660V560Z" fill="#f3e6cc" /><path d="M1400 560V260H1660V560Z" fill="#cbb48c" opacity={0.6} /><path d="M790 270L1040 70H1480L1730 270Z" fill="#8f5f42" /><path d="M1480 70L1730 270H1560L1400 70Z" fill="#5f3c28" opacity={0.6} />{seq(26).map((i) => <path key={i} d={`M${880 + i * 32} 268L${1050 + i * 16.6} 76`} stroke={K} strokeWidth={2.6} opacity={0.45} />)}{seq(16).map((i) => <path key={i} d={`M${1420 + i * 16} 280l-26 276`} stroke={K} strokeWidth={2} opacity={0.35} />)}
          {[930, 1080, 1360, 1510].map((x) => <g key={x}><rect x={x} y={330} width={86} height={110} fill="#5f6f70" stroke={K} strokeWidth={6} /><path d={`M${x + 43} 330v110M${x} 385h86M${x + 10} 372l22 -30M${x + 52} 430l24 -34`} stroke="#f3e6cc" strokeWidth={5} /></g>)}<path d="M1206 560V390H1300V560" fill="#7a4a30" stroke={K} strokeWidth={6} /><path d={wob(31, [[860, 560], [860, 262], [790, 270], [1040, 70], [1480, 70], [1730, 270], [1660, 262], [1660, 560]], 5) + wob(32, [[862, 268], [1660, 266]], 5)} fill="none" stroke={K} strokeWidth={6} strokeLinecap="round" />
        </g><path d="M1250 70L1262 170L1236 250L1264 330L1240 420L1252 560" stroke={K} strokeWidth={5} fill="none" strokeLinejoin="round" /></g>)}
        <path d={pth([...L2.slice(1), ...R2.slice(0, -1)])} fill="#1c130c" /><path d={pth(L2.slice(1), false) + pth(R2.slice(0, -1), false)} stroke={K} strokeWidth={6} fill="none" strokeLinejoin="round" />{[[1236, 640, -1], [1262, 740, 1], [1228, 820, -1], [1258, 910, 1]].map(([x, y, s], i) => <path key={i} d={`M${x + s * wd(y)} ${y}l${s * 44 * op} 16l${s * 20 * op} -14l${s * 40 * op} 26`} stroke="#1c130c" strokeWidth={6} fill="none" />)}
        {DP.map((d, i) => { const u = fr(d.p + t * d.k), y = 660 + u * u * 350, k = CK.findIndex((q) => q[1] > y), a = CK[Math.max(1, k) - 1], b = CK[Math.max(1, k)], x = a[0] + (b[0] - a[0]) * ((y - a[1]) / (b[1] - a[1])); return <path key={i} transform={`translate(${x + d.o * op} ${y}) scale(${d.s / 9 * ss(0, 0.1, u)})`} d="M0 -16Q10 0 8 7A8 8 0 0 1 -8 7Q-10 0 0 -16Z" fill="#a9d0d9" stroke="#eef6f4" strokeWidth={1.6} />; })}
        <g fill={K}>{seq(60).map((i) => { const x = i * 33 + (i % 3) * 7; return x > 790 && x < 1730 ? null : <path key={i} d={`M${x} 562q${wave(t, 2, i * 0.05) * 5} -16 ${wave(t, 2, i * 0.05) * 9 - 3} ${-24 - (i * 7) % 18}M${x + 8} 562q4 -12 ${10 + wave(t, 2, i * 0.05) * 7} ${-18 - (i * 5) % 14}`} stroke={K} strokeWidth={3.4} fill="none" />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
