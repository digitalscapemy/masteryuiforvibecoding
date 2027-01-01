import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1300;
export const X0119SnowmanBuild: React.FC = () => {
  const t = useT();

  const t0 = Math.floor(t * 100 + 1e-6) / 100, u = mod(t0 + 0.72), jt = (k: number) => Math.sin(Math.floor(t0 * 100) * 2.7 + k) * 1.3;
  const out = ss(0.86, 0.97, u), roll = (s: number, d: number) => cl((u - s) / d), E = (x: number) => 1 - (1 - x) ** 2, bn = (s: number) => { const q = (u - s) / 0.07; return q <= 0 ? 0 : q >= 1 ? 1 : 1 + 0.3 * Math.sin(q * Math.PI) - (1 - q) * 0.4 * (1 - q); };
  const B = [{r: 170, y: 800, s: 0.02, d: 0.16}, {r: 124, y: 560, s: 0.17, d: 0.15}, {r: 92, y: 384, s: 0.31, d: 0.14}];
  const sh = out * out;
  const ball = (i: number) => { const b = B[i], k = E(roll(b.s, b.d)), gr = 0.25 + 0.75 * k, from = i === 1 ? 2150 : -260, gy = 970 - b.r * gr; if (roll(b.s, b.d) <= 0) return null; const h = i === 0 ? 0 : ss(0.72, 1, k), x = from + (CX - from) * (i === 0 ? k : Math.min(1, k * 1.28 > 1 ? 1 : k * 1.28)), y = i === 0 ? gy : gy + (b.y - gy) * h - Math.sin(h * Math.PI) * 60; return <g key={i} transform={`translate(${x + jt(i) - (i - 1) * 300 * sh * (i ? 1 : 0) * 1} ${y + sh * (970 - b.y) * 0.9}) scale(${1 + sh * 0.3} ${1 - sh * 0.92})`} opacity={1 - ss(0.6, 1, out)}><circle r={b.r * gr} fill="url(#sn)" />{rg(i + 3, 12, (r, q) => { const a = r() * TAU + ((x - CX) / (b.r * gr)), d = r() * b.r * gr * 0.8; return <ellipse key={q} cx={Math.cos(a) * d} cy={Math.sin(a) * d} rx={10 + r() * 15} ry={6 + r() * 8} fill={q % 2 ? '#fff' : '#b9cfe4'} opacity={0.5} />; })}</g>; };
  const P = (x: number, y: number, s: number, e: React.ReactNode, key: number) => { const k = bn(s); return k > 0 && <g key={key} transform={`translate(${CX + x + jt(key + 5)} ${y + sh * 480 + jt(key + 9)}) scale(${k}) rotate(${sh * 60 * (key % 2 ? 1 : -1)})`} opacity={1 - ss(0.5, 0.95, out)}>{e}</g>; };
  const wv = u > 0.64 && u < 0.86 ? 16 * Math.sin((u - 0.64) * TAU * 14) : 0, tl = u > 0.64 && u < 0.86 ? 3 * Math.sin((u - 0.64) * TAU * 7) : 0;
  return (
    <Svg bg="#a9d4ee">
      <defs><LG id="s" c={['#7fbfe6', '#c3e3f3']} /><RG id="sn" c={['#ffffff', '#eef5fb .55', '#a9c3dc']} x={0.37} y={0.3} r={0.82} /><LG id="gr" c={['#ffffff', '#cfe1f0']} /><LG id="ha" h c={['#1f2430', '#4a5266 .4', '#191c26']} /><LG id="sc" c={['#ef5a4c', '#b92c2e']} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{[[300, 200, 1], [760, 130, 0.8], [1720, 210, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * Math.sin(TAU * t0 + i)} ${y}) scale(${s})`} fill="#fff"><circle r={46} /><circle cx={58} cy={10} r={36} /><circle cx={-58} cy={12} r={34} /><rect x={-90} y={10} width={184} height={36} rx={18} /></g>)}
      <path d="M0 720C300 640 620 680 900 740C1300 680 1600 660 1920 720V1080H0Z" fill="#dcebf6" />{[[120, 790, 1], [330, 760, 0.7], [620, 780, 0.85], [1740, 780, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${jt(i) * 0.6})`}><rect x={-14} y={-20} width={28} height={40} rx={8} fill="#8a5c40" />{[[0, 86], [-62, 68], [-116, 48]].map(([dy, w], k) => <g key={k}><path d={`M0 ${dy - 120}Q${w * 0.3} ${dy - 60} ${w} ${dy - 20}Q${w * 1.02} ${dy} ${w * 0.8} ${dy}H${-w * 0.8}Q${-w * 1.02} ${dy} ${-w} ${dy - 20}Q${-w * 0.3} ${dy - 60} 0 ${dy - 120}Z`} fill={['#3f8f72', '#4fa384', '#63b797'][k]} /><path d={`M0 ${dy - 120}Q${w * 0.26} ${dy - 66} ${w * 0.6} ${dy - 46}Q${w * 0.2} ${dy - 60} 0 ${dy - 52}Q${-w * 0.3} ${dy - 62} ${-w * 0.6} ${dy - 46}Q${-w * 0.26} ${dy - 66} 0 ${dy - 120}Z`} fill="#fff" /></g>)}</g>)}
      <path d="M0 920C500 890 1200 910 1920 896V1080H0Z" fill="url(#gr)" /><ellipse cx={CX + 20} cy={974} rx={230 * cl(u / 0.18) * (1 - out)} ry={26} fill="#8fb0cf" opacity={0.6} />
      {P(-120, 560, 0.47, <g transform={`rotate(${wv - 10})`}><path d="M0 0L-130 -96M-86 -64L-104 -120M-100 -74L-160 -72" stroke="#6b4630" strokeWidth={15} strokeLinecap="round" fill="none" /></g>, 1)}{P(120, 560, 0.5, <path d="M0 0L134 -60M90 -40L120 -96M104 -46L164 -30" stroke="#6b4630" strokeWidth={15} strokeLinecap="round" fill="none" />, 2)}
      {ball(0)}{ball(1)}{[[-4, 510], [2, 560], [0, 612]].map(([x, y], i) => P(x, y, 0.53 + i * 0.02, <g><circle r={15} fill="#2b2f3c" /><circle cx={-4} cy={-5} r={4} fill="#8a92a8" /></g>, 10 + i))}
      <g transform={`rotate(${tl} ${CX} 470)`}>{ball(2)}
        {P(0, 462, 0.45, <><path d="M-98 -18Q0 26 98 -18L104 16Q0 62 -104 16Z" fill="url(#sc)" /><path d={`M40 20L${70 + wv * 0.4} 130L${26 + wv * 0.4} 138L12 26Z`} fill="#c9373a" /><path d={`M${66 + wv * 0.4} 108L${24 + wv * 0.4} 114`} stroke="#ffe3c0" strokeWidth={9} /><path d="M-60 8L-54 40M-10 20L-8 50M40 14L44 40" stroke="#ffe3c0" strokeWidth={9} /></>, 3)}
        {P(-32, 366, 0.57, <><circle r={12} fill="#232733" /><circle cx={-3} cy={-4} r={3.5} fill="#fff" /></>, 4)}{P(32, 366, 0.585, <><circle r={12} fill="#232733" /><circle cx={-3} cy={-4} r={3.5} fill="#fff" /></>, 5)}{P(0, 396, 0.605, <path d="M-4 -15Q-96 -2 -112 10Q-60 20 -2 15Q14 0 -4 -15Z" fill="#f28a35" />, 6)}{P(4, 424, 0.62, <>{seq(6).map((i) => <circle key={i} cx={(i - 2.5) * 17} cy={Math.abs(i - 2.5) * -6 + 8} r={5.5} fill="#232733" />)}</>, 7)}
        {P(0, 312, 0.51, <g transform="rotate(-7)"><ellipse cy={4} rx={104} ry={20} fill="#1c2029" /><path d="M-66 0V-112Q0 -130 66 -112V0Q0 18 -66 0Z" fill="url(#ha)" /><path d="M-66 -28Q0 -12 66 -28V0Q0 18 -66 0Z" fill="#d8413f" /><ellipse cy={-113} rx={66} ry={13} fill="#4a5266" /></g>, 8)}</g>
      {rg(8, 70, (r, i) => { const p = mod(r() + t0 * (1 + (i % 2))); return <circle key={i} cx={r() * W + 24 * Math.sin(TAU * (t0 + r()))} cy={p * 1130 - 25} r={5 + r() * 8} fill="#fff" opacity={0.95} />; })}
    </Svg>
  );
};
