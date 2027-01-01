import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** belon air jatuh melantun | memipih, bergegar, percikan mahkota | permukaan basah | makro sisi | makro gerak perlahan | merah, biru air | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
const D = many(46, 12, (r) => ({a: -Math.PI * (0.08 + 0.84 * r()), v: 0.5 + r() * 0.9, s: 4 + r() * 13, d: r() * 0.05}));

export const C0208WaterBalloonWobble: React.FC = () => {
  const t = useT();
const u = md(t * 2), G = 4 * 470, tt = u < 0.5 ? u + 0.5 : u - 0.5, y = 470 * (1 - (2 * u - 1) ** 2), q = Math.exp(-u * 7) * Math.cos(u * 44) * 0.28 + Math.exp(-(1 - u) * 30) * 0.28, sy = 1 - q * 0.9, sx = 1 / Math.sqrt(Math.max(0.35, sy)), R = 205, gy = 850;
  const wob = (a: number) => 1 + 0.05 * Math.exp(-u * 3) * Math.sin(a * 5 + u * 60) + 0.018 * Math.sin(a * 3 + TAU * 6 * t);
  const pts = Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, k = wob(a); return [Math.cos(a) * R * k * (1 + 0.06 * Math.sin(a)), Math.sin(a) * R * k]; });
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#0a4f8f'], [0.72, '#3fa9dd'], [0.785, '#bdeaf8'], [0.79, '#1c77b5'], [1, '#06325f']]} /><Rg id="wb" c={[0.36, 0.26, 0.85]} s={[[0, '#ff9a8a'], [0.25, '#f9413f'], [0.65, '#d1142a'], [0.9, '#7d0319'], [1, '#c43a45']]} /></defs>
    <rect width={W} height={H} fill="url(#bg)" /><Gl x={700} y={360} r={760} c="#a6ecff" o={0.55} />
    {[0, 1, 2].map((i) => { const k = md(u - i * 0.07), f = (1 - k) ** 1.5; return <ellipse key={i} cx={700} cy={gy + 40} rx={120 + k * 900} ry={(120 + k * 900) * 0.13} fill="none" stroke="#dff7ff" strokeWidth={9 * f} opacity={f * 0.8} />; })}
    <ellipse cx={700} cy={gy + 46} rx={190 - y * 0.16} ry={26} fill="#03294f" opacity={0.6 - y * 0.0008} />
    <g transform={`translate(700 ${gy + 52 + y * 0.45}) scale(${sx} ${-sy * 0.4}) translate(0 ${-R})`} opacity={0.3}><path d={sp(pts, true)} fill="#f9413f" /></g>
    {D.map((d, i) => { const k = cl((u - d.d) / 0.78), px = 700 + Math.cos(d.a) * d.v * 720 * k + Math.sign(Math.cos(d.a)) * 130, py = gy + 30 + Math.sin(d.a) * d.v * 1150 * k + 1500 * k * k * d.v, s = d.s * Math.sin(Math.PI * Math.min(1, k * 1.02)) ** 0.5; return py < gy + 60 && s > 0.3 ? <g key={i} transform={`translate(${px} ${py})`}><ellipse rx={s} ry={s * 1.15} fill="#8fdcff" opacity={0.85} /><circle cx={-s * 0.3} cy={-s * 0.35} r={s * 0.34} fill="#fff" /></g> : null; })}
    {(() => { const k = cl(u / 0.3), h = Math.sin(k * Math.PI) * 150; return h > 1 ? <path d={`M${480 - k * 120} ${gy + 48}` + Array.from({length: 13}, (_, i) => { const x = 480 - k * 120 + ((440 + k * 240) * (i + 0.5)) / 13; return `Q${x - 8} ${gy + 40 - h * (i % 2 ? 1 : 0.35)} ${x + 14} ${gy + 44 - (i % 2 ? h * 0.2 : h * 0.1)}`; }).join('') + `L${920 + k * 120} ${gy + 48}Z`} fill="#c9f1ff" opacity={0.75} /> : null; })()}
    <g transform={`translate(700 ${gy + 46 - y}) scale(${sx} ${sy}) translate(0 ${-R})`}><path d={`M-16 ${-R - 42}L18 ${-R - 46}L9 ${-R + 8}L-9 ${-R + 8}Z`} fill="#a50a20" /><path d={sp(pts, true)} fill="url(#wb)" /><path d="M-148 -40C-150 -110 -104 -152 -56 -164C-96 -124 -118 -90 -120 -38Q-134 -22 -148 -40Z" fill="#fff" opacity={0.75} /><ellipse cx={70} cy={120} rx={92} ry={34} transform="rotate(-34 70 120)" fill="#ffc2b0" opacity={0.28} /><circle cx={-40} cy={-140} r={11} fill="#fff" opacity={0.8} /></g>
  </Svg></AbsoluteFill>;
};
