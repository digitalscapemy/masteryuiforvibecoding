import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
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
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;
const Shade: React.FC<{x: number; y: number; w: number; h: number; o?: number}> = ({x, y, w, h, o = 1}) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sd)" opacity={o} />;

export const X0525CutShadow: React.FC = () => {
  const t = useT(), X = 1330, Y = 690, g = 0.9 + 0.05 * wave(t, 5) + 0.04 * wave(t, 9), N = 8, BIRD = 'M-70 10C-50 -20 -20 -26 10 -16C26 -40 56 -44 66 -30L90 -24L68 -16C64 10 30 26 0 24C-20 24 -40 22 -52 16L-96 34Z', FLW = ar(5, (i) => { const a = i * TAU / 5, P = (r: number, b: number) => `${f1(Math.cos(a + b) * r)} ${f1(Math.sin(a + b) * r)}`; return `M${P(12, 0)}C${P(44, -0.62)} ${P(72, -0.34)} ${P(70, 0)}C${P(72, 0.34)} ${P(44, 0.62)} ${P(12, 0)}Z`; }).join('');
  const motif = (i: number) => i % 2 ? <g><path d={FLW} transform="translate(-10 -30)" /><path d="M-10 40C0 70 30 90 60 90" stroke="currentColor" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={leaf(64, 17)} transform="translate(10 66) rotate(-30)" /><path d={leaf(56, 15)} transform="translate(6 70) rotate(120)" /></g> : <g><path d={BIRD} transform="translate(0 -30)" /><path d="M-90 70C-40 40 40 40 100 64" stroke="currentColor" strokeWidth={9} fill="none" strokeLinecap="round" />{[-60, -10, 40].map((u) => <path key={u} d={leaf(44, 13)} transform={`translate(${u} 52) rotate(${-50 + u * 0.3})`} />)}</g>;
  return (
    <Svg bg="#2a140e">
      <defs><Rg id="wl" a={[X, 560, 1400]} u s={[[0, '#ffc47a'], [0.35, '#d9843c'], [0.7, '#7a3a1e'], [1, '#331710']]} /><Lg id="fl" s={[[0, '#8a4a28'], [1, '#2a120c']]} /><Lg id="la" a={[0, 0, 1, 0]} s={[[0, '#a8281c'], [0.5, '#f0603a'], [1, '#8f1c18']]} /></defs><Full f="url(#wl)" opacity={1} />
      <g opacity={f1(0.5 * g)} color="#5a2410" fill="#5a2410">{ar(N, (i) => { const a = (i / N) * TAU + t * TAU / N * 2, z = Math.cos(a); if (z < 0.08) return null; const x = X + Math.tan(Math.atan2(Math.sin(a), z)) * 420, s = 1.6 / Math.max(0.3, z); return Math.abs(x - X) > 1700 ? null : <g key={i} transform={`translate(${f1(x)} 400) scale(${f1(s * 1.05)} ${f1(1.5 + 0.5 / Math.max(0.35, z))})`} opacity={f1(clamp(z * 2.2))}>{motif(i)}</g>; })}{ar(24, (i) => { const a = ((i + 0.5) / 24) * TAU + t * TAU / 24 * 6, z = Math.cos(a), x = X + Math.tan(Math.atan2(Math.sin(a), z)) * 420; return z > 0.1 && Math.abs(x - X) < 1500 ? <circle key={i} cx={f1(x)} cy={70 - 40 / z * 0.3} r={f1(Math.min(44, 15 / z))} opacity={f1(clamp(z * 2))} /> : null; })}</g>
      <path d="M0 850H1920V1080H0Z" fill="url(#fl)" /><path d="M0 826H1920V856H0Z" fill="#5a2a18" />{ar(13, (i) => <path key={i} d={`M${960 + (i - 6) * 150} 856L${960 + (i - 6) * 330} 1080`} stroke="#1f0c08" strokeWidth={4} opacity={0.5} />)}<ellipse cx={X} cy={930} rx={620} ry={80} fill="#ffb45c" opacity={f1(0.4 * g)} />
      <g><path d="M120 850V520H360V850" fill="none" stroke="#1f0c08" strokeWidth={18} /><path d="M100 520H380" stroke="#1f0c08" strokeWidth={20} strokeLinecap="round" /><path d="M200 510C176 440 176 420 196 390H284C304 420 304 440 280 510Z" fill="#1f0c08" /><path d={`M236 392C230 330 ${f1(250 + wave(t, 1) * 8)} 290 ${f1(300 + wave(t, 1) * 12)} 250M240 380C236 320 200 300 ${f1(170 + wave(t, 1, 0.3) * 10)} 270`} stroke="#1f0c08" strokeWidth={9} fill="none" strokeLinecap="round" />{[[300, 250], [170, 270], [268, 300]].map(([x, y], i) => <circle key={i} cx={f1(x + wave(t, 1, i * 0.3) * 11)} cy={y} r={20} fill="#1f0c08" />)}</g>
      <Shade x={X} y={926} w={210} h={26} /><path d={`M${X - 130} 920L${X - 100} 880H${X + 100}L${X + 130} 920Z`} fill="#4a1a10" /><Glow x={X} y={Y} r={430} c="#fff0b8" o={0.85 * g} />
      <rect x={X - 120} y={500} width={240} height={380} rx={16} fill="#fff3c4" />{(() => { const C = ar(N, (i) => { const a = (i / N) * TAU + t * TAU / N * 2, z = Math.cos(a); return z > 0.05 ? <g key={i} transform={`translate(${f1(X + Math.sin(a) * 112)} 690) scale(${f1(z * 0.78)} 0.9)`} opacity={f1(clamp(z * 3))}>{motif(i)}</g> : null; }); return <g color="#b8301f" fill="#b8301f">{C}</g>; })()}
      {[500, 560, 820, 866].map((y, i) => <rect key={y} x={X - 126} y={y} width={252} height={i % 3 ? 9 : 16} rx={4} fill="url(#la)" />)}{ar(9, (i) => { const u = Math.sin((i - 4) * 0.37); return <path key={i} d={`M${f1(X + u * 122)} 516V868`} stroke="#a8281c" strokeWidth={i % 8 ? 3.4 : 11} opacity={0.75} />; })}<path d={`M${X - 140} 502C${X - 120} 460 ${X - 60} 440 ${X} 420C${X + 60} 440 ${X + 120} 460 ${X + 140} 502Z`} fill="url(#la)" stroke="#e9b94a" strokeWidth={5} /><circle cx={X} cy={414} r={13} fill="#e9b94a" />
      {rng(5, 30, (r, i) => { const k = mod(r() + t); return <circle key={i} cx={f1(X - 700 + r() * 1300 + wave(t, 1, r()) * 30)} cy={f1(880 - k * 800)} r={f1(1.4 + r() * 2.6)} fill="#ffe6b0" opacity={f1(0.6 * Math.sin(Math.PI * k))} />; })}
    </Svg>
  );
};
