import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const CX = 1010, CY = 500, NR = 15, NA = 40;
const PT = (() => { const r = mulberry32(33); return seq(NR + 1).map((j) => seq(NA).map((i) => { const a = ((i + (j % 2) * 0.5) / NA) * TAU, u = j / NR, R = 120 + 1150 * u ** 1.75; return [a + (r() - 0.5) * 0.08, R * (1 + (r() - 0.5) * 0.2 * (0.4 + u)), r()]; })); })();
const CE = seq(NR).flatMap((j) => seq(NA).map((i) => { const k = (i + 1) % NA, A = PT[j][i], B = PT[j][k], C = PT[j + 1][k], D = PT[j + 1][i], wr = (q: number[], b: number[]) => Math.abs(q[0] - b[0]) > 3 ? [q[0] + TAU, q[1]] : q; const P = [A, wr(B, A), wr(C, A), wr(D, A)].map(([a, R]) => [CX + Math.cos(a) * R * 1.12, CY + Math.sin(a) * R * 0.8]); const mx = P.reduce((s, p) => s + p[0], 0) / 4, my = P.reduce((s, p) => s + p[1], 0) / 4; return {P, mx, my, u: (j + 0.5) / NR, k: A[2], a: Math.atan2(my - CY, mx - CX)}; })).sort((a, b) => b.u - a.u);
const cup = (P: number[][], s: number, mx: number, my: number) => { const q = P.map(([x, y]) => [mx + (x - mx) * s, my + (y - my) * s]), m = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const M = [m(q[3], q[0]), m(q[0], q[1]), m(q[1], q[2]), m(q[2], q[3])]; return `M${M[0]}Q${q[0]} ${M[1]}Q${q[1]} ${M[2]}Q${q[2]} ${M[3]}Q${q[3]} ${M[0]}Z`; };
export const X0111IceCave: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#04162e">
      <defs><RG id="o" c={['#ffffff', '#d9f6fb .5', '#8fdcee .9', '#56b9dd']} /><RG id="g" c={['#dff9ff 0 .95', '#7fdcf2 .3 .4', '#2f9fd0 1 0']} /><LG id="f" c={['#9fdcec', '#3f8fb8 .4', '#0c3a5f']} /></defs>
      <rect width={W} height={H} fill="#051c38" />
      {CE.map((c, i) => { const sh = 0.5 + 0.5 * Math.sin(c.a * 3 - TAU * t + c.u * 5), cau = pulse(t, mod(c.u * 0.8 + 0.06 * Math.sin(c.a * 5)), 0.07), L = cl(1.12 - c.u * 1.12 + 0.16 * sh + 0.2 * cau * (1 - c.u) + (c.k - 0.5) * 0.12), up = Math.sin(c.a) < 0 ? 0.06 : -0.05, base = L > 0.55 ? mix('#2f9fd0', '#c9f4fb', (L - 0.55) / 0.5 > 1 ? 1 : (L - 0.55) / 0.5) : mix('#062040', '#2f9fd0', L / 0.55); return <g key={i}><path d={poly(c.P)} fill={mix(base, '#041226', 0.34 - up)} stroke={mix(base, '#e8fcff', 0.3)} strokeWidth={1.5 + 2.4 * c.u} strokeOpacity={0.5} /><path d={cup(c.P, 0.96, c.mx, c.my)} fill={base} /><path d={cup(c.P, 0.55, c.mx + (CX - c.mx) * 0.02, c.my - 6 * c.u)} fill={mix(base, '#e8fcff', 0.16 + 0.22 * sh * (1 - c.u))} opacity={0.7} /></g>; })}
      <ellipse cx={CX} cy={CY} rx={140} ry={100} fill="url(#o)" /><path d={`M${CX - 130} ${CY + 36}Q${CX - 60} ${CY + 6} ${CX} ${CY + 24}T${CX + 130} ${CY + 30}Q${CX + 90} ${CY + 98} ${CX} ${CY + 100}Q${CX - 90} ${CY + 98} ${CX - 130} ${CY + 36}Z`} fill="#eefaff" />
      <circle cx={CX} cy={CY} r={700} fill="url(#g)" opacity={0.62 + 0.07 * wave(t, 1)} />
      {seq(9).map((i) => { const a = (i / 9) * TAU + 0.22 * wave(t, 1, i / 9) + 0.3, w = 0.05 + 0.02 * (i % 3); return <path key={i} d={poly([[CX + Math.cos(a) * 90, CY + Math.sin(a) * 66], [CX + Math.cos(a - w) * 1300, CY + Math.sin(a - w) * 950], [CX + Math.cos(a + w) * 1300, CY + Math.sin(a + w) * 950]])} fill="#dff9ff" opacity={0.05 + 0.05 * (0.5 + 0.5 * wave(t, 1, i * 0.37))} />; })}
      <path d="M0 1080V930C260 880 480 900 700 800C820 740 900 640 940 590H1080C1130 660 1230 760 1380 820C1560 890 1740 880 1920 920V1080Z" fill="url(#f)" opacity={0.9} />{rg(9, 30, (r, i) => { const u = r(), y = 610 + u * u * 450, w = 30 + u * 320; return <path key={i} d={`M${CX + (r() - 0.5) * (120 + u * 1500)} ${y}q${w / 2} ${-6 * u - 2} ${w} 0`} stroke={i % 2 ? '#e8fcff' : '#1d5f88'} strokeWidth={1.5 + u * 4} fill="none" strokeLinecap="round" opacity={0.25 + 0.3 * (0.5 + 0.5 * wave(t, 2, r()))} />; })}
      {rg(4, 90, (r, i) => { const p = mod(r() + t), a = r() * TAU, d = 90 + p * p * 1100; return <circle key={i} cx={CX + Math.cos(a) * d * 1.1} cy={CY + Math.sin(a) * d * 0.75} r={1.5 + p * 7} fill="#fff" opacity={Math.sin(p * Math.PI) * 0.75} />; })}
    </Svg>
  );
};
