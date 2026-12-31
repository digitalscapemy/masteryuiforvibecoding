import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Plastisin: umang-umang di pantai keluar dari cangkerang rumah kecil, berjalan ke rumah lain dan menyarungnya. */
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
const Hm: React.FC<{c: string[]; k: number}> = ({c, k}) => <g><path d="M-92 4Q-104 -66 -92 -126H92Q104 -66 92 4Q0 18 -92 4Z" fill={c[0]} /><path d="M44 8Q56 -66 48 -126H92Q104 -66 92 4Z" fill={c[1]} opacity={0.55} />{k ? <path d="M-114 -112Q-120 -240 0 -244Q120 -240 114 -112Q0 -136 -114 -112Z" fill={c[2]} /> : <path d="M-126 -112Q-134 -126 -118 -138L-14 -226Q0 -236 14 -226L118 -138Q134 -126 126 -112Q0 -132 -126 -112Z" fill={c[2]} />}<path d={k ? 'M-86 -156Q-70 -210 -16 -222' : 'M-88 -144L-8 -210'} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} /><rect x={54} y={-240} width={32} height={60} rx={10} fill={c[1]} />{[-66, 22].map((x) => <g key={x}><rect x={x} y={-94} width={44} height={42} rx={11} fill="#fff6dc" /><path d={`M${x + 22} -92v38M${x + 3} -73h38`} stroke={c[2]} strokeWidth={6} strokeLinecap="round" /></g>)}</g>;
const FP = many(3, 80, (r) => ({x: r() * W, y: 640 + r() * 420, s: 12 + r() * 26, a: r() * 180, o: 0.06 + r() * 0.12}));
const Crab: React.FC<{t: number; w: number; out: number; f: number}> = ({t, w, out, f}) => { const L = (i: number) => Math.sin(TAU * (t * 14 + i * 0.27)) * w, bob = Math.abs(Math.sin(TAU * t * 14)) * -5 * w; return <g transform={`scale(${f} 1)`}>
  {seq(3).map((i) => <path key={i} d={`M${20 + i * 26} -22Q${34 + i * 30 + L(i) * 12} ${-44} ${44 + i * 32 + L(i) * 22} ${6 - Math.max(0, L(i + 1)) * 13}`} stroke="#e0603f" strokeWidth={17} fill="none" strokeLinecap="round" />)}
  <g transform={`translate(0 ${bob})`}><path d={`M${-70 * out - 10} -28Q${-90 * out} -76 -20 -80Q70 -96 108 -58Q120 -18 60 -10Q-20 0 ${-70 * out - 10} -28Z`} fill="#f5835c" />{out > 0.1 && <path d={`M${-60 * out} -44Q${-110 * out} -90 ${-128 * out} -54Q${-130 * out} -26 ${-96 * out} -34`} stroke="#f7a586" strokeWidth={26 * out} fill="none" strokeLinecap="round" />}<path d="M-6 -72Q50 -88 90 -64" stroke="#ffb79c" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[[70, -4], [98, 5]].map(([x, d], i) => <g key={i}><path d={`M${x} -66Q${x + d} -104 ${x + d + wave(t, 3, i * 0.2) * 5} -128`} stroke="#e0603f" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={x + d + wave(t, 3, i * 0.2) * 5} cy={-138} r={20} fill="#fff" /><circle cx={x + d + 6 + wave(t, 3, i * 0.2) * 5} cy={-138} r={10} fill="#33202a" /><circle cx={x + d + 9 + wave(t, 3, i * 0.2) * 5} cy={-143} r={3.6} fill="#fff" /></g>)}<path d="M84 -34q12 12 26 0" stroke="#a83f26" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={66} cy={-36} r={10} fill="#ff9c86" opacity={0.8} />
    <g transform={`translate(112 -34) rotate(${wave(t, 4) * 12 - 8})`}><path d="M0 0Q30 -6 44 -24" stroke="#e0603f" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M36 -26Q32 -72 78 -76Q66 -58 76 -48Q94 -54 104 -70Q118 -26 78 -12Q48 -2 36 -26Z" fill="#f5835c" /><path d="M46 -40Q48 -60 64 -66" stroke="#ffb79c" strokeWidth={7} fill="none" strokeLinecap="round" /></g></g></g>; };
const HC = [['#ffe3a8', '#e6b868', '#6aa9d8'], ['#ffc2d2', '#e88fa8', '#8a6ac4']];

export const W298HermitCrabHomes: React.FC = () => {
  const t = useT();
  const A = 640, B = 1330, half = fr(t * 2), sd = t < 0.5 ? 0 : 1, from = sd ? B : A, to = sd ? A : B, dir = sd ? -1 : 1;
  const ex = ss(0.1, 0.24, half), wk = ss(0.22, 0.66, half), en = ss(0.7, 0.82, half), cx = from + dir * 120 * ex + (to - from - dir * 120) * wk, out = ex - en, walking = half > 0.22 && half < 0.68 ? 1 : 0;
  const hop = (h: number) => { const inn = sd === h ? 1 - ss(0.06, 0.2, half) : ss(0.74, 0.9, half); return inn; };
  const ff = half > 0.84 ? 1 - 2 * ss(0.86, 0.96, half) : 1;
  return (
    <AbsoluteFill style={{background: '#f7d9b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#ffd0dc', '#ffe9d9')}{L('se', 1, '#6fcbd0', '#a9e6dc')}{L('sa', 1, '#f9dfb4', '#e8bd84')}{G('sh', '#a8743a 0 .5', '#a8743a 1 0')}{G('sn', '#fff6d6 0 .9', '#fff6d6 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={360} cy={230} r={230} fill="url(#sn)" /><circle cx={360} cy={230} r={76} fill="#fff1b8" />{[[900, 170, 1], [1560, 230, 0.85]].map(([x, y, q], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.4) * 28} ${y}) scale(${q})`}><path d="M-130 40C-180 40 -176 -26 -120 -22C-110 -84 -20 -92 2 -46C40 -80 110 -50 100 -8C150 -10 150 40 104 40Z" fill="#fff" /><path d="M-130 40C-160 40 -168 14 -158 0C-120 26 60 26 140 8C140 30 128 40 104 40Z" fill="#f6d3dd" /></g>)}
        <rect y={430} width={W} height={230} fill="url(#se)" />{seq(3).map((j) => <path key={j} d={`M-120 ${500 + j * 44}${seq(18).map(() => 'q60 -22 120 0').join('')}`} transform={`translate(${(j % 2 ? 1 : -1) * wave(t, 1, j * 0.2) * 40} 0)`} stroke="#e6fffa" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />)}
        <path d={`M0 ${640 + wave(t, 1) * 14}Q480 ${600 + wave(t, 1) * 14} 960 ${636 + wave(t, 1, 0.1) * 14}T1920 ${620 + wave(t, 1) * 14}V1080H0Z`} fill="#fff" opacity={0.85} /><path d="M0 672Q480 630 960 664T1920 650V1080H0Z" fill="url(#sa)" />{FP.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M${-f.s} 0q${f.s} ${-f.s * 0.5} ${f.s * 2} 0`} stroke={i % 2 ? '#fff' : '#b8823f'} strokeWidth={7} fill="none" opacity={f.o} strokeLinecap="round" />)}
        <g transform="translate(170 960) rotate(-12)"><path d="M0 -56L15 -18L56 -16L24 10L35 50L0 28L-35 50L-24 10L-56 -16L-15 -18Z" fill="#ffb347" stroke="#ffb347" strokeWidth={20} strokeLinejoin="round" />{seq(5).map((i) => <circle key={i} cy={-34} r={6} fill="#e08a24" transform={`rotate(${i * 72})`} />)}</g><g transform="translate(1720 940)"><path d="M-70 20Q-70 -60 0 -64Q70 -60 70 20Q0 44 -70 20Z" fill="#c9a6e6" />{[-40, -14, 14, 40].map((x) => <path key={x} d={`M0 22Q${x} -10 ${x * 1.1} -46`} stroke="#a680cc" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>
        {seq(7).map((i) => { const u = (i + 1) / 8, x = from + dir * 120 + (to - from - dir * 120) * u, v = wk > u ? (1 - ss(0.86, 0.98, half)) : 0; return v > 0 ? <g key={i} opacity={v * 0.4} fill="#a8743a"><ellipse cx={x} cy={884 + (i % 2) * 12} rx={11} ry={5} /><ellipse cx={x + 22} cy={896 - (i % 2) * 12} rx={11} ry={5} /></g> : null; })}
        {[A, B].map((x, h) => { return <g key={h}><ellipse cx={x} cy={880} rx={150} ry={20} fill="url(#sh)" /></g>; })}
        {out > 0.02 && <ellipse cx={cx} cy={884} rx={120} ry={13} fill="url(#sh)" />}
        {(() => { const x = cx; return <g transform={`translate(${x} 876)`}><Crab t={t} w={walking} out={out} f={dir * ff || 0.01} /></g>; })()}
        {[A, B].map((x, h) => { const inn = hop(h), lift = inn * 40, tilt = inn * wave(t, 6) * 2.2 + (half < 0.12 && sd === h ? wave(t, 12) * 3 : 0); return <g key={h} transform={`translate(${x - (inn * (sd === h ? dir : dir * ff)) * 34} ${876 - lift}) rotate(${tilt})`}><Hm c={HC[h]} k={h} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
