import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const CL = (() => { const o: A = [], s = 74; for (let j = -1; j < 12; j++) for (let i = -1; i < 17; i++) o.push([i * s * 1.732 + (j % 2 ? s * 0.866 : 0), j * s * 1.5]); return o; })();
export const P0305CoreHoneycomb = () => {
  const t = useT(), s = 74, hx = (x: number, y: number, r: number) => arr(6, (k: number) => [x + r * Math.cos(Math.PI / 6 + (k * Math.PI) / 3), y + r * Math.sin(Math.PI / 6 + (k * Math.PI) / 3)]), lx = 960 + 900 * Math.cos(TAU * t), ly = 540 + 480 * Math.sin(TAU * t);
  return <S bg="#dff0f8"><g transform="rotate(-7 960 540) scale(1.06)">{CL.map(([x, y]: A, i: number) => { const d = Math.hypot(x - 1120, y - 470), rp = Math.sin(TAU * (d / 420 - t * 3)) * Math.exp(-d / 900), dep = 0.52 + 0.06 * rp, dx = cl((x - lx) / 1500, -1, 1), dy = cl((y - ly) / 1000, -1, 1), O = hx(x, y, s * 0.94), I = hx(x + dx * 17, y + dy * 17, s * dep), lt = 1 - cl(Math.hypot(x - lx, y - ly) / 1300); return <g key={i}>{O.map((p: A, k: number) => { const q = O[(k + 1) % 6], a = I[k], b = I[(k + 1) % 6], n = Math.PI / 6 + ((k + 0.5) * Math.PI) / 3, f = Math.cos(n) * dx * -1 + Math.sin(n) * dy * -1, v = cl(0.42 - f * 0.75 + lt * 0.25); return <path key={k} d={pl([p, q, b, a], true)} fill={mix('#3f7fa8', '#f4fbff', v)} />; })}<path d={pl(I, true)} fill={mix('#1f4f74', '#8fc8e4', lt * 0.8 + rp * 0.2)} /><path d={pl(O, true)} fill="none" stroke={mix('#b9dcee', '#ffffff', lt)} strokeWidth={9 + rp * 3} strokeLinejoin="round" /></g>; })}</g><RG id="gw" s={['#ffffff', '#ffffff']} o={[0.35, 0]} /><ellipse cx={lx} cy={ly} rx={700} ry={520} fill="url(#gw)" /><Vig c="#123a58" o={0.5} /></S>;
};
