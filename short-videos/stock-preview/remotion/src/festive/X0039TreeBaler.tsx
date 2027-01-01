import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const Lay: React.FC<{k: number}> = ({k}) => { const w = (x: number) => x; const n = 9; return <g>{seq(n).map((i) => { const x = -230 + i * 52, sp = (150 - i * 15) * (1 - 0.66 * k); return <g key={i}><path d={`M${w(x)} 0L${x - 66 + 30 * k} ${-sp}L${x + 46} ${-sp * 0.5}L${x + 74} 0L${x + 46} ${sp * 0.5}L${x - 66 + 30 * k} ${sp}Z`} fill={i % 2 ? '#1f6b4d' : '#28805c'} /><path d={`M${x + 50} -4L${x - 50 + 30 * k} ${-sp * 0.8}M${x + 40} -4L${x - 30} ${-sp * 0.45}M${x + 50} 4L${x - 50 + 30 * k} ${sp * 0.8}`} stroke="#4aa37a" strokeWidth={4} strokeLinecap="round" opacity={0.7} /></g>; })}<rect x={-330} y={-13} width={80} height={26} rx={3} fill="#8a5a38" /><ellipse cx={-330} rx={6} ry={13} fill="#e2b684" /></g>; };
const Net = (x0: number, x1: number) => { let d = ''; for (let i = 0; i <= 22; i++) { const a = x0 + ((x1 - x0) * i) / 22; d += `M${a} -54L${a + 46} 54M${a} 54L${a + 46} -54`; } return d; };
export const X0039TreeBaler: React.FC = () => {
  const t = useT();

  const GX = 1000, GY = 700, P = 1100, p = mod(t * 2) * P;
  const xs = [-2, -1, 0, 1, 2].map((i) => GX + i * P + p - 200);
  return (
    <Svg bg="#dcecf3">
      <defs><LG id="s" c={['#a9d3e6', '#e6f2f6']} /><clipPath id="L"><rect x={-100} y={0} width={GX + 76} height={H} /></clipPath><clipPath id="R"><rect x={GX + 60} y={0} width={1200} height={H} /></clipPath><LG id="cn" c={['#f0645a', '#c93a38 .5', '#8f2529']} /><clipPath id="nt"><rect x={-330} y={-56} width={620} height={112} rx={56} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1560} cy={220} r={86} fill="#fff6d8" />
      <path d="M0 560Q300 440 640 540T1280 500T1920 560V1080H0Z" fill="#c4dfea" />{rg(4, 22, (r, i) => { const x = i * 90 + r() * 30, y = 590 + Math.sin(i) * 16, s = 0.5 + r() * 0.4; return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -130L40 -60H22L56 0H-56L-22 -60H-40Z" fill={i % 2 ? '#6fa79a' : '#82b6a8'} />; })}
      <path d="M0 640Q500 590 1000 632T1920 620V1080H0Z" fill="#eef7fb" />
      <ellipse cx={960} cy={1000} rx={1000} ry={30} fill="#a8c6d6" opacity={0.6} />
      {[90, 420, 760, 1260, 1560, 1850].map((x) => <path key={x} d={`M${x} 820L${x - 24} 992M${x + 30} 820L${x + 54} 992M${x - 14} 920H${x + 44}`} stroke="#4d5c68" strokeWidth={13} strokeLinecap="round" />)}
      <rect x={-20} y={786} width={GX - 60} height={42} rx={21} fill="#5d6d79" /><rect x={GX + 90} y={786} width={1100} height={42} rx={21} fill="#5d6d79" />{seq(33).map((i) => { const x = i * 62 + 10; return (x < GX - 90 || x > GX + 110) && <g key={i} transform={`translate(${x} 807) rotate(${t * 360 * 8})`}><circle r={16} fill="#c6d3db" /><path d="M-11 0H11M0 -11V11" stroke="#5d6d79" strokeWidth={4} /></g>; })}
      <g clipPath="url(#L)">{xs.map((x, i) => <g key={i} transform={`translate(${x} ${GY})`}><Lay k={ss(GX - 420, GX - 60, x + 60)} /></g>)}</g>
      <g clipPath="url(#R)">{xs.map((x, i) => <g key={i} transform={`translate(${x} ${GY + 30})`}><g transform="scale(1 .92)"><Lay k={1} /></g><g clipPath="url(#nt)"><path d={Net(-340, 290)} stroke="#fff7e6" strokeWidth={3} opacity={0.9} /></g><path d="M-256 -46q-14 46 0 92M262 -24q12 24 0 48" stroke="#e8503e" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</g>
      <path d={`M${GX - 190} ${GY - 196}L${GX + 40} ${GY - 86}V${GY + 86}L${GX - 190} ${GY + 196}Q${GX - 150} ${GY} ${GX - 190} ${GY - 196}Z`} fill="url(#cn)" opacity={0.93} /><path d={`M${GX - 190} ${GY - 196}Q${GX - 226} ${GY} ${GX - 190} ${GY + 196}Q${GX - 150} ${GY} ${GX - 190} ${GY - 196}Z`} fill="#5c1a1f" opacity={0.28} /><path d={`M${GX - 190} ${GY - 196}Q${GX - 226} ${GY} ${GX - 190} ${GY + 196}`} stroke="#ffd1c4" strokeWidth={9} fill="none" /><path d={`M${GX - 120} ${GY - 120}L${GX + 20} ${GY - 56}`} stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
      <rect x={GX + 26} y={GY - 104} width={66} height={208} rx={12} fill="#39505f" />{seq(7).map((i) => <path key={i} d={`M${GX + 32} ${GY - 92 + mod(i / 7 + t * 4) * 184}h54`} stroke="#fff7e6" strokeWidth={4} opacity={0.75} />)}
      <path d={`M${GX - 110} ${GY + 150}L${GX - 140} 992M${GX + 60} ${GY + 100}L${GX + 84} 992M${GX - 128} 900H${GX + 76}`} stroke="#39505f" strokeWidth={17} strokeLinecap="round" />
      <g transform={`translate(${GX + 58} ${GY - 156})`}><circle r={46} fill="#f2b64a" /><g transform={`rotate(${t * 360 * 3})`}>{seq(6).map((i) => <circle key={i} cx={Math.cos(i * TAU / 6) * 27} cy={Math.sin(i * TAU / 6) * 27} r={8} fill="#8f5f17" />)}</g><circle r={9} fill="#39505f" /></g><circle cx={GX + 58} cy={GY - 222} r={13} fill={mix('#7a2a20', '#ff6a4a', 0.5 + 0.5 * wave(t, 10))} />
      <path d="M0 985Q500 960 960 992T1920 985V1080H0Z" fill="#fff" />
      {rg(9, 30, (r, i) => { const q = mod(r() + t * 3), a = r() * TAU; return <path key={i} transform={`translate(${GX - 190 + Math.cos(a) * q * 110 - q * 60} ${GY + Math.sin(a) * 60 + q * q * 260}) rotate(${q * 400})`} d="M-9 0H9" stroke="#28805c" strokeWidth={4} strokeLinecap="round" opacity={1 - q} />; })}
      <Snow t={t} n={80} s={7} r={[2, 6]} />
    </Svg>
  );
};
