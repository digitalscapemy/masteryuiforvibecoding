import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon lutsinar berisi confetti | confetti berpusar di dalam | meja marmar | dekat | kaca lutsinar | lutsinar, emas, blush | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };
const C = ['#e9b949', '#f7dc8c', '#f4b6b6', '#ffffff', '#d98f8f', '#c98f22'];
const P = many(190, 40, (r) => ({a: r() * TAU, h: r() * 2 - 1, d: Math.sqrt(r()), s: 7 + r() * 13, c: C[Math.floor(r() * 6)], k: 1 + Math.floor(r() * 2), p: r(), q: r() > 0.55}));

export const C0218ConfettiBubble: React.FC = () => {
  const t = useT();
const cx = 720, cy = 470 + wave(t, 2) * 12, R = 330;
  const it = P.map((p, i) => { const h = md((p.h + 1) / 2 + t * (i % 3 ? 1 : 2)) , y = (h * 2 - 1) * 0.93, rr = Math.sqrt(1 - y * y) * (0.3 + 0.66 * p.d), a = p.a + TAU * t * p.k + y * 1.6; return {x: cx + Math.cos(a) * rr * R, y: cy - y * R, z: Math.sin(a) * rr, f: cl((1 - Math.abs(h * 2 - 1)) * 7), p, i}; }).sort((a, b) => a.z - b.z);
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#f6e3de'], [0.74, '#f0d2cb'], [0.742, '#ffffff'], [1, '#ece5e2']]} /><Rg id="gls" c={[0.4, 0.32, 0.68]} s={[[0, '#ffffff', 0.1], [0.7, '#ffffff', 0.05], [0.88, '#ffffff', 0.28], [0.97, '#d9a7a7', 0.5], [1, '#ffffff', 0.8]]} /></defs>
    <rect width={W} height={H} fill="url(#bg)" /><Gl x={cx} y={cy} r={760} c="#fffaf2" o={0.9} />{[[1500, 260, 120], [1720, 520, 80], [1320, 640, 60], [180, 220, 90]].map((b, i) => <circle key={i} cx={b[0]} cy={b[1] + wave(t, 1, i * 0.3) * 16} r={b[2]} fill="#fff" opacity={0.32} />)}
    <path d="M0 880Q300 850 520 930T1100 900T1920 980M700 800Q900 900 1300 840T1900 850M0 1010Q400 980 760 1060" stroke="#cfc4c0" strokeWidth={4} fill="none" opacity={0.6} /><path d="M300 1080Q560 960 900 1010T1500 940" stroke="#dcb869" strokeWidth={3} fill="none" opacity={0.6} />
    <Sh x={cx + 20} y={985} r={330} k={0.13} o={0.4} c="#6a3c3c" />
    {it.map((q) => { const s = q.p.s * (1 + q.z * 0.3) * q.f, fl = Math.cos(TAU * (t * 4 * q.p.k + q.p.p)); return <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${q.p.p * 360 + t * 360}) scale(${s} ${s * (0.25 + 0.75 * Math.abs(fl))})`}>{q.p.q ? <rect x={-0.7} y={-0.7} width={1.4} height={1.4} fill={fl > 0 ? q.p.c : mix(q.p.c, '#5a2a1a', 0.22)} /> : <circle r={1} fill={fl > 0 ? q.p.c : mix(q.p.c, '#5a2a1a', 0.22)} />}</g>; })}
    <path d={`M${cx - 20} ${cy + R + 30}L${cx + 20} ${cy + R + 30}L${cx + 9} ${cy + R - 4}H${cx - 9}Z`} fill="#e7bdb7" /><circle cx={cx} cy={cy} r={R} fill="url(#gls)" /><circle cx={cx} cy={cy} r={R - 1} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={4} />
    <path d={`M${cx - 262} ${cy - 60}C${cx - 260} ${cy - 180} ${cx - 170} ${cy - 252} ${cx - 84} ${cy - 276}C${cx - 168} ${cy - 220} ${cx - 214} ${cy - 150} ${cx - 222} ${cy - 50}Q${cx - 244} ${cy - 30} ${cx - 262} ${cy - 60}Z`} fill="#fff" opacity={0.75} /><path d={`M${cx + 276} ${cy + 96}C${cx + 240} ${cy + 200} ${cx + 150} ${cy + 270} ${cx + 60} ${cy + 290}C${cx + 160} ${cy + 240} ${cx + 222} ${cy + 180} ${cx + 250} ${cy + 88}Z`} fill="#fff" opacity={0.5} />
    <Bow x={cx} y={cy + R + 34} s={0.95} c="#e0a63a" f={wave(t, 2)} />
  </Svg></AbsoluteFill>;
};
