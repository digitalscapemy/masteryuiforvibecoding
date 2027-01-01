import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1290, CY = 590, R = 430;
const PT = rg(5, 150, (r) => ({lo: r() * TAU, la: (r() - 0.5) * 2.1, s: 4 + r() * 13, k: r(), c: r() > 0.25 ? '#ffd98a' : '#ffffff'}));
const nd = (s: number, n: number) => rg(s, n, (r, i) => { const u = i / n, k = i % 2 ? 1 : -1; return `M${u * 560} ${-22 * Math.sin(u * 3)}l${46 - u * 14} ${k * (64 - u * 24) + r() * 12}`; }).join('');
const N1 = nd(3, 120), N2 = nd(4, 120);
export const X0052RedBaubleMacro: React.FC = () => {
  const t = useT();

  const sp = (lo: number, la: number, rr = 0.93) => { const x = Math.sin(lo) * Math.cos(la), y = Math.sin(la), z = Math.cos(lo) * Math.cos(la); const k = Math.hypot(x, y), q = k > 0 ? Math.sin(Math.asin(Math.min(1, k)) / 1.25) / k * 1.18 : 1; return [CX + x * R * rr * q, CY + y * R * rr * q, z]; };
  const win = (a: number, b: number, c: number, d: number) => poly([...seq(9).map((i) => sp(a + ((b - a) * i) / 8, c)), ...seq(9).map((i) => sp(b, c + ((d - c) * i) / 8)), ...seq(9).map((i) => sp(b + ((a - b) * i) / 8, d)), ...seq(9).map((i) => sp(a, d + ((c - d) * i) / 8))]), wo = -0.78 + 0.16 * wave(t, 1);
  return (
    <Svg bg="#2a0509">
      <defs><RG id="b" c={['#a3202a', '#5e0e16 .5', '#1d0306']} x={0.3} y={0.35} r={0.85} /><RG id="bl" c={['#ff5a50', '#d0161f .35', '#7d0710 .75', '#3a0206']} x={0.38} y={0.34} r={0.72} /><RG id="k" c={['#fff0c0 0 .9', '#ffd070 .6 .55', '#ffd070 1 0']} /><RG id="g" c={['#fff3cf 0 1', '#ffcf7a .35 .55', '#ffcf7a 1 0']} /><LG id="cp" h c={['#8a5f1a', '#ffe9a8 .35', '#c9922f .6', '#6b4510']} /><clipPath id="c"><circle cx={CX} cy={CY} r={R - 2} /></clipPath><RG id="rim" c={['#000 .8 0', '#1a0003 .94 .45', '#ff8a6a 1 .5']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {rg(8, 34, (r, i) => <circle key={i} cx={r() * W + 30 * wave(t, 1, r())} cy={r() * 800} r={24 + r() * 70} fill="url(#k)" opacity={0.1 + 0.3 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))} />)}
      <g transform={`translate(900 960) rotate(${-8 + 0.6 * wave(t, 1)})`}><path d="M-60 10Q260 -40 620 0" stroke="#4a2f1c" strokeWidth={16} fill="none" /><path d={N1} stroke="#163f2a" strokeWidth={8} strokeLinecap="round" /><path d={N2} stroke="#2d6b45" strokeWidth={6} strokeLinecap="round" /></g>
      <ellipse cx={CX + 20} cy={CY + R + 14} rx={360} ry={34} fill="#0c0103" opacity={0.6} />
      <circle cx={CX} cy={CY} r={R} fill="url(#bl)" />
      <g clipPath="url(#c)">
        <path d={win(-1.5, 1.5, 0.62, 1.4)} fill="#3a0206" opacity={0.55} />
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j], k) => <path key={k} d={win(wo + i * 0.27, wo + i * 0.27 + 0.24, -0.72 + j * 0.33, -0.72 + j * 0.33 + 0.3)} fill="#fff4de" opacity={0.85 - j * 0.12} />)}
        {PT.map((p, i) => { const lo = mod(p.lo + TAU * t * 1, TAU) - Math.PI, q = sp(lo, p.la); if (q[2] < 0.06) return null; const s = p.s * (0.35 + 0.65 * q[2]), tw = 0.55 + 0.45 * wave(t, 3, p.k); return <g key={i} opacity={Math.min(1, q[2] * 5) * tw}><circle cx={q[0]} cy={q[1]} r={s * 2.6} fill="url(#g)" opacity={0.8} /><circle cx={q[0]} cy={q[1]} r={s * 0.5} fill={p.c} /></g>; })}
        <path d={poly(seq(30).map((i) => { const q = sp(-1.5 + i * 0.1, 0.95 + 0.08 * Math.sin(i * 1.7 + TAU * t)); return [q[0], q[1]]; }), false)} stroke="#ffb07a" strokeWidth={5} fill="none" opacity={0.35} />
      </g>
      <circle cx={CX} cy={CY} r={R} fill="url(#rim)" /><ellipse cx={CX - 190} cy={CY - 250} rx={90} ry={44} fill="#fff" opacity={0.32} transform={`rotate(-38 ${CX - 190} ${CY - 250})`} />
      <g transform={`translate(${CX} ${CY - R})`}><path d="M-66 18Q0 34 66 18L58 -48Q0 -60 -58 -48Z" fill="url(#cp)" />{seq(9).map((i) => <path key={i} d={`M${-52 + i * 13} ${20 + 6 - Math.abs(i - 4) * 1.4}V-50`} stroke="#6b4510" strokeWidth={2.5} opacity={0.5} />)}<ellipse cy={-49} rx={58} ry={10} fill="#f6d58a" /><path d="M-16 -52C-26 -96 26 -96 16 -52" stroke="#e8c070" strokeWidth={8} fill="none" /></g>
      <g transform={`translate(1880 1010) rotate(${190 + 0.6 * wave(t, 1, 0.3)})`}><path d="M-60 10Q260 -40 620 0" stroke="#4a2f1c" strokeWidth={14} fill="none" /><path d={N2} stroke="#1d5236" strokeWidth={8} strokeLinecap="round" /><path d={N1} stroke="#3a7d52" strokeWidth={5} strokeLinecap="round" /></g>
      {rg(13, 26, (r, i) => { const p = mod(r() + t); return <circle key={i} cx={r() * 1000 + 30 * wave(t, 1, r())} cy={p * 1120 - 20} r={1.5 + r() * 4} fill="#ffe2a8" opacity={0.6 * Math.sin(p * Math.PI)} />; })}
    </Svg>
  );
};
