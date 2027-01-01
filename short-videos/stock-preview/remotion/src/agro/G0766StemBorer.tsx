import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Keratan warna: batang dibelah, ulat menggeliat ke atas dalam terowong, habuk jatuh dari lubang. */
const r = mulberry32(66), PI = R(230, () => [r(), r(), r()]), FR = R(44, () => [r(), r(), r()]);
export const G0766StemBorer: React.FC = () => {
  const t = useT();
  const TX = (y: number) => 690 + 26 * Math.sin(y / 120), up = 46 * wave(t, 1), seg = R(14, (i) => { const y = 400 + up * (i < 7 ? 1 : 0.8) + i * 33 + 7 * Math.sin(TAU * (4 * t - i * 0.14)); return [TX(y) + 5 * Math.sin(TAU * (4 * t - i * 0.14 + 0.25)), y, 39 - Math.abs(i - 5) * 0.8 - (i > 10 ? (i - 10) * 4 : 0)]; });
  const Lf = (y: number, d: number, k: number) => <g key={k} transform={`translate(${690 + d * 160} ${y}) rotate(${2.5 * wave(t, 1, k * 0.3)})`}><path d={`M0 40C${d * 120} -60 ${d * 330} -170 ${d * 560} -120C${d * 690} -90 ${d * 760} 20 ${d * 790} 130C${d * 690} 20 ${d * 560} -20 ${d * 430} -10C${d * 250} 10 ${d * 110} 80 0 110Z`} fill={k % 2 ? '#5fb04a' : '#4a9a40'} /><path d={`M0 74C${d * 150} -10 ${d * 360} -90 ${d * 560} -70C${d * 680} -50 ${d * 740} 30 ${d * 786} 126`} stroke="#c9f09a" strokeWidth={10} fill="none" /></g>;
  return (
    <Sv bg="#eaf5da">
      <defs><G id="b" r c={['#fbfff2', '#e0f0c9 1 .6', '#b4d79a']} u="0.4 0.45 0.9" /><G id="st" h c={['#3f8a38', '#8fcf5a 1 .12', '#f2f5cf 1 .2', '#fbf7dc 1 .5', '#f0efc4 1 .8', '#7fc04f 1 .88', '#2f7a30']} /><G id="tu" h c={['#7a4f20', '#a8763a 1 .5', '#6a421a']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{Lf(190, 1, 0)}{Lf(330, -1, 1)}{Lf(830, 1, 2)}{Lf(920, -1, 3)}
      <path d="M530 -20H850V1100H530Z" fill="url(#st)" />
      {PI.map((p, i) => <ellipse key={i} cx={590 + p[0] * 200} cy={p[1] * H} rx={5 + p[2] * 7} ry={12 + p[2] * 15} fill={i % 3 ? '#e4e2a8' : '#fffdf0'} opacity={0.7} />)}{[600, 628, 754, 782].map((x, i) => <g key={x}><path d={`M${x} -20V1100`} stroke="#b4cf6a" strokeWidth={9} opacity={0.8} /><path d={`M${x} -20V1100`} stroke="#4aa8d9" strokeWidth={6} strokeDasharray="15 45" strokeDashoffset={t * 60 * 6 + i * 15} strokeLinecap="round" opacity={0.75} /></g>)}
      {[120, 960].map((y) => <g key={y}><path d={`M518 ${y}Q690 ${y + 30} 862 ${y}V${y + 54}Q690 ${y + 84} 518 ${y + 54}Z`} fill="#6fb04a" /><path d={`M560 ${y + 14}Q690 ${y + 36} 820 ${y + 14}V${y + 42}Q690 ${y + 66} 560 ${y + 42}Z`} fill="#d3e08f" /></g>)}
      {/* terowong */}
      <path d={'M' + R(30, (i) => `${TX(300 + i * 22) - 54} ${300 + i * 22}`).join('L') + `Q690 1010 ${TX(938) + 54} 938L` + R(30, (i) => `${TX(938 - i * 22) + 54} ${938 - i * 22}`).join('L') + `Q690 210 ${TX(300) - 54} 300Z`} fill="url(#tu)" stroke="#8a5a26" strokeWidth={10} /><path d="M720 846L880 812V872L730 916Z" fill="url(#tu)" stroke="#8a5a26" strokeWidth={9} strokeLinejoin="round" /><path d="M716 850L846 824V866L726 906Z" fill="#8a5e2c" />
      {FR.map((f, i) => { const u = fr(t * 2 + f[0]), y = u < 0.35 ? mix(700 + f[1] * 120, 868, u / 0.35) : 868 + ((u - 0.35) / 0.65) ** 2 * 230, x = u < 0.35 ? mix(TX(760) - 30 + f[2] * 60, 860, (u / 0.35) ** 1.5) : 866 + (u - 0.35) * (90 + f[2] * 120); return <circle key={i} cx={x} cy={y} r={5 + f[1] * 6} fill={['#f2d79a', '#d9b06a', '#fff0c4'][i % 3]} opacity={Math.min(1, u * 9, (1 - u) * 8)} />; })}
      {/* ulat */}
      {[...seg].reverse().map((s, k) => { const i = 13 - k; return <g key={i}><path d={`M${s[0] - 30} ${s[1] + 4}l-15 9M${s[0] + 30} ${s[1] + 4}l15 9`} stroke="#c98a6a" strokeWidth={10} strokeLinecap="round" /><ellipse cx={s[0]} cy={s[1]} rx={s[2]} ry={28} fill="#f7d3b8" stroke="#c98a6a" strokeWidth={4} /><ellipse cx={s[0] - 12} cy={s[1] - 7} rx={11} ry={7} fill="#fff3e6" opacity={0.8} />{[-20, 18].map((q) => <circle key={q} cx={s[0] + q} cy={s[1] + 4} r={5.5} fill="#a85a3a" />)}</g>; })}
      <g transform={`translate(${seg[0][0]} ${seg[0][1] - 26})`}><ellipse rx={32} ry={28} fill="#a84a20" stroke="#6a2a10" strokeWidth={5} /><circle cx={-13} cy={-8} r={5} fill="#2c0f06" /><circle cx={13} cy={-8} r={5} fill="#2c0f06" /><path d={`M-9 -24L${-4 - 7 * Math.abs(wave(t, 12) - 0)} -42M9 -24L${4 + 7 * Math.abs(wave(t, 12))} -42`} stroke="#2c0f06" strokeWidth={9} strokeLinecap="round" /></g>{R(8, (i) => { const u = fr(t * 6 + i / 8); return <circle key={i} cx={seg[0][0] + Math.sin(i * 2.4) * 44 * u} cy={seg[0][1] - 64 + 40 * u * u} r={5} fill="#f2d79a" opacity={1 - u} />; })}
      <path d="M560 0V1080" stroke="#fff" strokeWidth={9} opacity={0.4} />
    </Sv>
  );
};
