import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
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
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Stars: React.FC<{t: number; n: number; seed: number; h?: number; c?: string; r?: number}> = ({t, n, seed, h = H, c = '#fff', r = 2.4}) => <g fill={c}>{rng(seed, n, (q, i) => { const x = q() * W, y = q() * h, s = q(), p = q(); return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * (0.35 + 0.65 * s * s))} opacity={Math.round((0.35 + 0.6 * (0.5 + 0.5 * wave(t, 1 + Math.floor(p * 4), p))) * 100) / 100} />; })}</g>;

export const X0519GlowingPagoda: React.FC = () => {
  const t = useT(), X = 1270, B = 800, lit = (i: number) => { const u = mod(t), a = ss(0.04 + i * 0.06, 0.1 + i * 0.06, u), b = ss(0.78 + i * 0.022, 0.84 + i * 0.022, u); return 0.22 + 0.78 * a * (1 - b); };
  const F = ar(7, (i) => ({w: 150 - i * 17, y: B - 36 - i * 96, i}));
  const Tower = (rf: boolean) => <g><path d={`M${X - 210} ${B}H${X + 210}L${X + 180} ${B - 36}H${X - 180}Z`} fill={mix('#3a1a30', '#f0a84a', lit(0))} /><path d={`M${X - 210} ${B - 4}H${X + 210}`} stroke="#ffd76a" strokeWidth={6} />
    {F.map(({w, y, i}) => { const o = lit(i), h = 96; return <g key={i}>{!rf && <Glow x={X} y={y - 50} r={w * 2.3} c="#ff9a3c" o={0.5 * (o - 0.2)} />}<path d={`M${X - w} ${y}V${y - h + 30}H${X + w}V${y}Z`} fill={mix('#3a1420', '#ff7a3c', o)} />{ar(5, (k) => { const u = (k - 2) / 2.5, x = X + Math.sin(u * 1.3) * w * 0.98, ww = w * 0.3 * Math.cos(u * 1.2); return <g key={k}><path d={`M${f1(x - ww / 2)} ${y - 6}V${y - h + 52}A${f1(ww / 2)} ${f1(ww / 2)} 0 0 1 ${f1(x + ww / 2)} ${y - h + 52}V${y - 6}Z`} fill={mix('#5a2028', '#fff0a8', o)} /><path d={`M${f1(x)} ${y - 6}V${y - h + 40}`} stroke="#8a2a1c" strokeWidth={3} /></g>; })}{ar(6, (k) => { const u = (k - 2.5) / 2.5; return <path key={k} d={`M${f1(X + Math.sin(u * 1.5) * w)} ${y}V${y - h + 30}`} stroke="#ffd76a" strokeWidth={5} opacity={f1(0.4 + 0.6 * o)} />; })}
      <path d={`M${X - w - 46} ${y - h + 36}C${X - w - 66} ${y - h + 30} ${X - w - 76} ${y - h + 12} ${X - w - 76} ${y - h - 6}C${X - w - 40} ${y - h + 14} ${X - w * 0.8} ${y - h + 4} ${X - w + 16} ${y - h - 6}H${X + w - 16}C${X + w * 0.8} ${y - h + 4} ${X + w + 40} ${y - h + 14} ${X + w + 76} ${y - h - 6}C${X + w + 76} ${y - h + 12} ${X + w + 66} ${y - h + 30} ${X + w + 46} ${y - h + 36}Q${X} ${y - h + 50} ${X - w - 46} ${y - h + 36}Z`} fill={mix('#1f3a3a', '#2fc49a', o)} stroke="#ffd76a" strokeWidth={4} strokeLinejoin="round" />{ar(9, (k) => <circle key={k} cx={f1(X + (k - 4) * (w + 40) / 4)} cy={y - h + 42 + (4 - Math.abs(k - 4)) * 1.2} r={6} fill={mix('#7a4a1c', '#fff3b0', o * (0.7 + 0.3 * wave(t, 4, k * 0.2)))} />)}</g>; })}
    <path d={`M${X - 40} ${B - 708}C${X - 30} ${B - 740} ${X - 10} ${B - 744} ${X} ${B - 772}C${X + 10} ${B - 744} ${X + 30} ${B - 740} ${X + 40} ${B - 708}Z`} fill={mix('#1f3a3a', '#2fc49a', lit(6))} stroke="#ffd76a" strokeWidth={4} /><circle cx={X} cy={B - 778} r={11} fill="#ffd76a" /></g>;
  return (
    <Svg>
      <defs><Lg id="sk" s={[[0, '#0a0c30'], [0.65, '#2c2a6c'], [1, '#7a4a8c']]} /><Lg id="wa" s={[[0, '#2c2a6c', 0.25], [0.5, '#12143e', 0.7], [1, '#080a24', 0.96]]} /></defs><Full f="url(#sk)" /><Stars t={t} n={130} seed={8} h={640} /><circle cx={420} cy={230} r={84} fill="#fff3d2" /><Glow x={420} y={230} r={300} c="#fff3d2" o={0.5} />
      <path d={`M0 ${B - 90}C260 ${B - 190} 460 ${B - 150} 700 ${B - 100}C900 ${B - 170} 1300 ${B - 190} 1920 ${B - 110}V${B}H0Z`} fill="#2c2a66" />{ar(22, (i) => { const x = i * 92 + 14, h = 50 + (i * 43) % 70; return Math.abs(x - X) < 260 ? null : <ellipse key={i} cx={x} cy={B - h * 0.5} rx={62} ry={h * 0.8} fill={['#15163e', '#1c1e4c'][i % 2]} />; })}
      {Tower(false)}<path d={`M0 ${B - 14}C500 ${B - 24} 1400 ${B - 8} 1920 ${B - 20}V${B + 8}H0Z`} fill="#0f1030" /><rect y={B} width={W} height={280} fill="#1a1c50" /><clipPath id="wc"><rect y={B + 4} width={W} height={276} /></clipPath><g clipPath="url(#wc)"><g transform={`translate(0 ${B + B * 0.62 + 4}) scale(1 -0.62)`} opacity={0.75}>{Tower(true)}</g></g><rect y={B} width={W} height={280} fill="url(#wa)" />
      {rng(6, 90, (r, i) => { const k = r(), y = B + 8 + 264 * k ** 1.2, n = r(), x = n > 0.4 ? X + (r() - 0.5) * 520 : r() * W, l = 30 + k * 120, o = n > 0.4 ? lit(Math.min(6, Math.floor(k * 7))) : 0.3; return <path key={i} d={`M${f1(x - l / 2 + wave(t, 2, r()) * 22)} ${f1(y)}h${f1(l)}`} stroke={n > 0.7 ? '#ffd76a' : n > 0.4 ? '#ff9a5c' : '#8f94d8'} strokeWidth={f1(2 + 3 * k)} strokeLinecap="round" opacity={f1(o * 0.5)} />; })}
      {rng(12, 26, (r, i) => { const k = mod(r() + t), x = 900 + r() * 760; return <circle key={i} cx={f1(x + wave(t, 2, r()) * 30)} cy={f1(B - k * 760)} r={f1(2 + r() * 3)} fill="#ffe0a0" opacity={f1(0.7 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
