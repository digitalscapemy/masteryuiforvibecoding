import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Linocut: kawanan belalang turun memakan carta bar yang dibuat daripada tanaman; bar mengecil dan tergigit, kemudian tumbuh semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const K = '#14210f', G = '#4f8a34', GL = '#8fb84a', C = '#f3ecd2', r = mulberry32(379);
const BAR = Array.from({length: 7}, (_, i) => ({x: 280 + i * 225, h: 330 + Math.sin(i * 1.4) * 60 + i * 34, p: i * 0.035, lf: Array.from({length: 13}, () => r())}));
const SW = Array.from({length: 46}, () => ({x: r(), y: 60 + r() * 430, s: 0.34 + r() * 0.5, p: r(), k: 1 + Math.floor(r() * 2), w: r()}));
const NICK = Array.from({length: 200}, () => ({x: r() * W, y: r() * H, w: 12 + r() * 50, h: 2 + r() * 4, a: r() * 20 - 10}));
const Loc: React.FC<{f: number; c?: string; o?: string}> = ({f, c = K, o = C}) => <g strokeLinejoin="round" strokeLinecap="round"><path d="M-30 10L-54 -34L-98 30" stroke={c} strokeWidth={11} fill="none" /><path d="M20 12L10 36M40 12L46 36" stroke={c} strokeWidth={7} /><path d="M-96 6C-60 -14 20 -26 60 -18C86 -14 92 12 70 18C20 26 -50 20 -96 6Z" fill={c} /><path d={`M34 -16C0 ${-30 - f * 84} -60 ${-26 - f * 90} -112 ${-8 - f * 62}C-70 ${-6 - f * 16} -20 -8 34 -16Z`} fill={c} stroke={o} strokeWidth={4} /><path d="M-70 4H20" stroke={o} strokeWidth={4} strokeDasharray="10 8" /><circle cx={70} cy={-4} r={7} fill={o} /><path d="M80 -14C100 -34 118 -36 134 -28M78 -16C92 -44 108 -52 124 -50" stroke={c} strokeWidth={5} fill="none" /></g>;
export const W379LocustBars: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={C} /><circle cx={960} cy={300} r={190} fill={GL} opacity={0.6} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${960 + Math.cos((i / 26) * TAU + t * (TAU / 26)) * 214} ${300 + Math.sin((i / 26) * TAU + t * (TAU / 26)) * 214}L${960 + Math.cos((i / 26) * TAU + t * (TAU / 26)) * (i % 2 ? 320 : 270)} ${300 + Math.sin((i / 26) * TAU + t * (TAU / 26)) * (i % 2 ? 320 : 270)}`} stroke={GL} strokeWidth={13} strokeLinecap="round" opacity={0.6} />)}
      <path d="M-20 780C300 740 640 770 960 750S1600 740 1940 772V1100H-20Z" fill={G} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M960 750L${(i - 6.5) * 420 + 960} 1100`} stroke={C} strokeWidth={9} opacity={0.55} />)}
      <path d="M-20 900C400 880 1500 880 1940 898V1100H-20Z" fill={K} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 50 - 10} ${930 + (i % 4) * 34}q24 -12 46 0`} stroke={GL} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {/* bar tanaman */}
      {BAR.map((b, i) => { const e = ss((t - 0.14 - b.p) / 0.42) * (1 - ss((t - 0.76 - b.p * 0.5) / 0.18)), h = b.h * (1 - e * (0.62 + (i % 3) * 0.08)), w = 62, bite = e, top = 905 - h;
        const edge = `M${b.x - w} 905V${top + 20}${Array.from({length: 6}, (_, k) => { const x0 = b.x - w + (k * w) / 3, x1 = x0 + w / 3, d = bite * (16 + 14 * Math.sin(k * 2.3 + i)); return `Q${(x0 + x1) / 2} ${top + 20 + (k % 2 ? d : -10 * (1 - bite) + d * 0.4)} ${x1} ${top + 20 + (k % 2 ? 0 : 8) * bite}`; }).join('')}V905${Array.from({length: 0}).join('')}Z`;
        return <g key={i}><path d={edge} fill={K} transform="translate(12 6)" /><path d={edge} fill={G} stroke={K} strokeWidth={9} strokeLinejoin="round" />{b.lf.map((v, k) => { const y = 880 - k * 48; if (y < top + 44) return null; return <g key={k}><path d={`M${b.x} ${y + 18}C${b.x - 14} ${y - 6} ${b.x - 40} ${y - 10} ${b.x - 54} ${y - 18}C${b.x - 46} ${y + 10} ${b.x - 24} ${y + 24} ${b.x} ${y + 18}Z`} fill={GL} /><path d={`M${b.x} ${y + 18}C${b.x + 14} ${y - 6} ${b.x + 40} ${y - 10} ${b.x + 54} ${y - 18}C${b.x + 46} ${y + 10} ${b.x + 24} ${y + 24} ${b.x} ${y + 18}Z`} fill={v > 0.5 ? GL : C} /></g>; })}<path d={`M${b.x} 900V${top + 36}`} stroke={K} strokeWidth={8} />
          {/* belalang hinggap dan makan */}{[0, 1].map((n) => { const on = ss((t - 0.05 - b.p - n * 0.06) / 0.08), off = ss((t - 0.68 - b.p * 0.5 - n * 0.03) / 0.08), k = on * (1 - off), s = n ? -1 : 1; if (k <= 0) return null; const nib = Math.max(0, wave(t, 18, i * 0.2 + n * 0.4)) * 7; return <g key={n} transform={`translate(${b.x + s * (-34 - (1 - k) * 500 * (off > 0 ? -1 : 1))} ${top - 8 + bite * 14 - (1 - k) * 440 + nib * k}) scale(${s * 0.8} .8) rotate(${k > 0.98 ? 8 : -14})`}><Loc f={k > 0.98 ? 0 : 0.5 + 0.5 * wave(t, 26, n * 0.3)} /></g>; })}
          {/* serpihan */}{e > 0.05 && e < 0.97 && t < 0.7 && [0, 1, 2].map((n) => { const q = (t * 9 + n / 3 + i * 0.2) % 1; return <path key={n} transform={`translate(${b.x + (n - 1) * 40 + q * (n - 1) * 30} ${top + 20 + q * q * 260}) rotate(${q * 300})`} d="M-9 0L0 -8L9 0L0 7Z" fill={GL} stroke={K} strokeWidth={3} opacity={1 - q} />; })}</g>; })}
      {/* kawanan terbang */}
      {SW.map((s, i) => { const q = (t * s.k + s.p) % 1, x = -160 + ((s.x + q) % 1) * (W + 320), y = s.y + 44 * Math.sin(TAU * q * 2 + s.w * 6); return <g key={i} transform={`translate(${x} ${y}) scale(${s.s}) rotate(${-8 + 10 * Math.cos(TAU * q * 2 + s.w * 6)})`}><Loc f={0.5 + 0.5 * wave(t, 24, s.w)} c={i % 4 ? K : G} /></g>; })}
      {NICK.map((n, i) => <rect key={i} x={n.x} y={n.y} width={n.w} height={n.h} fill={n.y > 890 ? C : K} opacity={n.y > 890 ? 0.3 : 0.1} transform={`rotate(${n.a} ${n.x} ${n.y})`} />)}<path d="M24 24H1896V1056H24Z" fill="none" stroke={K} strokeWidth={18} />
    </svg></AbsoluteFill>
  );
};
