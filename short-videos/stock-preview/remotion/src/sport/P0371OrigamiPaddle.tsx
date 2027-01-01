import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0371OrigamiPaddle = () => {
  const t = fr(useT() + 0.5), f = (a: number, b: number) => hold(t, a, a + 0.09, b, b + 0.07), k1 = f(0.06, 0.86), k2 = f(0.14, 0.79), k3 = f(0.22, 0.72), k4 = f(0.3, 0.65), CX = 1260, CY = 520, rot = lerp(-4, 12, hold(t, 0.32, 0.46, 0.58, 0.72)) + 1.2 * wave(t, 1);
  const flap = (a: A, b: A, p: A, k: number, c: string, back: string, key: A) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, u = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2, fx = a[0] + dx * u, fy = a[1] + dy * u, c0 = Math.cos(k * Math.PI), q = [fx + (p[0] - fx) * c0, fy + (p[1] - fy) * c0 - Math.sin(k * Math.PI) * 46]; return <g key={key}>{k > 0.5 && <path d={pl([a, b, [q[0] + 10, q[1] + 16]], true)} fill="#7a2a1c" opacity={0.18} />}<path d={pl([a, b, q], true)} fill={k > 0.5 ? back : c} stroke={k > 0.5 ? mix(back, '#000000', 0.12) : c} strokeWidth={2} strokeLinejoin="round" /></g>; };
  const C = '#1f9e94', B = '#37b8ac', B2 = '#2aa99e', w = 190, h = 270, hex: A = [[-w + 90, -h], [w - 90, -h], [w, -h + 90], [w, h - 190], [90, h], [-90, h], [-w, h - 190], [-w, -h + 90]];
  return <S bg="#ff9a80"><defs><RG id="bg" s={['#ffb8a0', '#ff8f74', '#ee7459']} c={[0.6, 0.4, 0.8]} /></defs><R f="url(#bg)" /><ellipse cx={CX + 20} cy={985} rx={350 - 90 * k4} ry={32} fill="#a33a24" opacity={0.28} />
    <g transform={`translate(${CX} ${CY + 8 * wave(t, 2)}) rotate(${rot})`}><path d={pl(hex, true)} fill="#7a2a1c" opacity={0.2} transform="translate(16 24)" />
      <g><path d={`M-44 ${h - 10}H44V${h - 10 + 190 * k4 + 1}H-44Z`} fill="#f7f0e2" /><path d={`M-44 ${h - 10}H0V${h - 10 + 190 * k4 + 1}H-44Z`} fill="#fffaf0" />{arr(5, (i: number) => <path key={i} d={`M-44 ${h + 20 + i * 34 * k4}L44 ${h - 2 + i * 34 * k4}`} stroke="#d8cdb8" strokeWidth={4} opacity={k4} />)}</g>
      <path d={pl(hex, true)} fill={C} /><path d={`M-${w} ${-h + 90}L0 -40L${-w + 90} ${-h}ZM${w} ${h - 190}L0 -40L90 ${h}Z`} fill="#fff" opacity={0.08} /><path d={`M${w} ${-h + 90}L0 -40L${w - 90} ${-h}ZM-${w} ${h - 190}L0 -40L-90 ${h}Z`} fill="#000" opacity={0.08} /><path d={`M0 ${-h}V${h}M${-w} ${-h + 90}L0 -40L${w} ${-h + 90}M${-w} ${h - 190}L0 -40L${w} ${h - 190}`} stroke="#146b64" strokeWidth={2.5} opacity={0.55} strokeDasharray="12 9" />
      {flap([-w, -h + 90], [-w + 90, -h], [-w, -h], k1, C, '#fff6e6', 1)}{flap([w - 90, -h], [w, -h + 90], [w, -h], k1, C, '#fff6e6', 2)}{flap([-90, h], [-w, h - 190], [-w, h], k2, C, '#fdeed6', 3)}{flap([w, h - 190], [90, h], [w, h], k2, C, '#fdeed6', 4)}
      <g opacity={k3}><path d={`M0 ${-40 - 120 * k3}L${120 * k3} -40L0 ${-40 + 140 * k3}L${-120 * k3} -40Z`} fill={B2} /><path d={`M0 ${-40 - 120 * k3}V${-40 + 140 * k3}L${-120 * k3} -40Z`} fill="#fff6e6" /><path d={`M0 ${-40 - 120 * k3}V${-40 + 140 * k3}L${120 * k3} -40Z`} fill={B} /></g></g>
    {(() => { const k = hold(t, 0.4, 0.5, 0.58, 0.66), y = 250 - 40 * Math.abs(wave(t, 3)); return <g transform={`translate(1640 ${y}) scale(${Math.max(0.001, k)}) rotate(${t * 360})`}><path d={pl(arr(10, (i: number) => [Math.cos((i / 10) * TAU) * 84, Math.sin((i / 10) * TAU) * 84]), true)} fill="#ffe15a" />{arr(10, (i: number) => <path key={i} d={`M0 0L${Math.cos((i / 10) * TAU) * 84} ${Math.sin((i / 10) * TAU) * 84}L${Math.cos(((i + 1) / 10) * TAU) * 84} ${Math.sin(((i + 1) / 10) * TAU) * 84}Z`} fill={i % 2 ? '#fff' : '#c98a10'} opacity={0.16 + (i % 3) * 0.05} />)}<path d={holesD(0, 0, 78, 0.5, 0.4, 20, 0.15)} fill="#a8740c" /></g>; })()}
    <path d={speckD(371, 900, 1, 2.6)} fill="#7a2a1c" opacity={0.1} /></S>;
};
