import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

/** mobail kinetik kotak dan simpul | palang berputar seimbang | galeri | depan | arca kinetik | hitam, merah, biru, kuning | kiri bawah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0292BowMobile: React.FC = () => {
  const t = useT();
type N = {k: 'bar'; l: number; r: number; a: N; b: N; d: number; sp: number} | {k: 'obj'; d: number; f: (c: number) => React.ReactNode};
  const disc = (c: string, r: number) => (q: number) => <ellipse rx={Math.max(3, Math.abs(q) * r)} ry={r} fill={q > 0 ? c : mix(c, '#101020', 0.25)} />, tri = (c: string, s: number) => (q: number) => <path d={`M0 ${-s}L${q * s} ${s * 0.7}L${-q * s * 0.8} ${s * 0.5}Z`} fill={q > 0 ? c : mix(c, '#101020', 0.25)} />;
  const cube = (c: string, r: string, s: number) => (q: number) => { const a = Math.acos(Math.max(-1, Math.min(1, q))) % (Math.PI / 2), w1 = Math.cos(a) * s * 1.4, w2 = Math.sin(a) * s * 1.4, x0 = -(w1 + w2) / 2; return <g><rect x={x0} y={-s * 0.7} width={w1} height={s * 1.4} fill={c} /><rect x={x0 + w1} y={-s * 0.7} width={w2} height={s * 1.4} fill={mix(c, '#101020', 0.28)} /><rect x={x0 + w1 * 0.42} y={-s * 0.7} width={w1 * 0.16} height={s * 1.4} fill={r} /><rect x={x0 + w1 + w2 * 0.42} y={-s * 0.7} width={w2 * 0.16} height={s * 1.4} fill={mix(r, '#101020', 0.28)} /></g>; };
  const bow = (c: string, s: number) => (q: number) => <g transform={`scale(${Math.abs(q) < 0.15 ? 0.15 : q} 1)`}><Bow x={0} y={10} s={s} c={c} /></g>;
  const R = '#e0322e', B = '#1f4fb8', Y = '#f6bd1c', K = '#1b1b22';
  const tree: N = {k: 'bar', d: 150, l: 330, r: 250, sp: 1, a: {k: 'bar', d: 130, l: 130, r: 170, sp: -1, a: {k: 'obj', d: 110, f: cube(R, '#ffffff', 62)}, b: {k: 'bar', d: 120, l: 96, r: 78, sp: 2, a: {k: 'obj', d: 90, f: disc(Y, 44)}, b: {k: 'obj', d: 150, f: tri(K, 46)}}}, b: {k: 'bar', d: 210, l: 120, r: 150, sp: -2, a: {k: 'obj', d: 96, f: bow(B, 0.8)}, b: {k: 'bar', d: 110, l: 84, r: 70, sp: 1, a: {k: 'obj', d: 120, f: cube(Y, K, 46)}, b: {k: 'obj', d: 70, f: disc(R, 34)}}}};
  const ren = (n: N, x: number, y: number, ph: number, key: string, sh: boolean): React.ReactNode => { const y2 = y + n.d; if (n.k === 'obj') return <g key={key}><path d={`M${x} ${y}V${y2}`} stroke={sh ? '#8a90a0' : K} strokeWidth={2.5} /><g transform={`translate(${x} ${y2 + 30})`}>{n.f(Math.cos(TAU * (t * 2 + ph)))}</g></g>; const c = Math.cos(TAU * (t * n.sp + ph)), ti = 5 * Math.sin(TAU * (t + ph)); const ax = x - n.l * c, bx = x + n.r * c, ay = y2 - ti * 2, by = y2 + ti * 2; return <g key={key}><path d={`M${x} ${y}V${y2 - 14}`} stroke={sh ? '#8a90a0' : K} strokeWidth={2.5} /><path d={`M${ax} ${ay}Q${x} ${y2 - 30} ${bx} ${by}`} stroke={sh ? '#8a90a0' : K} strokeWidth={6} fill="none" strokeLinecap="round" />{ren(n.a, ax, ay, ph + 0.17, key + 'a', sh)}{ren(n.b, bx, by, ph + 0.39, key + 'b', sh)}</g>; };
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#eef0f3'], [0.84, '#fbfbfc'], [0.842, '#d5d8de'], [1, '#e6e8ec']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><path d={pl([[1120, 0], [1920, 0], [1920, 907], [1500, 907]])} fill="#fff" opacity={0.6} />
    <rect x={150} y={640} width={330} height={268} fill="#fff" /><path d="M480 640L530 660V908H480Z" fill="#cfd3da" /><path d="M150 640L200 660H530L480 640Z" fill="#f4f5f7" />
    <g transform="translate(1330 50) scale(1.5) translate(-1040 20)" opacity={0.1}>{ren(tree, 1040, -40, 0.06, 's', true)}</g><g transform="translate(1160 -10) scale(1.5) translate(-1040 20)">{ren(tree, 1040, -20, 0.06, 'm', false)}</g>
  </Svg></AbsoluteFill>;
};
