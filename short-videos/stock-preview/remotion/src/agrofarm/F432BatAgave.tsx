import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache: kelawar pendebunga terapung di depan tangkai bunga agave pada malam gurun, debunga jatuh. */
const r = mulberry32(432);
const strokes = Array.from({length: 260}, () => { const y = r() * 860; return {x: r() * W, y, l: 60 + r() * 190, w: 10 + r() * 26, a: -8 + r() * 16, k: r()}; });
const stars = Array.from({length: 190}, () => { const b = r() > 0.45, u = r(), x = b ? 100 + u * 1500 + (r() - 0.5) * 200 : r() * W, y = b ? 700 - u * 640 + (r() - 0.5) * 230 : r() * 720; return {x, y, s: 1 + r() * r() * 4.6, p: r(), k: 1 + Math.floor(r() * 3)}; });
const milky = Array.from({length: 70}, () => { const u = r(); return {x: 60 + u * 1560, y: 730 - u * 660 + (r() - 0.5) * 170, s: 40 + r() * 90, c: r() > 0.5}; });
const CL = [[1330, 215, 1.0, 1], [1508, 250, 1.0, -1], [1300, 350, 1.15, 1], [1545, 385, 1.12, -1], [1290, 505, 1.2, 1], [1560, 530, 1.15, -1], [1420, 130, 0.95, 0]];
const fl = Array.from({length: 24}, (_, i) => ({a: -90 + (i - 11.5) * 11 + r() * 6, l: 54 + r() * 26, c: Math.floor(r() * 3), o: r()})).sort((a, b) => b.l - a.l);
const cact = [[210, 905, 0.9], [560, 890, 0.5], [860, 896, 0.62], [1800, 900, 0.8]];

const Bloom: React.FC<{x: number; y: number; s: number; t: number; i: number}> = ({x, y, s, t, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${3 * wave(t, 2, i * 0.13)})`}>
    <path d="M-60 6C-40 -30 40 -30 60 6C40 30 -40 30 -60 6Z" fill="#6f7f36" />
    {fl.map((f, k) => <g key={k} transform={`rotate(${f.a + 90 + 3 * wave(t, 3, f.o)})`}><path d={`M-7 0C-13 ${-f.l * 0.5} -11 ${-f.l * 0.9} 0 ${-f.l}C11 ${-f.l * 0.9} 13 ${-f.l * 0.5} 7 0Z`} fill={['#f2b632', '#ffd766', '#d98f22'][f.c]} /><path d={`M-3 ${-f.l * 0.9}L-6 ${-f.l - 26}M3 ${-f.l * 0.9}L6 ${-f.l - 30}`} stroke="#ffeeb0" strokeWidth={2.6} /><ellipse cx={-6} cy={-f.l - 28} rx={6} ry={3.4} fill="#ffcf4a" /><ellipse cx={6} cy={-f.l - 32} rx={6} ry={3.4} fill="#fff0b4" /></g>)}
  </g>
);

export const F432BatAgave: React.FC = () => {
  const t = useT(), f = wave(t, 14), bx = 960 + 34 * wave(t, 2) + 10 * wave(t, 5), by = 430 + 26 * wave(t, 2, 0.25) - f * 16;
  // sayap: hujung jari ikut kepakan
  const wing = (d: number, far: boolean) => {
    const u = far ? wave(t, 14, 0.02) : f, a = (far ? -1.05 : -0.72) + u * 0.62, L = far ? 285 : 345, pt = (an: number, l: number) => [Math.cos(an) * l * -1 * d, Math.sin(an) * l];
    const el = pt(a + 0.15, L * 0.4), wr = pt(a - 0.42, L * 0.66), t1 = pt(a - 0.05, L * 1.1), t2 = pt(a + 0.5, L * 1.0), t3 = pt(a + 1.02, L * 0.8), root = [16 * d, 74];
    const cv = (p: number[], q: number[]) => `Q${(p[0] + q[0]) * 0.42 + wr[0] * 0.08} ${(p[1] + q[1]) * 0.42 + wr[1] * 0.08} ${q[0]} ${q[1]}`;
    return <g><path d={`M0 -14L${el[0]} ${el[1]}L${wr[0]} ${wr[1]}L${t1[0]} ${t1[1]}${cv(t1, t2)}${cv(t2, t3)}${cv(t3, root)}Z`} fill={far ? '#5a3341' : '#7d4650'} /><path d={`M${wr[0]} ${wr[1]}L${t1[0]} ${t1[1]}${cv(t1, t2)}Z`} fill={far ? '#6b3e4a' : '#a0605f'} opacity={0.8} /><path d={`M0 -10L${el[0]} ${el[1]}L${wr[0]} ${wr[1]}`} stroke={far ? '#3b2230' : '#4a2a36'} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />{[t1, t2, t3].map((p, i) => <path key={i} d={`M${wr[0]} ${wr[1]}Q${(wr[0] + p[0]) / 2 + 8} ${(wr[1] + p[1]) / 2 - 6} ${p[0]} ${p[1]}`} stroke={far ? '#3b2230' : '#4a2a36'} strokeWidth={5.5} fill="none" strokeLinecap="round" />)}<path d={`M${wr[0]} ${wr[1]}l${-10 * d} -24`} stroke="#4a2a36" strokeWidth={7} strokeLinecap="round" /></g>;
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1a45" /><stop offset="0.5" stopColor="#274079" /><stop offset="0.82" stopColor="#6f6ba0" /><stop offset="1" stopColor="#c88f93" /></linearGradient>
          <radialGradient id="mw"><stop offset="0" stopColor="#c9c4ee" stopOpacity="0.3" /><stop offset="1" stopColor="#c9c4ee" stopOpacity="0" /></radialGradient><radialGradient id="mw2"><stop offset="0" stopColor="#f5b7c4" stopOpacity="0.22" /><stop offset="1" stopColor="#f5b7c4" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={900} fill="url(#bg)" />
        {strokes.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M0 0Q${s.l / 2} -8 ${s.l} 2`} stroke={s.k > 0.6 ? '#4a63a0' : s.k > 0.3 ? '#16225a' : '#8a86bd'} strokeOpacity={0.13} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
        {milky.map((m, i) => <circle key={i} cx={m.x} cy={m.y} r={m.s} fill={`url(#${m.c ? 'mw' : 'mw2'})`} />)}
        {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 5 ? '#fff6e0' : '#ffd9a8'} opacity={0.62 + 0.36 * wave(t, s.k, s.p)} />)}
        <path d="M0 800L180 760L260 690L470 684L520 770L760 800L880 730L1090 724L1130 790L1420 806L1560 700L1760 694L1820 780L1920 790V1080H0Z" fill="#5a4a80" /><path d="M260 690L470 684L520 770L430 780L400 720L300 716ZM880 730L1090 724L1130 790L1040 786L1010 752ZM1560 700L1760 694L1820 780L1730 772L1700 730Z" fill="#7a5f92" opacity={0.8} />
        <path d="M0 880C300 850 600 900 960 874C1300 850 1600 894 1920 866V1080H0Z" fill="#3c2f5c" /><path d="M0 960C400 920 800 990 1200 950C1500 922 1700 970 1920 944V1080H0Z" fill="#271f42" />
        {cact.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-24 30V-210C-24 -242 24 -242 24 -210V30Z" fill="#33405f" /><path d="M-24 -70H-62C-78 -70 -78 -82 -78 -96V-140C-78 -160 -46 -160 -46 -140V-106H-24ZM24 -100H52V-160C52 -180 84 -180 84 -160V-90C84 -70 74 -64 60 -64H24Z" fill="#33405f" /><path d="M-10 26V-214M6 26V-214" stroke="#5d6c94" strokeWidth={5} strokeLinecap="round" /></g>)}
        {/* agave */}
        <g transform={`rotate(${0.7 * wave(t, 2, 0.1)} 1430 1000)`}>
          <path d="M1408 1010C1414 700 1420 400 1424 120L1436 120C1444 400 1450 700 1458 1010Z" fill="#7b8a48" /><path d="M1436 120C1444 400 1450 700 1458 1010H1440C1440 700 1436 400 1430 120Z" fill="#4a5836" />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${1412 + i * 0.6} ${940 - i * 98}l22 -30l16 28Z`} fill="#a9b465" />)}
          {CL.slice(0, 6).map(([x, y, s, d], i) => <path key={i} d={`M1430 ${y + 90 * s}Q${1430 - d * 40} ${y + 70} ${x + d * 6} ${y + 14}`} stroke="#6b7a3e" strokeWidth={15} fill="none" strokeLinecap="round" />)}
          {[6, 0, 1, 2, 3, 4, 5].map((i) => <Bloom key={i} x={CL[i][0]} y={CL[i][1]} s={CL[i][2]} t={t} i={i} />)}
        </g>
        <g transform="translate(1430 1050)">{[-84, -66, -48, -28, -8, 14, 34, 52, 70, 88].map((a, i) => <g key={a} transform={`rotate(${a + 0.8 * wave(t, 1, i * 0.1)})`}><path d={`M-34 20C-44 -90 -22 -200 0 -${270 + (i % 3) * 26}C22 -200 44 -90 34 20Z`} fill={i % 2 ? '#4f8a86' : '#3d726f'} /><path d={`M0 20C6 -90 8 -190 0 -${264 + (i % 3) * 26}C22 -200 44 -90 34 20Z`} fill="#1f4a52" opacity={0.55} /><path d={`M-24 -20C-28 -100 -14 -180 -3 -236`} stroke="#a9d3c0" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" /></g>)}</g>
        {/* debunga jatuh */}
        {Array.from({length: 40}, (_, i) => { const p = (t * 2 + (i * 0.618) % 1) % 1, x = 1230 + ((i * 53) % 130) - 40 * p + 18 * Math.sin(p * 7 + i), y = 330 + ((i * 71) % 210) + p * p * 420 + p * 50; return <circle key={i} cx={x} cy={y} r={(2.4 + (i % 4)) * Math.sin(Math.PI * p) ** 0.5} fill={i % 2 ? '#ffd766' : '#fff2bd'} opacity={0.9} />; })}
        {/* kelawar menghadap kanan */}
        <g transform={`translate(${bx} ${by}) rotate(${-16 + 4 * wave(t, 2, 0.1)}) scale(1.12)`}>
          <g transform="translate(34 -20)">{wing(-0.62, true)}</g>
          <path d="M-70 96C-100 60 -84 -10 -20 -40C40 -66 100 -50 112 -14C116 30 40 70 -20 104C-40 114 -60 110 -70 96Z" fill="#b8784f" /><path d="M-60 98C-40 60 40 40 108 0C100 40 40 70 -20 104C-36 112 -50 110 -60 98Z" fill="#e0ab78" />
          {Array.from({length: 26}, (_, i) => <path key={i} d={`M${-62 + i * 6.4} ${50 - i * 2.8 + ((i * 7) % 5) * 7 - 22}l-12 12`} stroke={i % 2 ? '#8f5638' : '#d99b69'} strokeWidth={5} strokeLinecap="round" />)}
          <path d="M-60 92l-26 26M-44 104l-14 30" stroke="#4a2a36" strokeWidth={8} strokeLinecap="round" />
          <path d={`M206 -6C240 -14 ${262 + 20 * wave(t, 6)} -20 ${300 + 22 * wave(t, 6)} -${30 + 6 * wave(t, 3)}`} stroke="#ef8a94" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M84 -40C96 -70 130 -78 156 -58C186 -44 214 -26 220 -8C216 8 180 12 150 12C110 16 84 0 84 -40Z" fill="#c78558" /><path d="M100 6C120 14 180 12 220 -8C214 10 180 14 150 14C130 16 112 14 100 6Z" fill="#e0ab78" />
          <path d="M100 -58C76 -98 78 -130 96 -148C120 -130 134 -100 128 -66Z" fill="#7d4650" /><path d="M104 -66C90 -96 90 -118 98 -132C112 -116 120 -96 118 -70Z" fill="#e39a8c" /><path d="M134 -66C130 -100 142 -126 160 -136C170 -112 168 -82 154 -58Z" fill="#8f525a" />
          <path d="M210 -26l6 -26l10 24Z" fill="#7d4650" /><circle cx={160} cy={-32} r={10} fill="#1a0f1a" /><circle cx={163} cy={-35} r={3.4} fill="#fff" /><ellipse cx={218} cy={-10} rx={7} ry={6} fill="#4a2a36" />{[[186, -4], [196, 2], [176, 4], [204, -16]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill="#ffd766" />)}
          <g transform="translate(18 -26)">{wing(1, false)}</g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
