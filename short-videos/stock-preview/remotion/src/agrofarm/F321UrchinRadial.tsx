import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Landak laut sebagai seni garis generatif: ratusan duri beralun dalam gelombang yang merebak keluar. */
const C = {x: 960, y: 540}, GA = Math.PI * (3 - Math.sqrt(5));
const r = mulberry32(14);
const SP = Array.from({length: 620}, (_, i) => { const u = (i + 0.5) / 620, th = Math.acos(1 - u * 0.985), a = i * GA; return {a, th, l: 0.85 + r() * 0.35, h: r()}; }).sort((p, q) => q.th - p.th);
const hsl = (h: number, s: number, l: number) => `hsl(${h.toFixed(0)} ${s}% ${l.toFixed(0)}%)`;
export const F321UrchinRadial: React.FC = () => {
  const t = useT();
  const R = 200, spin = TAU * 0; void spin;
  const lean = {x: Math.cos(TAU * t) * 0.16, y: Math.sin(TAU * t) * 0.12};
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0b0716'}}>
      <defs>
        <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={C.x} cy={C.y} r="1100"><stop offset="0" stopColor="#5a1f6b" /><stop offset="0.35" stopColor="#2a1248" /><stop offset="1" stopColor="#0a0616" /></radialGradient>
        <radialGradient id="core" gradientUnits="userSpaceOnUse" cx={C.x - 60} cy={C.y - 70} r="300"><stop offset="0" stopColor="#ff8fc4" /><stop offset="0.4" stopColor="#a02f86" /><stop offset="1" stopColor="#2c0f45" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* gelang halus merebak */}
      {Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1; return <circle key={i} cx={C.x} cy={C.y} r={260 + u * 860} fill="none" stroke="#c86bd6" strokeWidth={2 + 2 * (1 - u)} opacity={0.32 * Math.sin(Math.PI * u)} strokeDasharray="3 13" strokeLinecap="round" />; })}
      <circle cx={C.x} cy={C.y} r={R + 10} fill="url(#core)" />
      {SP.map((s, i) => {
        // gelombang menjalar mengikut sudut kutub + lilitan
        const w = Math.sin(TAU * (2 * t) - s.th * 5.2 + s.a * 0 + Math.cos(s.a) * 0.9), w2 = Math.sin(TAU * t + s.a * 3 + s.th * 2);
        const sn = Math.sin(s.th), x0 = C.x + Math.cos(s.a) * sn * R, y0 = C.y + Math.sin(s.a) * sn * R;
        const aa = s.a + 0.24 * w * (0.4 + sn) + 0.1 * w2, th = s.th + 0.1 * w, L = (190 + 90 * s.l + 34 * w) * (0.72 + 0.4 * Math.sin(s.th));
        const dx = Math.cos(aa) * Math.sin(th) + lean.x, dy = Math.sin(aa) * Math.sin(th) + lean.y, dz = Math.cos(th);
        const x1 = x0 + dx * L, y1 = y0 + dy * L, mx = x0 + dx * L * 0.5 + Math.cos(s.a + 1.57) * 10 * w, my = y0 + dy * L * 0.5 + Math.sin(s.a + 1.57) * 10 * w;
        const nx = -(y1 - y0), ny = x1 - x0, n = Math.hypot(nx, ny) || 1, b = 4.6 + 3.4 * dz;
        const lit = 0.5 + 0.5 * w, h = 285 + 60 * sn + 16 * w;
        return <g key={i}><path d={`M${(x0 + (nx / n) * b).toFixed(1)} ${(y0 + (ny / n) * b).toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx + 1).toFixed(1)} ${(my + 1).toFixed(1)} ${(x0 - (nx / n) * b).toFixed(1)} ${(y0 - (ny / n) * b).toFixed(1)}Z`} fill={hsl(h, 72, 36 + 14 * dz + 24 * lit)} stroke="#150923" strokeWidth={0.5 + dz * 0.8} /><circle cx={x1} cy={y1} r={2.2 + 2.6 * lit * (0.4 + dz)} fill={hsl(h + 30, 95, 66 + 22 * lit)} /></g>;
      })}
      {/* kaki tiub halus */}
      {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, w = wave(t, 3, i * 0.2), L = 420 + 46 * w + (i % 3) * 30; const x = C.x + Math.cos(a) * L, y = C.y + Math.sin(a) * L * 0.98; return <g key={i}><path d={`M${C.x + Math.cos(a) * 200} ${C.y + Math.sin(a) * 200}Q${C.x + Math.cos(a + 0.12 * w) * L * 0.7} ${C.y + Math.sin(a + 0.12 * w) * L * 0.7} ${x} ${y}`} stroke="#ffc7e6" strokeWidth={1.6} fill="none" opacity={0.42} /><circle cx={x} cy={y} r={5} fill="none" stroke="#ffc7e6" strokeWidth={2} opacity={0.8} /></g>; })}
      {Array.from({length: 70}, (_, i) => { const x = (i * 631) % 1920, y = (i * 397) % 1080, d = Math.hypot(x - C.x, y - C.y); if (d < 480) return null; return <circle key={i} cx={x + wave(t, 1, i * 0.13) * 16} cy={y + wave(t, 1, i * 0.29) * 16} r={1.5 + (i % 4)} fill="#e9a8ff" opacity={0.25 + 0.25 * wave(t, 2, i * 0.17)} />; })}
    </svg>
  );
};
void H;
