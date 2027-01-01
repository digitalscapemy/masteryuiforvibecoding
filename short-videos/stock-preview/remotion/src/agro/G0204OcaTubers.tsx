import React, {useMemo} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0204OcaTubers: React.FC = () => {
  const t = useT();
  const bands = useMemo(() => {
    const c = ['#c2253c', '#f2b632', '#16838a', '#2b1b3d', '#e9632f', '#f6ead0'], u = 15, o: React.ReactNode[] = [];
    R(72).forEach((y) => R(128).forEach((x) => {
      const b = Math.floor(y / 12), q = y % 12, m = Math.abs(((x + (b % 2) * 8) % 16) - 7.5), k = Math.abs(q - 5.5);
      const f = q === 0 || q === 11 ? c[5] : q === 1 || q === 10 ? c[(b + 2) % 5] : m + k < 4 ? (m + k < 2.2 ? c[5] : c[(b + 1) % 5]) : m + k > 9.5 ? c[(b + 3) % 5] : Math.floor(m + k) % 3 === 0 ? c[(b + 4) % 5] : c[b % 5];
      o.push(<rect key={`${x}-${y}`} x={x * u} y={y * u} width={u - 1.6} height={u - 1.6} rx={3} fill={f} />);
    }));
    return o;
  }, []);
  const Oca = ({i, n, rad, dir, s}: {i: number; n: number; rad: number; dir: number; s: number}) => {
    const a = (i / n + t * dir / n * 3) * TAU, [x, y] = pol(rad, a), roll = fr(t * 3 + i / 3), pal = [['#ff6a6f', '#d21f3f', '#7c0c26', '#ffd54a'], ['#fff09a', '#f5c02c', '#b8760e', '#d21f3f'], ['#ffb0b4', '#ef6f86', '#a82748', '#fff3c4']][i % 3];
    return <g transform={`translate(${960 + x} ${540 + y}) rotate(${(a * 360) / TAU + 90}) scale(${s})`}>
      <ellipse cx={14} cy={20} rx={112} ry={48} fill="#1b0c1c" opacity={0.4} />
      <path d="M-112 4C-116 -30 -84 -44 -58 -38C-34 -52 -8 -50 10 -44C36 -54 72 -48 92 -32C118 -18 118 16 96 30C70 46 38 44 14 40C-14 50 -44 46 -62 38C-88 42 -110 30 -112 4Z" fill={`url(#o${i % 3})`} />
      {R(5).map((j) => { const q = fr(roll + j * 0.2), yy = lerp(-40, 40, q), o = Math.sin(q * Math.PI); return [-66, -18, 32, 76].map((X, h) => <path key={h + '-' + j} d={`M${X - 17 + (j % 2) * 22} ${yy}q17 ${10 * o + 2} 34 0`} stroke={pal[3]} strokeWidth={6 * o} strokeLinecap="round" fill="none" opacity={o} />); })}
      <path d="M-84 -22C-50 -34 40 -38 86 -20" stroke="#fff" strokeOpacity={0.65} strokeWidth={7} strokeLinecap="round" fill="none" />
    </g>;
  };
  return (
    <Svg bg="#3a1030">
      <defs>{[['#ff8a86', '#d21f3f', '#8a0f2c'], ['#fff3a6', '#f5c02c', '#b8760e'], ['#ffc4c6', '#ef6f86', '#a82748']].map((c, i) => <Lg key={i} id={`o${i}`} c={c} />)}</defs>
      {bands}
      <circle cx={960} cy={540} r={470} fill="#1b0c1c" opacity={0.25} />
      {R(12).map((i) => <Oca key={i} i={i} n={12} rad={385} dir={1} s={0.98} />)}
      {R(6).map((i) => <Oca key={i} i={i + 1} n={6} rad={185} dir={-1} s={0.9} />)}
      <g transform={`translate(960 540) rotate(${wave(t, 1) * 12})`}>{R(3).map((i) => <g key={i} transform={`rotate(${i * 120})`}><path d="M0 0C-50 -20 -62 -70 -34 -92C-18 -102 -4 -92 0 -78C4 -92 18 -102 34 -92C62 -70 50 -20 0 0Z" fill="#3f9a55" stroke="#1d5a34" strokeWidth={4} /><path d="M0 -6V-74" stroke="#a6dd92" strokeWidth={4} /></g>)}</g>
    </Svg>
  );
};
