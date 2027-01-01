import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0353AnemoneWind: React.FC = () => {
  const t = useT();
  const F = [[130, 560, 0.95, 0, 0.1], [370, 420, 1.15, 1, 0.4], [620, 600, 0.9, 2, 0.7], [870, 440, 1.25, 3, 0.2], [1130, 590, 0.95, 0, 0.55], [1370, 410, 1.15, 2, 0.9], [1610, 560, 1.05, 1, 0.3], [1830, 450, 0.95, 3, 0.65]];
  const C = [['#e0283a', '#b3142a'], ['#fff', '#dfe3f0'], ['#6a3fc4', '#4b2596'], ['#ff6a8a', '#e03f68']];
  return (
    <Svg bg="#f7f6f2">
      {R(4).map((i) => <path key={i} d={`M${-400 + fr(t + i / 4) * 2700} ${190 + i * 70}q90 -40 180 0t180 0t180 0`} stroke="#dcdde6" strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.sin(fr(t + i / 4) * Math.PI)} />)}
      <path d="M0 960C500 920 1300 980 1920 940V1080H0Z" fill="#1c1c22" />
      {F.map(([x, y0, s, c, ph], n) => { const g0 = Math.sin(TAU * (t * 2 - x / 1700)) * 0.5 + 0.5, gust = g0 * 34 + wave(t, 5, ph) * 3, lx = x + gust * 2.6, y = y0 + 60 + gust * 0.9, tl = -26 + gust * 1.1; return <g key={n}><path d={`M${x} 1000C${x - 12} ${y + 340} ${x + gust * 0.5} ${y + 190} ${lx} ${y}`} stroke="#2f7a4c" strokeWidth={13 * s} strokeLinecap="round" fill="none" />
        <g transform={`translate(${x + gust * 0.7} ${y + 200 * s}) rotate(${gust * 0.6})`}>{R(9).map((i) => <path key={i} d={`M0 0C${-10} ${-30} ${-15} ${-70} 0 ${-112 + Math.abs(i - 4) * 8}C15 -70 10 -30 0 0Z`} transform={`rotate(${(i - 4) * 23}) scale(${s})`} fill={i % 2 ? '#2f7a4c' : '#4fa868'} />)}</g>
        <g transform={`translate(${lx} ${y}) rotate(${tl}) scale(${s} ${s * (0.72 + 0.2 * (1 - g0))})`}>{[0, 1].map((l) => R(l ? 6 : 7).map((i) => <g key={`${l}${i}`} transform={`rotate(${i * (360 / (l ? 6 : 7)) + l * 26}) scale(${(l ? 0.86 : 1) * (1 + 0.04 * wave(t, 3, i * 0.15 + ph))})`}><path d="M0 0C-70 -36 -84 -122 -34 -166C-12 -182 20 -180 40 -162C84 -118 66 -34 0 0Z" fill={l ? C[c][0] : C[c][1]} stroke={c === 1 ? '#c3c8dc' : 'none'} strokeWidth={4} />{l ? <path d="M-22 -66Q-30 -110 -22 -144M0 -70V-154M22 -66Q32 -110 26 -142" stroke={C[c][1]} strokeWidth={4.5} strokeLinecap="round" fill="none" /> : null}</g>))}<circle r={56} fill={c === 1 ? '#e9e4f5' : '#fff'} opacity={0.9} />{R(28).map((i) => { const a = (i / 28) * TAU, q = 46 + (i % 2) * 11; return <g key={i}><path d={`M0 0L${Math.cos(a) * q} ${Math.sin(a) * q}`} stroke="#17171d" strokeWidth={2.6} /><ellipse cx={Math.cos(a) * q} cy={Math.sin(a) * q} rx={6} ry={4.5} transform={`rotate(${(a * 57.3)} ${Math.cos(a) * q} ${Math.sin(a) * q})`} fill="#17171d" /></g>; })}<circle r={27} fill="#17171d" />{R(13).map((i) => <circle key={i} cx={Math.cos(i * 2.4) * Math.sqrt(i) * 6} cy={Math.sin(i * 2.4) * Math.sqrt(i) * 6} r={2.4} fill="#5f5f74" />)}</g></g>; })}
      {R(26).map((i) => <path key={i} d={leaf(110 + (i * 37) % 90, 12)} transform={`translate(${i * 78} 1090) rotate(${(i % 5 - 2) * 9 + 14 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 - (i * 78) / 1700)))})`} fill={i % 2 ? '#1c1c22' : '#2f7a4c'} />)}
      {R(8).map((i) => { const q = fr(t + i / 8), c = C[[0, 2, 3][i % 3]][0]; return <path key={i} d="M0 0C-24 -12 -28 -42 -11 -56C10 -64 28 -38 0 0Z" transform={`translate(${-60 + q * 2040} ${330 + (i * 97) % 420 + Math.sin(q * 11 + i) * 60}) rotate(${q * 720 + i * 50})`} fill={c} />; })}
    </Svg>
  );
};
