import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Isometrik lukisan: tiga petak; timbunan mengembang/menyusut bergilir, wap naik, garpu bergerak sendiri. */
const P = (x: number, y: number, z = 0) => [1010 + (x - y) * 0.7, 590 + (x + y) * 0.37 - z * 0.9], q = (a: number[][]) => pa(a.map((v) => P(v[0], v[1], v[2])));
const r = mulberry32(18), CO = [['#8fc64f', '#c9a13c', '#5f9a3a', '#e07a3c', '#b7dd6a'], ['#8a6a3a', '#a8804a', '#6b4f2c', '#7f8f3c', '#c29a5a'], ['#3a2618', '#4f3522', '#2a1a10', '#5f432c', '#33220f']];
const PL = R(3, (b) => R(150, () => { const a = r() * TAU, k = Math.sqrt(r()); return {x: Math.cos(a) * k, y: Math.sin(a) * k, h: (1 - k * k) ** 0.8, c: CO[b][Math.floor(r() * 5)], s: 15 + r() * 17, a: r() * 180}; }).sort((m, n) => m.x + m.y - n.x - n.y));
export const G0668CompostBays: React.FC = () => {
  const t = useT();
  const B = [-450, -150, 150], D = 130, W2 = 140, HH = 190;
  const Slat = (a: number[], b: number[], n: number, c: string[]) => R(n, (i) => { const z0 = 8 + i * (HH / n), z1 = z0 + HH / n - 9; return <path key={i} d={q([[...a, z0], [...b, z0], [...b, z1], [...a, z1]])} fill={c[i % 2]} stroke="#4f3018" strokeWidth={2.5} />; });
  const Post = (x: number, y: number) => <g key={`${x}${y}`}><path d={q([[x - 9, y + 9, 0], [x + 9, y + 9, 0], [x + 9, y + 9, HH + 16], [x - 9, y + 9, HH + 16]])} fill="#a8703c" /><path d={q([[x + 9, y - 9, 0], [x + 9, y + 9, 0], [x + 9, y + 9, HH + 16], [x + 9, y - 9, HH + 16]])} fill="#7a4c26" /><path d={q([[x - 9, y - 9, HH + 16], [x + 9, y - 9, HH + 16], [x + 9, y + 9, HH + 16], [x - 9, y + 9, HH + 16]])} fill="#d9a468" /></g>;
  return (
    <Sv bg="#d7e6b8">
      <defs><G id="b" r c={['#f8f6da', '#d9e7b4', '#9dbf7c']} u="0.5 0.3 0.95" /><G id="st" r c={['#ffffff .7', '#ffffff 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d={q([[-720, -360], [620, -360], [620, 480], [-720, 480]])} fill="#8fb860" /><path d={q([[-720, 480, 0], [620, 480, 0], [620, 480, -40], [-720, 480, -40]])} fill="#7a5630" /><path d={q([[620, -360, 0], [620, 480, 0], [620, 480, -40], [620, -360, -40]])} fill="#5f4224" />
      {R(110, (i) => { const p = P(-700 + ((i * 197) % 1300), -340 + ((i * 331) % 800)); return <path key={i} d={`M${p[0]} ${p[1]}l-6 -14m6 14l1 -19m-1 19l7 -13`} stroke={i % 2 ? '#6f9c46' : '#b4d77c'} strokeWidth={3.6} strokeLinecap="round" />; })}
      {/* dinding belakang */}
      {Slat([-600, -D - 20], [300, -D - 20], 6, ['#b57c45', '#a36c38'])}
      {[-600, -300, 0, 300].map((x, j) => <g key={j}>{Post(x, -D - 20)}{j < 4 && Slat([x, -D - 20], [x, D + 20], 6, j === 3 ? ['#9a6634', '#8a582c'] : ['#9a6634', '#8a582c'])}</g>).slice(0, 1)}
      {B.map((cx, b) => { const g = 1 + 0.16 * Math.sin(TAU * (t - b / 3)), g2 = [150, 124, 100][b] * g; return <g key={b}>
        <ellipse cx={P(cx, 0)[0]} cy={P(cx, 0)[1]} rx={176} ry={92} fill="#3a2414" opacity={0.5} />
        {PL[b].map((m, i) => { const p = P(cx + m.x * W2 * 0.9, m.y * D * 0.95, m.h * g2); return b === 0 && i % 3 === 0 ? <path key={i} d={`M${-m.s * 1.3} 0Q0 ${-m.s} ${m.s * 1.3} 0Q0 ${m.s} ${-m.s * 1.3} 0Z`} fill={m.c} stroke="#00000022" strokeWidth={2} transform={`translate(${p[0]} ${p[1]}) rotate(${m.a})`} /> : <ellipse key={i} cx={p[0]} cy={p[1]} rx={m.s * (b === 2 ? 0.85 : 1)} ry={m.s * 0.66} fill={m.c} transform={`rotate(${m.a * 0.3 - 20} ${p[0]} ${p[1]})`} />; })}
        {b === 0 && [[-40, 40, '#e0483b'], [50, -10, '#f2a13c'], [10, 70, '#f6f0dc']].map(([x, y, c], i) => { const p = P(cx + +x, +y, 96 * g); return <g key={i}><circle cx={p[0]} cy={p[1]} r={21} fill={c as string} /><circle cx={p[0] - 7} cy={p[1] - 8} r={6} fill="#fff" opacity={0.6} /></g>; })}
        {b === 2 && R(5, (i) => { const p = P(cx - 70 + i * 36, 50 - (i % 2) * 60, 70 * g); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${0.8 + 0.2 * wave(t, 1, i * 0.2)})`}><path d="M0 0V-26M0 -18q-20 -2 -22 -20q20 0 22 20m0 -6q16 -4 18 -20q-18 2 -18 20" stroke="#4f9a3a" strokeWidth={4} fill="#8fd05a" /></g>; })}
        {/* pembahagi kanan petak + tiang */}
        {Slat([cx + 150, -D - 20], [cx + 150, D + 20], 6, ['#9a6634', '#8a582c'])}{Post(cx + 150, -D - 20)}{Post(cx - 150, D + 20)}{b === 2 && Post(cx + 150, D + 20)}
        {Slat([cx - 141, D + 20], [cx + 141, D + 20], 6, ['#c28a50', '#b07a42']).slice(0, 2)}
        {b > 0 && R(6, (i) => { const u = fr(t * 2 + i / 6 + b * 0.1), p = P(cx - 60 + ((i * 47) % 130), -20, 120); return <circle key={i} cx={p[0] + 20 * Math.sin(u * 7 + i)} cy={p[1] - 210 * u} r={26 + 52 * u} fill="url(#st)" opacity={(b === 1 ? 0.9 : 0.45) * hp(u)} />; })}</g>; })}
      {/* garpu mengangkat dari petak 2 */}
      {(() => { const k = 0.5 - 0.5 * Math.cos(TAU * 2 * t), p = P(-150, 60, 130 + 70 * k); return <g transform={`translate(${p[0]} ${p[1]}) rotate(${24 + 12 * k})`}><path d="M0 -40V-330" stroke="#8a5a2c" strokeWidth={15} strokeLinecap="round" /><path d="M-3 -40V-330" stroke="#d9a468" strokeWidth={5} /><path d="M-26 -330H26" stroke="#8a5a2c" strokeWidth={15} strokeLinecap="round" /><path d="M-36 46V-14Q-36 -40 0 -40Q36 -40 36 -14V46M-12 50V-38M12 50V-38" stroke="#6b7780" strokeWidth={8} fill="none" strokeLinecap="round" />{R(5, (i) => <ellipse key={i} cx={-26 + i * 13} cy={16 + (i % 2) * 12} rx={17} ry={11} fill={CO[1][i]} opacity={ss(0.1, 0.4, k)} />)}</g>; })()}
      {/* kereta sorong kecil */}
      {(() => { const p = P(440, 300); return <g transform={`translate(${p[0]} ${p[1]})`}><ellipse cx={10} cy={44} rx={150} ry={20} fill="#3a2414" opacity={0.3} /><path d="M60 -30L190 -76M60 -10L190 -56" stroke="#8a5a2c" strokeWidth={10} strokeLinecap="round" /><path d="M-96 -60H92L54 20H-56Z" fill="#3f8fa8" stroke="#235a6e" strokeWidth={5} strokeLinejoin="round" /><path d="M-96 -60Q0 -120 92 -60Z" fill="#8fc64f" /><circle cx={-76} cy={24} r={27} fill="#33261e" /><circle cx={-76} cy={24} r={10} fill="#d9d2c4" /><path d="M40 20L52 46" stroke="#235a6e" strokeWidth={9} strokeLinecap="round" /></g>; })()}
    </Sv>
  );
};
