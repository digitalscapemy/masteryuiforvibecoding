import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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

export const X0532DecoLanternPattern: React.FC = () => {
  const t = useT(), G = '#e2b75a', cw = 240, ch = 270;
  const L = (p: number, k: any, x: number, y: number) => { const g = 0.5 + 0.5 * wave(t, 2, p); return <g key={k} transform={`translate(${f1(x)} ${f1(y)})`}><path d="M0 -96V-70" stroke={G} strokeWidth={4} /><path d="M-30 -70H30L22 -56H-22Z" fill={G} /><path d="M-26 -52H26L74 -14V14L26 52H-26L-74 14V-14Z" fill={mix('#0f5a48', '#d9482f', 0.25 + g * 0.6)} stroke={G} strokeWidth={4} strokeLinejoin="round" />{[-1, 1].map((s) => <path key={s} d={`M${s * 9} -52L${s * 24} -14V14L${s * 9} 52M${s * 18} -52L${s * 49} -14V14L${s * 18} 52`} stroke={G} strokeWidth={2.6} fill="none" />)}<path d="M-74 -14H74M-74 14H74" stroke={G} strokeWidth={2.6} /><path d="M0 -12L12 0L0 12L-12 0Z" fill={mix(G, '#fff8dc', g)} /><path d="M-22 56H22L30 70H-30Z" fill={G} />{[-18, -9, 0, 9, 18].map((u) => <path key={u} d={`M${u} 72V${f1(108 - Math.abs(u) * 0.9)}`} stroke={G} strokeWidth={4} strokeLinecap="round" />)}</g>; };
  return (
    <Svg bg="#0a3a30">
      <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#0e4a3c'], [0.5, '#0a3a30'], [1, '#072a24']]} /><pattern id="fan" width={cw} height={ch} patternUnits="userSpaceOnUse"><g fill="none" stroke={G} strokeWidth={2} opacity={0.32}>{[0, cw / 2, cw].map((x, i) => [0, 1].map((m) => { const y = i % 2 ? ch / 2 + m * ch : m * ch; return <g key={i + '-' + m}>{[1, 0.8, 0.6, 0.4, 0.2].map((s) => <path key={s} d={`M${x - 120 * s} ${y}A${120 * s} ${120 * s} 0 0 1 ${x + 120 * s} ${y}`} />)}</g>; }))}</g></pattern></defs>
      <Full f="url(#bg)" /><Full f="url(#fan)" />
      {ar(6, (r) => ar(9, (c) => { const o = r % 2, p = c * 0.125 + r * 0.25; return L(p, r + '-' + c, c * cw + (o ? cw / 2 : 0), r * 216 + 8 + (o ? 1 : -1) * wave(t, 1, 0) * 17); }))}
    </Svg>
  );
};
