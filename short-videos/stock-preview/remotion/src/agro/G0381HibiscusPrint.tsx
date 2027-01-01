import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0381HibiscusPrint: React.FC = () => {
  const t = useT();
  const Hb = ({c, k}: {c: string[]; k: number}) => <g>{R(5).map((i) => <g key={i} transform={`rotate(${i * 72}) scale(${0.35 + 0.65 * k} ${0.55 + 0.45 * k})`}><path d="M0 0C-50 -26 -96 -70 -84 -118C-76 -146 -52 -138 -40 -152C-22 -170 -6 -154 8 -160C32 -168 44 -148 62 -140C92 -124 80 -60 0 0Z" fill={c[0]} stroke="#fdf0d5" strokeWidth={6} strokeLinejoin="round" /><path d="M0 -18C-22 -50 -44 -74 -56 -104M0 -18C-8 -60 -12 -90 -14 -126M0 -18C12 -56 22 -90 28 -122M0 -18C26 -46 44 -70 56 -96" stroke={c[1]} strokeWidth={6} strokeLinecap="round" fill="none" /></g>)}<circle r={27} fill={c[1]} /><g transform={`rotate(${-36}) scale(${0.5 + 0.5 * k})`}><path d="M0 0C10 -50 -6 -84 12 -124" stroke="#ffd15c" strokeWidth={13} strokeLinecap="round" fill="none" />{R(9).map((i) => <circle key={i} cx={(i % 2 ? 15 : -11) + i * 0.8} cy={-62 - i * 8} r={7} fill="#ffe9a8" />)}</g></g>;
  const C = [['#e2403a', '#a81f2c'], ['#1f9a94', '#0f6168'], ['#f58a6a', '#d1503c']];
  return (
    <Svg bg="#0f4a56">
      {R(9).map((i) => <path key={i} d={`M${-400} ${i * 150 - 60}` + R(12).map(() => 'q60 -56 120 0t120 0').join('')} transform={`translate(${t * 240} 0)`} stroke="#175f6b" strokeWidth={26} fill="none" />)}
      {R(5).map((j) => R(8).map((i) => { const x = i * 300 - 60 + (j % 2) * 150, y = j * 260 - 10, a = (i * 67 + j * 101) % 360; return <g key={`l${i}${j}`} transform={`translate(${x + 150} ${y + 20}) rotate(${a + wave(t, 1, (x + y) / 1900) * 7})`}>{(i + j) % 2 ? <g>{R(9).map((n) => <path key={n} d={leaf(150 - Math.abs(n - 4) * 15, 15)} transform={`rotate(${(n - 4) * 23})`} fill={n % 2 ? '#3fae86' : '#2c8a72'} />)}</g> : <g><path d="M0 50C-80 40 -110 -20 -84 -76C-60 -116 -20 -110 0 -136C20 -110 60 -116 84 -76C110 -20 80 40 0 50Z" fill="#2c8a72" /><path d="M0 40V-120M0 10L-76 -20M0 10L76 -20M0 -34L-64 -72M0 -34L64 -72" stroke="#0f4a56" strokeWidth={9} strokeLinecap="round" /></g>}</g>; }))}
      {R(5).map((j) => R(8).map((i) => { const x = i * 300 - 60 + (j % 2) * 150, y = j * 260 - 10, k = 0.5 + 0.5 * wave(t, 1, -(x * 0.8 + y * 0.5) / 1400), q = ss(0.06, 0.72, k); return <g key={`f${i}${j}`} transform={`translate(${x} ${y}) rotate(${(i * 50 + j * 31) % 72 + (1 - q) * 46}) scale(${0.62 + 0.38 * q})`}><Hb c={C[(i + j * 2) % 3]} k={q} /></g>; }))}
      {R(5).map((j) => R(8).map((i) => { const x = i * 300 + 88 + (j % 2) * 150, y = j * 260 - 120, k = 0.5 + 0.5 * wave(t, 1, -(x * 0.8 + y * 0.5) / 1400 + 0.3); return <g key={`s${i}${j}`} transform={`translate(${x} ${y}) rotate(${k * 72}) scale(${0.3 + 0.1 * k})`}>{R(5).map((n) => <path key={n} d="M0 0C-60 -40 -60 -110 0 -130C60 -110 60 -40 0 0Z" transform={`rotate(${n * 72})`} fill="#fdf0d5" />)}<circle r={30} fill="#ffb43c" /></g>; }))}
    </Svg>
  );
};
