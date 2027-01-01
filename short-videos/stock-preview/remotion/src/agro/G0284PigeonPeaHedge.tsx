import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0284PigeonPeaHedge: React.FC = () => {
  const t = useT();
  const L = useMemo(() => { const r = mulberry32(55); return R(7).map((b) => ({x: 200 + b * 254, s: 0.9 + r() * 0.24, st: R(9).map((i) => ({a: (i - 4) * 9 + (r() - 0.5) * 5, l: 300 + r() * 110, k: r()}))})); }, []);
  const q = fr(t), bx = 1700 - q * 1500, by = 330 + Math.sin(q * TAU * 2) * 50, fl = wave(t, 16), vis = Math.min(1, q * 9, (1 - q) * 9);
  return (
    <Svg bg="#c8702c">
      <defs><Lg id="s" c={['#f6d58a', '#f9e7bd', '#f3c9a0']} /><clipPath id="c"><rect x={96} y={96} width={1728} height={888} /></clipPath></defs>
      <rect x={20} y={20} width={1880} height={1040} fill="#f3e2b8" /><rect x={34} y={34} width={1852} height={1012} fill="#1f5a4a" /><rect x={88} y={88} width={1744} height={904} fill="#d9a53a" />
      {R(34).map((i) => [61, 1019].map((y) => <g key={`${i}${y}`} transform={`translate(${62 + i * 54.4} ${y}) rotate(${wave(t, 1, i * 0.1) * 12})`}><path d="M0 -17C10 -6 10 6 0 17C-10 6 -10 -6 0 -17Z" fill={i % 2 ? '#e87a8c' : '#f3c34a'} /><circle r={4} fill="#fff3d0" /></g>))}{R(16).map((i) => [61, 1859].map((x) => <g key={`${i}${x}`} transform={`translate(${x} ${118 + i * 56.3})`}><path d="M0 -17C10 -6 10 6 0 17C-10 6 -10 -6 0 -17Z" fill={i % 2 ? '#e87a8c' : '#f3c34a'} /><circle r={4} fill="#fff3d0" /></g>))}
      <g clipPath="url(#c)"><rect x={96} y={96} width={1728} height={888} fill="url(#s)" />
        {[['#e9b3a0', 520, 60], ['#d99a92', 580, 44]].map(([c, y, a], i) => <path key={i} d={`M90 ${y}C300 ${+y - +a * 2} 500 ${+y + 20} 760 ${+y - +a}S1300 ${+y - +a * 2} 1830 ${+y}V990H90Z`} fill={c as string} />)}
        {R(5).map((i) => { const u = fr(i / 5 + t); return <g key={i} transform={`translate(${u * 2100 - 90} ${170 + (i * 67) % 150})`} opacity={0.9}><path d="M-80 10C-90 -14 -60 -24 -44 -14C-36 -40 0 -40 10 -18C34 -34 66 -18 58 4C80 8 74 24 56 22H-60C-78 24 -88 20 -80 10Z" fill="#fffaf0" stroke="#b98a5a" strokeWidth={2.5} /><path d="M-50 6q12 -14 26 -4M0 2q14 -12 26 0" stroke="#b98a5a" strokeWidth={2.5} fill="none" /></g>; })}
        <path d="M90 760C600 740 1200 776 1830 750V990H90Z" fill="#7fa65a" /><path d="M90 830C700 810 1300 850 1830 820V990H90Z" fill="#b5793c" />{R(60).map((i) => <path key={i} d={`M${100 + (i * 127) % 1700} ${850 + (i * 41) % 130}q16 -7 32 0`} stroke="#8a5226" strokeWidth={3} fill="none" />)}
        {L.map((b, n) => <g key={n} transform={`translate(${b.x} 850) scale(${b.s})`}><ellipse rx={150} ry={17} fill="#6b3c1a" opacity={0.4} />{b.st.map((s, i) => { const a = s.a + wave(t, 1, -b.x / 1900 + i * 0.03) * 5.5; return <g key={i} transform={`rotate(${a})`}><path d={`M0 0Q6 ${-s.l / 2} 0 ${-s.l}`} stroke="#4f5f2c" strokeWidth={7} fill="none" />{R(8).map((j) => { const y = -s.l * (0.25 + j * 0.095), m = j % 2 ? 1 : -1; return <g key={j} transform={`translate(0 ${y}) rotate(${m * 58})`}>{[-26, 0, 26].map((z) => <path key={z} d={leaf(64, 12)} transform={`rotate(${z})`} fill={(i + j) % 3 ? '#2f7a4c' : '#56a05c'} stroke="#1c4a34" strokeWidth={1.6} />)}</g>; })}
          {s.k > 0.35 ? R(3).map((j) => <g key={j} transform={`translate(0 ${-s.l * (0.62 + j * 0.13)}) rotate(${(j % 2 ? -1 : 1) * 70 - a + wave(t, 3, i * 0.2 + j * 0.3) * 9})`}><path d="M0 0V-20" stroke="#4f5f2c" strokeWidth={4} /><path d="M0 -18C-12 -34 -11 -78 0 -96C11 -78 12 -34 0 -18Z" fill="#9cb84e" stroke="#5f3a24" strokeWidth={2.6} />{[-36, -54, -72].map((y) => <ellipse key={y} cy={y} rx={6} ry={7} fill="#c9dc7c" stroke="#7a5a2c" strokeWidth={1.4} />)}</g>) : null}
          <g transform={`translate(0 ${-s.l})`}>{R(5).map((j) => <g key={j} transform={`translate(${Math.cos(j * 1.3) * 17} ${-j * 11}) rotate(${(j - 2) * 24})`}><path d="M0 0C-20 -4 -22 -26 0 -32C22 -26 20 -4 0 0Z" fill="#ffd23a" stroke="#a5421c" strokeWidth={2} /><path d="M0 -8C-9 -14 -8 -26 0 -32C8 -26 9 -14 0 -8Z" fill="#d8432a" /></g>)}</g></g>; })}</g>)}
        <g transform={`translate(${bx} ${by})`} opacity={vis}><path d="M60 6L150 -12L146 14L66 22Z" fill="#6f7f9a" stroke="#3a4458" strokeWidth={3} /><path d="M-70 -8C-50 -34 20 -30 70 4C40 40 -40 40 -70 -8Z" fill="#a9b6cc" stroke="#3a4458" strokeWidth={3} /><circle cx={-74} cy={-20} r={23} fill="#7f9ab0" stroke="#3a4458" strokeWidth={3} /><path d="M-96 -20L-116 -12L-96 -8Z" fill="#e8a04a" stroke="#3a4458" strokeWidth={2} /><circle cx={-80} cy={-25} r={4.5} fill="#d8432a" /><path d="M-58 -4q10 14 28 12" stroke="#8a5f9c" strokeWidth={8} fill="none" opacity={0.7} /><path d={`M-20 -14C-10 ${-60 * fl - 20} 30 ${-130 * fl - 20} 80 ${-120 * fl - 14}C66 ${-60 * fl - 8} 50 ${-20 * fl} 34 2Z`} fill="#8d9cb6" stroke="#3a4458" strokeWidth={3} /><path d={`M10 ${-40 * fl - 8}L56 ${-92 * fl - 12}M20 ${-24 * fl - 4}L62 ${-66 * fl - 8}`} stroke="#3a4458" strokeWidth={3} /></g>
      </g><rect x={96} y={96} width={1728} height={888} fill="none" stroke="#7a2f22" strokeWidth={4} />
    </Svg>
  );
};
