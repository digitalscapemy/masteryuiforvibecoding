import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 640;
type Sc = {y: number; u: number; R: number; w: number; row: number};
const SC: Sc[] = (() => { const o: Sc[] = []; for (let r = 0; r < 11; r++) { const v = r / 10, R = 40 + 250 * Math.sin(Math.min(1, v * 1.12) * 1.5) - (r > 8 ? (r - 8) * 22 : 0), w = 52 + 62 * v, n = Math.max(2, Math.round((R * 2.5) / w)) + (r % 2); for (let i = 0; i < n; i++) { const u = Math.sin(((i / (n - 1)) * 2 - 1) * 1.42); o.push({y: 262 + v * 560, u, R, w, row: r}); } } return o.sort((a, b) => a.row - b.row || Math.abs(b.u) - Math.abs(a.u)); })();
export const X0013PineconeTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#22303a">
      <defs><RG id="b" c={['#7d97a3', '#435a66 .5', '#1b2730']} x={0.62} y={0.3} r={0.9} /><LG id="sc" c={['#3a1d0f', '#8a5330 .55', '#b97c4a']} /><LG id="sd" c={['#8a5430', '#5b331c .5', '#2b150b']} /><RG id="bk" c={['#ffe6b0 0 .55', '#ffe6b0 .7 .35', '#ffe6b0 1 0']} /><LG id="sn" c={['#ffffff', '#c6d9e6']} /><LG id="gr" c={['#f4fafd', '#a9c0cf']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(7).map((i) => <path key={i} d={`M${120 + i * 300} -20L${100 + i * 300} 900H${170 + i * 306}L${160 + i * 300} -20Z`} fill="#1c2a33" opacity={0.35} />)}
      {rg(4, 24, (r, i) => <circle key={i} cx={r() * W} cy={80 + r() * 640} r={18 + r() * 46} fill="url(#bk)" opacity={0.2 + 0.35 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r()))} />)}
      <path d="M-20 880C300 830 700 850 1000 880C1300 905 1600 850 1940 880V1100H-20Z" fill="url(#gr)" />
      <ellipse cx={CX + 30} cy={930} rx={430} ry={38} fill="#33485a" opacity={0.45} />
      <path d={`M${CX - 290} 880Q${CX} 980 ${CX + 290} 880L${CX + 90} 760H${CX - 90}Z`} fill="#2b150b" />
      <path d={`M${CX} 220C${CX + 190} 330 ${CX + 290} 620 ${CX + 210} 870H${CX - 210}C${CX - 290} 620 ${CX - 190} 330 ${CX} 220Z`} fill="#22110a" />
      {SC.map((s, i) => {
        const op = 0.5 + 0.5 * wave(t, 1, -s.row * 0.045 + 0.25), e = 0.5 + 0.5 * Math.sqrt(1 - s.u * s.u), w = s.w * (0.92 + 0.16 * op), h = s.w * (0.74 + 0.3 * op), x = CX + s.u * s.R * (0.9 + 0.13 * op), y = s.y - Math.abs(s.u) * 26, a = s.u * (-16 - 26 * op), sh = cl((s.u + 0.4) / 1.5);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${e} 1)`}><path d={`M${-w * 0.24} ${-h * 0.6}C${-w * 0.3} ${-h * 0.1} ${-w * 0.74} ${h * 0.1} ${-w * 0.56} ${h * 0.55}Q0 ${h * 1.1} ${w * 0.56} ${h * 0.55}C${w * 0.74} ${h * 0.1} ${w * 0.3} ${-h * 0.1} ${w * 0.24} ${-h * 0.6}Z`} fill="#140903" opacity={0.6} transform="translate(4 12)" /><path d={`M${-w * 0.24} ${-h * 0.6}C${-w * 0.3} ${-h * 0.1} ${-w * 0.74} ${h * 0.1} ${-w * 0.56} ${h * 0.5}Q0 ${h * 1.02} ${w * 0.56} ${h * 0.5}C${w * 0.74} ${h * 0.1} ${w * 0.3} ${-h * 0.1} ${w * 0.24} ${-h * 0.6}Z`} fill="url(#sc)" /><path d={`M${-w * 0.6} ${h * 0.36}Q0 ${h * 0.86} ${w * 0.6} ${h * 0.36}Q${w * 0.64} ${h * 0.5} ${w * 0.54} ${h * 0.54}Q0 ${h * 1.05} ${-w * 0.54} ${h * 0.54}Q${-w * 0.64} ${h * 0.5} ${-w * 0.6} ${h * 0.36}Z`} fill={(i * 7) % 5 < 2 && s.u < 0.6 ? '#f2f8fb' : '#dca870'} /><path d={`M${-w * 0.13} ${h * 0.52}Q0 ${h * 0.38} ${w * 0.13} ${h * 0.52}L0 ${h * 0.88}Z`} fill="#5d3319" /><path d={`M${-w * 0.24} ${-h * 0.6}C${-w * 0.3} ${-h * 0.1} ${-w * 0.74} ${h * 0.1} ${-w * 0.56} ${h * 0.5}Q0 ${h * 1.02} ${w * 0.56} ${h * 0.5}C${w * 0.74} ${h * 0.1} ${w * 0.3} ${-h * 0.1} ${w * 0.24} ${-h * 0.6}Z`} fill="#1a0c12" opacity={sh * 0.5} /></g>;
      })}
      <path d={`M${CX - 26} 226Q${CX} 170 ${CX + 26} 226Q${CX} 250 ${CX - 26} 226Z`} fill="url(#sn)" />
      <path d={`M${CX - 340} 930C${CX - 240} 880 ${CX - 130} 920 ${CX - 20} 905C${CX + 120} 890 ${CX + 250} 930 ${CX + 380} 925C${CX + 200} 985 ${CX - 180} 985 ${CX - 340} 930Z`} fill="url(#gr)" />
      {[[CX - 420, 990, -12], [CX + 420, 1000, 190], [1500, 1010, -20]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 0C80 -20 160 -10 240 6" stroke="#4b3a22" strokeWidth={7} fill="none" />{seq(22).map((k) => <path key={k} d={`M${12 + k * 10} ${-6 + k * 0.3}l${26} ${k % 2 ? 24 : -28}`} stroke={k % 3 ? '#3f6b45' : '#62905a'} strokeWidth={4} strokeLinecap="round" />)}</g>)}
      <Snow t={t} n={110} s={9} r={[2, 8]} />
    </Svg>
  );
};
