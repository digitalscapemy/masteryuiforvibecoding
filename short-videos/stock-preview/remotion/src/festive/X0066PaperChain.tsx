import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CL = ['#ef6f6c', '#6cc0a4', '#ffd07a', '#f5a3b5', '#7fb2de', '#fdf3e2'], P = 62;
const Chain: React.FC<{y: number; amp: number; n: number; off: number; s: number; t: number; w: number; cs: number}> = ({y, amp, n, off, s, t, w, cs}) => {
  const f = (x: number) => y + amp * (1 - ((mod(x / 640 + off) * 2 - 1) ** 2)) + 8 * wave(t, 1, x / 1920), tb = (() => { const o = [[-520, 0]]; let L = 0; const g = (x: number) => amp * (1 - ((mod(x / 640 + off) * 2 - 1) ** 2)); for (let x = -520; x < 2100; x += 5) { L += Math.hypot(5, g(x + 5) - g(x)); o.push([x + 5, L]); } return o; })(), xat = (L: number) => { let a = 0, b = tb.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (tb[m][1] <= L) a = m; else b = m; } return tb[a][0] + (5 * (L - tb[a][1])) / Math.max(1e-6, tb[b][1] - tb[a][1]); }, q = seq(n).map((i) => { const x = xat(i * P * s + mod(t) * P * s * 6), yy = f(x), a = (Math.atan2(f(x + 6) - yy, 6) * 180) / Math.PI; return {x, y: yy, a, i}; });
  const R = 40 * s;
  const half = (k: typeof q[0], top: boolean) => { const c = CL[mod(k.i + cs, 6)], flat = k.i % 2; return <g key={`${k.i}${top}`} transform={`translate(${k.x} ${k.y}) rotate(${k.a + 3 * wave(t, 2, mod(k.i, 6) / 6)})`}>{flat ? <path d={top ? `M${-R} 0A${R} ${R * 0.94} 0 0 1 ${R} 0` : `M${-R} 0A${R} ${R * 0.94} 0 0 0 ${R} 0`} stroke={top ? mix(c, '#3a2a4a', 0.1) : c} strokeWidth={w} fill="none" /> : <path d={top ? `M${-R} 0A${R} ${R * 0.46} 0 0 1 ${R} 0` : `M${-R} 0A${R} ${R * 0.46} 0 0 0 ${R} 0`} stroke={top ? mix(c, '#3a2a4a', 0.3) : mix(c, '#ffffff', 0.12)} strokeWidth={w * 1.25} fill="none" />}</g>; };
  return <g><g transform="translate(14 22)" opacity={0.13}>{q.map((k) => <ellipse key={k.i} cx={k.x} cy={k.y} rx={R} ry={k.i % 2 ? R * 0.9 : R * 0.5} fill="none" stroke="#4a2a3a" strokeWidth={w} />)}</g>{q.map((k) => half(k, true))}{q.map((k) => half(k, false))}</g>;
};
export const X0066PaperChain: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#cfe6e4">
      <defs><LG id="b" c={['#bfdedd', '#e6f1ea']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {rg(5, 30, (r, i) => { const s = 16 + r() * 22, x = r() * W, y = 540 + r() * 520; return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 60 + 12 * wave(t, 1, r())})`} opacity={0.55}>{i % 3 === 0 ? <path d={star(0, 0, s, s * 0.45)} fill="#fff" /> : i % 3 === 1 ? <circle r={s * 0.45} fill="#fff" /> : <path d={`M0 ${-s}L${s * 0.7} ${s * 0.5}H${-s * 0.7}Z`} fill="#fff" />}</g>; })}
      <Chain y={60} amp={250} n={66} off={0.25} s={0.8} t={t} w={11} cs={3} />
      <Chain y={120} amp={330} n={60} off={0.75} s={1.05} t={t} w={15} cs={0} />
      <path d="M0 1080V968L120 900L240 968L360 880L480 968L600 912L720 968L840 890L960 968L1080 904L1200 968L1320 880L1440 968L1560 910L1680 968L1800 890L1920 968V1080Z" fill="#7cc2ab" /><path d="M0 1080V1010L160 950L320 1010L480 960L640 1010L800 944L960 1010L1120 958L1280 1010L1440 946L1600 1010L1760 956L1920 1010V1080Z" fill="#fdf3e2" />
      {seq(8).map((i) => <g key={i} transform={`translate(${120 + i * 240} ${890 + (i % 2) * 6}) rotate(${10 * wave(t, 1, i * 0.13)})`}><path d={star(0, 0, 24, 10)} fill="#ffd07a" /></g>)}
    </Svg>
  );
};
