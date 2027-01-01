import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const pol = (r: number, a: number): [number, number] => [r * Math.cos(a), r * Math.sin(a)];
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0213WatermelonRadish: React.FC = () => {
  const t = useT(), r = mulberry32(90);
  const S = ({x, y, R0, dir, sd}: {x: number; y: number; R0: number; dir: number; sd: number}) => { const q = mulberry32(sd); return (
    <g transform={`translate(${x} ${y})`}><ellipse cx={14} cy={22} rx={R0 * 1.02} ry={R0 * 1.0} fill="#8fb0a0" opacity={0.2} />
      <g transform={`rotate(${dir * t * 60 + sd * 13}) scale(${R0 / 200})`}>

        <path d={sm(R(36).map((i) => pol(200 + (i % 2) * 3, (i / 36) * TAU)), true)} fill="url(#rim)" /><circle r={184} fill="#fdfdf3" /><circle r={176} fill="url(#core)" />
        {R(9).map((i) => <g key={i}>{R(6).map((s) => { const a = (i / 9) * 60, L = 96 + 54 * Math.abs(Math.sin(i * 2.1 + 1)), w = i % 8 ? 6 + 7 * Math.abs(Math.cos(i * 1.3)) : 3; return <path key={s} d={`M${-w * 0.3} -14C${-w} ${-L * 0.6} ${-w * 0.5} ${-L} 0 ${-L - 12}C${w * 0.5} ${-L} ${w} ${-L * 0.6} ${w * 0.3} -14Z`} transform={`rotate(${a + s * 60})`} fill={['#d81e6e', '#ef5a97', '#c20f5c'][i % 3]} opacity={0.55} />; })}</g>)}
        {R(6).map((s) => <g key={s} transform={`rotate(${s * 60})`}>{R(5).map((i) => <path key={i} d={`M0 -${150 + i * 2}V-181`} transform={`rotate(${i * 12 + 5})`} stroke="#a9cf7c" strokeWidth={3} opacity={0.6} />)}</g>)}
        <circle r={30} fill="#ffe3ee" opacity={0.8} /><circle r={13} fill="#e8447f" opacity={0.6} />
      </g>
      {R(10).map((i) => { const [a, b] = pol(R0 * Math.sqrt(q()) * 0.8, q() * TAU); return <path key={i} d={blob(16 + q() * 40, 12 + q() * 30, i + sd, 0.25, 8)} transform={`translate(${a} ${b})`} fill="#fff" opacity={0.14} />; })}
      <path d={`M${-R0 * 0.62} ${-R0 * 0.5}A${R0 * 0.8} ${R0 * 0.8} 0 0 1 ${-R0 * 0.1} ${-R0 * 0.79}`} stroke="#fff" strokeWidth={R0 * 0.06} strokeLinecap="round" strokeOpacity={0.55} fill="none" /></g>); };
  return (
    <Svg bg="#fdfcf7">
      <defs><Rg id="rim" c={[['#e6f3c4', 0.88], ['#9cc86a', 0.95], ['#5f9a45', 1]]} r={0.5} /><Rg id="core" c={['#f7a6c6', ['#ec4d8d', 0.35], ['#f38ab2', 0.66], ['#fbdde6', 0.84], ['#fdfdf3', 1]]} /></defs>
      {R(24).map((i) => <path key={i} d={blob(120 + r() * 260, 90 + r() * 180, i + 50, 0.22, 11)} transform={`translate(${r() * 1300} ${r() * H})`} fill={['#f9c9da', '#cfe6b2', '#f6e3b4'][i % 3]} opacity={0.14} />)}
      <S x={430} y={420} R0={330} dir={1} sd={1} /><S x={920} y={720} R0={250} dir={-1} sd={2} /><S x={900} y={240} R0={165} dir={-2} sd={3} /><S x={250} y={920} R0={175} dir={-2} sd={4} /><S x={1210} y={430} R0={100} dir={3} sd={5} /><S x={1260} y={900} R0={120} dir={2} sd={6} />
      {R(34).map((i) => <circle key={i} cx={r() * 1400} cy={r() * H} r={2 + r() * 8} fill={i % 3 ? '#ec4d8d' : '#7fb256'} opacity={0.3 + r() * 0.3} />)}
    </Svg>
  );
};
