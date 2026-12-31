import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peti besi beroda mengimbang atas tali antara dua bumbung: bergolek ulang-alik, tali melendut mengikutnya. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const TX = many(4, 260, (r) => ({x: r() * W, y: r() * H, l: 30 + r() * 170, a: -12 + r() * 10, o: r() * 0.09}));
const BL = many(8, 15, (r, i) => ({x: 330 + i * 86, w: 70 + r() * 40, h: 90 + r() * 220}));

export const W230SafeTightrope: React.FC = () => {
  const t = useT();
  const u = 0.5 - 0.5 * Math.cos(TAU * t), x = 560 + u * 780, sag = 34 + 92 * (4 * ((x - 330) / 1260) * (1 - (x - 330) / 1260)), y = 560 + sag, v = Math.sin(TAU * t), tl = v * 3 + wave(t, 5) * 1.2, mw = wave(t, 1) * 12;
  const rope = (dy: number) => `M330 ${560 + dy}Q${(330 + x) / 2} ${560 + sag * 0.55 + dy} ${x - 84} ${y + dy}L${x + 84} ${y + dy}Q${(1590 + x) / 2} ${560 + sag * 0.55 + dy} 1590 ${560 + dy}`;
  return (
    <AbsoluteFill style={{background: '#f08a3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#e8622f', '#f59a4a .5', '#ffd694')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={960} cy={760} r={390} fill="#ffe3a6" opacity={0.55} /><circle cx={960} cy={760} r={280} fill="#fff0c8" opacity={0.8} />
        {[[260, 170, 1.1], [1500, 240, 0.9], [900, 110, 0.7]].map(([a, b, s], i) => <g key={i} transform={`translate(${a + wave(t, 1, i * 0.3) * 40} ${b}) scale(${s})`}><path d="M-210 34C-230 4-170-10-140 2C-120-46-40-56-10-20C30-50 100-36 108 0C170-10 220 14 196 36Z" fill="#fff0d2" /><path d="M-210 34C-160 18 60 24 196 36C120 52-140 50-210 34Z" fill="#f3b884" /></g>)}
        {BL.map((b, i) => <g key={i}><rect x={b.x} y={1080 - b.h} width={b.w} height={b.h} fill={i % 2 ? '#3a6a8f' : '#2f5a80'} /><rect x={b.x} y={1080 - b.h} width={b.w * 0.24} height={b.h} fill="#5a8cad" />{seq(Math.floor(b.h / 40)).map((q) => <path key={q} d={`M${b.x + b.w * 0.36} ${1080 - b.h + 24 + q * 38}h${b.w * 0.5}`} stroke="#ffd694" strokeWidth={9} strokeDasharray="12 9" opacity={0.7} />)}</g>)}
        {[0, 1].map((s) => <g key={s} transform={s ? 'translate(1920 0) scale(-1 1)' : undefined}><rect x={-10} y={620} width={300} height={470} fill="#1f3f63" /><rect x={210} y={620} width={80} height={470} fill="#17304e" />{seq(4).map((q) => seq(2).map((p) => <rect key={`${q}-${p}`} x={36 + p * 84} y={700 + q * 96} width={48} height={60} fill={(q + p + s) % 3 ? '#ffd694' : '#2f5a80'} />))}<rect x={-20} y={586} width={336} height={40} fill="#fff0d2" /><rect x={-20} y={612} width={336} height={14} fill="#d9b384" /><path d="M300 590L330 556V590ZM322 590V530H342V590Z" fill="#8a3a22" /><circle cx={332} cy={552} r={17} fill="#fff0d2" stroke="#8a3a22" strokeWidth={7} /></g>)}
        <path d={rope(5)} stroke="#7a2f1a" strokeWidth={13} fill="none" /><path d={rope(0)} stroke="#fff0d2" strokeWidth={9} fill="none" /><path d={rope(0)} stroke="#c98a5a" strokeWidth={9} fill="none" strokeDasharray="5 13" />
        <g transform={`translate(${x} ${y - 28}) rotate(${tl})`}>
          <path d={`M-410 ${-150 + mw}Q0 ${-196} 410 ${-150 - mw}`} stroke="#7a2f1a" strokeWidth={13} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 410} ${-150 - s * mw})`}><path d="M0 0V36" stroke="#7a2f1a" strokeWidth={6} /><path d="M-26 36H26L34 88H-34Z" fill="#1f3f63" /><path d="M-26 36H-10L-16 88H-34Z" fill="#5a8cad" /></g>)}
          <rect x={-136} y={-292} width={272} height={262} rx={18} fill="#17304e" /><rect x={-136} y={-292} width={252} height={262} rx={18} fill="#2f6a94" /><path d="M-136 -274Q-136 -292 -118 -292H-70V-30H-118Q-136 -30 -136 -48Z" fill="#6fa6c4" /><rect x={-96} y={-258} width={188} height={194} rx={10} fill="#1f4a70" /><rect x={-90} y={-252} width={176} height={182} rx={8} fill="#3f7ea6" />
          <g transform={`translate(-2 -161) rotate(${u * 420})`}><circle r={56} fill="#fff0d2" /><circle r={42} fill="#e8622f" />{[0, 60, 120].map((a) => <path key={a} d="M-62 0H62" transform={`rotate(${a})`} stroke="#fff0d2" strokeWidth={12} strokeLinecap="round" />)}<circle r={15} fill="#17304e" /></g>
          {[-206, -116].map((q) => <rect key={q} x={98} y={q} width={20} height={42} rx={7} fill="#fff0d2" />)}
          {[-80, 80].map((q) => <g key={q} transform={`translate(${q} -4) rotate(${(x / 30) * 57.3})`}><circle r={31} fill="#17304e" /><circle r={18} fill="#fff0d2" /><path d="M-18 0H18M0 -18V18" stroke="#e8622f" strokeWidth={6} /></g>)}
        </g>
        {TX.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M0 0h${b.l}`} stroke={i % 2 ? '#fff6e0' : '#5a1f10'} strokeWidth={5} opacity={b.o} strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
