import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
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

export const G0294GrassPeaField: React.FC = () => {
  const t = useT();
  const cr = useMemo(() => { const r = mulberry32(29), P: number[][] = []; for (let j = 0; j < 9; j++) for (let i = 0; i < 17; i++) P.push([i * 124 - 30 + (j % 2) * 62 + (r() - 0.5) * 70, 590 + j * 62 + j * j * 1.5 + (r() - 0.5) * 30]); return P; }, []);
  const grain = useMemo(() => { const r = mulberry32(5); return R(900).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.8 + r() * 2} fill={i % 2 ? '#fff' : '#061a3c'} opacity={0.14} />); }, []);
  const Pl = ({x, y, s, ph, o}: {x: number; y: number; s: number; ph: number; o: number}) => { const op = 0.5 + 0.5 * wave(t, 1, ph); return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke="#f2f8ff" fill="none" strokeLinecap="round">{R(5).map((i) => { const a = (i - 2) * 15 + wave(t, 1, ph + i * 0.08) * 4, l = 380 - Math.abs(i - 2) * 46; return <g key={i} transform={`rotate(${a})`}><path d={`M0 0C12 ${-l * 0.35} -12 ${-l * 0.7} 0 ${-l}`} strokeWidth={5} />{R(5).map((j) => { const Y = -l * (0.2 + j * 0.15), m = j % 2 ? 1 : -1; return <g key={j} transform={`translate(0 ${Y}) rotate(${m * 52})`}><path d={leaf(120, 7)} fill="#dcebff" fillOpacity={0.85} strokeWidth={1} /><path d={leaf(104, 6)} transform="rotate(20)" fill="#dcebff" fillOpacity={0.6} strokeWidth={1} /><path d={sm(R(14).map((q) => { const u = q / 13; return [Math.sin(u * 11 + wave(t, 1, ph)) * 11 * u, -118 - u * 52 + Math.cos(u * 11) * 9 * u]; }))} strokeWidth={2.4} /></g>; })}
      <g transform={`translate(0 ${-l}) rotate(${-a * 0.6})`}><path d={`M0 0C${-46 - op * 30} -6 ${-58 - op * 26} ${-60 - op * 12} -8 -76C0 -66 0 -66 8 -76C${58 + op * 26} ${-60 - op * 12} ${46 + op * 30} -6 0 0Z`} fill="#f2f8ff" fillOpacity={0.9} strokeWidth={2} /><path d={`M0 -4C${-24 - op * 6} -12 ${-26} -42 0 -48C26 -42 ${24 + op * 6} -12 0 -4Z`} fill="#8fb8e8" stroke="#1c4a8c" strokeWidth={2} /><path d={`M0 -12V-44M-14 -14C-26 -30 -34 -44 -40 ${-54 - op * 8}M14 -14C26 -30 34 -44 40 ${-54 - op * 8}`} stroke="#5c8fd0" strokeWidth={2} /></g></g>; })}</g>; };
  return (
    <Svg bg="#143d7c">
      <defs><Lg id="b" c={['#1c56a0', '#14458a', '#0c2f66']} /><Rg id="v" c={['#061a3c', '#061a3c']} o={[0, 0.5]} r={0.75} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(14).map((i) => <path key={i} d={`M${-20} ${40 + i * 84}C500 ${20 + i * 84 + wave(t, 1, i * 0.1) * 14} 1300 ${80 + i * 84} 1940 ${30 + i * 84}`} stroke="#3f7cc4" strokeOpacity={0.15} strokeWidth={46} fill="none" />)}
      <path d={`M0 600C500 570 1300 590 1920 564V1080H0Z`} fill="#0b2b5e" opacity={0.6} />
      {cr.map(([x, y], i) => { const a = cr[i + 1], b = cr[i + 17], c = cr[i + 16], w = 3 + 5 * (0.5 + 0.5 * wave(t, 1, x / 1920 * 0.6)); return <g key={i} stroke="#cfe3fb" strokeLinejoin="round" strokeLinecap="round" opacity={0.62}>{a && (i + 1) % 17 ? <path d={`M${x} ${y}L${(x + a[0]) / 2 + ((i * 7) % 13) - 6} ${(y + a[1]) / 2 + ((i * 5) % 11) - 5}L${a[0]} ${a[1]}`} strokeWidth={w * 0.6} fill="none" /> : null}{b ? <path d={`M${x} ${y}L${(x + b[0]) / 2 + ((i * 11) % 15) - 7} ${(y + b[1]) / 2}L${b[0]} ${b[1]}`} strokeWidth={w * 0.7} fill="none" /> : null}{c && i % 3 === 0 ? <path d={`M${x} ${y}L${c[0]} ${c[1]}`} strokeWidth={w * 0.34} fill="none" /> : null}</g>; })}
      <Pl x={130} y={820} s={0.7} ph={0.2} o={0.5} /><Pl x={620} y={790} s={0.62} ph={0.5} o={0.5} /><Pl x={1120} y={800} s={0.7} ph={0.8} o={0.5} /><Pl x={1640} y={780} s={0.66} ph={0.1} o={0.5} />
      <Pl x={360} y={1010} s={1.12} ph={0} o={1} /><Pl x={930} y={1050} s={1.25} ph={0.35} o={1} /><Pl x={1480} y={1020} s={1.15} ph={0.65} o={1} />
      {grain}<rect width={W} height={H} fill="url(#v)" />
      <path d={`M0 0H1920V1080H0ZM${26} ${24}C600 34 1300 14 ${1890} ${28}C1900 400 1884 800 ${1894} ${1050}C1300 1060 700 1040 ${30} ${1054}C20 700 36 300 26 24Z`} fillRule="evenodd" fill="#f6f4ea" />
    </Svg>
  );
};
