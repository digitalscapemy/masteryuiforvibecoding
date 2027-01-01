import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** piano bermain sendiri dengan kelopak | tuts turun berturutan, kelopak jatuh | bilik gelap | dekat atas | perspektif sinematik | hitam, gading, merah | atas */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const N = 26;

export const C0354MidnightPiano: React.FC = () => {
  const t = useT();
const pr = (i: number) => { let v = 0; for (let k = 0; k < 4; k++) { const c = [[3, 7, 11, 15], [9, 13, 17, 21], [5, 10, 14, 19], [8, 12, 16, 22]][Math.floor(md(t) * 4 + k) % 4]; if (k === 0) { const j = c.indexOf(i), u = md(t * 4); if (j >= 0) v = hold(u, j * 0.18, j * 0.18 + 0.05, j * 0.18 + 0.2, j * 0.18 + 0.3); } } return v; };
  const X = (i: number, d: number) => 960 + (i - N / 2) * (70 + d * 42), yb = 655, yf = 980;
  return <AbsoluteFill><Svg><defs><Lg id="bg" s={[[0, '#08070a'], [1, '#1b1013']]} /><Lg id="wk" s={[[0, '#8f8375'], [0.3, '#e9dfcd'], [1, '#fffaf0']]} /><Lg id="bk" s={[[0, '#050506'], [0.75, '#26262c'], [0.9, '#4c4c56'], [1, '#0a0a0c']]} /><Lg id="fb" s={[[0, '#1c1518'], [0.5, '#0a080a'], [1, '#332527']]} /><Rg id="p" c={[0.4, 0.7, 0.85]} s={[[0, '#5e0410'], [0.45, '#a80f26'], [1, '#ea5565']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={960} y={560} r={980} c="#7a3a2c" o={0.55} ry={520} /><path d="M700 -20H1220L1700 660H220Z" fill="#ffd9a8" opacity={0.045} />
    <rect y={520} width={W} height={140} fill="url(#fb)" /><rect y={640} width={W} height={18} fill="#7a1020" /><path d="M0 524H1920" stroke="#7a5a4a" strokeWidth={3} opacity={0.7} />
    {Array.from({length: N}, (_, i) => { const v = pr(i), q = v * 20; return <g key={i}><path d={`M${X(i, 0)} ${yb}H${X(i + 1, 0)}L${X(i + 1, 1)} ${yf + q}H${X(i, 1)}Z`} fill="url(#wk)" /><path d={`M${X(i, 1)} ${yf + q}H${X(i + 1, 1)}V${yf + 46 + q * 0.6}H${X(i, 1)}Z`} fill="#cfc3b0" /><path d={`M${X(i, 0)} ${yb}L${X(i, 1)} ${yf + q}V${yf + 46}`} stroke="#3a2f2a" strokeWidth={4} fill="none" />{v > 0.02 && <path d={`M${X(i, 0)} ${yb}H${X(i + 1, 0)}L${X(i + 1, 1)} ${yf + q}H${X(i, 1)}Z`} fill="#ff9a5a" opacity={v * 0.28} />}</g>; })}
    {Array.from({length: N}, (_, i) => { if ([2, 6].includes(((i % 7) + 7) % 7)) return null; const v = pr(i + 40) + 0, a = X(i + 0.7, 0), b = X(i + 1.3, 0), c = X(i + 0.7, 0.6), d = X(i + 1.3, 0.6), y = yb + 190 + v; return <g key={i}><path d={`M${a + 14} ${yb}H${b + 16}L${d + 22} ${y + 20}H${c + 16}Z`} fill="#000" opacity={0.3} /><path d={`M${a} ${yb - 6}H${b}L${d} ${y - 20}V${y + 8}H${c}V${y - 20}Z`} fill="#09090b" /><path d={`M${a + 5} ${yb - 6}H${b - 5}L${d - 7} ${y - 24}H${c + 7}Z`} fill="url(#bk)" /></g>; })}
    <rect y={1030} width={W} height={60} fill="#0a080a" /><path d="M0 1032H1920" stroke="#6a4a3c" strokeWidth={3} />
    {many(9, 4, (r) => [r() * W, 690 + r() * 300, r() * 360, 0.5 + r() * 0.25]).map((p, i) => <g key={`s${i}`} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]}) scale(${p[3]} ${p[3] * 0.6})`}><path d="M0 74C-70 50 -92 -20 -50 -62C-30 -80 -12 -68 0 -54C14 -70 36 -80 54 -60C92 -16 66 54 0 74Z" fill="#000" opacity={0.35} transform="translate(8 16)" /><path d="M0 74C-70 50 -92 -20 -50 -62C-30 -80 -12 -68 0 -54C14 -70 36 -80 54 -60C92 -16 66 54 0 74Z" fill="url(#p)" /></g>)}
    {many(20, 9, (r) => [r() * W, r(), 0.35 + r() * 0.45, r() * 360, r()]).map((p, i) => { const u = md(p[1] + t); return <g key={i} transform={`translate(${p[0] + wave(t, 2, p[4]) * 70} ${-90 + u * 1290}) rotate(${p[3] + u * 360}) scale(${p[2]} ${p[2] * (0.25 + 0.75 * Math.abs(wave(t, 2, p[4] + 0.1)))})`}><path d="M0 74C-70 50 -92 -20 -50 -62C-30 -80 -12 -68 0 -54C14 -70 36 -80 54 -60C92 -16 66 54 0 74Z" fill="url(#p)" /><path d="M-66 -24C-62 -50 -40 -72 -22 -66C-42 -54 -54 -38 -58 -18Z" fill="#ffb4b8" opacity={0.5} /></g>; })}</Svg></AbsoluteFill>;
};
