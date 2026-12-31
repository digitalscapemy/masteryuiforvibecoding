import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bank ais low-poly mencair: sisi berfaset berkilau, titisan jatuh, lopak membesar dan ais membeku semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const iso = (x: number, y: number, z: number) => [690 + (x - y) * 0.9, 690 + (x + y) * 0.42 - z] as const;
const DR = many(5, 26, (r) => ({x: -230 + r() * 460, y: 170, p: r(), k: 2 + Math.floor(r() * 2), z: 60 + r() * 200}));
const FC = many(9, 90, (r) => [r(), r(), r()]);
const facet = (a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[], k: number, base: string, hi: string, t: number) => { const f = FC[k % 90], u = 0.25 + f[0] * 0.5, v = 0.25 + f[1] * 0.5, m = [0, 1].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v); return [[a, b], [b, c], [c, d], [d, a]].map(([p, q], i) => <path key={`${k}-${i}`} d={pth([p, q, m])} fill={mix(base, hi, 0.12 + FC[(k * 4 + i) % 90][2] * 0.6 + 0.22 * wave(t, 1, k * 0.11 + i * 0.25))} opacity={0.93} />); };

export const W228IceBank: React.FC = () => {
  const t = useT();
  const mt = 0.5 - 0.5 * Math.cos(TAU * t), S = 1 - mt * 0.36, sq = 1 + mt * 0.05;
  let kk = 0;
  const Bx = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, wob = 0) => { const zs = [z0 * S, z1 * S], w = wob * mt; kk += 3; const T1 = iso(x0 * sq, y1 * sq, zs[1] - w), T2 = iso(x1 * sq, y1 * sq, zs[1] + w * 0.4), T3 = iso(x1 * sq, y0 * sq, zs[1] - w * 0.7), T4 = iso(x0 * sq, y0 * sq, zs[1]), b1 = iso(x0 * sq, y1 * sq, zs[0]), b2 = iso(x1 * sq, y1 * sq, zs[0]), b3 = iso(x1 * sq, y0 * sq, zs[0]); return <g>{facet(b1, b2, T2, T1, kk, '#4a8fd6', '#c9f2ff', t)}{facet(b2, b3, T3, T2, kk + 1, '#3a5fb8', '#7fb8f0', t)}{facet(T1, T2, T3, T4, kk + 2, '#a9e3ff', '#ffffff', t)}</g>; };
  return (
    <AbsoluteFill style={{background: '#2a1a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#4a2f8f', '#2a1a5e .5', '#140c36')}{G('gl', '#8fd8ff 0 .55', '#8fd8ff 1 0')}{G('pd', '#c9f2ff 0 .85', '#6fb8f0 .75 .75', '#6fb8f0 1 .55')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {seq(9).map((i) => <path key={i} d={pth([[i * 260 - 200, 0], [i * 260 + 120, 0], [i * 260 - 60, 560]])} fill="#7a5fd0" opacity={0.08 + (i % 3) * 0.03} />)}
        <path d="M0 640L420 560L980 600L1500 540L1920 590V1080H0Z" fill="#23154f" /><path d="M420 560L980 600L640 1080H0ZM1500 540L1920 590V900Z" fill="#2d1c62" />
        <ellipse cx={690} cy={620} rx={760} ry={480} fill="url(#gl)" />
        <path d={(() => { const R = 1 + mt * 0.42; const p = seq(18).map((i) => { const a = i / 18 * TAU, q = 1 + 0.09 * Math.sin(i * 2.7) + 0.02 * wave(t, 2, i * 0.2); return [690 + Math.cos(a) * 400 * R * q, 760 + Math.sin(a) * 170 * R * q]; }); return pth(p); })()} fill="url(#pd)" />
        {seq(3).map((i) => { const u = fr(t * 3 + i / 3); return <ellipse key={i} cx={560 + i * 170} cy={880 + (i % 2) * 24} rx={u * 100} ry={u * 34} fill="none" stroke="#fff" strokeWidth={4} opacity={(1 - u) * 0.8} />; })}
        {Bx(-280, -170, 280, 190, 0, 26)}{Bx(-255, -150, 255, 165, 26, 52)}
        {Bx(-215, -120, 215, 70, 52, 280, 6)}
        {[-220, -122, -24, 74, 176].map((x, i) => <g key={x}>{Bx(x, 100, x + 44, 144, 52, 280, 12 + (i * 7) % 20)}</g>)}
        {Bx(-250, -140, 250, 160, 280, 322, 16)}
        {(() => { const z = 322 * S, h = 432 * S, a = iso(-262 * sq, 164 * sq, z), b = iso(262 * sq, 164 * sq, z), c = iso(mt * 20, 164 * sq, h), d = iso(262 * sq, -144 * sq, z), e = iso(mt * 20, -144 * sq, h); const lb = iso(-262 * sq, -144 * sq, z); return <g>{facet(a, c, e, lb, 74, '#a9e3ff', '#ffffff', t)}{facet(b, d, e, c, 70, '#3a5fb8', '#8fc8f7', t)}<path d={pth([a, b, c])} fill="#8fd0f7" /><path d={pth([a, iso(0, 164 * sq, z), c])} fill="#c9f2ff" opacity={0.75} /><path d={pth([iso(-120, 164 * sq, z), iso(60, 164 * sq, z), iso(-20, 164 * sq, (z + h) / 2)])} fill="#fff" opacity={0.6} /><path d={pth([a, b, c])} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} strokeLinejoin="round" /></g>; })()}
        {DR.map((d, i) => { const u = fr(d.p + t * d.k), z0 = 300 * S, z = z0 - Math.max(0, u - 0.35) ** 2 / 0.4225 * z0, [x, y] = iso(d.x, d.y, z), s = ss(0, 0.35, u) * (1 - ss(0.96, 1, u)); return <path key={i} transform={`translate(${x} ${y}) scale(${s * (0.8 + (i % 3) * 0.3)})`} d="M0 -22Q13 -2 11 7A11 11 0 0 1 -11 7Q-13 -2 0 -22Z" fill="#e3faff" />; })}
        {seq(12).map((i) => { const v = Math.exp(-(((fr(t * 2 + i * 0.29) - 0.5) / 0.06) ** 2)), [x, y] = iso(-240 + (i * 97) % 480, 160, 60 + (i * 71) % 260 * S); return <path key={i} transform={`translate(${x} ${y}) scale(${v})`} d="M0 -30L4 -4L30 0L4 4L0 30L-4 4L-30 0L-4 -4Z" fill="#fff" />; })}
      </svg>
    </AbsoluteFill>
  );
};
