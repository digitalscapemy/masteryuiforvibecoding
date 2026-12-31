import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Canvas: glob titik 3D berputar, retakan magma merebak dari satu titik lalu sembuh. */
const N = 5200, R = 390, CX = 1250, CY = 540;
type V = [number, number, number];
const n3 = (x: number, y: number, z: number) => Math.sin(x * 4.1 + 1.7 * Math.sin(y * 3.9 + 0.6)) + Math.sin(y * 4.6 + 1.3 * Math.sin(z * 5.2 + 2.1)) * 0.8 + Math.sin(z * 4.4 + 1.5 * Math.sin(x * 5.4 + 4)) * 0.9;
const PTS = Array.from({length: N}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963; const p: V = [Math.cos(a) * r, y, Math.sin(a) * r]; return {p, land: n3(...p) > 0.22 && Math.abs(y) < 0.93}; });
const CR = (() => { const r = mulberry32(19), o: {pts: V[]; d0: number}[] = []; const norm = (v: V): V => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; }; const walk = (p: V, dir: V, n: number, d: number, dep: number) => { const s: V[] = [p]; let q = p, v = dir; for (let i = 0; i < n; i++) { v = norm([v[0] + (r() - 0.5) * 1.1, v[1] + (r() - 0.5) * 1.1, v[2] + (r() - 0.5) * 1.1]); q = norm([q[0] + v[0] * 0.075, q[1] + v[1] * 0.075, q[2] + v[2] * 0.075]); s.push(q); if (dep < 2 && r() < 0.17) walk(q, norm([v[0] + (r() - 0.5) * 2.4, v[1] + (r() - 0.5) * 2.4, v[2] + (r() - 0.5) * 2.4]), Math.round(n * 0.5), d + i, dep + 1); } o.push({pts: s, d0: d}); }; const S0 = norm([0.5, 0.35, 0.8]); for (let k = 0; k < 6; k++) walk(S0, norm([Math.cos(k * 1.05), Math.sin(k * 1.05), Math.sin(k * 2.1) * 0.6]), 27, 0, 0); return o; })();
const STARS = (() => { const r = mulberry32(3); return Array.from({length: 220}, () => [r() * W, r() * H, 0.6 + r() * 1.8, r()]); })();
export const W451FracturedGlobe: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const bg = c.createRadialGradient(CX, CY, 100, CX, CY, 1300); bg.addColorStop(0, '#0f2550'); bg.addColorStop(0.45, '#081430'); bg.addColorStop(1, '#02040d'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const [x, y, s, p] of STARS) { c.fillStyle = `rgba(200,225,255,${0.35 + 0.35 * wave(t, 1 + Math.floor(p * 3), p)})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    const ro = TAU * t + 2.6, ti = -0.38, cr = Math.cos(ro), sr = Math.sin(ro), ct = Math.cos(ti), st = Math.sin(ti);
    const pj = (p: V) => { const x = p[0] * cr + p[2] * sr, z0 = -p[0] * sr + p[2] * cr, y = p[1] * ct - z0 * st, z = p[1] * st + z0 * ct, k = 1 / (1 - z * 0.16); return [CX + x * R * k, CY - y * R * k, z]; };
    const g = 0.5 - 0.5 * Math.cos(TAU * t), grow = Math.min(1, Math.max(0, g * 1.15 - 0.04)) * 32;
    const at = c.createRadialGradient(CX, CY, R * 0.9, CX, CY, R * 1.5); at.addColorStop(0, `rgba(${80 + 150 * g},${150 - 50 * g},${255 - 190 * g},.42)`); at.addColorStop(1, 'rgba(60,120,255,0)'); c.fillStyle = at; c.fillRect(CX - 700, CY - 700, 1400, 1400);
    const bd = c.createRadialGradient(CX - 140, CY - 150, 40, CX, CY, R * 1.08); bd.addColorStop(0, '#16386f'); bd.addColorStop(0.7, '#0a1c44'); bd.addColorStop(1, '#050d24'); c.fillStyle = bd; c.beginPath(); c.arc(CX, CY, R * 1.01, 0, TAU); c.fill();
    const draw = (front: boolean) => { for (const q of PTS) { const s = pj(q.p); if (s[2] > 0 !== front) continue; const lit = Math.max(0.12, 0.62 + 0.5 * (-(s[0] - CX) / R * 0.5 - (s[1] - CY) / R * 0.5)); if (!front) { if (!q.land) continue; c.fillStyle = 'rgba(80,140,230,.16)'; c.fillRect(s[0] - 1.4, s[1] - 1.4, 2.8, 2.8); continue; } const sz = (q.land ? 4.4 : 1.7) * (0.45 + 0.55 * s[2]); c.fillStyle = q.land ? `rgba(${90 + 90 * lit},${180 + 60 * lit},255,${0.35 + 0.65 * lit})` : `rgba(110,165,245,${0.18 + 0.35 * lit})`; c.beginPath(); c.arc(s[0], s[1], sz, 0, TAU); c.fill(); } };
    draw(false); draw(true);
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [w, col] of [[26, 'rgba(255,70,20,.12)'], [13, 'rgba(255,96,24,.34)'], [6.5, '#ff7a2a'], [2.6, '#fff0b8']] as const) { c.strokeStyle = col; for (const k of CR) { for (let i = 0; i < k.pts.length - 1; i++) { const age = grow - k.d0 - i; if (age <= 0) break; const a = pj(k.pts[i]), b = pj(k.pts[i + 1]); if (a[2] < 0.02) continue; const f = Math.min(1, age); c.lineWidth = w * Math.min(1, 0.35 + age / 9) * (0.4 + 0.6 * a[2]) * (0.88 + 0.12 * wave(t, 6, i * 0.07)); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); c.stroke(); } } }
    // bara terlepas
    CR.forEach((k, n) => { for (let m = 0; m < 5; m++) { const i = (n * 7 + m * 5) % k.pts.length; if (grow < k.d0 + i) continue; const u = (t * 4 + n * 0.13 + m * 0.21) % 1, p = k.pts[i], s = pj([p[0] * (1 + u * 0.34), p[1] * (1 + u * 0.34), p[2] * (1 + u * 0.34)]); if (s[2] < 0) continue; c.fillStyle = `rgba(255,${170 - 80 * u},70,${Math.sin(Math.PI * u) * g})`; c.beginPath(); c.arc(s[0], s[1], 3.6 * (1 - u * 0.6), 0, TAU); c.fill(); } });
  }, [t]);
  return <AbsoluteFill style={{background: '#02040d'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
