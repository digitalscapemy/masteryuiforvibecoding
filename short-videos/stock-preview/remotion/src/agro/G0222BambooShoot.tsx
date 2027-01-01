import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0222BambooShoot: React.FC = () => {
  const t = useT(), r = mulberry32(61);
  const Stem = ({x, w, o, c}: {x: number; w: number; o: number; c: string}) => <g opacity={o}>{R(8).map((i) => { const y = 1000 - i * 150 - (x % 70); return <g key={i}><path d={`M${x - w} ${y}C${x - w * 0.84} ${y - 60} ${x - w * 0.84} ${y - 90} ${x - w} ${y - 140}H${x + w}C${x + w * 0.84} ${y - 90} ${x + w * 0.84} ${y - 60} ${x + w} ${y}Z`} fill={c} /><path d={`M${x - w * 0.5} ${y - 8}V${y - 130}`} stroke="#fff" strokeOpacity={0.28} strokeWidth={w * 0.34} /><path d={`M${x - w * 1.15} ${y - 2}Q${x} ${y + 8} ${x + w * 1.15} ${y - 2}`} stroke="#1c2a22" strokeWidth={4} fill="none" /></g>; })}</g>;
  const Shoot = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const k = hold(t + ph, 0.02, 0.5, 0.64, 0.98), h = 130 + 330 * k; return <g transform={`translate(${x} ${y}) scale(${s})`}><clipPath id={`k${x}`}><rect x={-300} y={-900} width={600} height={912} /></clipPath><g clipPath={`url(#k${x})`}><g transform={`translate(0 ${460 - h})`}>
    <path d="M-104 40C-112 -130 -60 -330 0 -460C60 -330 112 -130 104 40Z" fill="url(#sh)" />
    {R(7).map((i) => { const Y = 20 - i * 66, w = 108 * Math.pow(1 - (i * 66) / 480, 0.72), m = i % 2 ? 1 : -1, op = k * (18 - i * 2); return <g key={i}><path d={`M${-w * m} ${Y}C${-w * 0.9 * m} ${Y - 70} ${w * 0.1 * m} ${Y - 130} ${w * 0.5 * m} ${Y - 150}C${w * 1.0 * m} ${Y - 90} ${w * 1.05 * m} ${Y - 30} ${w * m} ${Y}Z`} fill={i % 2 ? '#6b5a3c' : '#54482f'} stroke="#1c1a12" strokeWidth={4} /><path d={leaf(54, 12)} transform={`translate(${w * 0.5 * m} ${Y - 146}) rotate(${m * (24 + op * 2)})`} fill="#4b7a4c" />{[0.2, 0.45, 0.7].map((q) => <path key={q} d={`M${lerp(-w, w, q) * m} ${Y - 10}Q${lerp(-w * 0.6, w * 0.8, q) * m} ${Y - 70} ${w * 0.45 * m} ${Y - 126}`} stroke="#1c1a12" strokeOpacity={0.35} strokeWidth={2.5} fill="none" />)}</g>; })}
  </g></g><path d="M-170 14C-120 -20 -60 -6 0 -4S120 -24 176 14C100 34 -100 34 -170 14Z" fill="#2b3a2b" /></g>; };
  return (
    <Svg bg="#eef0e4">
      <defs><Lg id="b" c={['#dfe7da', '#f5f4ea', '#d5dfd0']} /><Lg id="sh" c={['#8aa35e', '#7a683f', '#3e3522']} /><Rg id="m" c={['#f7f7ee', '#f7f7ee']} o={[0.95, 0]} /></defs><rect width={W} height={H} fill="url(#b)" />
      {[120, 250, 430, 560, 800, 1010, 1240].map((x, i) => <Stem key={x} x={x} w={12 + (i % 3) * 4} o={0.17} c="#4f7a5c" />)}
      {R(7).map((i) => { const X = fr(i / 7 + t) * 2700 - 400; return <ellipse key={i} cx={X} cy={420 + (i % 3) * 120} rx={430} ry={110} fill="url(#m)" opacity={Math.sin(fr(i / 7 + t) * Math.PI)} />; })}
      {[50, 330, 700, 1090].map((x, i) => <Stem key={x} x={x} w={22 + (i % 2) * 6} o={0.42} c="#4b7356" />)}
      {R(5).map((i) => { const q = fr(i / 5 - t); return <ellipse key={i} cx={q * 2700 - 400} cy={690 + (i % 2) * 90} rx={480} ry={110} fill="url(#m)" opacity={Math.sin(q * Math.PI)} />; })}
      {[[60, 250, 30], [350, 190, -40], [700, 120, 30], [1090, 260, -30], [330, 420, 50], [1100, 90, 40]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.17) * 6})`}>{R(5).map((j) => <path key={j} d={leaf(150 - j * 12, 15)} transform={`translate(0 ${-j * 20}) rotate(${(j % 2 ? 1 : -1) * (58 + j * 6)})`} fill="#22352a" opacity={0.55 + (j % 3) * 0.15} />)}</g>)}
      <path d="M0 950C300 900 620 940 900 930S1500 980 1920 960V1080H0Z" fill="#8c9c80" /><path d="M0 1000C400 950 900 1000 1920 1000V1080H0Z" fill="#5d6f58" />
      <Shoot x={330} y={960} s={0.72} ph={0.45} /><Shoot x={940} y={975} s={0.62} ph={0.7} /><Shoot x={620} y={1010} s={1.1} ph={0.5} />
      {R(40).map((i) => <path key={i} d={leaf(50 + r() * 40, 8)} transform={`translate(${r() * W} ${985 + r() * 80}) rotate(${60 + r() * 70})`} fill={i % 2 ? '#3a4a38' : '#a08a5a'} opacity={0.7} />)}
      {R(8).map((i) => { const q = fr(t + i / 8); return <path key={i} d={leaf(54, 8)} transform={`translate(${200 + i * 170 + Math.sin(q * 9 + i) * 60} ${q * 1100 - 60}) rotate(${q * 360 + i * 40})`} fill="#47684c" opacity={Math.sin(q * Math.PI) * 0.8} />; })}
    </Svg>
  );
};
