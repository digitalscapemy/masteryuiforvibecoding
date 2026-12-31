import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Garis masa berpilin: 2600 zarah peristiwa mengalir sepanjang pilin condong; anomali jingga menonjol ke atas. */
const ARMS = 7, K = 2600, P = (() => { const r = mulberry32(13); return Array.from({length: K}, (_, i) => ({u: i / K, j: (r() - 0.5) * 2, z: (r() - 0.5) * 2, s: 0.7 + r() * 1.7, c: r()})); })();
const HOT = [0.2, 0.33, 0.45, 0.55, 0.67, 0.8];
const at = (u: number, off: number, h: number): [number, number, number] => { const a = u * ARMS * TAU, R = 40 + 860 * u ** 0.92 + off, x = R * Math.cos(a), y = R * Math.sin(a), c = Math.cos(-0.35), s = Math.sin(-0.35), X = x * c - y * s, Y = x * s + y * c, d = 1 / (1 - Y * 0.00034); return [1190 + X * d, 600 + Y * 0.44 * d - h * d, d]; };
export const Y434SpiralLog: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(1190, 590, 30, 1100, 560, 1250); g.addColorStop(0, '#16346f'); g.addColorStop(0.35, '#0b1c44'); g.addColorStop(1, '#040818'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // rel pilin
    c.lineWidth = 2; for (let i = 0; i < 420; i++) { const u = i / 420, a = at(u, 0, 0), b = at(u + 1 / 420, 0, 0); c.strokeStyle = `rgba(110,170,255,${0.05 + 0.22 * u * (1 - u) * 4})`; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    const Q = P.map((q) => { const u = (q.u + t) % 1; const lift = Math.max(...HOT.map((h) => { const d = Math.abs(u - h); return Math.exp(-((d / 0.0045) ** 2)); })); return {p: at(u, q.j * (6 + 15 * u), q.z * 5 + 74 * lift * (0.6 + 0.4 * Math.abs(q.z)) * (0.8 + 0.2 * wave(t, 3, h0(u)))), u, q, lift}; }).sort((a, b) => a.p[1] - b.p[1]);
    for (const {p, u, q, lift} of Q) { const o = Math.min(1, u * 14, (1 - u) * 9); const hot = lift > 0.12; c.fillStyle = hot ? `rgba(255,${Math.round(150 + 80 * (1 - lift))},70,${o})` : q.c > 0.9 ? `rgba(255,255,255,${o})` : q.c > 0.5 ? `rgba(120,190,255,${o * 0.85})` : `rgba(74,130,240,${o * 0.8})`; c.beginPath(); c.arc(p[0], p[1], q.s * p[2] * (hot ? 1.9 : 1.25), 0, TAU); c.fill(); }
    // suar anomali
    HOT.forEach((h, i) => { const a = at(h, 0, 0), b = at(h, 0, 96 + 10 * wave(t, 2, i * 0.2)), e = (t * 3 + i * 0.29) % 1; c.strokeStyle = 'rgba(255,190,90,.9)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      const gg = c.createRadialGradient(b[0], b[1], 0, b[0], b[1], 54 * a[2]); gg.addColorStop(0, 'rgba(255,240,200,1)'); gg.addColorStop(0.16, 'rgba(255,180,70,.85)'); gg.addColorStop(1, 'rgba(255,140,40,0)'); c.fillStyle = gg; c.fillRect(b[0] - 90, b[1] - 90, 180, 180);
      c.strokeStyle = `rgba(255,180,80,${1 - e})`; c.lineWidth = 3; c.beginPath(); c.ellipse(a[0], a[1], 14 + 90 * e, (14 + 90 * e) * 0.44, 0, 0, TAU); c.stroke(); });
    const cg = c.createRadialGradient(1190, 598, 0, 1190, 598, 120); cg.addColorStop(0, 'rgba(240,250,255,1)'); cg.addColorStop(0.2, 'rgba(140,200,255,.8)'); cg.addColorStop(1, 'rgba(90,150,255,0)'); c.fillStyle = cg; c.fillRect(1060, 470, 260, 260);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
const h0 = (u: number) => Math.round(u * 6) * 0.17;
