import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: simpang jalan bercabang di padang bukit, papan arah kosong berpusing mencari haluan. */
type C3 = [number, number, number];
const mix = (a: C3, b: C3, k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
/** Medan segi tiga: grid berjitter antara lengkung atas (f) dan bawah. */
const field = (seed: number, top: (x: number) => number, bot: number, rows: number, a: C3, b: C3, dk: C3) => { const r = mulberry32(seed), C = 17, p: number[][][] = []; for (let j = 0; j <= rows; j++) p.push(Array.from({length: C + 1}, (_, i) => { const x = -80 + (i / C) * 2080 + (j ? (r() - 0.5) * 90 : 0), u = (j / rows) ** 1.25; return [x, top(x) * (1 - u) + bot * u + (j && j < rows ? (r() - 0.5) * 30 : 0)]; })); const o: {d: string; c: string}[] = []; for (let j = 0; j < rows; j++) for (let i = 0; i < C; i++) { const q = [p[j][i], p[j][i + 1], p[j + 1][i + 1], p[j + 1][i]], s = (i + j) % 2; (s ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]).forEach((T, m) => { const k = r(), dsh = m ? 0.25 : 0; const base = mix(a, b, j / rows); const cc = base.match(/\d+/g)!.map(Number) as C3; const v = mix(cc, dk, Math.min(0.8, k * 0.38 + dsh * 0.5)); o.push({d: 'M' + T.map((n) => q[n].map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', c: v}); }); } return o; };
const FAR = field(1, (x) => 560 - 90 * Math.sin(x / 300 + 0.8) - 40 * Math.sin(x / 130), 700, 3, [120, 190, 176], [98, 172, 140], [70, 130, 140]);
const NEAR = field(2, (x) => 672 + 26 * Math.sin(x / 260), 1120, 6, [164, 206, 96], [74, 148, 74], [40, 98, 62]);
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)), k = 1 - c; return 1 - k * k * (1 + 1.4 * k - 1.4 * k * k * 3.2 * c) ; };
export const W449ForkSignpost: React.FC = () => {
  const t = useT();
  // sudut papan: ayun mencari kiri kanan; tiga papan
  const sg = (p: number, k: number) => Math.sin(6.2832 * (t + p)) * 1.05 + 0.38 * Math.sin(6.2832 * (k * t + p * 2)); void ez;
  const Board: React.FC<{y: number; a: number; c: [string, string, string]}> = ({y, a, c}) => { const co = Math.cos(a), si = Math.sin(a), d = Math.abs(co) < 0.08 ? 0.08 * Math.sign(co || 1) : co, L = 250; const pt = (x: number, yy: number, z: number) => `${(x * co - z * si).toFixed(1)} ${(yy + (x * si + z * co) * 0.12).toFixed(1)}`; const f = si * 0 + co > 0 ? 1 : -1; const S = [[-96, -46], [L - 60, -46], [L, 0], [L - 60, 46], [-96, 46]]; const face = (z: number) => 'M' + S.map(([x, yy]) => pt(x, yy, z)).join('L') + 'Z'; void d; return <g transform={`translate(960 ${y})`}><path d={face(-15 * f)} fill={c[2]} /><path d={`M${pt(L - 60, -46, 15 * f)}L${pt(L, 0, 15 * f)}L${pt(L, 0, -15 * f)}L${pt(L - 60, -46, -15 * f)}ZM${pt(L, 0, 15 * f)}L${pt(L - 60, 46, 15 * f)}L${pt(L - 60, 46, -15 * f)}L${pt(L, 0, -15 * f)}ZM${pt(-96, 46, 15 * f)}L${pt(-96, -46, 15 * f)}L${pt(-96, -46, -15 * f)}L${pt(-96, 46, -15 * f)}Z`} fill={c[2]} /><path d={`M${pt(-96, -46, 15 * f)}L${pt(L - 60, -46, 15 * f)}L${pt(L - 60, -46, -15 * f)}L${pt(-96, -46, -15 * f)}Z`} fill={c[0]} /><path d={face(15 * f)} fill={c[1]} /><path d={`M${pt(-96, -46, 15 * f)}L${pt(L - 60, -46, 15 * f)}L${pt(L, 0, 15 * f)}L${pt(60, 10, 15 * f)}Z`} fill={c[0]} opacity={0.75} /><path d={`M${pt(-70, 24, 16 * f)}L${pt(150, 24, 16 * f)}`} stroke="#fff" strokeWidth={5} opacity={0.35} strokeLinecap="round" /></g>; };
  const road = (d: string, c: string) => <path d={d} fill={c} />;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58b7e0" /><stop offset="0.6" stopColor="#bfe8ee" /><stop offset="1" stopColor="#fdf0cf" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s)" /><g transform="translate(1530 250)"><path d="M0 -110L78 -78L110 0L78 78L0 110L-78 78L-110 0L-78 -78Z" fill="#ffe48a" /><path d="M0 0L110 0L78 78L0 110ZM0 0L-78 -78L0 -110Z" fill="#ffd15c" /></g>
      {[[300, 190, 1.2, 0], [1130, 130, 0.9, 0.4], [1720, 380, 0.8, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 60} ${y}) scale(${s})`}><path d="M-190 30L-150 -20L-90 -24L-50 -74L30 -80L70 -30L130 -34L180 10L160 36Z" fill="#fff" /><path d="M-190 30L-150 -20L-60 6L30 36ZM30 -80L70 -30L30 6L-50 -74ZM130 -34L180 10L160 36L90 36Z" fill="#dff1f6" /><path d="M-60 6L30 6L70 -30L130 -34L90 36L30 36Z" fill="#eef8fa" /></g>)}
      <path d="M0 540L200 380L330 470L470 330L700 560ZM1240 560L1460 400L1560 450L1740 340L1920 470V600H1240Z" fill="#86b8c8" /><path d="M470 330L700 560H500ZM1740 340L1920 470V600H1700ZM200 380L330 470L260 540Z" fill="#6a9fb4" /><path d="M470 330L520 382L470 400L420 378ZM1740 340L1800 384L1740 402L1690 372Z" fill="#fff" />
      {FAR.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} />)}{NEAR.map((q, i) => <path key={i} d={q.d} fill={q.c} stroke={q.c} />)}
      {/* jalan bercabang */}
      {road('M700 1080L890 880L800 800L560 740L250 706L-40 690V668L280 684L620 712L880 770L960 830L1040 770L1300 712L1640 684L1960 668V690L1670 706L1360 740L1120 800L1030 880L1220 1080Z', '#e9c98f')}{road('M960 830L880 770L620 712L280 684L-40 668V676L280 694L600 726L850 786L940 880L880 1080H1220L1030 880L1120 800L1360 740L1670 706L1960 690V682L1660 696L1330 728L1070 786Z', '#d3a866')}
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${950 + 0 * u} ${1080 - u * 190}l-${12 - 5 * u} 0l${2} -${46 - 20 * u}h${20 - 10 * u}l2 ${46 - 20 * u}Z`} fill="#fff3d6" opacity={Math.sin(Math.PI * u)} />; })}
      {[[130, 780, 1.2], [330, 850, 1.5], [1600, 800, 1.3], [1790, 880, 1.7], [540, 690, 0.7], [1420, 684, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.17) * 1.6})`}><path d="M-8 0V-30H8V0Z" fill="#8a5a34" /><path d="M0 -150L-48 -24L0 -8Z" fill="#3f9a6a" /><path d="M0 -150L48 -24L0 -8Z" fill="#256e52" /><path d="M0 -150L-20 -96L0 -84L18 -98Z" fill="#7cc78c" /></g>)}
      {/* tiang */}
      <path d="M930 846L960 832L1040 852L1080 880L960 876Z" fill="#7d5a2c" opacity={0.4} /><path d="M938 850V300L960 282L982 300V850L960 862Z" fill="#a86d3e" /><path d="M960 282L982 300V850L960 862Z" fill="#7a4926" /><path d="M938 300L960 282L982 300L960 312Z" fill="#d79a5e" />
      <Board y={620} a={sg(0.55, 2)} c={['#6fd0c0', '#37a896', '#1f7466']} /><Board y={500} a={Math.PI + sg(0.2, 3)} c={['#ffd06a', '#f0a93a', '#b87415']} /><Board y={380} a={sg(0, 2)} c={['#ff9a6b', '#ef6f43', '#ad4320']} />
      <path d="M880 862L920 830L950 850L990 836L1040 866L1010 890H900Z" fill="#8d9aa0" /><path d="M920 830L950 850L930 890H900L880 862ZM990 836L1040 866L1010 890Z" fill="#69777e" />
    </svg></AbsoluteFill>
  );
};
