import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0383SweetPeaTrellis: React.FC = () => {
  const t = useT();
  const C = ['a', 'b', 'c', 'd'], V = [['#ffd6e4', '#f58ab4', '#e0588f'], ['#eaddff', '#b894ee', '#8a5fd0'], ['#fffaf6', '#fbdcd2', '#f2a896'], ['#ffe0f4', '#e48adb', '#b34fb4']];
  const Pea = ({x, y, s, a, c, ph}: {x: number; y: number; s: number; a: number; c: number; ph: number}) => { const f = 0.84 + 0.16 * wave(t, 3 + (c % 2), ph); return <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 5}) scale(${s})`}><path d="M0 16C-4 50 -10 70 -24 92" stroke="#7fb08a" strokeWidth={6} fill="none" strokeLinecap="round" /><g transform={`scale(${f} 1)`}><path d="M0 10C-44 20 -104 -8 -98 -62C-92 -104 -40 -116 0 -84C40 -116 92 -104 98 -62C104 -8 44 20 0 10Z" fill={`url(#${C[c]})`} /><path d="M0 4C-20 -14 -50 -40 -82 -56M0 4C-10 -26 -24 -58 -44 -88M0 4C10 -26 24 -58 44 -88M0 4C20 -14 50 -40 82 -56M0 4V-80" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} fill="none" /></g><g transform={`scale(${1.9 - f} 1)`}><path d="M0 24C-30 30 -56 8 -44 -24C-34 -48 -8 -40 0 -18C8 -40 34 -48 44 -24C56 8 30 30 0 24Z" fill={V[c][2]} opacity={0.72} /></g><path d="M0 26C-15 20 -17 -4 0 -20C17 -4 15 20 0 26Z" fill="#fff6ee" /><path d="M-15 20C-10 30 10 30 15 20L0 12Z" fill="#8fc09a" /></g>; };
  const vx = (v: number, u: number) => 130 + v * 245 + Math.sin(u * 9 + v * 2) * 34 + wave(t, 1, u * 0.3 + v * 0.17) * 9;
  const P = useMemo(() => { const r = mulberry32(83); return R(5).flatMap((v) => R(8).map((j) => [v, 0.06 + j * 0.122 + r() * 0.03, (j % 2 ? 1 : -1) * (46 + r() * 26), (j % 2 ? 1 : -1) * (14 + r() * 26), Math.floor(r() * 4), r(), 0.68 + r() * 0.34])); }, []);
  return (
    <Svg>
      <defs><Lg id="bg" c={['#e9f6ee', '#d6ecdf', '#f7e6ee']} />{V.map((v, i) => <Rg key={i} id={C[i]} c={v} y={0.15} r={0.95} />)}<Rg id="m" c={['#fff', '#fff']} o={[0.75, 0]} /><Rg id="gg" c={['#a5d3b4', '#a5d3b4']} o={[0.7, 0]} /><Rg id="gp" c={['#f6bcd2', '#f6bcd2']} o={[0.6, 0]} /></defs><rect width={W} height={H} fill="url(#bg)" />
      {R(22).map((i) => <circle key={i} cx={(i * 397) % 1980} cy={520 + (i * 131) % 560} r={130 + (i * 37) % 130} fill={i % 3 ? 'url(#gg)' : 'url(#gp)'} />)}{R(6).map((i) => <ellipse key={i} cx={-500 + fr(t + i / 6) * 2920} cy={360 + i * 130} rx={480} ry={130} fill="url(#m)" />)}
      <g stroke="#c9b48c" strokeWidth={4} opacity={0.9}>{R(6).map((i) => <path key={i} d={`M${20 + i * 236} 0V1080`} />)}{R(7).map((i) => <path key={i} d={`M0 ${80 + i * 165}C400 ${96 + i * 165} 800 ${64 + i * 165} 1200 ${80 + i * 165}`} fill="none" />)}</g>
      {R(5).map((v) => <path key={v} d={sm(R(16).map((j) => [vx(v, j / 15), 1120 - (j / 15) * 1200]))} stroke="#7fb08a" strokeWidth={11} fill="none" strokeLinecap="round" />)}
      {P.map(([v, u, o, a, , ph], i) => { const x = vx(v, u), y = 1120 - u * 1200, d = o > 0 ? -1 : 1; return <g key={i} transform={`translate(${x} ${y}) rotate(${d * 62 + wave(t, 1, ph) * 5})`}><path d={leaf(118, 27)} fill="#9fd0aa" /><path d={leaf(106, 23)} transform="rotate(44)" fill="#86bd96" /><path d="M0 -8V-100" stroke="#e4f5e4" strokeWidth={3} opacity={0.7} />{i % 2 ? <path d={sm(R(20).map((j) => { const q = j / 19; return [-20 - q * 60 + Math.cos(q * 15 + TAU * t) * 13 * (1 - q * 0.4), -40 - q * 50 + Math.sin(q * 15 + TAU * t) * 13 * (1 - q * 0.4)]; }))} stroke="#86bd96" strokeWidth={4} fill="none" strokeLinecap="round" /> : null}</g>; })}
      {P.map(([v, u, o, a, c, ph, s], i) => <Pea key={i} x={vx(v, u) + o * 1.15} y={1120 - u * 1200 - 74} s={s} a={a} c={c} ph={ph} />)}
      {R(16).map((i) => { const q = fr(t + i / 16); return <path key={i} d="M0 0C-16 -12 -16 -34 0 -46C16 -34 16 -12 0 0Z" transform={`translate(${1100 + q * 760 - (i * 71) % 260} ${120 + (i * 167) % 760 + Math.sin(q * 9 + i) * 50}) rotate(${q * 420 + i * 30})`} fill={V[i % 4][1]} opacity={0.75 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
