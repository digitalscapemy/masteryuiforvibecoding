import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Candelier masjid dilihat dari bawah: gelang bercawan kaca berpusing bertentangan arah, tali menuju pusat kubah. */
const CX = 960, CY = 540;
/** titik (jejari, sudut, tinggi) -> skrin; kamera mendongak, titik lebih tinggi lebih kecil dan hampir pusat */
const pr = (r: number, a: number, z: number, dx: number, dy: number): [number, number, number] => { const k = 900 / (900 + z); return [CX + dx * (1 - k) + Math.cos(a) * r * k, CY + dy * (1 - k) + Math.sin(a) * r * k, k]; };
const RINGS = [{r: 690, z: 0, n: 32, d: 1, m: 1}, {r: 470, z: 130, n: 24, d: -1, m: 1}, {r: 285, z: 250, n: 16, d: 1, m: 1}, {r: 140, z: 350, n: 8, d: -1, m: 1}];
export const M429ChandelierRings: React.FC = () => {
  const t = useT(), dx = 190 * wave(t, 1), dy = 120 * wave(t, 1, 0.25), top = pr(0, 0, 1700, dx, dy);
  const ring = (r: number, z: number) => { const c = pr(0, 0, z, dx, dy), k = 900 / (900 + z); return {cx: c[0], cy: c[1], r: r * k, k}; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.62"><stop offset="0" stopColor="#1d3f86" /><stop offset="0.45" stopColor="#10265c" /><stop offset="1" stopColor="#050b22" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff6cf" stopOpacity={0.95} /><stop offset="0.2" stopColor="#ffd982" stopOpacity={0.55} /><stop offset="1" stopColor="#ff9d3c" stopOpacity={0} /></radialGradient>
          <radialGradient id="cp"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.45" stopColor="#ffe39a" /><stop offset="0.8" stopColor="#d08a34" /><stop offset="1" stopColor="#fff0c0" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.5" stopColor="#b9822f" /><stop offset="1" stopColor="#6d4416" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kubah: rusuk + bintang mengecil ke pusat */}
        {Array.from({length: 9}, (_, j) => { const z = 700 + j * 260, rr = 1500 * Math.cos((j / 9) * 1.45), n = 32; return <g key={j} opacity={0.9 - j * 0.06}>{Array.from({length: n}, (_, i) => { const a = ((i + (j % 2) * 0.5) * TAU) / n, [x, y, k] = pr(rr, a, z, dx, dy), s = rr * k * 0.075, g = 0.5 + 0.5 * wave(t, 1, j / 9 + 0.0); return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}><path d={`M0 ${-s * 1.25}L${s * 0.95} 0L0 ${s * 1.25}L${-s * 0.95} 0Z`} fill="none" stroke="#6f97e0" strokeWidth={Math.max(1, s * 0.06)} opacity={0.5} /><path d={Array.from({length: 16}, (_, q) => { const b = (q * TAU) / 16, w = s * (q % 2 ? 0.3 : 0.52); return `${q ? 'L' : 'M'}${(Math.cos(b) * w).toFixed(1)} ${(Math.sin(b) * w).toFixed(1)}`; }).join('') + 'Z'} fill="#e2b45c" opacity={0.28 + 0.5 * g} /></g>; })}</g>; })}
        <circle cx={top[0]} cy={top[1]} r={46} fill="#ffe9ac" opacity={0.85} /><path d={Array.from({length: 24}, (_, q) => { const b = (q * TAU) / 24, w = q % 2 ? 30 : 74; return `${q ? 'L' : 'M'}${top[0] + Math.cos(b) * w} ${top[1] + Math.sin(b) * w}`; }).join('') + 'Z'} fill="#e2b45c" opacity={0.8} />
        {/* dari paling jauh ke paling dekat */}
        {[...RINGS].reverse().map((g, gi) => {
          const o = ring(g.r, g.z), rot = g.d * TAU * t * (g.n > 20 ? 0.125 : 0.25), w = 17 * o.k, cups = Array.from({length: g.n}, (_, i) => (i * TAU) / g.n + rot);
          return (
            <g key={gi}>
              {Array.from({length: 8}, (_, i) => { const a = (i * TAU) / 8 + rot, [x, y] = pr(g.r, a, g.z, dx, dy); return <g key={i}><path d={`M${x} ${y}L${top[0]} ${top[1]}`} stroke="#d6a552" strokeWidth={5 * o.k} opacity={0.75} /><path d={`M${x} ${y}L${top[0]} ${top[1]}`} stroke="#fff0c0" strokeWidth={2 * o.k} strokeDasharray="7 9" opacity={0.7} /></g>; })}
              <circle cx={o.cx} cy={o.cy + 8} r={o.r} fill="none" stroke="#02061a" strokeWidth={w * 2.6} opacity={0.35} />
              <circle cx={o.cx} cy={o.cy} r={o.r} fill="none" stroke="url(#gd)" strokeWidth={w * 2} /><circle cx={o.cx} cy={o.cy} r={o.r} fill="none" stroke="#3a2208" strokeWidth={w * 1.1} />
              <g transform={`rotate(${(rot * 180) / Math.PI} ${o.cx} ${o.cy})`}><circle cx={o.cx} cy={o.cy} r={o.r} fill="none" stroke="#ffe29a" strokeWidth={w * 0.5} strokeDasharray={`${(TAU * o.r) / (g.n * 6)} ${(TAU * o.r) / (g.n * 6)}`} /></g>
              {cups.map((a, i) => { const [x, y, k] = pr(g.r, a, g.z - 40, dx, dy), f = 1 + 0.09 * wave(t, 6, (i % (g.n > 20 ? g.n / 8 : g.n / 4)) * 0.37 + gi * 0.2) + 0.05 * wave(t, 10, (i % (g.n > 20 ? g.n / 8 : g.n / 4)) * 0.23), s = 29 * k; return <g key={i} transform={`translate(${x} ${y})`}><circle r={s * 3.5 * f} fill="url(#gl)" opacity={0.62} /><circle r={s} fill="url(#cp)" /><circle r={s} fill="none" stroke="#fff4d0" strokeWidth={3 * k} /><circle r={s * 0.62} fill="none" stroke="#c98a3a" strokeWidth={2 * k} opacity={0.7} /><circle r={s * 0.36 * f} fill="#fffef6" /></g>; })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
