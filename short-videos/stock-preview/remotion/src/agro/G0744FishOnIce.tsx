import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Top-down: kepingan ais bersegi, empat ikan selang arah, kilau berjalan atas sisik, wap sejuk hanyut. */
const r = mulberry32(44), IC = R(620, () => { const x = r() * W, y = r() * H, s = 22 + r() * 34, a = r() * 6.28, n = 5 + Math.floor(r() * 2); return {p: R(n, (i) => [x + Math.cos(a + i * TAU / n) * s * (0.7 + r() * 0.5), y + Math.sin(a + i * TAU / n) * s * (0.7 + r() * 0.5)]), x, y, c: r(), q: r()}; });
const FI: [number, number, number, number, string, string, string][] = [[940, 190, 4, 1, '#d8473c', '#f59a84', '#8f1f24'], [980, 420, 183, 0.94, '#7f95a8', '#eef4f8', '#3f5468'], [930, 655, 2, 1.04, '#d8473c', '#f59a84', '#8f1f24'], [980, 890, 181, 0.94, '#7f95a8', '#eef4f8', '#3f5468']];
const BD = 'M-400 0C-340 -96 -160 -128 20 -120C190 -112 330 -66 410 6C330 72 190 112 20 116C-160 118 -340 90 -400 0Z';
export const G0744FishOnIce: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#cfe6f2">
      <defs>{FI.slice(0, 2).map((f, i) => <G key={i} id={`f${i}`} c={[f[6], f[4] + ' 1 .3', f[5] + ' 1 .72', '#ffffff']} />)}<clipPath id="bd"><path d={BD} /></clipPath><G id="sh" h c={['#fff 0', '#fff .75', '#fff 0']} /><G id="v" r c={['#ffffff .6', '#ffffff 0']} /><pattern id="sc" width={34} height={30} patternUnits="userSpaceOnUse"><path d="M0 0Q17 20 34 0M-17 15Q0 35 17 15M17 15Q34 35 51 15" stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.5} /></pattern></defs>
      <rect width={W} height={H} fill="#b4d4e6" />{IC.map((c, i) => <g key={i}><path d={pa(c.p)} fill={['#e9f6fc', '#d3eaf5', '#f7fcff', '#bcdcec'][Math.floor(c.c * 4)]} stroke="#a3c9dd" strokeWidth={2} strokeLinejoin="round" /><path d={`M${c.p[0]}L${c.x} ${c.y}L${c.p[2]}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /></g>)}
      {FI.map(([x, y, a, s, c, b, d], n) => { const br = 0; return <g key={n} transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${a > 90 ? -s : s})`}><path d={BD} fill="#3f7390" opacity={0.35} transform={`translate(10 ${a > 90 ? 22 : 24})`} />
        <path d="M-390 0C-450 -50 -490 -100 -540 -110C-520 -50 -516 -20 -506 0C-516 24 -520 60 -540 116C-490 100 -450 50 -390 0Z" fill={c} stroke={d} strokeWidth={7} strokeLinejoin="round" />{R(7, (i) => <path key={i} d={`M-410 ${(i - 3) * 4}L-524 ${(i - 3) * 30}`} stroke={d} strokeWidth={3.5} opacity={0.6} />)}
        <path d="M-210 -106C-180 -176 -40 -190 60 -168C110 -160 150 -140 170 -104Z" fill={c} stroke={d} strokeWidth={7} strokeLinejoin="round" />{R(10, (i) => <path key={i} d={`M${-180 + i * 34} -112L${-176 + i * 32} ${-150 - 14 * hp(i / 10)}`} stroke={d} strokeWidth={3.5} opacity={0.6} />)}<path d="M-170 104C-160 150 -110 170 -60 164L-70 112Z" fill={c} stroke={d} strokeWidth={6} strokeLinejoin="round" />
        <path d={BD} fill={`url(#f${n % 2})`} stroke={d} strokeWidth={8} /><g clipPath="url(#bd)"><rect x={-380} y={-130} width={560} height={260} fill="url(#sc)" /><rect x={-760 + fr(t * 2 + n * 0.25) * 1400} y={-140} width={240} height={290} fill="url(#sh)" transform="skewX(-18)" opacity={0.75} /><path d={n % 2 ? 'M-380 -14Q0 -40 230 -20' : 'M-380 -20Q0 -50 230 -24'} stroke={d} strokeWidth={6} fill="none" opacity={0.5} strokeDasharray="15 9" /></g>
        <path d="M220 -94Q180 -10 226 84" stroke={d} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M248 -78Q214 -8 250 66" stroke={d} strokeWidth={4} fill="none" opacity={0.5} /><path d={`M200 24C150 20 90 40 60 84C120 100 180 80 210 54Z`} fill={b} stroke={d} strokeWidth={6} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M194 ${36 + i * 6}L${84 + i * 20} ${76 + i * 6}`} stroke={d} strokeWidth={3} opacity={0.6} />)}<circle cx={314} cy={-20} r={25} fill="#fff6dc" stroke={d} strokeWidth={6} /><circle cx={314} cy={-20} r={14} fill="#141c26" /><circle cx={308} cy={-27} r={6} fill="#fff" opacity={0.7 + 0.3 * wave(t, 2, br + n * 0.2)} /><path d="M406 8Q372 20 350 22" stroke={d} strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
      {/* lemon + herba */}
      {[[250, 300, 84], [170, 800, 74], [1700, 560, 86], [1640, 180, 66]].map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20})`}><circle cx={7} cy={10} r={q} fill="#3f7390" opacity={0.3} /><circle r={q} fill="#f5c52c" /><circle r={q * 0.88} fill="#fff6cf" />{R(9, (k) => <path key={k} d={`M0 ${-q * 0.1}L${-q * 0.24} ${-q * 0.74}Q0 ${-q * 0.86} ${q * 0.24} ${-q * 0.74}Z`} fill="#ffdc4f" transform={`rotate(${k * 40})`} />)}</g>)}
      {[[330, 560, 20], [1600, 900, 200], [1790, 330, 120]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 2 * wave(t, 1, i * 0.3)})`}><path d="M0 110Q10 0 0 -110" stroke="#3f7d3a" strokeWidth={7} fill="none" strokeLinecap="round" />{R(7, (k) => [-1, 1].map((s) => <ellipse key={`${k}${s}`} cx={s * 30} cy={-94 + k * 30} rx={31} ry={10} fill={k % 2 ? '#5aa348' : '#468a3c'} transform={`rotate(${s * -34} ${s * 8} ${-94 + k * 30})`} />))}</g>)}
      {R(9, (i) => { const u = fr(t * 1 + i / 9); return <ellipse key={i} cx={mix(-420, W + 420, u)} cy={140 + ((i * 271) % 900)} rx={400} ry={100} fill="url(#v)" opacity={0.85} />; })}
      {R(26, (i) => { const k = Math.max(0, wave(t, 2 + (i % 2), i * 0.27)) ** 3 * (20 + (i % 3) * 10), x = (i * 337) % W, y = (i * 211) % H; return <path key={i} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#fff" />; })}
    </Sv>
  );
};
