import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik kebal gelap: sinar laser menyapu bersilang mengelilingi alas pameran yang kosong. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const F = 1250, cam = (x: number, y: number, z: number) => { const cy = Math.cos(0.36), sy = Math.sin(0.36), Y = y - 330, Z = z + 980, yy = Y * cy + Z * sy, zz = Z * cy - Y * sy; return [960 + x * F / zz, 900 - yy * F / zz] as const; };
const HS = many(6, 60, (r) => ({x: (r() - 0.5) * 1800, y: r() * 500, z: r() * 1100, p: r()}));
const A = 900, D = 1100;

export const W234LaserVault: React.FC = () => {
  const t = useT();
  const LS = [...seq(5).map((i) => ({a: [-A, 90 + i * 85, 200 + i * 170 + wave(t, 1, i * 0.2) * 150], b: [A, 90 + i * 85 + wave(t, 1, i * 0.13) * 40, 200 + i * 170 + wave(t, 1, i * 0.2 + 0.25) * 150]})), ...seq(5).map((i) => ({a: [-720 + i * 360 + wave(t, 1, i * 0.17) * 130, 0, 60], b: [-720 + i * 360 + wave(t, 1, i * 0.17 + 0.3) * 130, 480, D]})), ...seq(3).map((i) => ({a: [-A, 40 + i * 30, 120 + i * 60], b: [A * wave(t, 1, i / 3), 0, D * (0.5 + 0.4 * wave(t, 1, i / 3 + 0.25))]}))];
  const fl = (x: number, z: number) => cam(x, 0, z);
  return (
    <AbsoluteFill style={{background: '#0b0b10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('wb', 1, '#2b2c36', '#15161c')}{L('wf', 1, '#1c1d25', '#3a3b47')}{G('rg', '#ff2438 0 .5', '#ff2438 1 0')}{G('sp', '#eaf2ff 0 .5', '#eaf2ff 1 0')}{L('cn', 1, '#eaf2ff 0 .34', '#eaf2ff 1 .03')}{L('pd', 0, '#e9e9ee', '#9a9ba8 .5', '#4a4b58')}{G('vg', '#050508 .45 0', '#050508 1 .8')}
        </defs>
        <rect width={W} height={H} fill="#0b0b10" />
        <path d={pth([cam(-A, 520, D), cam(A, 520, D), cam(A, 0, D), cam(-A, 0, D)])} fill="url(#wb)" /><path d={pth([cam(-A, 520, D), cam(-A, 0, D), cam(-A, 0, -600), cam(-A, 520, -600)])} fill="#1a1b22" /><path d={pth([cam(A, 520, D), cam(A, 0, D), cam(A, 0, -600), cam(A, 520, -600)])} fill="#17181f" />
        <path d={pth([cam(-A, 0, D), cam(A, 0, D), cam(A, 0, -600), cam(-A, 0, -600)])} fill="url(#wf)" />
        {seq(10).map((i) => <path key={i} d={pth([fl(-A + i * 200, D), fl(-A + i * 200, -600)], false) + pth([fl(-A, D - i * 158), fl(A, D - i * 158)], false)} stroke="#0b0b10" strokeWidth={4} opacity={0.7} />)}{seq(8).map((i) => <path key={i} d={pth([cam(-A + 60 + i * 230, 470, D), cam(-A + 230 + i * 230, 470, D), cam(-A + 230 + i * 230, 60, D), cam(-A + 60 + i * 230, 60, D)])} fill="#23242d" stroke="#3a3b47" strokeWidth={3} />)}
        {(() => { const [x, y] = fl(0, 520); return <g><path d={`M${x - 26} -20H${x + 26}L${x + 250} ${y}A250 74 0 0 1 ${x - 250} ${y}Z`} fill="url(#cn)" /><ellipse cx={x} cy={y} rx={300} ry={92} fill="url(#sp)" /></g>; })()}
        {LS.map((l, i) => { const a = fl(l.a[0], l.a[2]), b = fl(l.b[0], l.b[2]); return <path key={i} d={pth([a, b], false)} stroke="#ff2438" strokeWidth={16} opacity={0.07} />; })}
        {(() => { const s = (x: number, y: number, z: number) => cam(x, y, z), w = 120, g = (y0: number, y1: number, k: number, f: string, r: string, tp: string) => <g><path d={pth([s(-k, y0, 520 - k), s(k, y0, 520 - k), s(k, y1, 520 - k), s(-k, y1, 520 - k)])} fill={f} /><path d={pth([s(-k, y1, 520 - k), s(k, y1, 520 - k), s(k, y1, 520 + k), s(-k, y1, 520 + k)])} fill={tp} /></g>; return <g><ellipse cx={fl(0, 520)[0]} cy={fl(0, 470)[1]} rx={190} ry={50} fill="#000" opacity={0.6} />{g(0, 26, w + 30, 'url(#pd)', '#777', '#d9d9e0')}{g(26, 190, w - 10, 'url(#pd)', '#777', '#fff')}{g(190, 214, w + 14, '#c9c9d4', '#777', '#ffffff')}<path d={pth([s(-66, 215, 454), s(66, 215, 454), s(66, 215, 586), s(-66, 215, 586)])} fill="#8a1a2a" /><path d={pth([s(-46, 216, 474), s(46, 216, 474), s(46, 216, 566), s(-46, 216, 566)])} fill="#c42a3e" /><ellipse cx={s(0, 217, 520)[0]} cy={s(0, 217, 520)[1]} rx={42} ry={18} fill="#6a1020" /></g>; })()}
        {LS.map((l, i) => { const a = cam(l.a[0], l.a[1], l.a[2]), b = cam(l.b[0], l.b[1], l.b[2]), o = 0.82 + 0.18 * wave(t, 9, i * 0.31); return <g key={i} strokeLinecap="round" opacity={o}><path d={pth([a, b], false)} stroke="#ff2438" strokeWidth={22} opacity={0.12} /><path d={pth([a, b], false)} stroke="#ff2438" strokeWidth={8} opacity={0.5} /><path d={pth([a, b], false)} stroke="#ffd0d4" strokeWidth={2.6} />{[a, b].map((p, k) => <g key={k}><circle cx={p[0]} cy={p[1]} r={46} fill="url(#rg)" /><circle cx={p[0]} cy={p[1]} r={6} fill="#fff" /></g>)}</g>; })}
        {HS.map((h, i) => { const [x, y] = cam(h.x + wave(t, 1, h.p) * 40, h.y, h.z); return <circle key={i} cx={x} cy={y} r={2.4} fill="#ff9aa4" opacity={0.3 + 0.3 * wave(t, 2, h.p)} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
