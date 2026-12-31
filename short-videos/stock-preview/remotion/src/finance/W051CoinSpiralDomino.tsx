import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Syiling berdiri dalam pusaran domino di atas baize hijau; gelombang rebah bermula dari luar ke pusat, kemudian bangkit semula. Unjuran 3D sendiri. */
const N = 128, R = 52, CX = 800, CY = 610;
const SP = (() => { const o: {x: number; y: number; a: number}[] = []; let th = 0.6; const pt = (q: number) => { const k = 650 - q * 42; return [k * Math.cos(q), k * Math.sin(q)]; }; for (let i = 0; i < N; i++) { const p = pt(th), k = 650 - th * 42, p2 = pt(th + 0.01); o.push({x: p[0], y: p[1], a: Math.atan2(p2[1] - p[1], p2[0] - p[0])}); th += 43 / Math.max(k, 60); } return o; })();
const pr = (x: number, y: number, z: number) => [CX + x * 1.12, CY + y * 0.66 - z * 0.8];
const cl = (u: number) => Math.max(0, Math.min(1, u)), ez = (u: number) => u * u * (3 - 2 * u);
export const W051CoinSpiralDomino: React.FC = () => {
  const t = useT();
  const cs = SP.map((s, i) => {
    const f = cl((t - 0.05 - i * 0.0033) / 0.045), up = ez(cl((t - 0.56 - (N - 1 - i) * 0.0026) / 0.07)), th = (i === N - 1 ? 1.5 : 1.12) * f * f * (1 - up);
    const tx = Math.cos(s.a), ty = Math.sin(s.a), nx = -ty, ny = tx, ux = tx * Math.sin(th), uy = ty * Math.sin(th), uz = Math.cos(th), vx = tx * Math.cos(th), vy = ty * Math.cos(th), vz = -Math.sin(th);
    const ring = (rr: number, d: number) => 'M' + Array.from({length: 22}, (_, k) => { const q = (k / 22) * TAU, a = Math.cos(q) * rr, b = R + Math.sin(q) * rr; return pr(s.x + nx * a + ux * b + vx * d, s.y + ny * a + uy * b + vy * d, uz * b + vz * d + 2).map((v) => v.toFixed(1)).join(' '); }).join('L') + 'Z';
    const face = vy * 0.8 + vz * 0.6 > 0 ? 1 : -1; // muka yang menghadap kamera
    const li = 0.5 + 0.5 * Math.max(-1, Math.min(1, (vx * -0.5 + vy * 0.3) * face + vz * face * 0.8)), sh = Math.sin(th) * R * 2;
    return {i, y: s.y + uy * R * 0.4, ring, face, li, s, sh, tx, ty, nx, ny, th};
  }).sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 45%, #1f8a63 0%, #12664a 50%, #083b2b 100%)'}}>
      <svg width={W} height={H}>
        <defs><radialGradient id="w51l" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#d9ffe6" stopOpacity=".25" /><stop offset="1" stopColor="#d9ffe6" stopOpacity="0" /></radialGradient><pattern id="w51p" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V9" stroke="#052a1e" strokeWidth={2.4} opacity={0.22} /></pattern></defs>
        <rect width={W} height={H} fill="url(#w51p)" /><rect width={W} height={H} fill="url(#w51l)" />
        <path d="M1700 -10V1090" stroke="#f0cf7a" strokeWidth={5} opacity={0.35} /><path d="M1724 -10V1090" stroke="#f0cf7a" strokeWidth={2} opacity={0.3} />
        {cs.map((c) => { const a = pr(c.s.x - c.nx * R * 0.7, c.s.y - c.ny * R * 0.7, 0), b = pr(c.s.x + c.nx * R * 0.7, c.s.y + c.ny * R * 0.7, 0), k = 60 + c.sh * 0.35, e = [c.tx * c.sh * 0.85 * 1.12 + k * (1 - Math.sin(c.th)) * 0.8, c.ty * c.sh * 0.85 * 0.66 + k * 0.42]; return <path key={c.i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${b[0] + e[0]} ${b[1] + e[1]}L${a[0] + e[0]} ${a[1] + e[1]}Z`} fill="#03251a" opacity={0.3} />; })}
        {cs.map((c) => { const L = 34 + 34 * c.li, d0 = c.face > 0 ? -5 : 5, d1 = -d0; return <g key={c.i} strokeLinejoin="round">
          <path d={c.ring(R, d0)} fill={`hsl(36 78% ${L * 0.45}%)`} stroke={`hsl(36 78% ${L * 0.45}%)`} strokeWidth={3} /><path d={c.ring(R, 0)} fill={`hsl(39 80% ${L * 0.62}%)`} stroke={`hsl(39 80% ${L * 0.62}%)`} strokeWidth={3} /><path d={c.ring(R, d1)} fill={`hsl(44 88% ${L}%)`} stroke={`hsl(46 95% ${Math.min(88, L + 14)}%)`} strokeWidth={3} />
          <path d={c.ring(R * 0.76, d1 * 1.1)} fill="none" stroke={`hsl(36 80% ${L * 0.62}%)`} strokeWidth={3.4} /><path d={c.ring(R * 0.34, d1 * 1.1)} fill={`hsl(38 82% ${L * 0.78}%)`} stroke={`hsl(48 95% ${Math.min(90, L + 18)}%)`} strokeWidth={2.4} />
        </g>; })}
        {Array.from({length: 16}, (_, i) => { const u = (t * 2 + i * 0.31) % 1; return <circle key={i} cx={(i * 263) % W + 30 * wave(t, 1, i * 0.1)} cy={H - u * H} r={3.6 * Math.sin(u * Math.PI)} fill="#f6e3a4" opacity={0.4} />; })}
      </svg>
    </AbsoluteFill>
  );
};
