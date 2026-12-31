import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik kosong selepas berpindah: petak cahaya tingkap merentas dinding dan lantai, habuk terapung, langsir beralun. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const F = 1150, P = (x: number, y: number, z: number) => [960 + x * F / z, 500 + y * F / z] as const;
const DU = many(4, 90, (r) => ({x: (r() - 0.5) * 1200, y: -330 + r() * 620, z: 800 + r() * 900, p: r(), s: 2 + r() * 4}));
const q = (a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[]) => pth([a, b, c, d]);
const WLP = many(7, 60, (r) => ({x: r() * W, y: r() * 700, r: 40 + r() * 130, o: r() * 0.03}));

export const W264VacantRoom: React.FC = () => {
  const t = useT();
  const X = 820, T = -430, B = 330, Z0 = 600, Z1 = 1750, sh = wave(t, 1) * 150, li = 0.85 + 0.15 * wave(t, 1, 0.3), cu = wave(t, 2) * 26;
  const Beam = (dx: number) => { const fx = -250 + sh + dx, fz = 1150; return [P(fx, B, fz), P(fx + 170, B, fz), P(fx + 300, B, fz + 330), P(fx + 130, B, fz + 330)]; };
  return (
    <AbsoluteFill style={{background: '#c9b8a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('wb', 1, '#e8d3bd', '#d3b89e')}{L('wl', 0, '#a8917d', '#cdb49c')}{L('wr', 0, '#d9bfa6', '#b39a84')}{L('fl', 1, '#a5764e', '#6b472c')}{L('ce', 1, '#cbb8a6', '#e3d3c2')}{G('lt', '#fff0cf 0 .8', '#fff0cf 1 0')}{L('ry', 2, '#fff4d9 0 .5', '#fff4d9 1 0')}{L('sk', 1, '#a9d3ee', '#fff0d4')}{G('vg', '#2a1a10 .5 0', '#2a1a10 1 .55')}<clipPath id="bw"><path d={q(P(-X, T, Z1), P(X, T, Z1), P(X, B, Z1), P(-X, B, Z1))} /></clipPath><clipPath id="fc"><path d={q(P(-X, B, Z1), P(X, B, Z1), P(X, B, Z0), P(-X, B, Z0))} /></clipPath>
        </defs>
        <path d={q(P(-X, T, Z0), P(X, T, Z0), P(X, T, Z1), P(-X, T, Z1))} fill="url(#ce)" /><path d={q(P(-X, B, Z1), P(X, B, Z1), P(X, B, Z0), P(-X, B, Z0))} fill="url(#fl)" />
        <g clipPath="url(#fc)">{seq(18).map((i) => <path key={i} d={pth([P(-X + i * 97, B, Z1), P(-X + i * 97, B, Z0)], false)} stroke="#4a2f1c" strokeWidth={3} opacity={0.7} />)}{seq(46).map((i) => { const c = i % 17, z = Z0 + ((i * 263) % 1150); return <path key={i} d={pth([P(-X + c * 97, B, z), P(-X + c * 97 + 97, B, z)], false)} stroke="#4a2f1c" strokeWidth={3} opacity={0.6} />; })}{seq(17).map((i) => i % 3 === 0 ? <path key={i} d={q(P(-X + i * 97, B, Z1), P(-X + i * 97 + 97, B, Z1), P(-X + i * 97 + 97, B, Z0), P(-X + i * 97, B, Z0))} fill="#fff" opacity={0.06} /> : null)}</g>
        <path d={q(P(-X, T, Z1), P(X, T, Z1), P(X, B, Z1), P(-X, B, Z1))} fill="url(#wb)" />{WLP.map((w, i) => <circle key={i} cx={w.x} cy={w.y} r={w.r} fill={i % 2 ? '#fff' : '#6b472c'} opacity={w.o} clipPath="url(#bw)" />)}
        <path d={q(P(-X, T, Z0), P(-X, T, Z1), P(-X, B, Z1), P(-X, B, Z0))} fill="url(#wl)" /><path d={q(P(X, T, Z0), P(X, T, Z1), P(X, B, Z1), P(X, B, Z0))} fill="url(#wr)" />
        {[[-420, -190, 230, 170], [40, -230, 180, 240]].map(([x, y, w, h], i) => <g key={i}><path d={q(P(x, y, Z1), P(x + w, y, Z1), P(x + w, y + h, Z1), P(x, y + h, Z1))} fill="#f0dfcb" /><path d={q(P(x, y, Z1), P(x + w, y, Z1), P(x + w, y + h, Z1), P(x, y + h, Z1))} fill="none" stroke="#bfa48a" strokeWidth={3} /><circle cx={P(x + w / 2, y - 16, Z1)[0]} cy={P(0, y - 16, Z1)[1]} r={4} fill="#5a4030" /></g>)}
        <path d={q(P(-X, B - 34, Z1), P(X, B - 34, Z1), P(X, B, Z1), P(-X, B, Z1))} fill="#f3e8da" /><path d={q(P(-X, B - 34, Z0), P(-X, B - 34, Z1), P(-X, B, Z1), P(-X, B, Z0))} fill="#d3c2ae" /><path d={q(P(X, B - 34, Z0), P(X, B - 34, Z1), P(X, B, Z1), P(X, B, Z0))} fill="#dccbb8" />
        {(() => { const a = P(-X, -300, 900), b = P(-X, -300, 1420), c = P(-X, 130, 1420), d = P(-X, 130, 900), m = P(-X, -300, 1140), n = P(-X, 130, 1140); return <g><path d={q(a, b, c, d)} fill="url(#sk)" /><path d={q(a, b, c, d)} fill="none" stroke="#fffaf0" strokeWidth={17} /><path d={pth([m, n], false) + pth([P(-X, -90, 900), P(-X, -90, 1420)], false)} stroke="#fffaf0" strokeWidth={11} /><path d={`M${a[0] - 30} ${a[1] - 30}Q${a[0] + 20 + cu} ${(a[1] + d[1]) / 2} ${a[0] - 10 + cu * 1.6} ${d[1] + 90}L${a[0] - 130} ${d[1] + 130}V${a[1] - 60}Z`} fill="#fff6e6" opacity={0.75} /><path d={`M${b[0] + 6} ${b[1] - 14}Q${b[0] - 22 + cu * 0.5} ${(b[1] + c[1]) / 2} ${b[0] - 4 + cu * 0.8} ${c[1] + 44}L${b[0] + 34} ${c[1] + 40}V${b[1] - 10}Z`} fill="#fff6e6" opacity={0.7} /></g>; })()}
        <g opacity={li}><g clipPath="url(#fc)">{[0, 210].map((d) => <path key={d} d={pth(Beam(d))} fill="#ffe9b8" opacity={0.75} />)}</g><g clipPath="url(#bw)">{[0, 210].map((d) => [0, 1].map((r) => { const x = -60 + sh * 1.2 + d * 1.1, y = -60 + r * 150; return <path key={`${d}-${r}`} d={q(P(x, y, Z1), P(x + 180, y + 30, Z1), P(x + 180, y + 160, Z1), P(x, y + 130, Z1))} fill="#fff2cf" opacity={0.42} />; }))}</g>
        <path d={pth([P(-X, -300, 900), P(-X, 130, 900), Beam(0)[0], Beam(210)[1], P(-X, -300, 1420)])} fill="url(#ry)" opacity={0.5} /></g>
        <g transform={`translate(${P(470, B, 1300)[0]} ${P(0, B, 1300)[1]})`}><ellipse cx={20} cy={2} rx={130} ry={16} fill="#2a1a10" opacity={0.4} /><path d="M-90 0V-110H70V0Z" fill="#c9965f" /><path d="M70 0V-110L110 -128V-22Z" fill="#a3733f" /><path d="M-90 -110L-50 -128H110L70 -110Z" fill="#8a5a30" /><path d="M-90 -110L-124 -146L-80 -160L-50 -128Z" fill="#dcae78" /><path d="M-22 -110H6V-62H-22Z" fill="#e8cf9e" /></g>
        <path d={`M${P(0, T, 1250)[0]} ${P(0, T, 1250)[1]}Q${960 + wave(t, 1) * 5} 180 ${960 + wave(t, 1) * 7} 206`} stroke="#5a4030" strokeWidth={5} fill="none" /><circle cx={960 + wave(t, 1) * 7} cy={226} r={18} fill="#efe3d0" stroke="#5a4030" strokeWidth={4} /><rect x={950 + wave(t, 1) * 7} y={196} width={20} height={16} fill="#5a4030" />
        {DU.map((d, i) => { const [x, y] = P(d.x + wave(t, 1, d.p) * 60, d.y + wave(t, 1, d.p + 0.3) * 40, d.z); return <circle key={i} cx={x} cy={y} r={d.s * 900 / d.z} fill="#fff6dc" opacity={0.3 + 0.35 * wave(t, 2, d.p)} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
