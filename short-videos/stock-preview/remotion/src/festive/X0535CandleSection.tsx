import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0535CandleSection: React.FC = () => {
  const t = useT(), X = 640, Y = 540, fl = wave(t, 7) * 5 + wave(t, 11, 0.3) * 3, C = '#3a2a24';
  const flow = (s: number, k: number) => [[X + s * 20, Y + 90], [X + s * (26 + k * 20), Y - 40], [X + s * (30 + k * 40), Y - 180], [X + s * (26 + k * 30), Y - 300], [X + s * (40 + k * 70), Y - 400], [X + s * (90 + k * 130), Y - 490 + k * 30]], inn = (s: number, k: number) => [[X + s * (380 - k * 40), Y + 470], [X + s * (200 - k * 50), Y + 400], [X + s * (110 - k * 40), Y + 320], [X + s * (100 + k * 60), Y + 220], [X + s * (60 + k * 20), Y + 130]];
  const arr = (P: number[][], n: number, c: string, sp: number, k: any, w = 9) => <g key={k}><path d={sm(P)} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.22} />{ar(n, (i) => { const u = mod((i + 0.37) / n + t * sp), at = (v: number) => { const q = clamp(v) * (P.length - 1), m = Math.min(P.length - 2, Math.floor(q)); return [lerp(P[m][0], P[m + 1][0], q - m), lerp(P[m][1], P[m + 1][1], q - m)]; }, [px, py] = at(u), e0 = at(u - 0.1), e1 = at(u + 0.1), ang = Math.atan2(e1[1] - e0[1], e1[0] - e0[0]) * 180 / Math.PI; return <path key={i} d="M-13 -11L9 0L-13 11" transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(ang)})`} stroke={c} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={f1(Math.min(1, Math.sin(Math.PI * u) * 1.8))} />; })}</g>;
  return (
    <Svg bg="#f7ecd8">
      <defs><Rg id="bg" a={[0.34, 0.5, 0.8]} s={[[0, '#fff8e8'], [1, '#f0dfc0']]} /><Rg id="in" a={[X, Y + 20, 340]} u s={[[0, '#fff0b0'], [0.5, '#ffd28a'], [1, '#f2a05c']]} /><pattern id="gd" width={40} height={40} patternUnits="userSpaceOnUse"><circle cx={20} cy={20} r={1.8} fill="#c8ab80" /></pattern></defs><Full f="url(#bg)" /><Full f="url(#gd)" o={0.55} /><circle cx={X} cy={Y} r={470} fill="#fffaf0" opacity={0.7} />
      <path d={`M${X - 110} ${Y - 270}C${X - 440} ${Y - 190} ${X - 440} ${Y + 190} ${X - 110} ${Y + 270}H${X + 110}C${X + 440} ${Y + 190} ${X + 440} ${Y - 190} ${X + 110} ${Y - 270}Z`} fill="url(#in)" />
      <path d={`M${X - 110} ${Y - 270}C${X - 440} ${Y - 190} ${X - 440} ${Y + 190} ${X - 110} ${Y + 270}L${X - 110} ${Y + 244}C${X - 404} ${Y + 170} ${X - 404} ${Y - 170} ${X - 110} ${Y - 244}ZM${X + 110} ${Y - 270}C${X + 440} ${Y - 190} ${X + 440} ${Y + 190} ${X + 110} ${Y + 270}L${X + 110} ${Y + 244}C${X + 404} ${Y + 170} ${X + 404} ${Y - 170} ${X + 110} ${Y - 244}Z`} fill="#d8402f" stroke={C} strokeWidth={5} strokeLinejoin="round" />
      {ar(7, (i) => { const y = Y - 210 + i * 70, w = 352 * Math.sqrt(1 - ((y - Y) / 300) ** 2) * 0.99; return <g key={i}>{[-1, 1].map((s) => <circle key={s} cx={X + s * w} cy={y} r={9} fill="#e9c27a" stroke={C} strokeWidth={4} />)}<path d={`M${f1(X - w + 10)} ${y}Q${X} ${y - 24} ${f1(X + w - 10)} ${y}`} stroke="#b8753c" strokeWidth={3} strokeDasharray="10 12" fill="none" opacity={0.5} /></g>; })}
      {[-1, 1].map((s) => <g key={s}><path d={`M${X + s * 74} ${Y - 300}H${X + s * 124}V${Y - 262}H${X + s * 74}Z`} fill="#c9963c" stroke={C} strokeWidth={5} /><path d={`M${X + s * 60} ${Y + 262}H${X + s * 124}V${Y + 300}H${X + s * 60}Z`} fill="#c9963c" stroke={C} strokeWidth={5} /><path d={`M${X + s * 100} ${Y - 300}Q${X + s * 90} ${Y - 400} ${X} ${Y - 430}`} stroke={C} strokeWidth={5} fill="none" /></g>)}<path d={`M${X} ${Y - 430}V0`} stroke={C} strokeWidth={6} /><circle cx={X} cy={Y - 430} r={9} fill={C} />
      <path d={`M${X - 64} ${Y + 262}H${X + 64}V${Y + 276}H${X - 64}Z`} fill="#8a5a34" stroke={C} strokeWidth={4} /><path d={`M${X - 34} ${Y + 262}V${Y + 116}Q${X} ${Y + 100} ${X + 34} ${Y + 116}V${Y + 262}Z`} fill="#fff6e6" stroke={C} strokeWidth={5} /><path d={`M${X + 12} ${Y + 110}V${Y + 262}H${X + 34}V${Y + 116}Z`} fill="#e9cfa8" /><path d={`M${X - 34} ${Y + 118}V${Y + 160}q9 20 18 0V${Y + 112}Z`} fill="#fff" stroke={C} strokeWidth={3} /><path d={`M${X} ${Y + 108}V${Y + 84}`} stroke={C} strokeWidth={6} strokeLinecap="round" />
      <Glow x={X} y={Y + 40} r={230} c="#ffb43c" o={0.7 + 0.1 * wave(t, 7)} /><path d={`M${X} ${Y + 98}C${X - 50} ${Y + 84} ${X - 40} ${Y + 30} ${f1(X - 8 + fl * 0.6)} ${Y - 10}C${f1(X + fl)} ${Y - 30} ${f1(X + fl * 1.4)} ${Y - 46} ${f1(X + fl * 1.7)} ${f1(Y - 70 + wave(t, 5) * 9)}C${f1(X + 16 + fl)} ${Y - 30} ${X + 54} ${Y + 40} ${X} ${Y + 98}Z`} fill="#ff8a2c" stroke={C} strokeWidth={4} /><path d={`M${X} ${Y + 94}C${X - 26} ${Y + 84} ${X - 22} ${Y + 50} ${f1(X + fl * 0.6)} ${Y + 4}C${X + 26} ${Y + 50} ${X + 28} ${Y + 84} ${X} ${Y + 94}Z`} fill="#ffe27a" /><ellipse cx={X} cy={Y + 86} rx={10} ry={11} fill="#6ab0e8" opacity={0.8} />
      {[-1, 1].map((s) => [0.5, 1.6, 2.8].map((k, i) => arr(flow(s, k * 0.7), 5, ['#e2502c', '#f0803c', '#f2a04a'][i], i === 1 ? 1 : 1, s + 'u' + i)))}{[-1, 1].map((s) => [0, 1.2].map((k, i) => arr(inn(s, k), 4, '#3f8ab8', 1, s + 'd' + i)))}
      {ar(7, (i) => <path key={i} d={`M${X + (i - 3) * 22} ${Y + 300}q${f1(wave(t, 2, i * 0.04) * 10)} 60 ${f1(wave(t, 2, i * 0.04 + 0.08) * 15)} ${150 - Math.abs(i - 3) * 9}`} stroke={i % 2 ? '#d8402f' : '#a82c20'} strokeWidth={8} fill="none" strokeLinecap="round" />)}
      {[[1180, 250, '#e2502c'], [1180, 520, '#ffb43c'], [1180, 790, '#3f8ab8']].map(([x, y, c]: any, i) => { const p = [[X + 190, Y - 430], [X + 60, Y + 30], [X + 330, Y + 440]][i]; return <g key={i}><path d={`M${p[0]} ${p[1]}L${x - 130} ${y}H${x - 46}`} stroke={C} strokeWidth={3.4} strokeDasharray="4 11" strokeLinecap="round" fill="none" /><circle cx={x} cy={y} r={f1(44 + 3 * wave(t, 2, i * 0.3))} fill="#fffaf0" stroke={C} strokeWidth={5} />{i === 0 ? ar(3, (j) => <path key={j} d={`M${x - 16 + j * 16} ${y + 18}q-8 -9 0 -18t0 -18`} stroke={c} strokeWidth={5.5} fill="none" strokeLinecap="round" />) : i === 1 ? <path d={`M${x} ${y + 22}C${x - 24} ${y + 14} ${x - 16} ${y - 6} ${x} ${y - 26}C${x + 16} ${y - 6} ${x + 24} ${y + 14} ${x} ${y + 22}Z`} fill={c} /> : ar(3, (j) => <path key={j} d={`M${x - 22} ${y - 14 + j * 14}q11 -9 22 0t22 0`} stroke={c} strokeWidth={5.5} fill="none" strokeLinecap="round" />)}</g>; })}
    </Svg>
  );
};
