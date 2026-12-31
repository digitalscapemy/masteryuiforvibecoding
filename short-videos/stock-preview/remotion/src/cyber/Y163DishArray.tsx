import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: barisan piring antena gurun berpaling serentak di bawah pusaran bintang. */
type P = [number, number];
const r0 = mulberry32(163);
const STAR = Array.from({length: 230}, () => ({a: r0() * TAU, d: 90 + Math.sqrt(r0()) * 1500, s: 0.8 + r0() * 2.6, L: 0.05 + r0() * 0.12, c: ['#fff', '#ffe0c8', '#cfd4ff'][Math.floor(r0() * 3)]}));
const hx = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
const mix = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => Math.round(hx(a, i) + (hx(b, i) - hx(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join('');
const HILL: P[] = [[0, 690], [160, 600], [320, 670], [500, 560], [690, 680], [900, 620], [1080, 690], [1290, 570], [1500, 680], [1720, 590], [1920, 660]];

const Dish: React.FC<{x: number; y: number; s: number; yaw: number; el: number; f: number}> = ({x, y, s, yaw, el, f}) => {
  // paksi piring dalam 3D: n; tepi = bulatan jejari R berserenjang dengan n, pusat dalam = -dep*n
  const R = 170, dep = 62, n = [Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el)], u = [Math.cos(yaw), 0, -Math.sin(yaw)], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  const pt = (r: number, a: number, k: number): number[] => [0, 1, 2].map((i) => u[i] * Math.cos(a) * r + v[i] * Math.sin(a) * r + n[i] * k), sc = (p: number[]): P => [p[0], -p[1] - 300];
  const M = 14, ring = (r: number, k: number) => Array.from({length: M}, (_, i) => pt(r, (i / M) * TAU, k)), A = ring(R, 0), B = ring(R * 0.55, -dep * 0.7), C0 = pt(0, 0, -dep);
  const li = [-0.55, 0.6, 0.58], sh = (a: number[], b: number[], c: number[], flip: number) => { const p = [0, 1, 2].map((i) => b[i] - a[i]), q = [0, 1, 2].map((i) => c[i] - a[i]), m = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...m) || 1; return 0.5 + 0.5 * flip * (m[0] * li[0] + m[1] * li[1] + m[2] * li[2]) / l; };
  const tr = (a: number[], b: number[], c: number[], k: string, flip: number, front: boolean) => { const p = [a, b, c].map(sc); const col = front ? mix('#4a3a80', '#fff3e6', (sh(a, b, c, flip) - 0.42) * 2.1) : mix('#2e2358', '#b79ac0', sh(a, b, c, -flip)); return <path key={k} d={`M${p.map((q) => q.map((w) => w.toFixed(1)).join(' ')).join('L')}Z`} fill={mix(col, '#7a5a9c', f)} stroke={mix(col, '#7a5a9c', f)} strokeWidth={1.2} />; };
  const facing = n[2] > 0, F = pt(0, 0, 120), tip = sc(F);
  const bowl = [...A.map((a, i) => { const j = (i + 1) % M; return [tr(a, A[j], B[i], `a${i}`, 1, facing), tr(A[j], B[j], B[i], `b${i}`, 1, facing)]; }).flat(), ...B.map((b, i) => tr(b, B[(i + 1) % M], C0, `c${i}`, 1, facing))];
  const feed = <g>{[0, 1, 2].map((i) => { const q = sc(pt(R * 0.8, (i / 3) * TAU + 0.5, -10)); return <path key={i} d={`M${q.join(' ')}L${tip.join(' ')}`} stroke={mix('#3a2a60', '#6a4a8c', f)} strokeWidth={7} />; })}<circle cx={tip[0]} cy={tip[1]} r={12} fill={mix('#ff8f6b', '#7a5a9c', f)} /></g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 14L0 -10L170 14L20 44Z" fill="#1d1440" opacity={0.4} /><path d="M-84 0L-24 -190H0V0Z" fill={mix('#c9a3b8', '#7a5a9c', f)} /><path d="M0 0V-190H24L84 0Z" fill={mix('#5a4380', '#7a5a9c', f)} /><path d="M-36 -190H36L26 -262H-26Z" fill={mix('#8a6aa0', '#7a5a9c', f)} /><path d="M0 -190H36L26 -262H0Z" fill={mix('#4a3570', '#7a5a9c', f)} />{facing ? <>{bowl}{feed}</> : <>{feed}{bowl}</>}</g>;
};

export const Y163DishArray: React.FC = () => {
  const t = useT();
  const yaw = wave(t, 1, 0.14) * 0.95, el = 0.62 + 0.16 * wave(t, 1, 0.25);
  const D = [[1660, 730, 0.4, 0.62], [1330, 742, 0.46, 0.55], [990, 756, 0.55, 0.45], [640, 780, 0.68, 0.32], [1560, 850, 0.95, 0.14], [360, 940, 1.36, 0]];
  return (
    <AbsoluteFill style={{background: '#2a1b55'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140f38" /><stop offset=".45" stopColor="#47307c" /><stop offset=".8" stopColor="#e88f8a" /><stop offset="1" stopColor="#ffd0a0" /></linearGradient></defs>
        <rect width={W} height={760} fill="url(#sk)" />
        {STAR.map((s, i) => { const a = s.a + t * TAU / 1, x0 = 1120 + Math.cos(a) * s.d, y0 = 120 + Math.sin(a) * s.d; if (y0 > 700 || y0 < -20) return null; const o = Math.max(0, 1 - y0 / 640), a2 = a - s.L; return <path key={i} d={`M${x0.toFixed(1)} ${y0.toFixed(1)}A${s.d} ${s.d} 0 0 0 ${(1120 + Math.cos(a2) * s.d).toFixed(1)} ${(120 + Math.sin(a2) * s.d).toFixed(1)}`} stroke={s.c} strokeWidth={s.s} fill="none" opacity={o * 0.75} strokeLinecap="round" />; })}
        {HILL.slice(0, -1).map((h, i) => { const n = HILL[i + 1], m: P = [(h[0] + n[0]) / 2 + 24, 780], T = (a: P, b: P, c: P, f: string, k: number) => <path key={k} d={`M${a}L${b}L${c}Z`} fill={f} stroke={f} strokeWidth={1.2} />; return <g key={i}>{T(h, n, m, mix('#6a3f86', '#e58a94', 0.2 + (i % 2) * 0.35), 0)}{T(h, m, [h[0] - 40, 780], mix('#55327a', '#c9708c', 0.2 + (i % 3) * 0.14), 1)}{T(n, m, [n[0] + 40, 780], mix('#55327a', '#c9708c', 0.4 - (i % 3) * 0.12), 2)}</g>; })}
        {Array.from({length: 13 * 4}, (_, i) => { const c = i % 13, r = Math.floor(i / 13), y0 = [740, 800, 880, 980, 1090], q = (a: number, b: number): P => [a * 170 - 90 + (b % 2) * 50 + Math.sin(a * 7 + b * 3) * 26, y0[b] + (b && b < 4 ? Math.cos(a * 5 + b) * 12 : 0)], T = (a: P, b: P, d: P, k: number) => { const v = mix(mix('#e8a08a', '#5a2f62', (r + 0.4) / 4), '#ffd0a8', (Math.sin(i * 3.7 + k * 2.1) * 0.5 + 0.5) * 0.24); return <path key={k} d={`M${a}L${b}L${d}Z`} fill={v} stroke={v} strokeWidth={1.4} />; }; return <g key={i}>{T(q(c, r), q(c + 1, r), q(c, r + 1), 0)}{T(q(c + 1, r), q(c + 1, r + 1), q(c, r + 1), 1)}</g>; })}
        {D.map(([x, y, s, f], i) => <Dish key={i} x={x} y={y} s={s} yaw={yaw} el={el} f={f} />)}
        {D.map(([x, y, s], i) => <circle key={i} cx={x + 60 * s} cy={y - 30 * s} r={7 * s + 1} fill="#ff6b5a" opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, i * 0.17))} />)}
        {[[960, 960], [1220, 1010], [1800, 980], [720, 1030]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-16 0L-12 -110L0 -124V0Z" fill="#5f8a7a" /><path d="M0 0V-124L12 -110L16 0Z" fill="#33584f" /><path d="M-12 -50L-46 -56L-44 -92L-32 -90L-32 -70L-12 -66Z" fill="#4d7567" /><path d="M12 -40L42 -46L42 -80L32 -78L32 -60L12 -56Z" fill="#2b4b44" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
