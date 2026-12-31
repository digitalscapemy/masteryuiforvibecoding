import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ufuk bumi malam dari orbit: gugusan lampu bandar padam wilayah demi wilayah, kemudian menyala semula. */
const CX = 960, CY = 1870, R = 1420;
type V = [number, number, number];
const CT = (() => { const r = mulberry32(11), hub: {a: number; b: number; s: number; z: number}[] = [], o: {a: number; b: number; m: number; p: number; h: number}[] = [], ln: [number, number][] = []; for (let i = 0; i < 46; i++) hub.push({a: (r() - 0.5) * 1.5, b: 0.12 + r() * 0.98, s: 0.016 + r() * 0.045, z: r()}); hub.forEach((q, i) => { const n = Math.round(50 + q.s * 2600); for (let k = 0; k < n; k++) { const d = q.s * Math.abs(r() + r() + r() - 1.5) * 1.5, an = r() * TAU; o.push({a: q.a + (Math.cos(an) * d) / Math.max(0.3, Math.cos(q.b)), b: q.b + Math.sin(an) * d, m: 0.35 + r() * r() * 1.6, p: r(), h: i}); } const nb = hub.map((h, j) => ({j, d: Math.hypot(h.a - q.a, h.b - q.b)})).filter((z) => z.j > i).sort((x, y) => x.d - y.d).slice(0, 2); nb.forEach((z) => { if (z.d < 0.36) ln.push([i, z.j]); }); }); ln.forEach(([i, j]) => { const A = hub[i], B = hub[j], n = Math.round(Math.hypot(A.a - B.a, A.b - B.b) * 150); for (let k = 0; k < n; k++) { const u = k / n; o.push({a: A.a + (B.a - A.a) * u + (r() - 0.5) * 0.008, b: A.b + (B.b - A.b) * u + Math.sin(u * 9 + i) * 0.008, m: 0.22 + r() * 0.35, p: r(), h: u < 0.5 ? i : j}); } }); return {o, hub}; })();
const STARS = (() => { const r = mulberry32(2); return Array.from({length: 320}, () => [r() * W, r() * 640, 0.5 + r() * 1.7, r()]); })();
export const W475BlackoutPlanet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const bg = c.createLinearGradient(0, 0, 0, 700); bg.addColorStop(0, '#01020a'); bg.addColorStop(1, '#040a1e'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (const [x, y, s, p] of STARS) { c.fillStyle = `rgba(215,228,255,${0.4 + 0.35 * wave(t, 1 + Math.floor(p * 4), p)})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    // atmosfera
    const at = c.createRadialGradient(CX, CY, R * 0.985, CX, CY, R * 1.13); at.addColorStop(0, 'rgba(120,205,255,.95)'); at.addColorStop(0.09, 'rgba(70,150,255,.62)'); at.addColorStop(0.34, 'rgba(40,90,220,.22)'); at.addColorStop(1, 'rgba(20,50,160,0)'); c.fillStyle = at; c.fillRect(0, 200, W, H);
    const bd = c.createRadialGradient(CX, CY - 250, R * 0.5, CX, CY, R); bd.addColorStop(0, '#02040c'); bd.addColorStop(0.72, '#040a1a'); bd.addColorStop(0.94, '#0a1c3c'); bd.addColorStop(1, '#1d4a86'); c.fillStyle = bd; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    const dr = 0.05 * wave(t, 1), T0 = 0.62;
    const pj = (a: number, b: number): V => { const la = b * 0.92 + 0.12, lo = a + dr; const x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo), c1 = Math.cos(T0), s1 = Math.sin(T0), y1 = y * c1 + z * s1, z1 = -y * s1 + z * c1; return [CX + x * R, CY - y1 * R, z1]; };
    const pw = CT.hub.map((h) => { const st = 0.1 + (h.a + 0.75) * 0.24 + h.z * 0.08, u = t < st ? 1 : t < st + 0.05 ? (Math.sin((t - st) * 900 + h.z * 9) > 0 ? 0.8 : 0.1) * (1 - (t - st) / 0.05) : 0, on = 0.68 + h.z * 0.2, v = t > on ? (t < on + 0.05 ? (Math.sin((t - on) * 800) > 0 ? 0.9 : 0.25) : 1) : 0; return Math.max(u, v); });
    // cahaya kabur setiap hab
    CT.hub.forEach((h, i) => { const p = pj(h.a, h.b); if (p[2] < 0 || pw[i] < 0.02) return; const rr = h.s * 2300, g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr); g.addColorStop(0, `rgba(255,176,84,${0.26 * pw[i]})`); g.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = g; c.save(); c.translate(p[0], p[1]); c.scale(1, 0.5); c.translate(-p[0], -p[1]); c.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2); c.restore(); });
    for (const q of CT.o) { const k = pw[q.h]; if (k < 0.02) continue; const p = pj(q.a, q.b); if (p[2] < 0.02 || p[1] > H + 10 || p[0] < -10 || p[0] > W + 10) continue; const f = k * Math.min(1, 0.35 + p[2]) * (0.86 + 0.14 * wave(t, 3 + Math.floor(q.p * 5), q.p)); c.fillStyle = q.p > 0.82 ? `rgba(255,240,206,${f})` : `rgba(255,186,96,${f * 0.92})`; const s = 0.9 + q.m * 1.5; c.beginPath(); c.arc(p[0], p[1], s, 0, TAU); c.fill(); }
    // satelit melintas
    const sx = -80 + 2080 * t, sy = 330 - 120 * Math.sin(Math.PI * t), bl = 0.5 + 0.5 * wave(t, 12); c.save(); c.translate(sx, sy); c.rotate(-0.18 + 0.36 * t); c.fillStyle = '#5f7dae'; c.fillRect(-44, -7, 30, 14); c.fillRect(14, -7, 30, 14); c.fillStyle = '#c9d6ea'; c.fillRect(-12, -10, 24, 20); c.fillStyle = `rgba(255,80,70,${bl})`; c.beginPath(); c.arc(0, -14, 4, 0, TAU); c.fill(); c.restore();
    c.strokeStyle = 'rgba(190,235,255,.75)'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, R, Math.PI * 1.2, Math.PI * 1.8); c.stroke();
  }, [t]);
  return <AbsoluteFill style={{background: '#01020a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
