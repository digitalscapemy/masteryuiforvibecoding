import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, N = 46;
const amp = (x: number, l: number) => { const u = l / (N - 1), k = Math.min(2.999, u * 3), s = k - Math.floor(k), w = 30 + Math.floor(k) * 78 + s * 150; return Math.exp(-((x / w) ** 2) * 2.2) * (1 - 0 * s); };
export const X0033WaveformTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#050807">
      <defs><RG id="b" c={['#12332b', '#081512 .5', '#030504']} y={0.55} r={0.7} /><RG id="g" c={['#fff1b0 0 .9', '#ffd35a .3 .3', '#ffd35a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(N).map((l) => {
        const y = 250 + l * 16, u = l / (N - 1), pts = seq(161).map((i) => { const x = (i - 80) * 9.2, a = amp(x, l), n = Math.sin(x * 0.11 + l * 1.7 + TAU * t * (l % 2 ? 1 : -1)) * 0.5 + Math.sin(x * 0.27 - l * 2.3 + TAU * t * 2) * 0.3 + Math.sin(x * 0.053 + l + TAU * t * 3) * 0.35, pu = Math.exp(-(((mod((x / 1472 + 0.5) - t * 2 - l * 0.013 + 0.5) - 0.5) / 0.03) ** 2)); return [CX + x, y - a * (26 + 40 * Math.abs(n) + 10 * u) - pu * a * 56 - pu * 3]; });
        const c = mix('#2b8f74', '#d8fff0', 0.25 + 0.6 * (0.5 + 0.5 * wave(t, 1, -l / N)));
        return <g key={l}><path d={`${poly(pts, false)}L${CX + 740} ${y + 46}L${CX - 740} ${y + 46}Z`} fill="#050a08" /><path d={poly(pts, false)} fill="none" stroke={c} strokeWidth={2.6} strokeLinejoin="round" /></g>;
      })}
      <path d={`M0 1012H${W}V1080H0Z`} fill="#030504" /><path d={`M${CX - 30} 975V1030M${CX - 15} 975V1030M${CX} 975V1030M${CX + 15} 975V1030M${CX + 30} 975V1030`} stroke="#e0a35a" strokeWidth={4} strokeLinecap="round" />
      <circle cx={CX} cy={166} r={160} fill="url(#g)" opacity={0.7 + 0.3 * pulse(mod(t * 2), 0.5, 0.12)} />{seq(3).map((i) => { const p = mod(t * 2 + i / 3); return <circle key={i} cx={CX} cy={166} r={40 + p * 130} fill="none" stroke="#ffe08a" strokeWidth={3} opacity={(1 - p) * 0.5} />; })}<path d={star(CX, 166, 40, 16)} fill="#050807" stroke="#ffe08a" strokeWidth={5} strokeLinejoin="round" />
    </Svg>
  );
};
