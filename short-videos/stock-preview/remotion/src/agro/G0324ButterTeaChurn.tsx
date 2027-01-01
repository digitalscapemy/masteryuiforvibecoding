import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0324ButterTeaChurn: React.FC = () => {
  const t = useT(), p = 0.5 - 0.5 * Math.cos(TAU * t * 4), K = '#3a1420', G = '#e3ae3c';
  const Cl = ({x, y, s, c, ph}: {x: number; y: number; s: number; c: string[]; ph: number}) => <g transform={`translate(${x + wave(t, 1, ph) * 34} ${y}) scale(${s})`}>{[[0, 0, 70], [-86, 22, 52], [84, 26, 54], [-150, 48, 36], [150, 50, 36], [-34, 44, 50], [44, 46, 50]].map(([a, b, q], i) => <g key={i}><circle cx={a} cy={b} r={q} fill={c[0]} stroke={G} strokeWidth={4} /><circle cx={a} cy={b} r={q * 0.72} fill={c[1]} /><path d={`M${a + q * 0.45} ${b}A${q * 0.45} ${q * 0.45} 0 1 0 ${a} ${b + q * 0.45}A${q * 0.25} ${q * 0.25} 0 1 0 ${a - q * 0.16} ${b + q * 0.05}`} stroke={G} strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}</g>;
  return (
    <Svg bg="#1f4f86">
      <defs><Lg id="b" c={['#143c70', '#3f7fb4', '#a9cfd6', '#f3dfae']} /><Lg id="w" c={['#7a3a1c', '#c9783c', '#8f4a24', '#5a2812']} h /><Lg id="br" c={['#8a5a14', '#ffe9a0', '#b9842a', '#fff2c0', '#7a4c10']} h /><Lg id="rb" c={['#7a1f2c', '#c23a44', '#7a1f2c']} h /></defs><rect width={W} height={H} fill="url(#b)" />
      <circle cx={600} cy={380} r={330} fill="#f3c65a" opacity={0.85} /><circle cx={600} cy={380} r={330} fill="none" stroke="#b3392f" strokeWidth={10} /><g transform={`translate(600 380) rotate(${t * 30})`}>{R(24).map((i) => <path key={i} d="M0 -336C16 -360 14 -384 0 -404C-14 -384 -16 -360 0 -336Z" transform={`rotate(${i * 15})`} fill={i % 2 ? '#b3392f' : '#f3c65a'} stroke={G} strokeWidth={3} />)}</g>
      {[[1180, 460, 420, '#3f6fa0'], [1560, 400, 500, '#2f5c8e'], [200, 470, 380, '#3f6fa0']].map(([x, h, w, c], i) => <g key={i}><path d={`M${+x - +w} 860C${+x - +w * 0.5} ${860 - +h * 0.4} ${+x - 60} ${860 - +h * 0.9} ${x} ${860 - +h}C${+x + 60} ${860 - +h * 0.9} ${+x + +w * 0.5} ${860 - +h * 0.4} ${+x + +w} 860Z`} fill={c as string} stroke={G} strokeWidth={5} /><path d={`M${x} ${860 - +h}C${+x - 50} ${860 - +h * 0.92} ${+x - +w * 0.26} ${860 - +h * 0.68} ${+x - +w * 0.34} ${860 - +h * 0.56}C${+x - +w * 0.2} ${860 - +h * 0.6} ${+x - +w * 0.16} ${860 - +h * 0.44} ${+x - +w * 0.06} ${860 - +h * 0.56}C${+x + 10} ${860 - +h * 0.42} ${+x + +w * 0.16} ${860 - +h * 0.6} ${+x + +w * 0.34} ${860 - +h * 0.56}C${+x + +w * 0.26} ${860 - +h * 0.68} ${+x + 50} ${860 - +h * 0.92} ${x} ${860 - +h}Z`} fill="#fbf6e6" stroke={G} strokeWidth={4} /></g>)}
      <Cl x={1500} y={180} s={0.8} c={['#fbf6e6', '#e9d3c9']} ph={0.1} /><Cl x={1180} y={280} s={0.55} c={['#f3c9b8', '#e39a8c']} ph={0.5} /><Cl x={200} y={200} s={0.7} c={['#cfe6e4', '#8fc0c4']} ph={0.3} />
      <path d="M0 850C300 800 700 860 1100 836S1700 820 1920 850V1080H0Z" fill="#3f7a4c" stroke={G} strokeWidth={5} /><path d="M0 960C500 920 1200 970 1920 940V1080H0Z" fill="#7a1f2c" stroke={G} strokeWidth={6} />{R(16).map((i) => <path key={i} d={`M${i * 124 + 10} 1060c0 -50 54 -60 58 -24c2 20 -26 22 -26 4`} stroke={G} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {R(5).map((i) => <Cl key={i} x={120 + i * 440} y={900 + (i % 2) * 34} s={0.6} c={[['#fbf6e6', '#e9d3c9'], ['#cfe6e4', '#8fc0c4']][i % 2]} ph={i * 0.21} />)}
      <ellipse cx={600} cy={1000} rx={230} ry={26} fill={K} opacity={0.5} />
      <g transform={`translate(600 ${90 + p * 170})`}><path d="M-13 -60H13V420H-13Z" fill="url(#w)" stroke={K} strokeWidth={4} /><path d="M-92 -72H92C108 -72 108 -34 92 -34H-92C-108 -34 -108 -72 -92 -72Z" fill="url(#w)" stroke={K} strokeWidth={5} /><path d="M-60 -72V-34M60 -72V-34" stroke="url(#br)" strokeWidth={13} /></g>
      {R(9).map((i) => { const q = fr(t * 4 + 0.5 + i / 27), m = (i % 2 ? 1 : -1); return <circle key={i} cx={600 + m * (30 + i * 9 + q * 50)} cy={352 - Math.sin(Math.min(1, q * 1.6) * Math.PI) * (50 + (i % 3) * 30)} r={(8 + (i % 3) * 4) * (q < 0.62 ? 1 : 0)} fill="#fff3da" stroke={G} strokeWidth={2.5} />; })}
      <path d="M472 360L446 980C446 1006 754 1006 754 980L728 360Z" fill="url(#w)" stroke={K} strokeWidth={6} />{R(5).map((i) => <path key={i} d={`M${510 + i * 45} 372L${498 + i * 51} 984`} stroke={K} strokeWidth={2.4} opacity={0.4} />)}
      {[[400, 130], [560, 138], [720, 145], [900, 152]].map(([y, w]) => <g key={y}><path d={`M${600 - w} ${y}C${600 - w * 0.5} ${y + 20} ${600 + w * 0.5} ${y + 20} ${600 + w} ${y}V${y + 44}C${600 + w * 0.5} ${y + 64} ${600 - w * 0.5} ${y + 64} ${600 - w} ${y + 44}Z`} fill="url(#br)" stroke={K} strokeWidth={4} />{R(7).map((i) => <circle key={i} cx={600 + (i - 3) * w * 0.28} cy={y + 34 - Math.abs(i - 3) * 2.4} r={7} fill="#b3392f" stroke={K} strokeWidth={2} />)}</g>)}
      <ellipse cx={600} cy={360} rx={128} ry={25} fill="#5a2812" stroke="url(#br)" strokeWidth={10} /><ellipse cx={600} cy={360 - p * 5} rx={112} ry={18} fill="#f3d9a8" />{R(12).map((i) => <circle key={i} cx={510 + (i * 53) % 180} cy={356 + (i % 3) * 6 - p * 6} r={9 + (i % 3) * 4} fill="#fffaf0" opacity={0.9} />)}<path d={`M588 ${342}H612V${366}H588Z`} fill="url(#w)" />
      <path d="M454 640C380 620 380 840 452 840" stroke="url(#rb)" strokeWidth={22} fill="none" />
      {[[850, 950, 1], [960, 978, 0.8]].map(([x, y, s], n) => <g key={n} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={44} rx={90} ry={12} fill={K} opacity={0.4} /><path d="M-82 -30C-78 20 -40 40 0 40S78 20 82 -30Z" fill="url(#w)" stroke={K} strokeWidth={5} /><path d="M-82 -30C-40 -12 40 -12 82 -30L78 -6C40 12 -40 12 -78 -6Z" fill="url(#br)" /><ellipse cy={-30} rx={82} ry={19} fill="#f0cf9c" stroke="url(#br)" strokeWidth={8} /><ellipse cx={14} cy={-31} rx={26} ry={7} fill="#fff3c0" />{R(3).map((i) => { const q = fr(t * 2 + i / 3 + n * 0.2); return <path key={i} d={sm(R(7).map((j) => [(i - 1) * 32 + Math.sin(j * 0.9 + q * 5) * 13, -56 - q * 60 - j * 18]))} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6 * Math.sin(q * Math.PI)} />; })}</g>)}
    </Svg>
  );
};
