import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kotak letupan kad, empat dinding rebah terbuka berlapis | dinding jatuh dan tegak semula, hati naik | meja | atas tegak | kertas skrapbuk | kraft, merah jambu, hijau | tepi */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const heart = (s: number) => `M0 ${s * 0.9}C${-s * 1.5} ${-s * 0.1} ${-s * 0.9} ${-s * 1.1} 0 ${-s * 0.4}C${s * 0.9} ${-s * 1.1} ${s * 1.5} ${-s * 0.1} 0 ${s * 0.9}Z`;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0251ExplosionBox: React.FC = () => {
  const t = (useT() + 0.45) % 1;
const o = (k: number) => hold(t, 0.06 + k * 0.07, 0.24 + k * 0.07, 0.72 + (2 - k) * 0.05, 0.86 + (2 - k) * 0.05), cx = 780, cy = 540;
  const lay = (k: number, S: number, L: number, c: string, c2: string) => { const f = o(k), an = Math.cos(f * Math.PI), len = -an * L; return [0, 1, 2, 3].map((i) => { const up = f < 0.5; const w1 = S + (up ? (1 - Math.abs(an)) * 26 : (1 - Math.abs(an)) * 26); const y1 = S + len; const col = mix(up ? c2 : c, '#3a1a10', 0.1 * (i % 2) + 0.25 * (1 - Math.abs(an))); return <g key={`${k}${i}`} transform={`translate(${cx} ${cy}) rotate(${i * 90})`}><path d={pl([[-S, S], [S, S], [w1, y1], [-w1, y1]])} fill="#3a1a10" opacity={0.2 * f} transform="translate(7 9)" /><path d={pl([[-S, S], [S, S], [w1, y1], [-w1, y1]])} fill={col} />{!up && len > L * 0.25 && <g transform={`translate(0 ${S}) scale(1 ${len / L})`}><rect x={-S + 18} y={16} width={S * 2 - 36} height={L - 34} fill={mix(c, '#ffffff', 0.45)} /><rect x={-S + 30} y={28} width={S * 2 - 60} height={L - 58} fill="none" stroke={c2} strokeWidth={3} strokeDasharray="10 8" />{k === 0 ? <g transform={`translate(0 ${L / 2})`}>{[-1, 0, 1].map((m) => <g key={m} transform={`translate(${m * S * 0.5} 0) rotate(${m * 14})`}><rect x={-34} y={-42} width={68} height={84} fill="#fff" /><rect x={-27} y={-35} width={54} height={54} fill={['#ffc2b0', '#bfe3c8', '#ffe2a0'][m + 1]} /><path d={heart(13)} transform="translate(0 -8)" fill="#e2556e" /></g>)}</g> : k === 1 ? <g transform={`translate(0 ${L / 2})`}>{[-1, 1].map((m) => <g key={m} transform={`translate(${m * S * 0.45} 0) rotate(${t * 360 * m})`}>{[0, 1, 2, 3, 4, 5].map((q) => <ellipse key={q} cy={-20} rx={12} ry={20} fill={m > 0 ? '#f27b8e' : '#f5b04c'} transform={`rotate(${q * 60})`} />)}<circle r={10} fill="#fff4d6" /></g>)}<path d={heart(22)} fill="#e2556e" /></g> : <path d={heart(26)} transform={`translate(0 ${L / 2})`} fill={c2} />}</g>}</g>; }); };
  const lid = hold(t, 0.0, 0.1, 0.9, 1);
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" a={[0, 0, 1, 1]} s={[[0, '#f9ead9'], [1, '#edcdb6']]} /></defs><rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${i * 150 - 100} 0L${i * 150 - 180} 1080`} stroke="#e0b798" strokeWidth={4} opacity={0.5} />)}
    {many(16, 4, (r, i) => [i % 2 ? 60 + r() * 130 : 1420 + r() * 440, 80 + r() * 920, r() * 360, i % 4]).map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2] + wave(t, 1, i * 0.1) * 24})`}>{p[3] === 0 ? <path d={heart(15)} fill="#e2556e" /> : p[3] === 1 ? <circle r={11} fill="#7fb58a" /> : p[3] === 2 ? <path d={star(17)} fill="#f5b04c" /> : <rect x={-16} y={-5} width={32} height={10} fill="#fff" />}</g>)}
    <Sh x={cx + 12} y={cy + 16} r={320} k={1} o={0.28} c="#5a2a14" />
    {lay(0, 176, 250, '#c99a6a', '#a87848')}<rect x={cx - 176} y={cy - 176} width={352} height={352} fill="#b98656" />
    {lay(1, 132, 180, '#ef9aa4', '#c9566a')}<rect x={cx - 132} y={cy - 132} width={264} height={264} fill="#d97483" />
    {lay(2, 92, 120, '#a8d0ae', '#4f9468')}<rect x={cx - 92} y={cy - 92} width={184} height={184} fill="#6fae80" /><rect x={cx - 56} y={cy - 56} width={112} height={112} rx={10} fill="#fff7e8" transform={`rotate(${o(2) * 45} ${cx} ${cy})`} /><g transform={`translate(${cx} ${cy}) scale(${0.4 + o(2) * 0.9 + 0.08 * wave(t, 6)})`}><path d={heart(34)} fill="#e2556e" /></g>
    {many(18, 8, (r) => [r() * TAU, 0.4 + r() * 0.6, r()]).map((p, i) => { const u = md(t * 2 + p[2]), d = u * 460 * p[1]; return <path key={i} d={heart(17)} transform={`translate(${cx + Math.cos(p[0]) * d} ${cy + Math.sin(p[0]) * d}) rotate(${p[2] * 360 + u * 90}) scale(${Math.sin(u * Math.PI) * 1.3 * o(2)})`} fill={['#e2556e', '#ffd27a', '#ffffff'][i % 3]} />; })}
    {lid < 0.99 && <g transform={`translate(${cx - lid * 1250} ${cy - lid * 260}) rotate(${-lid * 70})`}><rect x={-196} y={-196} width={408} height={408} fill="#3a1a10" opacity={0.22} /><rect x={-202} y={-202} width={404} height={404} rx={6} fill="#d2a272" /><rect x={-30} y={-202} width={60} height={404} fill="#e2556e" /><rect x={-202} y={-30} width={404} height={60} fill="#e2556e" /><Bow x={0} y={0} s={1.25} c="#e2556e" /></g>}
  </Svg></AbsoluteFill>;
};
