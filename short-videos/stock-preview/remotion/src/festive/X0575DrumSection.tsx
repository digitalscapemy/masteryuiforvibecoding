import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0575DrumSection: React.FC = () => {
  const t = useT(), X = 640, Y = 560, K = '#24405c', u = mod(t * 4), vb = Math.exp(-u * 4) * Math.sin(u * 46) * 22, up = u < 0.08 ? 0 : Math.sin(Math.PI * ((u - 0.08) / 0.92));
  const IN = `M${X - 300} ${Y - 236}C${X - 410} ${Y - 90} ${X - 410} ${Y + 90} ${X - 300} ${Y + 236}H${X + 300}C${X + 410} ${Y + 90} ${X + 410} ${Y - 90} ${X + 300} ${Y - 236}Z`;
  return (
    <Svg bg="#f8f0dc">
      <defs><Rg id="bg" a={[0.34, 0.5, 0.8]} s={[[0, '#fffaf0'], [1, '#eddfc0']]} /><clipPath id="in"><path d={IN} /></clipPath><Lg id="cv" s={[[0, '#d8ecf6'], [1, '#8fc0dc']]} /><pattern id="wd" width={30} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(80)"><path d="M0 7H30" stroke="#8a5428" strokeWidth={2.4} opacity={0.5} /></pattern><pattern id="gd" width={48} height={48} patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#b8a070" strokeWidth={1.6} fill="none" opacity={0.3} /></pattern></defs><Full f="url(#bg)" /><Full f="url(#gd)" />
      <path d={`M${X - 340} ${Y - 236}C${X - 470} ${Y - 90} ${X - 470} ${Y + 90} ${X - 340} ${Y + 236}H${X + 340}C${X + 470} ${Y + 90} ${X + 470} ${Y - 90} ${X + 340} ${Y - 236}Z`} fill="#d9a060" stroke={K} strokeWidth={7} /><path d={`M${X - 340} ${Y - 236}C${X - 470} ${Y - 90} ${X - 470} ${Y + 90} ${X - 340} ${Y + 236}H${X + 340}C${X + 470} ${Y + 90} ${X + 470} ${Y - 90} ${X + 340} ${Y - 236}Z`} fill="url(#wd)" /><path d={IN} fill="url(#cv)" stroke={K} strokeWidth={6} />
      <g clipPath="url(#in)">{ar(6, (i) => { const k = mod(t * 4 / 1 * 1 - i * 1 + 0) * 0 + (i + u) / 6, o = (1 - k) * 0.75; return <g key={i}><path d={`M${f1(X - 340)} ${f1(Y - 236 + k * 480)}Q${X} ${f1(Y - 180 + k * 560)} ${f1(X + 340)} ${f1(Y - 236 + k * 480)}`} stroke="#2f7fb0" strokeWidth={f1(13 - k * 7)} fill="none" opacity={f1(o)} strokeLinecap="round" /><path d={`M${f1(X - 340)} ${f1(Y + 236 - k * 400)}Q${X} ${f1(Y + 180 - k * 440)} ${f1(X + 340)} ${f1(Y + 236 - k * 400)}`} stroke="#e0803c" strokeWidth={f1(9 - k * 5)} fill="none" opacity={f1(o * 0.75)} strokeDasharray="26 16" strokeLinecap="round" /></g>; })}{rng(5, 70, (r, i) => { const x = X - 360 + r() * 720, y0 = r(), y = Y - 220 + y0 * 440, d = Math.sin(TAU * (u - y0 * 1.3)) * Math.exp(-((mod(u - y0 * 0.5)) * 2)) * 24; return <circle key={i} cx={f1(x)} cy={f1(y + d)} r={f1(3 + r() * 4)} fill={K} opacity={0.35} />; })}</g>
      <path d={`M${X - 352} ${Y - 244}Q${X} ${f1(Y - 244 + vb * 2)} ${X + 352} ${Y - 244}`} stroke={K} strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${X - 352} ${Y - 244}Q${X} ${f1(Y - 244 + vb * 2)} ${X + 352} ${Y - 244}`} stroke="#fff3d8" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${X - 352} ${Y + 244}Q${X} ${f1(Y + 244 + vb)} ${X + 352} ${Y + 244}`} stroke={K} strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${X - 352} ${Y + 244}Q${X} ${f1(Y + 244 + vb)} ${X + 352} ${Y + 244}`} stroke="#fff3d8" strokeWidth={13} fill="none" strokeLinecap="round" />
      {[-1, 1].map((s) => [-1, 1].map((v) => ar(3, (i) => <circle key={s + '' + v + i} cx={X + s * (352 + i * 15)} cy={Y + v * (210 - i * 40)} r={11} fill="#e8b84a" stroke={K} strokeWidth={4} />)))}{[-1, 1].map((s) => <path key={s} d={`M${X + s * 250} ${Y + 262}L${X + s * 330} ${Y + 420}H${X + s * 270}L${X + s * 190} ${Y + 262}Z`} fill="#b8743c" stroke={K} strokeWidth={6} />)}
      <g transform={`translate(${X + 330} ${Y - 420}) rotate(${f1(-32 + up * 34)}) translate(-230 0)`}><path d="M0 -12H230V12H0Z" fill="#e0a868" stroke={K} strokeWidth={6} /><path d="M150 -14H230V14H150Z" fill="#d8402f" stroke={K} strokeWidth={6} /><ellipse cx={-10} rx={34} ry={27} fill="#f2cf9a" stroke={K} strokeWidth={6} /></g>{ar(3, (i) => <path key={i} d={`M${X + 200 - i * 26} ${Y - 286 - i * 18}A${60 + i * 40} ${60 + i * 40} 0 0 1 ${X + 300 + i * 26} ${Y - 300 - i * 20}`} stroke="#e0803c" strokeWidth={8} fill="none" strokeLinecap="round" opacity={f1(Math.exp(-u * 4) * (1 - i * 0.2))} />)}
      {[[1190, 300, 0], [1190, 560, 1], [1190, 820, 2]].map(([x, y, k], i) => { const p = [[X + 340, Y - 244], [X + 420, Y], [X + 120, Y + 160]][i]; return <g key={i}><path d={`M${p[0]} ${p[1]}L${x - 140} ${y}H${x - 56}`} stroke={K} strokeWidth={4} strokeDasharray="5 12" strokeLinecap="round" fill="none" /><circle cx={x} cy={y} r={54} fill="#fffaf0" stroke={K} strokeWidth={6} />{k === 0 ? <path d={`M${x - 34} ${y}Q${x} ${f1(y + vb * 1.5)} ${x + 34} ${y}`} stroke="#d8402f" strokeWidth={9} fill="none" strokeLinecap="round" /> : k === 1 ? <g><rect x={x - 28} y={y - 26} width={56} height={52} rx={6} fill="#d9a060" stroke={K} strokeWidth={4} /><path d={`M${x - 20} ${y - 10}q20 -8 40 0M${x - 20} ${y + 8}q20 8 40 0`} stroke="#8a5428" strokeWidth={4} fill="none" /></g> : <path d={'M' + ar(25, (j) => `${f1(x - 36 + j * 3)} ${f1(y + Math.sin(j * 0.8 - TAU * 4 * t) * 20 * Math.sin((j / 24) * Math.PI))}`).join('L')} stroke="#2f7fb0" strokeWidth={6} fill="none" strokeLinejoin="round" />}</g>; })}
    </Svg>
  );
};
