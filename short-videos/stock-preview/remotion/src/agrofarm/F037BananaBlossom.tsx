import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Grafik tropika tegas: jantung pisang; kelopak terbuka satu demi satu, melengkung ke atas, gugur, dan mendedahkan sisir bunga baru. */
const CX = 960, CY = 560, K = '#2a0f2e';
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const N = 7; // kelopak serentak
/** s: 0 tertutup dalam .. 1 terbuka penuh .. 1.4 gugur. d: sisi. */
const Bract: React.FC<{s: number; d: number; t: number}> = ({s, d, t}) => {
  const op = sm(0.3, 0.86, s), fall = sm(1.0, 1.42, s), out = 0.72 + 0.28 * sm(0, 0.35, s), an = d * (op * 74 + 4 * wave(t, 2, s) * op), L = 470 * out, w = 150 * out, curl = op;
  // helai: pangkal di atas (0,0), hujung ke bawah
  const tipx = d * (30 + 90 * curl), body = `M${-20 * d} 0C${d * (w * 1.25)} ${L * 0.06} ${d * (w * 1.35 + 40 * curl)} ${L * 0.62} ${tipx} ${L * (1 - 0.1 * curl)}C${-d * w * (0.72 - 0.5 * curl)} ${L * 0.74} ${-d * w * (0.95 - 0.3 * curl)} ${L * 0.16} ${-20 * d} 0Z`;
  const inner = `M${-14 * d} 14C${d * (w * 1.02)} ${L * 0.12} ${d * (w * 1.1 + 30 * curl)} ${L * 0.6} ${tipx * 0.9} ${L * 0.86}C${-d * w * 0.2} ${L * 0.7} ${-d * w * 0.4} ${L * 0.2} ${-14 * d} 14Z`;
  return <g transform={`translate(${d * (18 + 40 * op) + d * 260 * fall} ${-180 + 1350 * fall * fall}) rotate(${-an - d * 60 * fall})`}>
    <path d={body} fill={K} opacity={0.25} transform="translate(10 14)" /><path d={body} fill={op > 0.5 ? '#ff6f91' : '#a3264f'} /><path d={body} fill="#a3264f" opacity={1 - op} />
    {op < 0.5 ? <><path d={inner} fill="#c73a63" opacity={0.75 * (1 - op * 2)} />{[0.2, 0.42, 0.66].map((q) => <path key={q} d={`M${d * w * (q - 0.1)} ${L * 0.14}C${d * w * (q + 0.35)} ${L * 0.4} ${d * w * (q + 0.24)} ${L * 0.66} ${tipx * 0.9} ${L * 0.88}`} stroke="#6d1640" strokeWidth={6} fill="none" opacity={(1 - op * 2) * 0.7} />)}</> : <><path d={inner} fill="#ffa3b1" opacity={(op - 0.5) * 1.700} />{[0.15, 0.4, 0.65].map((q) => <path key={q} d={`M${d * w * (q - 0.1)} ${L * 0.14}C${d * w * (q + 0.35)} ${L * 0.4} ${d * w * (q + 0.24)} ${L * 0.6} ${tipx * 0.85} ${L * 0.8}`} stroke="#e2476f" strokeWidth={6} fill="none" opacity={(op - 0.5) * 1.600} />)}</>}
  </g>;
};
/** Sisir bunga pisang; muncul selepas kelopak terbuka lalu bergerak naik. */
const Comb: React.FC<{s: number; d: number; t: number}> = ({s, d, t}) => { const on = sm(0.42, 0.7, s), up = sm(0.9, 2.2, s), gone = 1 - sm(2.05, 2.3, s), y = -150 - 330 * up, g = up; return on * gone < 0.01 ? null : (
  <g transform={`translate(${d * 34} ${y}) scale(${on * (0.9 + 0.25 * up)} ${on})`} opacity={gone}>{Array.from({length: 7}, (_, i) => { const a = -d * (44 + i * 12 + 28 * up) + 3 * wave(t, 2, i * 0.1), l = 108 + 12 * Math.sin(i); return <g key={i} transform={`translate(${d * i * 5} ${i * 5 - 14}) rotate(${a})`}><path d={`M-15 0C-19 ${l * 0.5} -17 ${l * 0.8} -9 ${l}H9C17 ${l * 0.8} 19 ${l * 0.5} 15 0Z`} fill={g > 0.5 ? '#8cc63f' : '#ffe27a'} /><path d={`M3 0C6 ${l * 0.5} 6 ${l * 0.8} 3 ${l}H9C17 ${l * 0.8} 19 ${l * 0.5} 15 0Z`} fill={g > 0.5 ? '#4f9a3a' : '#f2b23a'} /><path d={`M-11 ${l - 4}C-14 ${l + 20} -4 ${l + 26} 0 ${l + 14}C4 ${l + 26} 14 ${l + 20} 11 ${l - 4}Z`} fill="#fff6d6" /><circle cy={l + 22} r={5} fill="#e2476f" /></g>; })}</g>); };
const Leaf: React.FC<{c: [string, string, string]; l: number; w: number}> = ({c, l, w}) => <g><path d={`M0 0C${w} ${-l * 0.16} ${w * 1.1} ${-l * 0.7} 0 ${-l}C${-w * 1.1} ${-l * 0.7} ${-w} ${-l * 0.16} 0 0Z`} fill={c[0]} /><path d={`M0 0C${w} ${-l * 0.16} ${w * 1.1} ${-l * 0.7} 0 ${-l}Z`} fill={c[1]} />{Array.from({length: 9}, (_, i) => { const y = -l * (0.12 + i * 0.09), ww = w * Math.sin(Math.PI * (0.16 + i * 0.09)) * 0.9; return <path key={i} d={`M0 ${y}Q${ww * 0.5} ${y - 34} ${ww} ${y - 52}M0 ${y}Q${-ww * 0.5} ${y - 34} ${-ww} ${y - 52}`} stroke={c[2]} strokeWidth={5} fill="none" opacity={0.55} />; })}<path d={`M0 20V${-l * 0.97}`} stroke={c[2]} strokeWidth={12} strokeLinecap="round" /></g>;

export const F037BananaBlossom: React.FC = () => {
  const t = useT(), list = Array.from({length: 20}, (_, i) => ({i, s: (i - 6 + 4 * t) / 4 - 0.35})).map((q) => ({...q, d: q.i % 2 ? 1 : -1}));
  // 4 kelopak setiap loop; pariti kekal kerana 4 genap
  const sway = 1.600 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#ffb84d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ffc861" /><path d={`M0 0H${W}V${H}H0Z`} fill="#ffb84d" />
        <circle cx={CX} cy={520} r={520} fill="#ff8f6b" /><circle cx={CX} cy={520} r={410} fill="#ffa27a" />
        {Array.from({length: 24}, (_, i) => <path key={i} d="M0 -560V-640" transform={`translate(${CX} 520) rotate(${i * 15 + 15 * t})`} stroke="#fff0c4" strokeWidth={13} strokeLinecap="round" opacity={0.75} />)}
        {/* daun pisang besar */}
        {[[60, 1160, 28, 980, 210, 0], [1860, 1160, -28, 980, 210, 1], [330, 1180, 12, 640, 160, 2], [1590, 1180, -12, 640, 160, 0], [-60, 700, 62, 640, 150, 1], [1980, 700, -62, 640, 150, 2]].map(([x, y, a, l, w, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 2.500 * wave(t, 1, i * 0.17)})`}><g transform="translate(16 18)" opacity={0.18}><path d={`M0 0C${w} ${-l * 0.16} ${w * 1.1} ${-l * 0.7} 0 ${-l}C${-w * 1.1} ${-l * 0.7} ${-w} ${-l * 0.16} 0 0Z`} fill={K} /></g><Leaf l={l} w={w} c={([['#1f8a5f', '#14684c', '#a6e07a'], ['#2fa36a', '#1a7a56', '#c5ef8a'], ['#0f6b5c', '#0a4e48', '#7fd0a0']] as [string, string, string][])[k]} /></g>)}
        <g transform={`rotate(${sway} ${CX} -200)`}><g transform={`translate(${CX} ${CY})`}>
          {/* tangkai */}
          <path d="M-34 -700C-30 -480 -36 -300 -30 -140H30C36 -300 30 -480 34 -700Z" fill="#4f9a3a" /><path d="M6 -700C8 -480 6 -300 4 -140H30C36 -300 30 -480 34 -700Z" fill="#2f7a3c" />{Array.from({length: 9}, (_, i) => { const y = -640 + (((i / 9 - 4 * t / 9 * 0.75) % 1 + 1) % 1) * 480; return <path key={i} d={`M-32 ${y}Q0 ${y + 18} 32 ${y}`} stroke="#c5ef8a" strokeWidth={6} fill="none" opacity={0.75 * Math.sin(Math.PI * Math.min(1, Math.max(0, (y + 640) / 480)))} />; })}
          {[...list].reverse().map((q) => <Comb key={q.i} s={q.s} d={q.d} t={t} />)}
          {[...list].filter((q) => q.s >= 0.55 && q.s < 1.43).reverse().map((q) => <Bract key={q.i} s={q.s} d={q.d} t={t} />)}
          {/* teras jantung */}
          <g><path d="M-30 -190C-170 -150 -190 90 0 360C190 90 170 -150 30 -190Z" fill="#7d1b47" /><path d="M10 -190C170 -150 190 90 0 360C60 120 70 -80 10 -190Z" fill="#57123a" /><path d="M-60 -130C-126 -40 -112 90 -40 220" stroke="#d9587d" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.75} />{[-20, 20, 56].map((x) => <path key={x} d={`M${x} -160C${x * 1.9} -20 ${x * 1.5} 150 ${x * 0.2} 320`} stroke="#3d0d2e" strokeWidth={5} fill="none" opacity={0.6} />)}</g>
          {[...list].filter((q) => q.s < 0.55 && q.s > -0.2).map((q) => <Bract key={q.i} s={Math.max(0, q.s)} d={q.d} t={t} />)}
          <path d="M-52 -196C-60 -160 60 -160 52 -196C40 -220 -40 -220 -52 -196Z" fill="#2f7a3c" />
        </g></g>
        {/* burung madu kecil berlegar */}
        {[[1330, 380, -1, 0], [560, 470, 1, 0.5]].map(([x, y, d, p], i) => { const fl = wave(t, 50, p), xx = x + 70 * wave(t, 1, p), yy = y + 26 * wave(t, 2, p) + 5 * wave(t, 7, p); return <g key={i} transform={`translate(${xx} ${yy}) scale(${d} 1)`}><path d={`M-6 -6C-40 ${-50 - 34 * fl} -86 ${-66 - 40 * fl} -112 ${-50 - 40 * fl}C-90 ${-20 - 14 * fl} -50 0 -6 8Z`} fill="#14684c" opacity={0.85} /><path d="M-80 26L-124 44L-70 40C-30 40 20 26 40 -4C48 -22 36 -40 16 -38C-10 -36 -40 4 -80 26Z" fill="#1f8a8a" /><path d="M-40 22C-10 24 20 14 36 -4C20 4 -10 6 -40 22Z" fill="#ffe27a" /><path d="M36 -28Q74 -34 108 -14" stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={22} cy={-22} r={5} fill={K} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
