import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Dewan bank perspektif satu titik: bidai kaunter turun satu demi satu menuju hujung, lampu padam bersama. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const F = 900, VX = 960, VY = 470;
const P = (x: number, y: number, z: number) => [VX + x * F / z, VY + y * F / z] as const;
const qd = (a: readonly number[], b: readonly number[], c: readonly number[], d: readonly number[]) => pth([a, b, c, d]);
const N = 8, Z0 = 370, DZ = 330;
const wall = (s: number, z0: number, z1: number, y0: number, y1: number, x = 760) => qd(P(s * x, y0, z0), P(s * x, y0, z1), P(s * x, y1, z1), P(s * x, y1, z0));

export const W218TellerShutters: React.FC = () => {
  const t = useT();
  const dn = (i: number) => ss(0.09 + i * 0.05, 0.17 + i * 0.05, t) - ss(0.62 + i * 0.035, 0.72 + i * 0.035, t);
  const avg = seq(N).reduce((a, i) => a + dn(i), 0) / N;
  return (
    <AbsoluteFill style={{background: '#1a0f0c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('fl', 1, '#1d120f', '#5a3a2a')}{L('ce', 1, '#3d2a22', '#150c0a')}{G('eg', '#ffe9b8 0 .9', '#ffd98a .4 .3', '#ffd98a 1 0')}{L('wd', 1, '#8a4a2c', '#4a2214')}{G('vg', '#080403 .5 0', '#080403 1 .7')}
        </defs>
        <path d={qd(P(-760, 430, 560), P(760, 430, 560), P(760, 430, 3100), P(-760, 430, 3100))} fill="url(#fl)" />
        {seq(11).map((i) => seq(8).map((j) => (i + j) % 2 ? <path key={`${i}-${j}`} d={qd(P(-760 + j * 190, 430, 560 + i * 230), P(-570 + j * 190, 430, 560 + i * 230), P(-570 + j * 190, 430, 790 + i * 230), P(-760 + j * 190, 430, 790 + i * 230))} fill="#c98f5a" opacity={0.28 * (1 - avg * 0.55)} /> : null))}
        <path d={qd(P(-760, -560, 560), P(760, -560, 560), P(760, -560, 3100), P(-760, -560, 3100))} fill="url(#ce)" />
        <path d={qd(P(-760, -560, 3100), P(760, -560, 3100), P(760, 430, 3100), P(-760, 430, 3100))} fill="#6a3a24" />
        {(() => { const [x, y] = P(0, -80, 3090); return <g><circle cx={x} cy={y} r={210} fill="url(#eg)" opacity={0.5} /><circle cx={x} cy={y} r={46} fill="#fff3d0" stroke="#c98f5a" strokeWidth={8} /><path d={`M${x} ${y}L${x + Math.sin(t * TAU) * 32} ${y - Math.cos(t * TAU) * 32}M${x} ${y}L${x + 14} ${y - 12}`} stroke="#3a1c10" strokeWidth={5} strokeLinecap="round" /><path d={qd(P(-120, 120, 3090), P(120, 120, 3090), P(120, 430, 3090), P(-120, 430, 3090))} fill="#3a1c10" /></g>; })()}
        {seq(N).map((k) => N - 1 - k).map((i) => { const z0 = Z0 + i * DZ, z1 = z0 + DZ, d = dn(i), lit = 1 - d * 0.88; return <g key={i}>{[-1, 1].map((s) => <g key={s}>
          <path d={wall(s, z0, z1, -560, 430)} fill={mix('#1f0f0a', '#7a4026', 0.35 + lit * 0.65)} />
          <path d={wall(s, z0 + 44, z1 - 30, -260, 90)} fill={mix('#120a08', '#ffd98a', lit)} /><path d={wall(s, z0 + 60, z1 - 46, -60, 90)} fill={mix('#0c0605', '#b9783f', lit)} opacity={0.8} /><path d={wall(s, z0 + 120, z0 + 150, -190, -60)} fill="#5a2c18" opacity={0.6} /><path d={wall(s, z0 + 190, z0 + 260, -160, -60)} fill="#2f6a55" opacity={0.7} />
          <path d={wall(s, z0 + 44, z1 - 30, -260, -260 + 350 * d)} fill={mix('#4d6a60', '#9ec2b2', 0.3 + lit * 0.5)} />{seq(14).map((q) => { const y = -260 + (350 * d) * (q + 1) / 14, a = P(s * 758, y, z0 + 44), b = P(s * 758, y, z1 - 30); return <path key={q} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#263a34" strokeWidth={Math.max(1, 2600 / z0)} opacity={d > 0.02 ? 0.75 : 0} />; })}
          <path d={wall(s, z0 + 44, z1 - 30, -270 + 350 * d, -252 + 350 * d)} fill="#e9d9a8" /><path d={wall(s, z0 + 36, z1 - 22, -300, -256)} fill="#d9a24a" />
          <path d={wall(s, z0, z0 + 40, -400, 430, 735)} fill={mix('#2a140c', '#a9643a', 0.3 + lit * 0.7)} /><path d={qd(P(s * 735, -400, z0), P(s * 760, -400, z0), P(s * 760, 430, z0), P(s * 735, 430, z0))} fill="#3a1c10" />
          <path d={qd(P(s * 760, 90, z0), P(s * 640, 90, z0), P(s * 640, 90, z1), P(s * 760, 90, z1))} fill={mix('#4a2a1a', '#ffe0a0', lit * 0.8)} /><path d={wall(s, z0, z1, 90, 120, 640)} fill="#e0b060" /><path d={wall(s, z0, z1, 120, 430, 660)} fill={mix('#2a130b', '#8a4a2c', 0.3 + lit * 0.7)} /><path d={wall(s, z0 + 40, z1 - 40, 170, 380, 658)} fill={mix('#1c0d08', '#5f2f1b', 0.3 + lit * 0.7)} />
        </g>)}
          {(() => { const zz = z0 + DZ / 2, [x, y] = P(0, -470, zz), r = 62 * F / zz, [, y0] = P(0, -560, zz); return <g><path d={`M${x} ${y0}V${y}`} stroke="#2a140c" strokeWidth={Math.max(2, 5000 / zz)} /><circle cx={x} cy={y} r={r * 3.6} fill="url(#eg)" opacity={lit * 0.55} /><path d={`M${x - r} ${y}Q${x} ${y - r * 1.3} ${x + r} ${y}Z`} fill="#c98f3a" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.34} fill={mix('#4a3420', '#fff3d0', lit)} /></g>; })()}
        </g>; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
