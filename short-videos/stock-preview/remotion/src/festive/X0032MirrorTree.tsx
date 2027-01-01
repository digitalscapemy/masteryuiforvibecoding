import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 960;
type F = {d: string; x: number; y: number; n: number; m: number; s: number};
const FC: F[] = (() => { const r = mulberry32(15), o: F[] = []; ([[196, 390, 0, 130, 4], [330, 560, 52, 210, 5], [490, 740, 92, 300, 6], [660, 900, 130, 390, 7]] as number[][]).forEach(([y0, y1, w0, w1, n]) => { const P = (i: number, j: number) => { const u = j / 2, w = w0 + (w1 - w0) * u, v = i / n; return [v * w + (j === 1 && i > 0 && i < n ? (i % 2 ? 12 : -8) : 0), y0 + (y1 - y0) * u + (j === 2 ? -26 * v + (i % 2 ? 24 : 0) : j === 1 ? (i % 2 ? 22 : -14) : 0)]; }; for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1); [[a, b, d], [b, c, d]].forEach((q) => { const N = r(), M = r(); for (const s of [1, -1]) o.push({d: poly(q.map((z) => [CX + s * z[0], z[1]])), x: (s * (q[0][0] + q[1][0] + q[2][0])) / 3, y: (q[0][1] + q[1][1] + q[2][1]) / 3, n: N, m: M, s}); }); } }); return o; })();
export const X0032MirrorTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#0b0a0d">
      <defs><RG id="b" c={['#4a3a1a', '#1d1712 .45', '#08070a']} y={0.5} r={0.7} /><LG id="g" c={['#fff0b8', '#d9a93f .4', '#8a5f1a']} /><RG id="h" c={['#ffe9a8 0 .8', '#e8b23f .4 .2', '#e8b23f 1 0']} /><LG id="fl" c={['#1a1510', '#050406']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <g stroke="url(#g)" fill="none">{seq(33).map((i) => { const a = ((i - 16) / 16) * 1.5; return <path key={i} d={`M${CX + Math.sin(a) * 420} ${560 - Math.cos(a) * 420}L${CX + Math.sin(a) * 1300} ${560 - Math.cos(a) * 1300}`} stroke="#c9952f" strokeWidth={i % 4 === 0 ? 7 : 2} opacity={0.12 + 0.3 * pulse(t, mod((i / 33) * 1 + 0.02), 0.08)} />; })}</g>
      {[-1, 1].map((s) => <g key={s} transform={`translate(${CX + s * 800} 0) scale(${s} 1)`}><path d="M-70 1080V300L0 180L70 300V1080" fill="none" stroke="#c9952f" strokeWidth={5} /><path d="M-46 1080V316L0 236L46 316V1080" fill="none" stroke="#c9952f" strokeWidth={2.5} />{seq(6).map((i) => <path key={i} d={`M0 ${380 + i * 110}L26 ${420 + i * 110}L0 ${460 + i * 110}L-26 ${420 + i * 110}Z`} fill={mix('#6b4a16', '#ffe9a8', pulse(t, mod(i / 6), 0.1))} />)}<path d="M70 180H110V1080M110 120H150V1080" fill="none" stroke="#c9952f" strokeWidth={3} opacity={0.5} /></g>)}
      <rect y={960} width={W} height={120} fill="url(#fl)" /><path d={`M0 960H${W}`} stroke="#c9952f" strokeWidth={4} />{seq(21).map((i) => <path key={i} d={`M${CX + (i - 10) * 90} 960L${CX + (i - 10) * 240} 1080`} stroke="#c9952f" strokeWidth={2} opacity={0.25} />)}
      <circle cx={CX} cy={560} r={620} fill="url(#h)" opacity={0.3 + 0.06 * wave(t, 1)} /><ellipse cx={CX} cy={1000} rx={420} ry={34} fill="url(#h)" opacity={0.5} />
      <path d={`M${CX - 30} 880V960H${CX + 30}V880ZM${CX - 80} 960H${CX + 80}V976H${CX - 80}ZM${CX - 110} 976H${CX + 110}V994H${CX - 110}Z`} fill="url(#g)" />
      {FC.map((f, i) => { const sw = pulse(t, mod(0.5 + f.x / 1300 + f.y / 2600 + f.n * 0.12), 0.055) + 0.6 * pulse(t, mod(0.1 - f.x / 1500 + f.y / 2000 + f.m * 0.15), 0.05), b = 0.5 + 0.5 * Math.sin(TAU * (t + f.n + f.s * 0.12)); const base = mix(f.n > 0.72 ? '#7c5a20' : '#39424f', f.n > 0.72 ? '#e8c068' : '#b9c6d2', b * 0.75 + f.m * 0.15); return <path key={i} d={f.d} fill={mix(base, '#fffbe6', Math.min(1, sw))} stroke="#15110c" strokeWidth={2.6} strokeLinejoin="round" />; })}
      {FC.map((f, i) => { if (i % 3) return null; const sw = pulse(t, mod(0.5 + f.x / 1300 + f.y / 2600 + f.n * 0.12), 0.03); return sw > 0.05 && <path key={i} d={`M${CX + f.x} ${f.y - 46 * sw}Q${CX + f.x} ${f.y} ${CX + f.x + 46 * sw} ${f.y}Q${CX + f.x} ${f.y} ${CX + f.x} ${f.y + 46 * sw}Q${CX + f.x} ${f.y} ${CX + f.x - 46 * sw} ${f.y}Q${CX + f.x} ${f.y} ${CX + f.x} ${f.y - 46 * sw}Z`} fill="#fff" />; })}
      <circle cx={CX} cy={150} r={170} fill="url(#h)" /><g transform={`translate(${CX} 150)`}>{seq(16).map((i) => <path key={i} transform={`rotate(${i * 22.5})`} d={`M0 0L-7 -24L0 ${[-112, -52, -78, -52][i % 4]}L7 -24Z`} fill={i % 2 ? '#e8c068' : 'url(#g)'} />)}<circle r={20} fill="#fff6d8" stroke="#8a5f1a" strokeWidth={4} /></g>
      <path d={`M34 34H${W - 34}V${H - 34}H34ZM50 50H${W - 50}V${H - 50}H50Z`} fill="#c9952f" fillRule="evenodd" opacity={0.55} />
    </Svg>
  );
};
