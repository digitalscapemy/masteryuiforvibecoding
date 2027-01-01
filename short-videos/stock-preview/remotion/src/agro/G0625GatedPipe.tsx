import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Gouache perspektif: paip putih di depan, setiap pintu mencurah ke alur yang menuju ufuk. */
const HY = 430, VX = 1020, F = R(15, (i) => (i - 7) * 250 + 960), r = mulberry32(17);
const px = (x: number, k: number) => VX + (x - VX) * k, py = (k: number) => HY + (900 - HY) * k; // k=1 depan, 0 ufuk
const CLD = R(16, () => ({x: r() * W, y: 70 + r() * 260, w: 120 + r() * 260, h: 10 + r() * 26, c: r() > 0.5 ? '#ffe0b8' : '#f6b9a0'}));
export const G0625GatedPipe: React.FC = () => {
  const t = useT();
  const PL = R(11, (k) => 1 / (1 + k * 0.52));
  return (
    <Sv bg="#7a4a30">
      <defs><G id="sk" c={['#4f6fa8', '#c79bb0 1 .45', '#ffc98a 1 .8', '#ffe3ad']} /><G id="so" c={['#a8744a', '#6b3f29']} /><G id="wa" c={['#ffe0b0', '#9cc4d8 1 .3', '#5d9fc4']} /><G id="pp" c={['#ffffff', '#f3eee2 1 .3', '#b9b4b0 1 .75', '#8a8a92']} /></defs>
      <rect width={W} height={HY + 10} fill="url(#sk)" />{CLD.map((c, i) => <rect key={i} x={fr((c.x + 300) / 2500 + t * 0) * 2500 - 300 + 22 * wave(t, 1, i * 0.07)} y={c.y} width={c.w} height={c.h} rx={c.h / 2} fill={c.c} opacity={0.6} />)}
      <circle cx={1020} cy={408} r={62} fill="#fff5d8" /><path d={wl(-10, W + 10, 60, (x) => HY - 16 - 12 * Math.abs(Math.sin(x / 90)) - 9 * Math.abs(Math.sin(x / 37))) + `V${HY + 20}H-10Z`} fill="#5d5a78" />
      <rect y={HY} width={W} height={700} fill="url(#so)" />
      {/* permatang + alur air */}
      {F.map((x, i) => <g key={i}><path d={pa([[px(x - 78, 1.3), py(1.3)], [px(x + 78, 1.3), py(1.3)], [px(x + 78, 0.02), py(0.02)], [px(x - 78, 0.02), py(0.02)]])} fill="#54301f" /><path d={pa([[px(x - 52, 1.3), py(1.3)], [px(x + 52, 1.3), py(1.3)], [px(x + 46, 0.03), py(0.03)], [px(x - 46, 0.03), py(0.03)]])} fill="url(#wa)" />
        {R(9, (j) => { const k = 1.15 / (1 + (j + fr(t * 3)) * 0.5), o = Math.min(1, (1.15 - k) * 6) * Math.min(1, k * 4); return <path key={j} d={`M${px(x - 38, k)} ${py(k)}Q${px(x, k)} ${py(k) + 11 * k} ${px(x + 38, k)} ${py(k)}`} stroke="#fff8e6" strokeWidth={6 * k} fill="none" opacity={0.75 * o} />; })}
        <path d={`M${px(x + 124, 1.3)} ${py(1.3)}L${px(x + 124, 0.02)} ${py(0.02)}`} stroke="#c08a58" strokeWidth={9} opacity={0.4} strokeDasharray="40 24" /></g>)}
      {/* kapas dari jauh ke dekat */}
      {[...PL].reverse().map((k, a) => F.map((x, i) => { const X = px(x + 125, k), Y = py(k) + 2; return X > -120 && X < W + 120 ? <g key={`${a}${i}`} transform={`translate(${X} ${Y}) scale(${k * 0.92}) rotate(${3 * wave(t, 2, i * 0.11 + a * 0.09)})`}><ellipse cx={10} cy={4} rx={62} ry={12} fill="#3a2016" opacity={0.4} /><path d="M0 4V-96" stroke="#7a3f2c" strokeWidth={9} /><path d="M0 -20Q-62 -28 -72 -76Q-20 -76 0 -28ZM0 -36Q60 -46 74 -96Q18 -90 0 -44ZM0 -66Q-44 -76 -50 -116Q-10 -112 0 -72ZM0 -76Q34 -86 40 -128Q4 -120 0 -82Z" fill="#4f8a4a" /><path d="M0 -36Q40 -56 74 -96Q18 -90 0 -44ZM0 -76Q24 -96 40 -128Q4 -120 0 -82Z" fill="#8fc065" />{(i + a) % 2 === 0 && <g fill="#fffaf0"><circle cx={-30} cy={-92} r={15} /><circle cx={-16} cy={-100} r={15} /><circle cx={-22} cy={-84} r={14} /></g>}</g> : null; }))}
      {/* paip depan */}
      <rect y={972} width={W} height={120} fill="#4a2a1b" />
      {F.map((x, i) => { const X = px(x, 1.02); return <g key={i}>{R(4, (j) => <path key={j} d={`M${X - 20 + j * 13} ${968}C${X - 22 + j * 14} ${922} ${X - 30 + j * 20} ${916} ${X - 34 + j * 23} ${880}`} stroke={j % 2 ? '#ffffff' : '#a9d3e6'} strokeWidth={12} strokeDasharray="26 12" strokeDashoffset={-t * 38 * (14 + j)} strokeLinecap="round" fill="none" />)}{[0, 1, 2].map((q) => { const u = fr(t * 5 + q / 3 + i * 0.3); return <ellipse key={q} cx={X} cy={872} rx={22 + 44 * u} ry={6 + 9 * u} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - u} />; })}</g>; })}
      <rect x={-20} y={956} width={W + 40} height={92} fill="url(#pp)" />{F.map((x, i) => { const X = px(x, 1.02); return <g key={i}><rect x={X - 42} y={950} width={84} height={34} rx={9} fill="#3f8fc0" /><rect x={X - 42} y={950} width={84} height={10} rx={5} fill="#8fd0f0" /><rect x={X + 60} y={954} width={14} height={96} fill="#d8d2c6" /></g>; })}
    </Sv>
  );
};
