import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kad akordion memanjang | lipatan zigzag membuka tutup, motif timbul | ruang putih | 3/4 | kertas lipat 3D sendiri | mint, koral, kuning | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };


export const C0280AccordionCard: React.FC = () => {
  const t = (useT() + .5) % 1;
const o = 0.5 - 0.5 * Math.cos(TAU * t), N = 8, th = (80 - 52 * ez(o)) * (Math.PI / 180), w = 232, h = 430, C = ['#3fbfa0', '#ff7a66', '#ffc845', '#5aa9e6', '#ff8fb0', '#8a7bea', '#3fbfa0', '#ff7a66'];
  const pts = Array.from({length: N + 1}, (_, i) => { const x = (i - N / 2) * w * Math.cos(th), z = (i % 2 ? 1 : 0) * w * Math.sin(th); return [960 + x, 800 + z * 0.36 - 34]; });
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#ffffff'], [0.64, '#eef3f6'], [0.645, '#dfe7ec'], [1, '#f4f7f9']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    <path d={pl(pts.map((p) => [p[0] + 20, p[1] + 6]).concat(pts.map((p) => [p[0] + 90, p[1] + 60]).reverse()))} fill="#3a5060" opacity={0.16} />
    {Array.from({length: N}, (_, i) => { const a = pts[i], b = pts[i + 1], lt = i % 2 === 0, c = C[i], dx = b[0] - a[0], dy = b[1] - a[1]; const P = (u: number, v: number) => [a[0] + dx * u, a[1] + dy * u - v * h * (1 + ((a[1] + dy * u - 766) / 1600))]; const up = 0.5 + 0.5 * wave(t, 2, i * 0.12); return <g key={i}><path d={pl([P(0, 0), P(1, 0), P(1, 1), P(0, 1)])} fill={lt ? '#ffffff' : '#dbe5ea'} /><path d={pl([P(0.07, 0.05), P(0.93, 0.05), P(0.93, 0.95), P(0.07, 0.95)])} fill={lt ? c : mix(c, '#22384a', 0.2)} />
      <g transform={`matrix(${dx / w} ${dy / w} 0 1 ${P(0, 0.5)[0]} ${P(0, 0.5)[1]})`}><g transform={`translate(${w / 2} 0) scale(${1 + up * 0.12})`} fill="#fff">{i % 4 === 0 && <><path d="M-46 0H46V54H-46Z" /><path d="M-32 -38H32V0H-32Z" opacity={0.85} /><rect x={-5} y={-66} width={10} height={28} /><path d={flame(t, i * 0.2, 30)} transform="translate(0 -66)" fill="#ffe27a" /></>}{i % 4 === 1 && <path d={heart(50)} />}{i % 4 === 2 && <path d={star(60, 27)} transform={`rotate(${wave(t, 1, i * 0.2) * 24})`} />}{i % 4 === 3 && <><path d="M0 -62C36 -62 52 -34 50 -6C48 26 20 46 0 52C-20 46 -48 26 -50 -6C-52 -34 -36 -62 0 -62Z" /><path d="M0 52Q12 74 0 100" stroke="#fff" strokeWidth={5} fill="none" /></>}</g></g>
      <path d={`M${P(0, 0)}L${P(0, 1)}`} stroke={lt ? '#fff' : '#a9b9c2'} strokeWidth={3} /></g>; })}
    {many(26, 7, (r) => [r() * W, r(), r()]).map((p, i) => { const u = md(p[1] + t); return <g key={i} transform={`translate(${p[0] + wave(t, 2, p[2]) * 26} ${-30 + u * 520}) rotate(${u * 360 + i * 40})`} opacity={1 - seg(u, 0.7, 1)}>{i % 3 === 0 ? <circle r={9} fill={C[i % 6]} /> : i % 3 === 1 ? <path d="M-10 8L0 -10L10 8Z" fill={C[i % 6]} /> : <rect x={-11} y={-4} width={22} height={8} rx={4} fill={C[i % 6]} />}</g>; })}
  </Svg></AbsoluteFill>;
};
