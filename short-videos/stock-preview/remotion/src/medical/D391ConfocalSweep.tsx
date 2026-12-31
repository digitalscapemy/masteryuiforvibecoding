import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pendarfluor (canvas): kultur sel; garis laser menyapu dan mengaktifkan nukleus biru, aktin hijau, mitokondria merah; cahaya pudar perlahan. */
const r = mulberry32(391);
type Ce = {x: number; y: number; a: number; s: number; arms: number[][]; mito: number[][]; act: number[][]; p: number};
const CE: Ce[] = [];
for (let i = 0; i < 5000 && CE.length < 24; i++) { const x = 380 + r() * 1540, y = r() * H; if (CE.some((c) => Math.hypot(c.x - x, (c.y - y) * 1.15) < 262)) continue; const n = 5 + Math.floor(r() * 3), a0 = r() * TAU, arms = Array.from({length: n}, (_, k) => { const a = a0 + (k / n) * TAU + (r() - 0.5) * 0.5; return [a, 130 + r() * 110]; }), s = 0.85 + r() * 0.4; CE.push({x, y, a: r() * TAU, s, arms, p: r(), mito: Array.from({length: 46}, () => { const q = arms[Math.floor(r() * n)], d = 48 + r() * (q[1] * 0.55), a = q[0] + (r() - 0.5) * 0.9 * (1 - d / 300); return [Math.cos(a) * d, Math.sin(a) * d, r() * TAU, 8 + r() * 15]; }), act: Array.from({length: 40}, () => { const k = Math.floor(r() * n), q = arms[k], o = (r() - 0.5) * 70; return [q[0], q[1] * (0.7 + r() * 0.3), o, r()]; })}); }
const NS = Array.from({length: 1500}, () => [r() * W, r() * H, 0.6 + r() * 1.2, r()]);

export const D391ConfocalSweep: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.fillStyle = '#02040a'; g.fillRect(0, 0, W, H); g.lineCap = 'round';
    const sw = (t * 1.0) % 1, SX = -140 + sw * (W + 280);
    // kecerahan selepas disapu: cepat naik, perlahan pudar (berkala)
    const br = (x: number) => { const tc = (x + 140) / (W + 280), d = (((t - tc) % 1) + 1) % 1; return 0.2 + 0.8 * Math.exp(-d * 2.1) * Math.min(1, d * 60) + 0.0; };
    NS.forEach(([x, y, s, p]) => { g.globalAlpha = 0.24 * br(x) * p; g.fillStyle = p < 0.5 ? '#2fff8f' : '#6f8fff'; g.fillRect(x, y, s, s); });
    CE.forEach((c) => {
      const B = br(c.x), mv = 1 + 0.02 * Math.sin(TAU * (t + c.p)), X = (x: number, y: number) => [c.x + x * c.s * mv, c.y + y * c.s * mv];
      // badan sel lembut
      const R = 210 * c.s, h = g.createRadialGradient(c.x, c.y, 10, c.x, c.y, R); h.addColorStop(0, `rgba(30,210,110,${0.3 * B})`); h.addColorStop(1, 'rgba(30,210,110,0)'); g.fillStyle = h; g.globalAlpha = 1; g.fillRect(c.x - R, c.y - R, R * 2, R * 2);
      const O = c.arms.map((q) => X(Math.cos(q[0]) * q[1], Math.sin(q[0]) * q[1])); g.beginPath(); O.forEach((p, i) => { const n = O[(i + 1) % O.length], m = [(p[0] + n[0]) / 2 + (c.x - (p[0] + n[0]) / 2) * 0.42, (p[1] + n[1]) / 2 + (c.y - (p[1] + n[1]) / 2) * 0.42]; if (!i) g.moveTo(p[0], p[1]); g.quadraticCurveTo(m[0], m[1], n[0], n[1]); }); g.closePath(); g.globalAlpha = 0.16 * B; g.fillStyle = '#22e07a'; g.fill(); g.globalAlpha = 0.75 * B; g.strokeStyle = '#46ff9d'; g.lineWidth = 3; g.stroke();
      c.act.forEach(([a, d, o, q]) => { const nx = -Math.sin(a), ny = Math.cos(a), p = X(-Math.cos(a) * 40 + nx * o, -Math.sin(a) * 40 + ny * o), e = X(Math.cos(a) * d + nx * o * 0.12, Math.sin(a) * d + ny * o * 0.12), b = br((p[0] + e[0]) / 2); g.globalAlpha = (0.25 + 0.55 * q) * b; g.strokeStyle = q > 0.6 ? '#b6ffd6' : '#2fe88a'; g.lineWidth = 1.2 + 2 * q; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(e[0], e[1]); g.stroke(); });
      c.mito.forEach(([x, y, a, l], i) => { const p = X(x + 3 * Math.sin(TAU * (t * 2 + i * 0.1)), y + 3 * Math.cos(TAU * (t * 2 + i * 0.13))), b = br(p[0]), w = 5 * Math.sin(i); g.globalAlpha = 0.9 * b; g.strokeStyle = '#ff3b52'; g.lineWidth = 6.5; g.beginPath(); g.moveTo(p[0] - Math.cos(a) * l * 0.5, p[1] - Math.sin(a) * l * 0.5); g.quadraticCurveTo(p[0] - Math.sin(a) * w, p[1] + Math.cos(a) * w, p[0] + Math.cos(a) * l * 0.5, p[1] + Math.sin(a) * l * 0.5); g.stroke(); g.strokeStyle = '#ffb3a8'; g.lineWidth = 2; g.stroke(); });
      // nukleus
      g.save(); g.translate(c.x, c.y); g.rotate(c.a); const n = g.createRadialGradient(-10, -8, 3, 0, 0, 50 * c.s); n.addColorStop(0, '#cfe0ff'); n.addColorStop(0.5, '#4f7dff'); n.addColorStop(1, '#1a2fc4'); g.globalAlpha = 0.25 + 0.75 * B; g.fillStyle = n; g.beginPath(); g.ellipse(0, 0, 50 * c.s, 37 * c.s, 0, 0, TAU); g.fill(); g.globalAlpha = 0.6 * B; g.fillStyle = '#0d1a7a'; [[-16, 6, 8], [14, -8, 10], [20, 12, 6]].forEach(([x, y, s]) => { g.beginPath(); g.arc(x * c.s, y * c.s, s * c.s, 0, TAU); g.fill(); }); g.restore();
    });
    // garis laser
    g.globalAlpha = 1; const l = g.createLinearGradient(SX - 130, 0, SX + 16, 0); l.addColorStop(0, 'rgba(120,255,200,0)'); l.addColorStop(0.88, 'rgba(160,255,220,.3)'); l.addColorStop(1, 'rgba(160,255,220,0)'); g.fillStyle = l; g.fillRect(SX - 130, 0, 146, H); g.fillStyle = '#eafff6'; g.fillRect(SX - 2, 0, 4, H);
    const ly = ((t * 24) % 1) * H, q = g.createRadialGradient(SX, ly, 0, SX, ly, 90); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(0.2, 'rgba(150,255,215,.6)'); q.addColorStop(1, 'rgba(150,255,215,0)'); g.fillStyle = q; g.fillRect(SX - 90, ly - 90, 180, 180);
    const v = g.createLinearGradient(0, 0, 640, 0); v.addColorStop(0, 'rgba(2,4,10,.92)'); v.addColorStop(1, 'rgba(2,4,10,0)'); g.fillStyle = v; g.fillRect(0, 0, 640, H);
    g.fillStyle = '#fff'; g.globalAlpha = 0.85; g.fillRect(1620, 1010, 200, 9); g.globalAlpha = 1;
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
