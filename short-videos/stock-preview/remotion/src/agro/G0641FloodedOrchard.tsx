import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Simetri cermin: barisan pokok berbunga terendam; pantulan dipecah jalur riak. */
const r = mulberry32(15), HY = 560;
const TRS = [[960, 1, 0], [620, 0.78, 1], [1300, 0.78, 2], [380, 0.6, 3], [1540, 0.6, 4], [210, 0.46, 5], [1710, 0.46, 6], [90, 0.36, 7], [1830, 0.36, 8]];
const BL = R(9, () => R(46, () => { const a = r() * TAU, q = Math.sqrt(r()); return [Math.cos(a) * q * 190, -250 + Math.sin(a) * q * 112, 16 + r() * 30, Math.floor(r() * 4)]; }));
const PE = R(40, () => ({x: r(), y: r(), s: 4 + r() * 6, k: r()}));
export const G0641FloodedOrchard: React.FC = () => {
  const t = useT();
  const Tree = (x: number, s: number, n: number, m: number) => <g key={n} transform={`translate(${x} ${HY}) scale(${s} ${s * m}) rotate(${0.9 * wave(t, 1, n * 0.13)})`}>
    <path d="M-20 0C-12 -60 -18 -100 -50 -150L-120 -220L-104 -228L-40 -176C-36 -210 -30 -240 -40 -290L-24 -292L-8 -200C10 -230 40 -250 70 -290L82 -280L30 -190C60 -190 100 -210 130 -232L138 -218L24 -140C14 -90 16 -50 22 0Z" fill="#4b4148" />
    {BL[n].map((b, i) => <circle key={i} cx={b[0]} cy={b[1]} r={b[2]} fill={['#f6c9d3', '#fbe3e6', '#e9a9ba', '#ffffff'][b[3]]} opacity={0.86} />)}</g>;
  const Row = (m: number) => <g>{[...TRS].reverse().map(([x, s, n]) => Tree(x, s, n, m))}</g>;
  return (
    <Sv bg="#cfd5dc">
      <defs><G id="sk" c={['#bcc6d0', '#dfe2e6 1 .6', '#f4ece8']} /><G id="wa" c={['#f1e8e6', '#c3ccd6 1 .4', '#8d9cab']} /><G id="fg" c={['#f4ece8 0', '#f4ece8 .9', '#f4ece8 0']} /></defs>
      <rect width={W} height={HY} fill="url(#sk)" /><path d={wl(-10, W + 10, 60, (x) => HY - 34 - 16 * Math.abs(Math.sin(x / 50)) - 12 * Math.abs(Math.sin(x / 21))) + `V${HY}H-10Z`} fill="#b3bcc6" />{Row(1)}
      <rect y={HY} width={W} height={H - HY} fill="url(#wa)" /><path d={wl(-10, W + 10, 60, (x) => HY + 30 + 14 * Math.abs(Math.sin(x / 50)) + 10 * Math.abs(Math.sin(x / 21))) + `V${HY}H-10Z`} fill="#a9b3be" opacity={0.7} />
      {/* pantulan dibahagi jalur, setiap jalur beralih sedikit */}
      {R(13, (i) => { const y0 = HY + i * 27, dx = (1 + i * 1.3) * wave(t, 2, i * 0.21); return <g key={i}><clipPath id={`s${i}`}><rect x={-60} y={y0} width={W + 120} height={27.6} /></clipPath><g clipPath={`url(#s${i})`}><g transform={`translate(${dx} 0)`} >{TRS.slice(0, i < 6 ? 9 : 5).map(([x, s]) => <g key={x} transform={`translate(${x} ${HY}) scale(${s} ${-s})`}><path d="M-20 0C-12 -60 -18 -100 -50 -150L-120 -220L-40 -176L-24 -292L-8 -200L82 -280L30 -190L138 -218L24 -140C14 -90 16 -50 22 0Z" fill="#6b636c" /><path d="M-190 -240Q-200 -320 -120 -330Q-80 -380 0 -366Q90 -384 130 -326Q204 -316 192 -236Q170 -170 90 -176Q0 -140 -96 -172Q-176 -170 -190 -240Z" fill="#e3b9c6" /><path d="M-150 -250Q-140 -320 -60 -320Q20 -350 90 -310Q150 -290 140 -240Q60 -200 -40 -210Q-130 -200 -150 -250Z" fill="#f3d5dc" /></g>)}</g></g></g>; })}
      <rect y={HY} width={W} height={H - HY} fill="#a9b8c8" opacity={0.2} />
      {R(30, (i) => { const y = HY + 14 + (i / 30) ** 1.5 * 500, w = 60 + i * 11, x = (i * 397) % W; return <path key={i} d={`M${x - w + 18 * wave(t, 1, i * 0.17)} ${y}q${w} ${-4 - i * 0.2} ${w * 2} 0`} stroke="#ffffff" strokeWidth={2 + i * 0.16} strokeLinecap="round" fill="none" opacity={0.28 + 0.22 * wave(t, 2, i * 0.29)} />; })}
      {[[700, 860], [1260, 930], [420, 980]].map(([x, y], n) => R(3, (i) => { const u = fr(t * 2 + i / 3 + n * 0.3); return <ellipse key={`${n}${i}`} cx={x} cy={y} rx={10 + 190 * u} ry={2 + 30 * u} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.7 * (1 - u) * Math.min(1, u * 6)} />; }))}
      {PE.map((p, i) => { const u = fr(t + p.k), fly = i % 3 === 0; return fly ? <ellipse key={i} cx={p.x * W + 90 * Math.sin(u * 7 + i)} cy={280 + u * 600} rx={p.s} ry={p.s * 0.6} fill="#fbe3e6" opacity={hp(u)} transform={`rotate(${u * 540} ${p.x * W + 90 * Math.sin(u * 7 + i)} ${280 + u * 600})`} /> : <ellipse key={i} cx={p.x * W + 24 * wave(t, 1, p.k)} cy={610 + p.y * 440} rx={p.s * 1.5} ry={p.s * 0.6} fill="#fdeef0" />; })}
      <rect y={HY - 60} width={W} height={120} fill="url(#fg)" opacity={0.55} />
    </Sv>
  );
};
