import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 600;
type Ln = {d: string; c: string; w: number};
const zig = (y0: number, y1: number, w0: number, w1: number, n: number) => poly(seq(n * 2 + 1).map((i) => { const u = i / (n * 2), w = w0 + (w1 - w0) * u; return [CX + (i % 2 ? 1 : -1) * w * (0.93 + 0.09 * Math.sin(i * 3.1)), y0 + (y1 - y0) * u]; }), false);
const L: Ln[] = [
  {d: `M${CX} 196C${CX - 50} 290 ${CX - 110} 350 ${CX - 176} 396C${CX - 130} 420 ${CX - 110} 404 ${CX - 92} 396C${CX - 130} 480 ${CX - 190} 540 ${CX - 262} 590C${CX - 210} 620 ${CX - 170} 606 ${CX - 140} 590C${CX - 190} 690 ${CX - 260} 760 ${CX - 346} 820C${CX - 240} 866 ${CX - 130} 850 ${CX - 50} 852`, c: '#eafff0', w: 9},
  {d: `M${CX} 196C${CX + 50} 290 ${CX + 110} 350 ${CX + 176} 396C${CX + 130} 420 ${CX + 110} 404 ${CX + 92} 396C${CX + 130} 480 ${CX + 190} 540 ${CX + 262} 590C${CX + 210} 620 ${CX + 170} 606 ${CX + 140} 590C${CX + 190} 690 ${CX + 260} 760 ${CX + 346} 820C${CX + 240} 866 ${CX + 130} 850 ${CX + 50} 852`, c: '#eafff0', w: 9},
  {d: `M${CX - 50} 852V930H${CX + 50}V852`, c: '#f2cfa0', w: 9}, {d: `M${CX - 90} 930L${CX - 66} 1000H${CX + 66}L${CX + 90} 930Z`, c: '#ff9a8c', w: 9},
  {d: zig(290, 380, 30, 110, 3), c: '#8fd6a4', w: 7}, {d: zig(440, 580, 80, 190, 4), c: '#8fd6a4', w: 7}, {d: zig(640, 815, 110, 270, 5), c: '#8fd6a4', w: 7},
  {d: `M${CX - 120} 404C${CX - 30} 470 ${CX + 60} 450 ${CX + 128} 412`, c: '#ffe08a', w: 8}, {d: `M${CX - 196} 604C${CX - 50} 690 ${CX + 90} 670 ${CX + 200} 606`, c: '#ffe08a', w: 8}, {d: `M${CX - 300} 838C${CX - 100} 760 ${CX + 130} 770 ${CX + 300} 836`, c: '#ffe08a', w: 8},
  {d: star(CX, 150, 62, 25), c: '#ffe78f', w: 10},
];
const BALL = [[-60, 440, 0], [70, 520, 1], [-130, 560, 2], [20, 600, 0], [150, 700, 2], [-90, 720, 1], [-210, 800, 0], [60, 790, 1], [210, 800, 0], [-30, 340, 2]];
const BC = ['#ff9eb0', '#9fd8ff', '#ffc98a'];
const SPK = rg(3, 2600, (r) => `M${(CX - 380 + r() * 760).toFixed(0)} ${(70 + r() * 950).toFixed(0)}h${(1 + r() * 4).toFixed(1)}`).join('');
export const X0003ChalkTree: React.FC = () => {
  const t = useT();

  const u = mod(t + 0.56), dr = (i: number) => { const a = ss(i * 0.026, i * 0.026 + 0.09, u), b = ss(0.72 + i * 0.012, 0.8 + i * 0.012, u); return {strokeDasharray: `${Math.max(0, a - b)} 2`, strokeDashoffset: -b}; };
  return (
    <Svg bg="#20302c">
      <defs><RG id="b" c={['#3a4d47', '#26352f .6', '#17211e']} r={0.75} /><LG id="fr" c={['#a9794d', '#6c4527']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {rg(14, 22, (r, i) => <ellipse key={i} cx={r() * W} cy={r() * H} rx={160 + r() * 300} ry={20 + r() * 50} transform={`rotate(${-16 + r() * 10} ${W / 2} ${H / 2})`} fill="#dfeee6" opacity={0.018 + r() * 0.02} />)}
      <path d={`M${CX - 420} 1002C${CX - 200} 990 ${CX + 200} 1012 ${CX + 420} 1000`} stroke="#dfeee6" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {L.map((l, i) => { const s = dr(i); return parseFloat(s.strokeDasharray) > 0.002 && <g key={i}><path d={l.d} pathLength={1} {...s} stroke={l.c} strokeWidth={l.w + 9} opacity={0.1} /><path d={l.d} pathLength={1} {...s} stroke={l.c} strokeWidth={l.w} opacity={0.92} /></g>; })}
      </g>
      {BALL.map(([x, y, c], i) => { const k = ss(0.34 + i * 0.016, 0.39 + i * 0.016, u) - ss(0.76 + i * 0.01, 0.8 + i * 0.01, u); return k > 0.01 && <g key={i} transform={`translate(${CX + x} ${y}) scale(${k}) rotate(${10 * wave(t, 4, i * 0.2)})`}><circle r={22} fill={BC[c]} opacity={0.35} /><circle r={22} fill="none" stroke={BC[c]} strokeWidth={7} /><path d="M-10 -8C-6 -14 0 -15 4 -14" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>; })}
      <path d={SPK} stroke="#25342f" strokeWidth={2.2} strokeLinecap="round" />
      {rg(31, 16, (r, i) => { const x = 1060 + r() * 800, p = mod(r() + t), y = 90 + p * 860, k = Math.sin(p * Math.PI) ** 0.6, s = 10 + r() * 18; return <g key={i} transform={`translate(${x + 20 * wave(t, 1, r())} ${y}) rotate(${r() * 90 + 60 * wave(t, 1)}) scale(${k})`} stroke="#eafff0" strokeWidth={4} strokeLinecap="round" opacity={0.3 + r() * 0.35}><path d={`M0 ${-s}V${s}M${-s * 0.87} ${-s / 2}L${s * 0.87} ${s / 2}M${-s * 0.87} ${s / 2}L${s * 0.87} ${-s / 2}`} /></g>; })}
      <path d={`M0 0H${W}V${H}H0ZM34 34V${H - 34}H${W - 34}V34Z`} fill="url(#fr)" fillRule="evenodd" /><path d={`M34 34H${W - 34}V${H - 34}H34Z`} fill="none" stroke="#0e1513" strokeWidth={6} opacity={0.6} />
      <g transform={`translate(1560 ${H - 42})`}><rect width={74} height={15} rx={6} fill="#fff" /><rect x={92} y={2} width={58} height={13} rx={6} fill="#ffb3a6" /><rect x={-150} y={-10} width={120} height={26} rx={5} fill="#54433a" /></g>
    </Svg>
  );
};
