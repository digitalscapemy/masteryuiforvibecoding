import React, {useMemo} from 'react';
import {f1, H, Lg, mod, mulberry32, Svg, TAU, times, useT, W, wave} from './K401CounterchangeCamels';

/** Kalungan marigold cat air: kelopak lutsinar berlapis, bunga berputar perlahan, daun mengangguk, kelopak gugur. */
const blob = (r: () => number, n: number, R: number, dep: number, j: number) => { let d = ''; for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU, m = (a0 + a1) / 2, q = R * (1 + (r() - 0.5) * j), v = R * dep; if (!i) d = `M${f1(v * Math.cos(a0))} ${f1(v * Math.sin(a0))}`; d += `Q${f1(q * 1.16 * Math.cos(a0 + (m - a0) * 0.35))} ${f1(q * 1.16 * Math.sin(a0 + (m - a0) * 0.35))} ${f1(q * Math.cos(m))} ${f1(q * Math.sin(m))}Q${f1(q * 1.16 * Math.cos(a1 - (a1 - m) * 0.35))} ${f1(q * 1.16 * Math.sin(a1 - (a1 - m) * 0.35))} ${f1(v * Math.cos(a1))} ${f1(v * Math.sin(a1))}`; } return d + 'Z'; };
const HUE = [['#f59a1c', '#ea6f12', '#c9480c'], ['#ffc52e', '#f29a14', '#d8700c'], ['#ef7a2a', '#d9531a', '#a83210']];
export const K443MarigoldFrame: React.FC = () => {
  const t = useT();
  const {F, V, S} = useMemo(() => {
    const r = mulberry32(27), F: {x: number; y: number; s: number; h: string[]; l: string[]; k: number; ph: number}[] = [], X0 = 150, Y0 = 130, X1 = W - 150, Y1 = H - 130, per = 2 * (X1 - X0 + Y1 - Y0), n = 40;
    for (let i = 0; i < n; i++) { let u = (i / n) * per, x, y; if (u < X1 - X0) { x = X0 + u; y = Y0; } else if ((u -= X1 - X0) < Y1 - Y0) { x = X1; y = Y0 + u; } else if ((u -= Y1 - Y0) < X1 - X0) { x = X1 - u; y = Y1; } else { u -= X1 - X0; x = X0; y = Y1 - u; } const s = i % 2 ? 48 + r() * 12 : 76 + r() * 16; F.push({x: x + (r() - 0.5) * 34, y: y + (r() - 0.5) * 40, s, h: HUE[Math.floor(r() * 3)], l: [1, 0.86, 0.7, 0.52, 0.33].map((q, k) => blob(r, 15 - k * 2, s * q, 0.84, 0.16)), k: r() > 0.5 ? 1 : -1, ph: r()}); }
    const V = times(76, (i) => { const f = F[i % n], a = r() * TAU, d = f.s * 0.6; return {x: f.x + Math.cos(a) * d, y: f.y + Math.sin(a) * d, a: (a * 180) / Math.PI + 90, s: 0.8 + r() * 0.7, c: ['#5f8f3a', '#7fae4f', '#3f6f3a', '#9bbd5a'][Math.floor(r() * 4)], ph: r()}; });
    const S = times(26, () => ({x: r() * W, y: r() * H, r: 40 + r() * 150, c: ['#ffd98a', '#f7b06a', '#cfe0a4'][Math.floor(r() * 3)], d: blob(r, 9, 1, 0.94, 0.3)}));
    return {F, V, S};
  }, []);
  const leaf = 'M0 0C-18 -20 -20 -54 0 -84C20 -54 18 -20 0 0Z';
  return (
    <Svg bg="#fffaf0">
      <defs><Lg id="pp" x2={1} s={[[0, '#fffdf7'], [1, '#fbf0dc']]} /></defs>
      <rect width={W} height={H} fill="url(#pp)" />
      {S.map((q, i) => (Math.abs(q.x - 960) < 620 && Math.abs(q.y - 540) < 300 ? null : <path key={i} transform={`translate(${f1(q.x)} ${f1(q.y)}) scale(${f1(q.r)})`} d={q.d} fill={q.c} opacity={0.2} />))}
      {V.map((l, i) => <g key={i} transform={`translate(${f1(l.x)} ${f1(l.y)}) rotate(${f1(l.a + 9 * wave(t, 1, l.ph))}) scale(${f1(l.s * 100) / 100})`}><path d={leaf} fill={l.c} opacity={0.55} /><path d={leaf} fill={l.c} opacity={0.4} transform="translate(3 -2) scale(0.86)" /><path d="M0 0V-72M0 -24l-9 -12M0 -24l9 -12M0 -44l-8 -11M0 -44l8 -11" stroke="#33562a" strokeOpacity={0.45} strokeWidth={2} fill="none" /></g>)}
      {F.map((f, i) => {
        const rot = f.k * 22 * wave(t, 1, f.ph), b = 1 + 0.045 * wave(t, 2, f.ph);
        return <g key={i} transform={`translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(rot)}) scale(${b.toFixed(3)})`}>{f.l.map((d, k) => <g key={k} transform={`rotate(${f1(k * 17 - rot * 0.35 * k)})`}><path d={d} fill={f.h[k > 3 ? 2 : k % 2]} opacity={0.62} /><path d={d} fill="none" stroke={f.h[2]} strokeOpacity={0.42} strokeWidth={2} /></g>)}<circle r={f.s * 0.13} fill={f.h[2]} opacity={0.8} /></g>;
      })}
      {times(16, (i) => { const u = mod(i / 16 + t), x = 260 + ((i * 367) % 1400) + 46 * wave(t, 1 + (i % 2), i * 0.31), y = -40 + u * 1160, o = Math.min(1, u * 8, (1 - u) * 8); return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(i * 40 + 360 * t * (i % 2 ? 1 : -1))})`} d="M0 -16C16 -14 18 8 0 18C-14 8 -14 -12 0 -16Z" fill={HUE[i % 3][0]} opacity={f1(0.72 * o * 100) / 100} />; })}
      <rect x={300} y={270} width={W - 600} height={H - 540} rx={4} fill="none" stroke="#d98a2a" strokeOpacity={0.55} strokeWidth={3} />
    </Svg>
  );
};
