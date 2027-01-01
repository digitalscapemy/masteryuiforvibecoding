// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const GX = 15, GY = 14, hgt = (i, j) => { const J = ((j % GY) + GY) % GY, r = mulberry32(i * 31 + J * 7 + 3); return [(i - 0.5 + (r() - 0.5) * 0.6) * 70, (j + (r() - 0.5) * 0.6) * 62, r(), Math.abs(i - 7 - 2 * Math.sin(J / GY * TAU))]; };
const tone = (v) => v.d < 0.9 ? '#3fa7c4' : v.d < 2 ? ['#8fc46b', '#7bb35c', '#a3d07a'][Math.floor(v.r * 3)] : ['#e8a15b', '#d9854a', '#f0b672', '#c46f3c', '#b55f33'][Math.floor(v.r * 5)];

/** alat kawal dron dengan skrin rupa bumi | rupa bumi menatal, batang kawal bergerak | tebing | atas | low-poly | hijau, jingga | kiri */
export const U0430DroneRemote: React.FC = () => {
  const t = useT();
  const o = t * GY * 2, n = Math.floor(o), X = 1250, Y = 430;
  const tri = A(GX * (GY - 3), (q) => { const i = q % GX, j = Math.floor(q / GX) + n, a = hgt(i, j), b = hgt(i + 1, j), c = hgt(i, j + 1), d = hgt(i + 1, j + 1), m = (u) => [[u[0][0], u[0][1] - o * 62], [u[1][0], u[1][1] - o * 62], [u[2][0], u[2][1] - o * 62]], av = (...u) => ({d: u.reduce((s, x) => s + x[3], 0) / 3, r: fr(u.reduce((s, x) => s + x[2], 0) * 1.7)}); return [{p: m([a, b, c]), c: tone(av(a, b, c))}, {p: m([b, d, c]), c: tone(av(b, d, c))}]; }).flat();
  return (
    <AbsoluteFill style={{background: '#d98a4e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.65" cy="0.4" r="0.9" c="#f2b077,#d98a4e,#a85b2c" /><LG id="bd" c="#4a5058,#23272d,#16191d" /><RG id="jk" cx="0.4" cy="0.3" r="0.8" c="#8b939d,#363c44,#1a1d22" /><clipPath id="sc"><rect x={X - 400} y={Y - 240} width={800} height={430} rx={18} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{A(24, (i) => { const r = mulberry32(i + 4), x = r() * W, y = r() * H, s = 90 + r() * 180; return <path key={i} d={`M${x} ${y}l${s} ${s * 0.3}l${-s * 0.5} ${s * 0.7}Z`} fill={i % 2 ? '#fff' : '#7a3b18'} opacity={0.07} />; })}
        <path d={`M${X - 450} ${Y - 60}H${X + 450}Q${X + 560} ${Y + 40} ${X + 580} ${Y + 250}Q${X + 590} ${Y + 470} ${X + 440} ${Y + 480}Q${X + 350} ${Y + 470} ${X + 300} ${Y + 410}H${X - 300}Q${X - 350} ${Y + 470} ${X - 440} ${Y + 480}Q${X - 590} ${Y + 470} ${X - 580} ${Y + 250}Q${X - 560} ${Y + 40} ${X - 450} ${Y - 60}Z`} fill="#5c2c10" opacity={0.3} transform="translate(26 34)" />
        <path d={`M${X - 450} ${Y - 60}H${X + 450}Q${X + 560} ${Y + 40} ${X + 580} ${Y + 250}Q${X + 590} ${Y + 470} ${X + 440} ${Y + 480}Q${X + 350} ${Y + 470} ${X + 300} ${Y + 410}H${X - 300}Q${X - 350} ${Y + 470} ${X - 440} ${Y + 480}Q${X - 590} ${Y + 470} ${X - 580} ${Y + 250}Q${X - 560} ${Y + 40} ${X - 450} ${Y - 60}Z`} fill="url(#bd)" />
        <rect x={X - 424} y={Y - 264} width={848} height={478} rx={34} fill="#111418" />
        <g clipPath="url(#sc)"><rect x={X - 400} y={Y - 240} width={800} height={430} fill="#c46f3c" /><g transform={`translate(${X - 490} ${Y - 300})`}>{tri.map((q, i) => <path key={i} d={pts(q.p)} fill={q.c} stroke={q.c} strokeWidth={1.2} />)}</g>
          <g fill="none" stroke="#fff" strokeWidth={4}><path d={`M${X - 60} ${Y - 74}h-30v30M${X + 60} ${Y - 74}h30v30M${X - 60} ${Y + 46}h-30v-30M${X + 60} ${Y + 46}h30v-30`} /><circle cx={X} cy={Y - 14} r={8} fill="#fff" /><circle cx={X} cy={Y - 14} r={34} opacity={0.5} /></g>
          <g transform={`translate(${X + 322} ${Y + 112})`}><circle r={54} fill="#111418" opacity={0.6} /><path d="M0 -36L16 16L0 6L-16 16Z" fill="#ffc44d" transform={`rotate(${30 * wave(t, 1)})`} /><circle r={46} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="4 10" /></g>{A(4, (i) => <rect key={i} x={X - 376 + i * 20} y={Y - 200 - i * 7 - 10} width={12} height={12 + i * 7} fill="#fff" />)}<rect x={X + 300} y={Y - 220} width={70} height={28} rx={6} fill="none" stroke="#fff" strokeWidth={4} /><rect x={X + 306} y={Y - 214} width={44} height={16} fill="#9dffb0" /></g>
        {[-1, 1].map((s) => { const dx = 34 * wave(t, s > 0 ? 1 : 2, s * 0.1), dy = -26 - 20 * wave(t, 1, 0.3 * s); return <g key={s} transform={`translate(${X + s * 430} ${Y + 318})`}><circle r={92} fill="#14171b" /><circle r={92} fill="none" stroke="#5f6771" strokeWidth={4} /><path d={`M0 0L${dx} ${dy}`} stroke="#0c0e10" strokeWidth={44} strokeLinecap="round" /><circle cx={dx + 5} cy={dy + 10} r={50} fill="#000" opacity={0.4} /><circle cx={dx} cy={dy} r={48} fill="url(#jk)" /><circle cx={dx} cy={dy} r={26} fill="none" stroke="#9aa3ad" strokeWidth={4} opacity={0.6} /></g>; })}
        {[-90, 0, 90].map((d, i) => <circle key={d} cx={X + d} cy={Y + 318} r={26} fill={i === 1 ? '#ff7a3d' : '#3a4049'} stroke="#15181c" strokeWidth={5} />)}
      </svg>
    </AbsoluteFill>
  );
};
