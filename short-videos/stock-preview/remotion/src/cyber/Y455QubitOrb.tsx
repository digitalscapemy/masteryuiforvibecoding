import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Qubit: sfera wayar, awan kebarangkalian, vektor keadaan berpilin dari kutub ke kutub, dua gelang kawalan. */
const CX = 1210, CY = 540, R = 330, PT = (() => { const r = mulberry32(9); return Array.from({length: 1500}, () => { const u = 2 * r() - 1, a = r() * TAU, s = Math.sqrt(1 - u * u); return [s * Math.cos(a), u, s * Math.sin(a), 0.5 + r() * 1.7, r()]; }); })();
export const Y455QubitOrb: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(CX, CY, 30, CX - 100, CY, 1250); g.addColorStop(0, '#0f4a50'); g.addColorStop(0.35, '#0a2830'); g.addColorStop(1, '#03090d'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const cy = Math.cos(TAU * t), sy = Math.sin(TAU * t), tl = 0.42, ct = Math.cos(tl), st = Math.sin(tl);
    const P = (x: number, y: number, z: number, k = 1): [number, number, number] => { const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * ct - Z * st, Q = y * st + Z * ct, d = 1 / (1 - Q * 0.22 * k); return [CX + X * R * k * d, CY + Y * R * k * d, Q]; };
    const th = Math.PI * (0.5 - 0.5 * Math.cos(TAU * t)) * 0.86 + 0.2, ph = TAU * 4 * t, vx = Math.sin(th) * Math.cos(ph), vy = -Math.cos(th), vz = Math.sin(th) * Math.sin(ph);
    // titik kebarangkalian: lebih terang dekat vektor
    for (const [x, y, z, s, q] of PT) { const p = P(x, y, z), dt = Math.max(0, x * vx + y * vy + z * vz), o = 0.1 + 0.16 * (p[2] + 1) * 0.5 + 0.85 * dt ** 7; c.fillStyle = dt > 0.72 ? `rgba(255,214,120,${Math.min(1, o)})` : `rgba(110,240,230,${Math.min(1, o)})`; c.beginPath(); c.arc(p[0], p[1], s * (0.9 + 1.5 * dt ** 6) * (0.9 + 0.1 * wave(t, 3, q)), 0, TAU); c.fill(); }
    const ring = (f: (a: number) => [number, number, number], col: string, w: number, k = 1) => { for (let i = 0; i < 90; i++) { const a = f((i / 90) * TAU), b = f(((i + 1) / 90) * TAU), p = P(...a, k), q = P(...b, k); c.strokeStyle = `rgba(${col},${0.16 + 0.42 * (p[2] + 1)})`; c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } };
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI; ring((q) => [Math.cos(q) * Math.cos(a), Math.sin(q), Math.cos(q) * Math.sin(a)], '90,220,220', 1.5); }
    [-0.7, -0.35, 0, 0.35, 0.7].forEach((y) => { const s = Math.sqrt(1 - y * y); ring((q) => [s * Math.cos(q), y, s * Math.sin(q)], y ? '90,220,220' : '180,255,245', y ? 1.5 : 4); });
    // gelang kawalan luar
    [[1.32, 0.5, 2], [1.52, -0.8, -3]].forEach(([k, tilt, sp], n) => { const f = (q: number): [number, number, number] => [Math.cos(q), Math.sin(q) * Math.sin(tilt), Math.sin(q) * Math.cos(tilt)]; ring(f, n ? '255,196,96' : '120,255,240', 3, k); for (let m = 0; m < 3; m++) { const q = f(TAU * (sp * t + m / 3)), p = P(...q, k); const gg = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], 34); gg.addColorStop(0, '#fff'); gg.addColorStop(0.2, n ? 'rgba(255,200,100,.95)' : 'rgba(120,255,240,.95)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(p[0] - 34, p[1] - 34, 68, 68); } });
    // paksi
    const n = P(0, -1.22, 0), s = P(0, 1.22, 0); c.strokeStyle = 'rgba(220,255,250,.6)'; c.lineWidth = 3; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(n[0], n[1]); c.lineTo(s[0], s[1]); c.stroke(); c.setLineDash([]); [n, s].forEach((p, i) => { c.fillStyle = i ? '#ff9a5e' : '#8ffcee'; c.beginPath(); c.arc(p[0], p[1], 13, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(p[0], p[1], 22, 0, TAU); c.stroke(); });
    // jejak hujung vektor
    for (let i = 1; i < 70; i++) { const f = (u: number) => { const a = Math.PI * (0.5 - 0.5 * Math.cos(TAU * u)) * 0.86 + 0.2, b = TAU * 4 * u; return P(Math.sin(a) * Math.cos(b), -Math.cos(a), Math.sin(a) * Math.sin(b)); }, p = f(t - i * 0.0024), q = f(t - (i - 1) * 0.0024); c.strokeStyle = `rgba(255,206,104,${(1 - i / 70) ** 1.5})`; c.lineWidth = 9 * (1 - i / 70) + 1; c.lineCap = 'round'; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
    const o = P(0, 0, 0), v = P(vx, vy, vz), a = Math.atan2(v[1] - o[1], v[0] - o[0]); c.strokeStyle = 'rgba(255,206,104,.3)'; c.lineWidth = 26; c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(v[0], v[1]); c.stroke(); c.strokeStyle = '#ffd987'; c.lineWidth = 10; c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(v[0], v[1]); c.stroke(); c.fillStyle = '#fff3cf'; c.beginPath(); c.moveTo(v[0] + 24 * Math.cos(a), v[1] + 24 * Math.sin(a)); c.lineTo(v[0] + 22 * Math.cos(a + 2.3), v[1] + 22 * Math.sin(a + 2.3)); c.lineTo(v[0] + 22 * Math.cos(a - 2.3), v[1] + 22 * Math.sin(a - 2.3)); c.fill();
    const cg = c.createRadialGradient(o[0], o[1], 0, o[0], o[1], 70); cg.addColorStop(0, '#fff'); cg.addColorStop(0.25, 'rgba(160,255,245,.8)'); cg.addColorStop(1, 'rgba(110,240,230,0)'); c.fillStyle = cg; c.fillRect(o[0] - 70, o[1] - 70, 140, 140);
    // meter kebarangkalian di kiri
    for (let i = 0; i < 26; i++) { const up = i / 25, h = 26 + 120 * Math.exp(-(((up - (0.5 + 0.5 * Math.cos(th))) / 0.12) ** 2)) + 10 * wave(t, 3, i * 0.2); c.fillStyle = `rgba(120,240,230,${0.25 + h / 260})`; c.fillRect(120, 260 + i * 22, h, 8); }
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
