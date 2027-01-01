import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** belon roket pada tali | melesat melepaskan udara, tali bergetar | halaman | sisi | komik garis laju | merah, biru pucat | bawah */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const LN = many(40, 44, (r) => ({y: 70 + r() * 860, u: r(), l: 120 + r() * 420, w: 3 + r() * 7, k: 2 + Math.floor(r() * 3)}));

export const C0225StringRocket: React.FC = () => {
  const t = useT();
const u = md(t * 2), run = cl((u - 0.14) / 0.6), e = run * run * (1.6 - 0.6 * run), x = 240 + e * 2100, back = u > 0.88 ? (u - 0.88) / 0.12 : 0, X = back ? -260 + 500 * ez(back) : x, sz = back || u < 0.14 ? 1 : 1 - 0.55 * run, go = run > 0 && run < 1, vib = go ? Math.sin(u * 180) * 7 * (1 - run) : 0, sy = 480;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#d3edfb" />{Array.from({length: 22}, (_, i) => <path key={i} d={pl([[960, 480], [960 + Math.cos(i * 0.2856) * 2000, 480 + Math.sin(i * 0.2856) * 2000], [960 + Math.cos(i * 0.2856 + 0.12) * 2000, 480 + Math.sin(i * 0.2856 + 0.12) * 2000]])} fill="#e9f7ff" />)}
    <path d="M0 850Q480 800 960 842T1920 830V1080H0Z" fill="#8fd16a" /><path d="M0 850Q480 800 960 842T1920 830" stroke="#1d2340" strokeWidth={8} fill="none" />{many(30, 7, (r) => [r() * W, 890 + r() * 160]).map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}l-8 -24m8 24l6 -30m-6 30l20 -20`} stroke="#4b9a3a" strokeWidth={6} strokeLinecap="round" transform={`rotate(${wave(t, 3, i * 0.1) * 5} ${p[0]} ${p[1]})`} />)}
    {LN.map((l, i) => { const q = md(l.u - t * l.k * 2), o = go ? Math.sin(Math.PI * cl(run * 1.02)) : 0; return <rect key={i} x={q * 2600 - 500} y={l.y} width={l.l} height={l.w} rx={l.w / 2} fill={i % 3 ? '#fff' : '#1d2340'} opacity={o * 0.8} />; })}
    {[[70, '#ff9f2e'], [1810, '#ff9f2e']].map((p, i) => <g key={i} stroke="#1d2340" strokeWidth={8}><rect x={p[0] as number} y={400} width={40} height={520} rx={8} fill={p[1] as string} /><path d={`M${p[0]} 470h40M${p[0]} 490h40`} /></g>)}
    <path d={`M90 ${sy}Q${cl(X, 120, 1800)} ${sy + 26 + vib} 1830 ${sy}`} stroke="#1d2340" strokeWidth={6} fill="none" />
    {go && Array.from({length: 9}, (_, i) => { const q = md(i / 9 + t * 14), r = 16 + q * 46; return <circle key={i} cx={X - 200 * sz - q * 330} cy={sy + 92 + Math.sin(i * 2.3) * 26 * q * 2} r={r * (1 - q * 0.4)} fill="#fff" stroke="#1d2340" strokeWidth={6} opacity={(1 - q) * (1 - run * 0.5)} />; })}
    <g transform={`translate(${X} ${sy + 10 + vib * 0.6}) rotate(${go ? Math.sin(u * 90) * 2.5 : wave(t, 4) * 2})`} stroke="#1d2340" strokeWidth={8} strokeLinejoin="round"><rect x={-74} y={-16} width={148} height={26} rx={13} fill="#fff" /><path d="M-30 -16V10M30 -16V10" strokeWidth={5} />
      <g transform={`translate(0 ${20 + 84 * sz}) scale(${1.28 * sz + 0.1} ${sz})`}><path d="M-176 -14L-142 -20V22L-176 30Z" fill="#c81e35" /><path d="M176 0C176 62 92 92 10 86C-64 82 -124 44 -148 6V-6C-124 -44 -64 -82 10 -86C92 -92 176 -62 176 0Z" fill="#ff3b4e" /><path d="M-20 62C60 76 130 50 156 14C146 64 76 84 10 82Q-8 78 -20 62Z" fill="#c81e35" stroke="none" /><path d="M20 -60C70 -66 120 -48 138 -20C110 -36 66 -42 22 -40Z" fill="#fff" stroke="none" /></g><path d="M-40 -20V34M40 -20V34" stroke="#ffe14a" strokeWidth={14} /></g>
  </Svg></AbsoluteFill>;
};
