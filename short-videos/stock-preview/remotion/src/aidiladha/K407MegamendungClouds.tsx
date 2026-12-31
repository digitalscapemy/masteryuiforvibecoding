import React from 'react';
import {f1, H, Lg, mix, mod, mulberry32, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Batik mega mendung: awan berlapis tujuh garis; setiap lapisan mengembang keluar dari teras lalu bercantum dengan lapisan seterusnya. */
const lobes = (seed: number) => { const r = mulberry32(seed); return times(9, (i) => 0.86 + r() * 0.3 + (i % 2 ? 0.06 : 0)); };
/** awan: tepi bergulung (kuncup batik) di atas, tajam ke hujung kiri/kanan */
const cloud = (s: number, L: number[], w: number, h: number) => {
  const n = L.length, pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) { const a = Math.PI * (1 - i / n), k = L[i % n]; pts.push([Math.cos(a) * w * s * (0.72 + 0.28 * k) - 0, -Math.sin(a) * h * s * k]); }
  let d = `M${f1(-w * s * 1.36)} ${f1(h * 0.14 * s)}Q${f1(-w * s * 1.16)} ${f1(h * 0.02 * s)} ${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i <= n; i++) { const [x0, y0] = pts[i - 1], [x, y] = pts[i], mx = (x0 + x) / 2, my = (y0 + y) / 2, l = Math.hypot(mx, my) || 1, b = Math.hypot(x - x0, y - y0) * 0.72; d += `C${f1(x0 + (mx / l) * b - (x - x0) * 0.12)} ${f1(y0 + (my / l) * b)} ${f1(x + (mx / l) * b + (x - x0) * 0.12)} ${f1(y + (my / l) * b)} ${f1(x)} ${f1(y)}`; }
  d += `Q${f1(w * s * 1.16)} ${f1(h * 0.02 * s)} ${f1(w * s * 1.36)} ${f1(h * 0.14 * s)}Q${f1(w * 0.7 * s)} ${f1(h * 0.5 * s)} ${f1(w * 0.3 * s)} ${f1(h * 0.26 * s)}Q${f1(w * 0.02 * s)} ${f1(h * 0.62 * s)} ${f1(-w * 0.34 * s)} ${f1(h * 0.28 * s)}Q${f1(-w * 0.78 * s)} ${f1(h * 0.5 * s)} ${f1(-w * s * 1.36)} ${f1(h * 0.14 * s)}Z`;
  return d;
};
const ST = ['#0d2a63', '#16408a', '#2760b0', '#4a86cf', '#7fb0e4', '#b7d6f3', '#f4f8fc'];
const at = (k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * 6, i = Math.floor(q); return mix(ST[i], ST[i + 1], q - i); };
const CL = [{x: 420, y: 330, w: 250, h: 200, f: 1, sd: 1, o: 0}, {x: 1130, y: 230, w: 220, h: 170, f: -1, sd: 5, o: 0.3}, {x: 1690, y: 420, w: 240, h: 210, f: 1, sd: 8, o: 0.6}, {x: 90, y: 760, w: 200, h: 160, f: -1, sd: 12, o: 0.5}, {x: 830, y: 560, w: 170, h: 130, f: 1, sd: 15, o: 0.8}, {x: 1880, y: 860, w: 190, h: 150, f: -1, sd: 21, o: 0.15}];
export const K407MegamendungClouds: React.FC = () => {
  const t = useT(), r = mulberry32(6);
  const dots = times(560, () => [r() * W, r() * H, 1.8 + r() * 2]);
  const crack = times(46, () => { let x = r() * W, y = r() * H, a = r() * TAU, d = `M${f1(x)} ${f1(y)}`; for (let i = 0; i < 6; i++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 26; y += Math.sin(a) * 26; d += `L${f1(x)} ${f1(y)}`; } return d; }).join('');
  return (
    <Svg bg="#a3182a">
      <defs><Lg id="bg" x2={1} s={[[0, '#b81f30'], [0.6, '#98142a'], [1, '#7d0f24']]} /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {dots.map((p, i) => <circle key={i} cx={f1(p[0])} cy={f1(p[1])} r={f1(p[2])} fill="#e9a08f" opacity={0.34} />)}
      {CL.map((c, i) => {
        const L = lobes(c.sd), N = 7;
        return (
          <g key={i} transform={`translate(${f1(c.x + 14 * wave(t, 1, c.o))} ${f1(c.y + 7 * wave(t, 1, c.o + 0.25))}) scale(${c.f} 1)`}>
            <path d={cloud(1.2, L, c.w, c.h)} fill="#f7f1e4" />
            <path d={cloud(1.13, L, c.w, c.h)} fill={ST[0]} />
            {times(N, (k) => { const s = mod(1 - k / N + t * (3 / N) * 1 + 0, 1); return {s, k}; }).sort((a, b) => b.s - a.s).map(({s, k}) => <path key={k} d={cloud(0.06 + s * 1.05, L, c.w, c.h)} fill={at(1 - s)} stroke="#f4f8fc" strokeWidth={f1(2.6 * Math.min(1, (1 - s) * 7) * Math.min(1, s * 6))} strokeOpacity={0.85} />)}
          </g>
        );
      })}
      {/* sulur kecil antara awan */}
      {[[720, 170], [1430, 610], [560, 760], [1330, 880], [1010, 860]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${f1(8 * wave(t, 1, i * 0.2))})`} fill="none" stroke="#f3d9b0" strokeWidth={5} strokeLinecap="round"><path d="M-54 12C-34 -22 4 -22 10 2C14 20 -10 22 -10 6M10 2C24 -20 52 -12 54 10" /><circle cx={-54} cy={12} r={5} fill="#f3d9b0" /><circle cx={54} cy={10} r={5} fill="#f3d9b0" /></g>)}
      <path d={crack} stroke="#4c0a18" strokeOpacity={0.32} strokeWidth={1.4} fill="none" />
      <Vig c="#30040d" o={0.5} />
    </Svg>
  );
};
