// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const X = 680, Y = 540, R = 290;
/** pelan antara muka orb dengan garis ukuran: bahagian dilukis, kompas berputar. */
export const Z0930OrbSchematic: React.FC = () => {
  const t = useT();
  const dw = ss(0, 0.8, 0.5 - 0.5 * Math.cos(TAU * (t + 0.22))), C = TAU * R, ca = t * 360;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[760, 480, 1300]} s={[[0, '#2a5fb0'], [1, '#123368']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={rg(65, (i) => `M${i * 30} 0V${H}`).join('') + rg(37, (i) => `M0 ${i * 30}H${W}`).join('')} stroke="#fff" strokeWidth={0.9} opacity={0.08} /><path d={rg(13, (i) => `M${i * 150} 0V${H}`).join('') + rg(8, (i) => `M0 ${i * 150}H${W}`).join('')} stroke="#fff" strokeWidth={1.8} opacity={0.13} /><path d={`M40 40H${W - 40}V${H - 40}H40Z`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} /><path d={`M54 54H${W - 54}V${H - 54}H54Z`} fill="none" stroke="#fff" strokeWidth={1.5} opacity={0.5} />
        <g stroke="#eaf3ff" fill="none" strokeLinecap="round"><path d={`M${X - 420} ${Y}H${X + 420}M${X} ${Y - 420}V${Y + 420}`} strokeWidth={2} strokeDasharray="26 8 5 8" opacity={0.7} />
          <circle cx={X} cy={Y} r={R} strokeWidth={6} strokeDasharray={`${C * dw} ${C}`} transform={`rotate(-90 ${X} ${Y})`} /><circle cx={X} cy={Y} r={R - 26} strokeWidth={2.5} strokeDasharray={`${(C - 26 * TAU) * dw} ${C}`} transform={`rotate(90 ${X} ${Y})`} /><circle cx={X} cy={Y} r={R} strokeWidth={1.5} opacity={0.35} />
          {rg(3, (i) => <ellipse key={i} cx={X} cy={Y} rx={R - 30} ry={70 + i * 60} strokeWidth={2} opacity={0.55} strokeDasharray="9 7" strokeDashoffset={-t * 160} />)}<ellipse cx={X} cy={Y} rx={Math.abs(Math.cos(TAU * t)) * (R - 30) + 2} ry={R - 30} strokeWidth={3.5} /><ellipse cx={X} cy={Y} rx={Math.abs(Math.sin(TAU * t)) * (R - 30) + 2} ry={R - 30} strokeWidth={3.5} opacity={0.7} />
          <circle cx={X} cy={Y} r={92} strokeWidth={5} fill="#2a5fb0" /><g transform={`rotate(${ca} ${X} ${Y})`}>{rg(12, (i) => <rect key={i} x={X - 9} y={Y - 112} width={18} height={24} strokeWidth={3} fill="#2a5fb0" transform={`rotate(${i * 30} ${X} ${Y})`} />)}</g><circle cx={X} cy={Y} r={46} strokeWidth={3.5} /><path d={rg(9, (i) => `M${X - 44 + i * 11} ${Y + Math.sqrt(Math.max(0, 1936 - (44 - i * 11) ** 2))}L${X - 44 + i * 11 + 14} ${Y - Math.sqrt(Math.max(0, 1936 - (44 - i * 11) ** 2)) * 0.9}`).join('')} strokeWidth={2} opacity={0.8} />
          {/* dimensi */}<path d={`M${X - R} ${Y + 330}V${Y + 420}M${X + R} ${Y + 330}V${Y + 420}`} strokeWidth={2} /><path d={`M${X - R * dw} ${Y + 400}H${X + R * dw}`} strokeWidth={3} /><path d={`M${X - R * dw + 18} ${Y + 391}l-18 9 18 9M${X + R * dw - 18} ${Y + 391}l18 9-18 9`} strokeWidth={3} /><path d={`M${X + 330} ${Y - R}H${X + 400}M${X + 330} ${Y + R}H${X + 400}`} strokeWidth={2} /><path d={`M${X + 382} ${Y - R * dw}V${Y + R * dw}`} strokeWidth={3} /><path d={`M${X + 373} ${Y - R * dw + 18}l9-18 9 18M${X + 373} ${Y + R * dw - 18}l9 18 9-18`} strokeWidth={3} />
          {[[-0.75, 205], [0.6, 205], [2.5, 92]].map(([a, q], i) => { const p = pol(X, Y, q, a), e = pol(X, Y, 400, a), s = Math.cos(a) > 0 ? 1 : -1; return <g key={i} opacity={ss(0.2 + i * 0.2, 0.4 + i * 0.2, dw)}><path d={`M${p[0]} ${p[1]}L${e[0]} ${e[1]}h${s * 90}`} strokeWidth={2.5} /><circle cx={p[0]} cy={p[1]} r={7} fill="#eaf3ff" /><circle cx={e[0] + s * 116} cy={e[1]} r={25} strokeWidth={3} /><path d={`M${e[0] + s * 116 - 11} ${e[1] - 5}h22M${e[0] + s * 116 - 11} ${e[1] + 5}h14`} strokeWidth={3} /></g>; })}
          {/* pandangan kecil */}<g transform="translate(1660 250)"><rect x={-130} y={-130} width={260} height={260} strokeWidth={2.5} /><circle r={88} strokeWidth={4} /><path d={`M0 0L${pol(0, 0, 88, t * TAU).join(' ')}A88 88 0 0 1 ${pol(0, 0, 88, t * TAU + 1.2).join(' ')}Z`} strokeWidth={3} fill="#eaf3ff" fillOpacity={0.25} /><circle r={30} strokeWidth={3} /></g><g transform="translate(1660 560)"><rect x={-130} y={-110} width={260} height={220} strokeWidth={2.5} /><path d={sm(rg(14, (i) => [-112 + i * 17.2, 44 * wave(t, 1, -i * 0.11)]))} strokeWidth={4} /><path d="M-112 0H112" strokeWidth={1.5} strokeDasharray="7 7" /></g>{rg(5, (i) => <path key={i} d={`M1530 ${760 + i * 40}h${260 - (i % 3) * 60}`} strokeWidth={i ? 3 : 7} opacity={0.7} />)}</g>
        {/* jangka lukis */}{(() => { const a = (-90 + 360 * dw) / 57.3, p = pol(X, Y, R, a), m = [(X + p[0]) / 2 - (p[1] - Y) * 0.0, (Y + p[1]) / 2 - 320], n = [m[0], m[1]]; return <g strokeLinecap="round" opacity={0.95}><path d={`M${X} ${Y}L${n[0]} ${n[1]}L${p[0]} ${p[1]}`} stroke="#0d2850" strokeWidth={19} fill="none" opacity={0.35} transform="translate(12 16)" /><path d={`M${X} ${Y}L${n[0]} ${n[1]}`} stroke="#dfe7f2" strokeWidth={13} /><path d={`M${p[0]} ${p[1]}L${n[0]} ${n[1]}`} stroke="#ffc23c" strokeWidth={13} /><circle cx={n[0]} cy={n[1]} r={21} fill="#dfe7f2" /><circle cx={n[0]} cy={n[1]} r={9} fill="#123368" /><path d={`M${n[0]} ${n[1] - 20}v-40`} stroke="#dfe7f2" strokeWidth={11} /><circle cx={p[0]} cy={p[1]} r={7} fill="#fff" /></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
