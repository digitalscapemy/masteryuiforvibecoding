import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Nebula berbentuk otak: ribuan bintang tersusun pada lipatan girus berputar perlahan di angkasa indigo dan merah jambu. */
const R = mulberry32(200), PT = Array.from({length: 17000}, () => { const y = 2 * R() - 1, a = R() * TAU, r = Math.sqrt(1 - y * y); let x = Math.cos(a) * r, z = Math.sin(a) * r; const f = Math.sin(7 * x + 2.2 * Math.sin(5 * y + 3 * z)) * Math.sin(6.5 * z + 2 * Math.sin(5 * x)) + 0.45 * Math.sin(12 * y + 4 * x), fold = 1 + 0.075 * f; const gap = 0.07 * Math.sign(z); x *= 1.36 * fold; z = z * 0.98 * fold + gap; let yy = y * 0.94 * fold; if (yy < -0.35) yy = -0.35 + (yy + 0.35) * 0.62; return {x, y: yy, z, f, m: R(), p: R()}; }).filter((p) => p.f > 0.12 || p.m > 0.86);
const CB = Array.from({length: 1900}, () => { const a = R() * TAU, y = 2 * R() - 1, r = Math.sqrt(1 - y * y), k = 1 + 0.05 * Math.sin(y * 22); return {x: -0.86 + Math.cos(a) * r * 0.44 * k, y: -0.72 + y * 0.29 * k, z: Math.sin(a) * r * 0.5 * k, f: Math.sin(y * 22), m: R(), p: R()}; }), ST = Array.from({length: 420}, () => [R() * W, R() * H, R(), Math.floor(1 + R() * 3)]);
export const D200BrainNebula: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createLinearGradient(0, H, W, 0); q.addColorStop(0, '#070618'); q.addColorStop(0.5, '#2a1046'); q.addColorStop(1, '#0a0820'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const cl = (x: number, y: number, r: number, c: string, o: number) => { q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${o})`); q.addColorStop(0.5, `rgba(${c},${o * 0.35})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.3 * Math.sin(TAU * t + i); cl(1210 + Math.cos(a) * 330, 440 + Math.sin(a) * 210, 330 + (i % 3) * 90, ['255,80,170', '110,80,255', '60,150,255'][i % 3], 0.17 + 0.04 * Math.sin(TAU * (t + i / 9))); }
    for (const s of ST) { const o = 0.3 + 0.7 * Math.sin(TAU * (s[3] * t + s[2])) ** 2; g.fillStyle = `rgba(220,226,255,${o * (0.35 + 0.6 * s[2])})`; const r = 0.9 + s[2] * 1.7; g.fillRect(s[0] - r, s[1] - r, r * 2, r * 2); }
    const ry = TAU * t, rx = -0.24 + 0.07 * Math.sin(TAU * t), c = Math.cos(ry), s = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), S = 315, CX = 1200, CY = 450; cl(CX, CY, 430, '190,90,255', 0.3);
    const dr = (p: typeof PT[0], cb: boolean) => { const x = p.x * c + p.z * s, z = -p.x * s + p.z * c, y = p.y * cx - z * sx, zz = p.y * sx + z * cx, k = 1 + zz * 0.13, X = CX + x * S * k, Y = CY - y * S * k, d = (zz + 1.4) / 2.8, tw = 0.62 + 0.38 * Math.sin(TAU * ((1 + Math.floor(p.p * 3)) * t + p.p * 7)), hi = Math.max(0, p.f), w = cb ? 0.35 : 0.5 + 0.5 * p.x / 1.4, rr = Math.round(110 + 145 * w + 30 * hi), gg = Math.round(96 + 60 * (1 - w) + 120 * hi), bb = Math.round(255 - 50 * w), r = (1.25 + 1.6 * p.m * p.m + 0.7 * hi) * (0.55 + 0.75 * d); g.fillStyle = `rgba(${Math.min(255, rr)},${Math.min(255, gg)},${bb},${(0.05 + 1.1 * d * d * d) * tw})`; g.fillRect(X - r, Y - r, r * 2, r * 2); if (p.m > 0.99 && d > 0.45) { const L = 13 * d * tw; q = g.createRadialGradient(X, Y, 0, X, Y, L * 1.5); q.addColorStop(0, `rgba(255,236,250,${0.9 * d})`); q.addColorStop(1, 'rgba(255,190,240,0)'); g.fillStyle = q; g.fillRect(X - L * 1.5, Y - L * 1.5, L * 3, L * 3); g.fillStyle = `rgba(255,250,255,${d * tw})`; g.fillRect(X - L, Y - 0.7, L * 2, 1.4); g.fillRect(X - 0.7, Y - L, 1.4, L * 2); } };
    PT.forEach((p) => dr(p, false)); CB.forEach((p) => dr(p, true));
    // gelang debu bintang mengorbit
    for (let i = 0; i < 700; i++) { const a = (i / 700) * TAU * 7 + TAU * t * (i % 3 === 0 ? 2 : 1), r = 520 + ((i * 37) % 130), x = CX + Math.cos(a) * r, y = CY + 40 + Math.sin(a) * r * 0.3 - Math.cos(a) * 70, f = Math.sin(a), o = f > -0.15 ? 0.75 : 0.2; if (f < 0 && Math.abs(x - CX) < 380 && y > CY - 280) continue; const z = 0.8 + (i % 4) * 0.5; g.fillStyle = i % 5 ? `rgba(255,170,220,${o * 0.7})` : `rgba(190,220,255,${o})`; g.fillRect(x - z, y - z, z * 2, z * 2); }
  }, [t]);
  return <AbsoluteFill style={{background: '#15103c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
