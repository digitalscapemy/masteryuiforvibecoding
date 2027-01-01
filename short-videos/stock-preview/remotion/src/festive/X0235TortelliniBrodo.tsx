import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** tortellini dilipat dan dimasak | segi empat doh melipat jadi tortellini, jatuh ke mangkuk | dapur Bologna | sisi | vektor retro 50-an | krim, hijau | atas */
export const X0235TortelliniBrodo: React.FC = () => {
  const t = useT();
  const n = 4, Tor = ({s = 1}: {s?: number}) => <g transform={`scale(${s})`}><path d="M-62 26Q-70 -20 -26 -30L0 -74L26 -30Q70 -20 62 26Q40 60 0 46Q-40 60 -62 26Z" fill="#e7b84f" stroke="#b27b1e" strokeWidth={6} strokeLinejoin="round" /><path d="M-44 20Q-40 -12 0 -12Q40 -12 44 20Q0 46 -44 20Z" fill="#ffdf8c" /><path d="M-18 30Q0 6 18 30Q0 44 -18 30Z" fill="#8f5c14" /><path d="M0 -62L-12 -32M0 -62L12 -32" stroke="#b27b1e" strokeWidth={4} /></g>;
  const X0 = 300, step = 300, u = fr(t * n), mv = u;
  return <Sv bg="#f7ecd2"><defs><pattern id="ck" width={80} height={80} patternUnits="userSpaceOnUse"><rect width={80} height={80} fill="#fff8e8" /><rect width={40} height={40} fill="#4d8f5b" /><rect x={40} y={40} width={40} height={40} fill="#4d8f5b" /><rect x={40} width={40} height={40} fill="#a6c7a0" /><rect y={40} width={40} height={40} fill="#a6c7a0" /></pattern><clipPath id="bw"><path d="M1200 730H1740Q1720 980 1470 990Q1220 980 1200 730Z" /></clipPath></defs>
    <rect width={W} height={560} fill="#f3dfb4" />{N(24).map((i) => <rect key={i} x={i * 80} width={40} height={560} fill="#f8e9c8" />)}
    <rect y={930} width={W} height={150} fill="url(#ck)" /><rect y={918} width={W} height={16} fill="#2e6840" />
    <ellipse cx={1470} cy={940} rx={250} ry={20} fill="#1c3f28" opacity={0.5} />
    <rect x={-20} y={664} width={1130} height={40} rx={12} fill="#b9773c" /><rect x={-20} y={664} width={1130} height={12} rx={6} fill="#dba068" /><path d="M120 704V920M980 704V920" stroke="#8e5627" strokeWidth={34} />
    {N(6).map((i) => { const pos = i - 1 + mv, x = X0 - step + pos * step, st = pos; if (x > 1100) return null; const f1 = seg(st, 1.05, 1.6), f2 = seg(st, 1.9, 2.4), y = 664; return <g key={i} transform={tr(x, y - 6)}><ellipse cy={6} rx={92} ry={8} fill="#7d4a20" opacity={0.35} />{f2 < 0.5 ? <g transform={`scale(${1 - 0.3 * f2} 1)`}><path d={P([[-96, 0], [0, -26], [96, 0], [0, 26 - 20]])} fill="#f6d98f" stroke="#c9963a" strokeWidth={5} strokeLinejoin="round" />{st > 0.5 && <circle cy={-22} r={22 * seg(st, 0.5, 0.75)} fill="#b5523a" />}<path d={P([[-96, 0], [96, 0], [lp(0, 0, f1), lp(20, -96, f1)]])} fill="#ffe7a8" stroke="#c9963a" strokeWidth={5} strokeLinejoin="round" opacity={f1 > 0.02 ? 1 : 0} /></g> : <g transform={`translate(0 -34) scale(${0.7 + 0.35 * f2})`}><Tor /></g>}</g>; })}
    {N(2).map((i) => { const k = fr(u + 1 / 3); if (i) return null; const x = lp(1100, 1380, k), y = 630 - 260 * Math.sin(Math.min(1, k) * Math.PI * 0.72) + 300 * k * k; return <g key={i} transform={tr(x, y, 1.05 * (1 - seg(k, 0.93, 1)), 360 * k)}><Tor /></g>; })}
    {(() => { const k = u, r = k * 220; return <g clipPath="url(#bw)"><rect x={1180} y={720} width={600} height={280} fill="#fff" /></g>; })()}
    <path d="M1180 720H1760Q1740 1000 1470 1000Q1200 1000 1180 720Z" fill="#fffdf4" stroke="#d2c6a5" strokeWidth={5} /><path d="M1196 800Q1470 850 1744 800L1736 838Q1470 890 1206 838Z" fill="#d1493a" /><path d="M1380 990H1560L1580 930H1360Z" fill="#efe5ca" />
    <ellipse cx={1470} cy={720} rx={290} ry={58} fill="#fffdf4" stroke="#d2c6a5" strokeWidth={5} /><ellipse cx={1470} cy={724} rx={262} ry={46} fill="#e3a03a" /><ellipse cx={1470} cy={728} rx={250} ry={40} fill="#f2bb56" />
    <ellipse cx={1390} cy={726} rx={20 + fr(u + 1 / 3) * 170} ry={(20 + fr(u + 1 / 3) * 170) * 0.17} fill="none" stroke="#fff0c0" strokeWidth={6} opacity={(1 - fr(u + 1 / 3)) * cl(fr(u + 1 / 3) * 12)} />
    {N(6).map((i) => { const a = TAU * (i / 6 + t), x = 1470 + 180 * Math.cos(a), y = 722 + 22 * Math.sin(a); return <g key={i} transform={tr(x, y, 0.62, 10 * wave(t, 2, i / 6))}><Tor /></g>; })}{N(10).map((i) => <ellipse key={i} cx={1470 + 220 * Math.cos(i * 2.1 + TAU * t)} cy={728 + 30 * Math.sin(i * 2.1 + TAU * t)} rx={10} ry={4} fill="#3f8a4c" />)}
    {N(4).map((i) => <path key={i} d={S(N(8).map((k) => [1340 + i * 90 + 30 * Math.sin(k * 0.9 - TAU * (2 * t + i * 0.27)) * (k / 7), 660 - k * 50]), false)} stroke="#fff" strokeWidth={24} opacity={0.35} fill="none" strokeLinecap="round" />)}
  </Sv>;
};
