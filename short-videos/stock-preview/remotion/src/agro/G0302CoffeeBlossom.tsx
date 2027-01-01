import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0302CoffeeBlossom: React.FC = () => {
  const t = useT();
  const Br = ({x, y, a, s, n, ph, o}: {x: number; y: number; a: number; s: number; n: number; ph: number; o: number}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 1.2}) scale(${s})`} opacity={o}><path d={`M0 0C${n * 36} -26 ${n * 80} 20 ${n * 124} -10`} stroke="#4a3f36" strokeWidth={13} strokeLinecap="round" fill="none" />
    {R(n).map((i) => { const X = 60 + i * 120, Y = Math.sin(i * 1.3) * 8 - 4, k = hold(t - i * 0.05 + ph, 0.04, 0.24, 0.66, 0.9); return <g key={i} transform={`translate(${X} ${Y})`}>{[-1, 1].map((m) => <g key={m} transform={`scale(1 ${m}) rotate(${-16 + wave(t, 1, i * 0.1) * 3})`}><path d="M0 0C30 -50 26 -150 -14 -230C-64 -160 -56 -60 0 0Z" transform="translate(50 -10) rotate(24)" fill="#3f6b58" stroke="#1f3a30" strokeWidth={4} /><path d="M50 -10C60 -70 76 -130 126 -210" transform="translate(-6 0)" stroke="#a9c9ae" strokeWidth={4} fill="none" /></g>)}
      {R(9).map((j) => { const q = (j / 9) * TAU + i, rr = 20 + (j % 3) * 21, fx = Math.cos(q) * rr * 1.5, fy = Math.sin(q) * rr, kk = Math.max(0, Math.min(1, k * 1.5 - (j % 4) * 0.16)); return <g key={j} transform={`translate(${fx} ${fy}) rotate(${j * 50})`}>{kk < 0.15 ? <path d="M0 14C-9 0 -7 -22 0 -32C7 -22 9 0 0 14Z" fill="#fffef6" stroke="#8fa898" strokeWidth={2.5} /> : <g transform={`scale(${0.5 + kk * 0.6})`}>{R(5).map((m) => <path key={m} d={`M0 0C${-12 * kk - 3} -16 ${-10 * kk - 3} -44 0 -56C${10 * kk + 3} -44 ${12 * kk + 3} -16 0 0Z`} transform={`rotate(${(m * 72 - 144) * (0.3 + 0.7 * kk) + 144})`} fill="#fffef6" stroke="#8fa898" strokeWidth={2.4} />)}{R(5).map((m) => <path key={m} d="M0 0L0 -25" transform={`rotate(${m * 72 + 36})`} stroke="#c9a85c" strokeWidth={3.5} strokeLinecap="round" opacity={kk} />)}<circle r={5} fill="#e9d48a" /></g>}</g>; })}</g>; })}</g>;
  return (
    <Svg bg="#bccfbf">
      <defs><Lg id="b" c={['#dbe6d8', '#bccfbf', '#94b0a0']} /><Rg id="m" c={['#f3f7ef', '#f3f7ef']} o={[0.8, 0]} /></defs><rect width={W} height={H} fill="url(#b)" />
      {[[120, 700, 360], [760, 640, 420], [1400, 680, 380]].map(([x, y, w], i) => <path key={i} d={`M${x - w} 1080C${x - w * 0.5} ${y} ${x - 60} ${y - 120} ${x} ${y - 130}S${x + w * 0.6} ${y} ${x + w} 1080Z`} fill="#8fad9b" opacity={0.55} />)}
      {R(5).map((i) => { const q = fr(i / 5 + t); return <ellipse key={i} cx={q * 2900 - 500} cy={600 + (i % 3) * 130} rx={520} ry={90} fill="url(#m)" opacity={Math.sin(q * Math.PI)} />; })}
      <g transform="translate(1920 0) scale(-1 1)"><Br x={-40} y={170} a={10} s={0.72} n={8} ph={0.5} o={0.5} /><Br x={-60} y={930} a={-16} s={0.8} n={8} ph={0.2} o={0.55} /><Br x={-60} y={420} a={9} s={1.16} n={8} ph={0.1} o={1} /></g>
      {R(26).map((i) => { const q = fr(t * 3 + i * 0.173); return <path key={i} d="M0 0L-7 34" transform={`translate(${(i * 149) % 1940 - q * 100} ${-60 + q * 1200})`} stroke="#f6faf3" strokeWidth={3.5} strokeLinecap="round" opacity={0.55} />; })}
    </Svg>
  );
};
