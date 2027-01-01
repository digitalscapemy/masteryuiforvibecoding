import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kotak kecil membuka kunci emas | tudung terbuka, kunci naik berputar | pentas gelap | depan | cahaya dramatik | hitam, emas, hijau | kiri */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;


export const C0273KeyReveal: React.FC = () => {
  const t = (useT() + 0.48) % 1;
const o = hold(t, 0.08, 0.3, 0.72, 0.92), lift = o * 250, sp = Math.cos(t * TAU * 3), lid = o * 128;
  const ky = 600 - lift + wave(t, 2) * 8 * o, L = (150 * Math.cos((lid * Math.PI) / 180));
  return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.68, 0.5, 0.75]} s={[[0, '#1f4a3c'], [0.5, '#0c2019'], [1, '#040a08']]} /><Lg id="gd" a={[0, 0, 1, 1]} s={[[0, '#fff3b8'], [0.35, '#e5b23e'], [0.6, '#a86f14'], [1, '#f7d978']]} /><Lg id="bm" s={[[0, '#ffe9a0', 0], [1, '#ffe9a0', 0.75]]} /><Lg id="vx" s={[[0, '#2a7a5c'], [1, '#0c3527']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    <path d="M0 860H1920V1080H0Z" fill="#071511" /><ellipse cx={1290} cy={930} rx={620} ry={80} fill="#123528" /><Sh x={1290} y={930} r={420} k={0.12} o={0.7} />
    <path d={pl([[1130, 740], [1450, 740], [1450 + o * 190, 60], [1130 - o * 190, 60]])} fill="url(#bm)" opacity={o * 0.55} /><Gl x={1290} y={ky} r={480} c="#ffdf8a" o={o * 0.7} />
    <path d={L > 0 ? pl([[1120, 730], [1460, 730], [1460, 730 - L - 60], [1120, 730 - L - 60]]) : pl([[1120, 730], [1460, 730], [1484, 730 + L * 1.1 - 130], [1096, 730 + L * 1.1 - 130]])} fill={L > 0 ? 'url(#vx)' : '#16503b'} stroke="#c9982e" strokeWidth={4} /><path d={L > 0 ? '' : pl([[1146, 722], [1434, 722], [1452, 730 + L * 1.1 - 104], [1128, 730 + L * 1.1 - 104]])} fill="#eef4ee" opacity={0.9} />
    {o > 0.02 && <ellipse cx={1290} cy={736} rx={158} ry={22} fill="#fff3c4" opacity={o} />}
    {o > 0.05 && <g transform={`translate(1290 ${ky}) scale(${0.5 + o * 0.62})`}><g transform={`scale(${Math.abs(sp) < 0.08 ? 0.08 * Math.sign(sp || 1) : sp} 1)`}><path fillRule="evenodd" d="M0 -190C60 -190 96 -150 96 -104C96 -62 66 -34 24 -26V150H84V176H56V200H84V226H-24V-26C-66 -34 -96 -62 -96 -104C-96 -150 -60 -190 0 -190ZM0 -152C-34 -152 -56 -130 -56 -104C-56 -78 -34 -58 0 -58C34 -58 56 -78 56 -104C56 -130 34 -152 0 -152Z" fill="url(#gd)" stroke="#7a4d08" strokeWidth={4} /><path d="M-10 -20V212M-78 -110C-76 -142 -48 -170 -10 -172" stroke="#fffbe0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />{[-1, 1].map((k) => <circle key={k} cx={k * 76} cy={-104} r={0} />)}<rect x={-34} y={-22} width={68} height={16} rx={8} fill="url(#gd)" stroke="#7a4d08" strokeWidth={3} /><rect x={-31} y={4} width={62} height={12} rx={6} fill="url(#gd)" stroke="#7a4d08" strokeWidth={3} /></g></g>}
    <path d="M1120 736H1460L1444 900Q1290 924 1136 900Z" fill="url(#vx)" /><path d="M1120 736H1460" stroke="#f3cf6a" strokeWidth={7} /><path d="M1136 900Q1290 924 1444 900" stroke="#c9982e" strokeWidth={6} fill="none" /><path d="M1136 756L1148 884" stroke="#5fb894" strokeWidth={7} opacity={0.6} strokeLinecap="round" /><circle cx={1290} cy={762} r={15} fill="url(#gd)" />
    {many(34, 6, (r) => [r() - 0.5, r(), 2 + r() * 5]).map((p, i) => { const u = md(p[1] + t * 2); return <path key={i} d={star(p[2] * 2.4, p[2] * 0.5, 4)} transform={`translate(${1290 + p[0] * (260 + u * 420)} ${740 - u * 620}) scale(${Math.sin(u * Math.PI) * o})`} fill="#fff0b8" />; })}
  </Svg></AbsoluteFill>;
};
