import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 660, DOME = `M${CX - 250} 850V450C${CX - 250} 250 ${CX - 130} 160 ${CX} 160C${CX + 130} 160 ${CX + 250} 250 ${CX + 250} 450V850Z`;
const BR = (() => { const r = mulberry32(5), o: {x: number; y: number; L: number; k: number; c: string; l: number}[] = []; for (let l = 0; l < 15; l++) { const y = 318 + l * 30, w = 14 + l * 10.5, n = 5 + l; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1; o.push({x: u * w, y: y + Math.abs(u) * 14 + r() * 8, L: 26 + l * 1.7, k: u, c: ['#2a6b62', '#3b8577', '#1e5450', '#56a392'][Math.floor(r() * 4)], l}); } } return o; })();
export const X0028JarTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#16324a">
      <defs><RG id="b" c={['#8fc3dc', '#3f7596 .45', '#122a40']} x={0.36} y={0.42} r={0.85} /><clipPath id="d"><path d={DOME} /></clipPath><LG id="gl" h c={['#ffffff 0 .5', '#ffffff .08 .1', '#d9f3ff .5 .03', '#ffffff .92 .1', '#ffffff 1 .4']} /><LG id="wd" h c={['#6a3f26', '#b57a4c .35', '#7d4c2e .7', '#452617']} /><RG id="s" c={['#eaf7ff 0 .9', '#eaf7ff 1 0']} /><RG id="w" c={['#ffe9b0 0 .8', '#ffd98a .4 .25', '#ffd98a 1 0']} /><LG id="tb" c={['#2b4d66', '#13283a']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {rg(8, 30, (r, i) => <circle key={i} cx={r() * W} cy={r() * 820} r={14 + r() * 60} fill={r() > 0.5 ? '#bfe6f7' : '#ffe9c0'} opacity={0.05 + 0.1 * (0.5 + 0.5 * wave(t, 1, r()))} />)}
      <rect y={900} width={W} height={180} fill="url(#tb)" /><path d={`M0 900H${W}`} stroke="#7fb2cc" strokeWidth={3} opacity={0.6} /><ellipse cx={CX + 40} cy={985} rx={430} ry={36} fill="#06121d" opacity={0.6} />
      <path d={`M${CX - 290} 880V950Q${CX} 1010 ${CX + 290} 950V880Z`} fill="url(#wd)" /><ellipse cx={CX} cy={880} rx={290} ry={46} fill="#c98e5e" /><ellipse cx={CX} cy={878} rx={262} ry={38} fill="#8f5a38" /><path d={`M${CX - 288} 915Q${CX} 976 ${CX + 288} 915`} stroke="#e7b485" strokeWidth={4} fill="none" opacity={0.6} />
      <g clipPath="url(#d)"><rect x={CX - 250} y={160} width={500} height={700} fill="#cdeeff" opacity={0.1} /><circle cx={CX} cy={560} r={330} fill="url(#s)" opacity={0.28} /></g>
      <path d={`M${CX - 248} 866C${CX - 160} 790 ${CX - 60} 836 ${CX + 10} 822C${CX + 110} 800 ${CX + 200} 836 ${CX + 248} 864Q${CX} 920 ${CX - 248} 866Z`} fill="#f6fcff" /><path d={`M${CX - 180} 868Q${CX} 905 ${CX + 200} 866Q${CX + 80} 850 ${CX - 180} 868Z`} fill="#b9d9ea" opacity={0.7} />
      <rect x={CX - 11} y={750} width={22} height={88} fill="#5d3b26" />
      {[...BR].reverse().map((q, i) => { const s = 0.9 * wave(t, 1, q.l * 0.04); return <g key={i} transform={`translate(${CX + q.x + s * (15 - q.l) * 0.25} ${q.y}) rotate(${-q.k * 62})`}><path d={`M-13 -10Q-16 ${q.L * 0.7} 0 ${q.L}Q16 ${q.L * 0.7} 13 -10Z`} fill={q.c} /><path d={`M-10 ${q.L * 0.5}Q0 ${q.L * 1.12} 10 ${q.L * 0.5}Q0 ${q.L * 0.82} -10 ${q.L * 0.5}Z`} fill="#eefaff" opacity={0.9} /></g>; })}
      {BR.filter((_, i) => i % 9 === 4).map((q, i) => { const k = 0.5 + 0.5 * wave(t, 2, i * 0.19); return <g key={i}><circle cx={CX + q.x} cy={q.y + 18} r={24} fill="url(#w)" opacity={k} /><circle cx={CX + q.x} cy={q.y + 18} r={5} fill="#fff3cf" /></g>; })}
      <circle cx={CX} cy={296} r={90} fill="url(#w)" opacity={0.8 + 0.2 * wave(t, 2)} /><path d={star(CX, 296, 28, 12)} fill="#ffe7a3" />
      {rg(19, 150, (r, i) => { const a = r() * TAU + TAU * t * (i % 4 ? 1 : 2), y0 = r(), p = mod(y0 + t * (i % 2 ? 1 : -1)), y = 210 + p * 630, mx = 225 * Math.sqrt(1 - ((Math.max(0, 420 - y)) / 262) ** 2), R = (0.25 + r() * 0.72) * mx, z = Math.sin(a), k = Math.sin(p * Math.PI) ** 0.5; return <circle key={i} cx={CX + Math.cos(a) * R} cy={y + z * 16} r={(1.8 + r() * 3.2) * (1 + z * 0.35)} fill="#fff" opacity={k * (0.6 + 0.35 * z)} />; })}
      <path d={DOME} fill="url(#gl)" /><path d={DOME} fill="none" stroke="#e9f8ff" strokeWidth={4} opacity={0.75} /><path d={`M${CX - 214} 780V460C${CX - 214} 350 ${CX - 170} 270 ${CX - 112} 228`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.5} /><path d={`M${CX + 214} 760V560`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35} /><ellipse cx={CX} cy={852} rx={250} ry={34} fill="none" stroke="#e9f8ff" strokeWidth={4} opacity={0.55} />
      <circle cx={CX} cy={130} r={27} fill="#dff4ff" opacity={0.55} /><circle cx={CX} cy={130} r={27} fill="none" stroke="#fff" strokeWidth={3} /><circle cx={CX - 9} cy={121} r={7} fill="#fff" /><path d={`M${CX - 14} 156h28`} stroke="#fff" strokeWidth={7} opacity={0.8} strokeLinecap="round" />
    </Svg>
  );
};
