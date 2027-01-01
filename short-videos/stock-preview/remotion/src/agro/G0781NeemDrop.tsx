import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Still life: ranting neem, titis emas membesar dan jatuh dua kali, riak elips dalam mangkuk batu. */
export const G0781NeemDrop: React.FC = () => {
  const t = useT();
  const u = fr(t * 3 + 0.2), gr = ss(0, 0.55, u), fa = Math.max(0, (u - 0.58) / 0.2), DY = u < 0.58 ? 452 + 15 * gr : 467 + 292 * Math.min(1, fa) ** 2, BX = 760, BY2 = 770;
  const Lf = (x: number, y: number, a: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + 2.4 * wave(t, 1, k * 0.11)}) scale(${s})`}><path d="M0 0C46 -40 130 -50 196 -26L186 -14L214 -8C160 26 60 30 0 0Z" fill={['#6f8f2c', '#8aa83c', '#56761f'][k % 3]} /><path d="M0 0C60 -24 140 -24 210 -8C150 -14 70 -10 0 0Z" fill="#c9dc7a" opacity={0.45} /><path d="M0 0Q100 -22 208 -9" stroke="#3f5614" strokeWidth={3} fill="none" />{[40, 76, 112, 148].map((q) => <path key={q} d={`M${q} -11l22 -19M${q} -10l24 16`} stroke="#3f5614" strokeWidth={2} opacity={0.6} />)}</g>;
  return (
    <Sv bg="#efe6d2">
      <defs><G id="b" r c={['#fbf5e6', '#eadfc6 1 .55', '#bfae8a']} u="0.42 0.4 0.9" /><G id="ta" c={['#d9c8a6', '#a8916a']} /><G id="st" h c={['#5f5a50', '#b4ac9c 1 .3', '#8f8778 1 .6', '#45413a']} /><G id="ol" r c={['#fff0a0', '#f0b82c 1 .45', '#a86a0c']} u="0.42 0.4 0.7" /><G id="dr" r c={['#fff9d0', '#ffd24a 1 .4', '#c9820f']} u="0.35 0.62 0.7" /><G id="sh" r c={['#4f3f24 .55', '#4f3f24 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(5, (i) => <path key={i} d={`M${200 + i * 330 + 40 * wave(t, 1, i * 0.1)} -10h120l-420 860h-170z`} fill="#fff" opacity={0.16} />)}
      <path d="M0 800H1920V1090H0Z" fill="url(#ta)" /><path d="M0 800H1920" stroke="#f2e6ca" strokeWidth={5} />{R(18, (i) => <path key={i} d={`M${(i * 317) % W} ${830 + ((i * 61) % 220)}q90 -10 190 4`} stroke="#8f7850" strokeWidth={3} fill="none" opacity={0.35} />)}
      <ellipse cx={BX + 60} cy={1000} rx={430} ry={50} fill="url(#sh)" />
      {/* mangkuk */}
      <path d={`M${BX - 330} ${BY2}C${BX - 320} 930 ${BX - 200} 1010 ${BX - 110} 1012H${BX + 110}C${BX + 200} 1010 ${BX + 320} 930 ${BX + 330} ${BY2}Z`} fill="url(#st)" />{R(60, (i) => <circle key={i} cx={BX - 270 + ((i * 97) % 540)} cy={850 + ((i * 53) % 140)} r={2 + (i % 4)} fill={i % 2 ? '#d9d2c4' : '#3a362f'} opacity={0.4} />)}<ellipse cx={BX} cy={BY2} rx={330} ry={80} fill="#c9c1b0" /><ellipse cx={BX} cy={BY2 + 4} rx={296} ry={66} fill="#4f4a40" /><ellipse cx={BX} cy={BY2 + 14} rx={284} ry={56} fill="url(#ol)" />
      {[0, 1, 2].map((i) => { const v = fr(u - 0.78 + 1 - i * 0.1), o = Math.max(0, 1 - v * 1.3) * Math.min(1, v * 14); return <ellipse key={i} cx={BX} cy={BY2 + 14} rx={276 * Math.min(1, v * 1.3)} ry={52 * Math.min(1, v * 1.3)} fill="none" stroke="#fff6c4" strokeWidth={7} opacity={o} />; })}<path d={`M${BX - 220} ${BY2 + 4}Q${BX - 130} ${BY2 - 24} ${BX - 20} ${BY2 - 28}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
      {u > 0.78 && u < 0.95 && R(6, (i) => { const v = (u - 0.78) / 0.17, a = -Math.PI * (0.2 + i * 0.12); return <circle key={i} cx={BX + Math.cos(a) * 80 * v} cy={BY2 + 8 + Math.sin(a) * 110 * v + 110 * v * v} r={9 * (1 - v)} fill="#ffd24a" />; })}
      {/* ranting */}
      <path d="M90 130C300 190 520 250 700 340C735 360 752 390 758 420" stroke="#7a5a30" strokeWidth={15} fill="none" strokeLinecap="round" />{R(9, (i) => { const q = (i + 1) / 10, x = mix(110, 690, q), y = mix(136, 332, q ** 1.15); return <g key={i}>{Lf(x, y, -52 + i * 3, 1.05, i)}{Lf(x + 20, y + 5, 74 - i * 4, 0.95, i + 10)}</g>; })}{Lf(700, 340, -14, 1.1, 30)}{Lf(752, 400, 96, 0.28, 31)}
      {[[420, 330, 0], [500, 380, 0.3], [360, 360, 0.6]].map(([x, y, p], i) => <g key={i} transform={`rotate(${3 * wave(t, 1, p)} ${x} ${y - 120})`}><path d={`M${x} ${y - 110}V${y - 30}`} stroke="#8a7a3c" strokeWidth={5} /><ellipse cx={x} cy={y} rx={21} ry={31} fill="#d9c24a" /><ellipse cx={x - 7} cy={y - 10} rx={5} ry={10} fill="#fff6b8" opacity={0.8} /></g>)}
      {/* titis */}
      {fa < 1 && <g transform={`translate(${BX} ${DY}) scale(${0.35 + 0.65 * gr} ${(0.35 + 0.65 * gr) * (1 + 0.16 * Math.min(1, fa))})`}><path d="M0 -50C10 -20 34 0 34 26A34 34 0 0 1 -34 26C-34 0 -10 -20 0 -50Z" fill="url(#dr)" /><ellipse cx={-12} cy={22} rx={6} ry={12} fill="#fff" opacity={0.9} /></g>}
      <g transform="translate(1230 930)">{[[0, 0, -12], [120, 34, 20], [-70, 60, 160]].map(([x, y, a], i) => <g key={i}><ellipse cx={x + 90} cy={y + 24} rx={110} ry={13} fill="#4f3f24" opacity={0.22} />{Lf(x, y, a * 0.5, 1, i + 40)}</g>)}</g>
    </Sv>
  );
};
