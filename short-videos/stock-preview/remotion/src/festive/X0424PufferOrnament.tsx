import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Ball: React.FC<{x: number; y: number; r: number; c: string; ry?: number}> = ({x, y, r, c, ry}) => <g>{[c, 'url(#sh)', 'url(#hi)'].map((f) => <ellipse key={f} cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} />)}</g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0424PufferOrnament: React.FC = () => {
  const t = useT(), k = ss(-0.55, 0.65, wave(t, 1, -0.1)), r = lerp(165, 292, k), fl = wave(t, 12) * lerp(20, 30, k), X = 1230 + wave(t, 1, 0.4) * 40, Y = 540 + wave(t, 2) * 16, bl = pulse(t, 0.52, 0.02);
  const clay = (d: string, c: string) => <g><path d={d} fill={c} /><path d={d} fill="url(#cs)" /></g>, ry = r * lerp(0.84, 0.97, k), rx = r * lerp(1.2, 1.04, k);
  return (
    <Svg>
      <defs><Lg id="bg" s={[[0, '#ffd6c9'], [0.55, '#ff9f97'], [1, '#e3637d']]} /><Lg id="cs" a={[0.2, 0, 0.75, 1]} s={[[0, '#fff', 0.45], [0.42, '#fff', 0], [0.58, '#4a1030', 0], [1, '#4a1030', 0.42]]} /><clipPath id="bd"><ellipse rx={f1(rx)} ry={f1(ry)} /></clipPath><Rg id="bs" a={[0.36, 0.28, 0.8]} s={[[0, '#fff', 0.5], [0.35, '#fff', 0], [0.6, '#3a0a2a', 0.02], [1, '#3a0a2a', 0.5]]} /></defs><Full f="url(#bg)" />
      {[[170, 860, 1.5, '#f4838b'], [470, 930, 1.1, '#f9a08f'], [1790, 880, 1.6, '#f4838b']].map(([x, y, s, c]: any, i) => <T key={i} x={x} y={y} s={s}>{[-50, -18, 16, 48].map((a, j) => <g key={j}>{clay(sm(ar(6, (m) => [a * (1 + m * 0.14) - 15 * (1 - m / 7) + wave(t, 1, m * 0.12 + j * 0.1 + i * 0.3) * m * 3, 120 - m * (40 + (j % 2) * 13)])) + `C${a * 1.7} ${-90 - (j % 2) * 65} ${a * 1.7 + 22} ${-90 - (j % 2) * 65} ${f1(a * 1.7 + 15 + wave(t, 1, 0.6 + j * 0.1 + i * 0.3) * 12)} ${-70 - (j % 2) * 60}L${a + 20} 120Z`, c)}</g>)}</T>)}
      {clay('M-20 960C260 920 520 985 860 950C1240 915 1600 980 1960 940V1100H-20Z', '#ffe0b0')}{rng(5, 36, (q, i) => <g key={i}>{clay(`M${f1(q() * W)} ${f1(985 + q() * 80)}c-8 -18 26 -24 34 -6c6 14 -24 22 -34 6Z`, ['#ff8f7a', '#fff6e4', '#7ac7b8'][i % 3])}</g>)}
      <Shade x={X} y={985} w={r * 1.05} h={30} o={0.8} />
      <g transform={`translate(${f1(X)} ${f1(Y)}) rotate(${f1(wave(t, 1, 0.2) * 5)})`}>
        <g transform={`translate(${f1(rx * 0.94)} 0)`}>{clay(`M-20 -30C30 -60 ${70 + fl * 0.4} ${-92 + fl * 0.5} 104 ${-84 + fl}C${84 + fl * 0.3} -30 ${84 + fl * 0.3} 30 104 ${84 + fl}C${70 + fl * 0.4} ${92 + fl * 0.5} 30 60 -20 30Z`, '#ffb52e')}</g>
        {clay(`M20 ${f1(-ry + 16)}C40 ${f1(-ry - 60)} 110 ${f1(-ry - 70 + fl)} 140 ${f1(-ry - 30 + fl)}C130 ${f1(-ry)} 110 ${f1(-ry + 30)} 90 ${f1(-ry + 44)}Z`, '#ffb52e')}
        {ar(30, (i) => { const a = (i / 30) * TAU + 0.05, l = lerp(6, 50, k); return <path key={i} d={poly([[Math.cos(a - 0.06) * rx * 0.97, Math.sin(a - 0.06) * ry * 0.97], [Math.cos(a) * (rx + l), Math.sin(a) * (ry + l)], [Math.cos(a + 0.06) * rx * 0.97, Math.sin(a + 0.06) * ry * 0.97]])} fill={Math.sin(a) > 0 ? '#e7c89a' : '#ffe7b5'} stroke="#e0b57a" strokeWidth={4} strokeLinejoin="round" />; })}
        <ellipse rx={f1(rx)} ry={f1(ry)} fill="#ffd23f" /><g clipPath="url(#bd)"><path d={`M${-rx - 20} ${ry * 0.3}Q0 ${ry * 0.72} ${rx + 20} ${ry * 0.3}V${ry + 20}H${-rx - 20}Z`} fill="#fff3dc" />{[[-0.62, 0.2, '#e8364f'], [-0.24, 0.17, '#1f9f86'], [0.12, 0.2, '#e8364f']].map(([y, h, c]: any, i) => <path key={i} d={`M${-rx - 20} ${ry * y}Q0 ${ry * (y + 0.36)} ${rx + 20} ${ry * y}V${ry * (y + h)}Q0 ${ry * (y + h + 0.36)} ${-rx - 20} ${ry * (y + h)}Z`} fill={c} />)}{ar(7, (i) => <path key={i} d={star((i - 3) * rx * 0.31, ry * (0.04 + 0.16 * (1 - ((i - 3) / 3) ** 2)) - ry * 0.02, 20 * lerp(0.75, 1.15, k), 5, 0.5)} fill="#ffe27a" />)}</g><ellipse rx={f1(rx)} ry={f1(ry)} fill="url(#bs)" />
        {ar(16, (i) => { const a = i * 2.4, d = Math.sqrt((i + 0.5) / 16) * 0.86, x = Math.cos(a) * d * rx, y = Math.sin(a) * d * ry; return x < -rx * 0.28 && y < ry * 0.35 ? null : <path key={i} d={`M${f1(x - 9)} ${f1(y + 7)}L${f1(x + x * 0.06)} ${f1(y - lerp(6, 24, k))}L${f1(x + 9)} ${f1(y + 7)}Z`} fill="#fff1cc" stroke="#d8ad6c" strokeWidth={3} strokeLinejoin="round" />; })}
        <g transform={`translate(${f1(rx * 0.3)} ${f1(ry * 0.22)}) rotate(${f1(fl * 1.3)})`}>{clay('M-10 -36C40 -62 96 -48 112 -4C98 44 44 58 -8 34C-26 14 -26 -16 -10 -36Z', '#ffa01f')}{[-14, 4, 22].map((y) => <path key={y} d={`M10 ${y}L84 ${y * 1.3}`} stroke="#c96a10" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}</g>
        {[[-0.66, -0.2, 46], [-0.2, -0.3, 54]].map(([x, y, s], i) => <g key={i}><Ball x={rx * x} y={ry * y} r={s} c="#ffffff" /><circle cx={f1(rx * x - 9)} cy={f1(ry * y + 3)} r={s * 0.5} fill="#2a1236" /><circle cx={f1(rx * x - 17)} cy={f1(ry * y - 8)} r={s * 0.17} fill="#fff" />{bl > 0.4 && <circle cx={f1(rx * x)} cy={f1(ry * y)} r={s + 2} fill="#ffc62e" />}</g>)}
        {clay(`M${f1(-rx * 0.84)} ${f1(ry * 0.16)}c-30 -26 20 -40 40 -20c22 -14 50 8 24 24c20 22 -22 38 -40 20c-24 14 -46 -6 -24 -24Z`, '#ff7c8f')}<ellipse cx={f1(-rx * 0.84 + 30)} cy={f1(ry * 0.16 + 3)} rx={lerp(13, 7, k)} ry={lerp(10, 5, k)} fill="#7a1a3a" />
        <rect x={-34} y={f1(-ry - 34)} width={68} height={42} rx={8} fill="#e5b64a" /><rect x={10} y={f1(-ry - 34)} width={24} height={42} rx={8} fill="#a8761c" /><path d={`M-20 ${f1(-ry - 34)}C-26 ${f1(-ry - 84)} 26 ${f1(-ry - 84)} 20 ${f1(-ry - 34)}`} stroke="#e5b64a" strokeWidth={9} fill="none" />
      </g>
      {ar(9, (i) => { const q = mod(t * 2 + i / 9); return <g key={i} opacity={f1(Math.min(1, (1 - q) * 3, q * 9))}><circle cx={f1(X - 330 - Math.sin(i * 2) * 40 + wave(t, 3, i * 0.2) * 12)} cy={f1(Y + 30 - q * 620)} r={12 + (i % 3) * 10} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={4} /></g>; })}
    </Svg>
  );
};
