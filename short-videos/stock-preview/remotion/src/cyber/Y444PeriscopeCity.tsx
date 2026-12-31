import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wireframe canvas: pandangan periskop menyusur bandar data; dua menara dikunci retikel. Kamera pan satu period. */
const PER = 40, B = (() => { const r = mulberry32(33); return Array.from({length: 54}, (_, i) => ({x: (i / 54) * PER + r() * 0.4, z: 7 + r() * 15, w: 0.45 + r() * 0.6, d: 0.45 + r() * 0.6, h: 0.8 + r() ** 2 * 5.4, k: r()})); })();
const HOT = [B.reduce((m, b, i) => (b.z < 11 && b.x > 6 && b.x < 14 && b.h > B[m].h * 0.0 && b.h > (B[m].x > 6 && B[m].x < 14 ? B[m].h : 0) ? i : m), 0), B.reduce((m, b, i) => (b.z < 13 && b.x > 26 && b.x < 34 && b.h > (B[m].x > 26 && B[m].x < 34 ? B[m].h : 0) ? i : m), 0)];
export const Y444PeriscopeCity: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#020604'; c.fillRect(0, 0, W, H);
    const CX = 960, CY = 540, R = 485, HY = 560 + 9 * wave(t, 2), F = 900, cam = t * PER, roll = 0.012 * wave(t, 1);
    c.save(); c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.clip(); c.translate(CX, CY); c.rotate(roll); c.translate(-CX, -CY);
    const g = c.createLinearGradient(0, 40, 0, 1040); g.addColorStop(0, '#04150c'); g.addColorStop(0.5, '#1a8a52'); g.addColorStop(0.53, '#06301c'); g.addColorStop(1, '#010a05'); c.fillStyle = g; c.fillRect(400, 0, 1120, H);
    const pr = (x: number, y: number, z: number): [number, number] => [CX + (x * F) / z, HY + ((1.25 - y) * F) / z];
    // bintang/data langit
    for (let i = 0; i < 70; i++) { const x = (((i * 173.3 - t * 1120) % 1120) + 1120) % 1120 + 400, y = 70 + ((i * 97) % 380); c.fillStyle = `rgba(140,255,190,${0.25 + 0.3 * wave(t, 1 + (i % 3), i * 0.17)})`; c.fillRect(x, y, 2.4, 2.4); }
    // laut data: garis grid
    c.lineWidth = 1.6; for (let k = 0; k < 26; k++) { const z = 3 + k * k * 0.05 + k * 0.35, a = pr(-30, 0, z), b = pr(30, 0, z), am = 5 / z; c.strokeStyle = `rgba(80,255,160,${0.75 - k * 0.017})`; c.beginPath(); for (let i = 0; i <= 60; i++) { const x = a[0] + ((b[0] - a[0]) * i) / 60, y = a[1] + 22 * am * wave(t, 2, i * 0.11 + k * 0.21); if (x > 300 && x < 1620) i && x - (b[0] - a[0]) / 60 > 300 ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    for (let k = -24; k <= 24; k++) { const x = k * 1.25 - (((cam % 1.25) + 1.25) % 1.25), a = pr(x, 0, 2.6), b = pr(x, 0, 30); c.strokeStyle = 'rgba(80,255,160,.2)'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    const D = B.map((b, i) => ({...b, i, X: ((((b.x - cam) % PER) + PER + PER / 2) % PER) - PER / 2})).sort((a, b) => b.z - a.z), mark: {x: number; y: number; s: number; f: number}[] = [];
    for (const b of D) {
      if (Math.abs(b.X) > b.z * 0.72) continue; const hot = HOT.includes(b.i), cen = Math.max(0, 1 - Math.abs(b.X / b.z) / 0.3), al = Math.max(0.55, 1.5 - b.z / 24), col = hot ? [170 + 85 * cen, 255 - 60 * cen, 120 - 40 * cen] : [90, 255, 165];
      const v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, e]) => [b.X + a * b.w, b.z + e * b.d]), f = v.map(([x, z]) => pr(x, 0, z)), u = v.map(([x, z]) => pr(x, b.h, z));
      const face = (p: [number, number][], o: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = `rgba(2,${hot ? 40 : 26},14,${o})`; c.fill(); c.strokeStyle = `rgba(${col.map(Math.round)},${al})`; c.lineWidth = hot ? 4 : 2.6; c.stroke(); };
      const s = b.X > 0 ? [0, 3] : [1, 2]; face([u[s[0]], u[s[1]], f[s[1]], f[s[0]]], 0.92); face([u[0], u[1], f[1], f[0]], 0.92);
      c.strokeStyle = `rgba(${col.map(Math.round)},${al * 0.55})`; c.lineWidth = 1.6; const n = Math.max(2, Math.round(b.h * 2.4)); for (let k = 1; k < n; k++) { const y = (b.h * k) / n, a = pr(v[0][0], y, v[0][1]), e = pr(v[1][0], y, v[1][1]), h = pr(v[s[1]][0], y, v[s[1]][1]), l = pr(v[s[0]][0], y, v[s[0]][1]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.moveTo(l[0], l[1]); c.lineTo(h[0], h[1]); c.stroke(); }
      for (let k = 1; k < 4; k++) { const x = v[0][0] + ((v[1][0] - v[0][0]) * k) / 4, a = pr(x, 0, v[0][1]), e = pr(x, b.h, v[0][1]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); }
      if (b.k > 0.55) { const a = pr(b.X, b.h, b.z), e = pr(b.X, b.h + 0.9, b.z); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(e[0], e[1]); c.stroke(); c.fillStyle = `rgba(230,255,220,${0.5 + 0.5 * wave(t, 6, b.k)})`; c.beginPath(); c.arc(e[0], e[1], 4, 0, TAU); c.fill(); }
      if (hot) { const m = pr(b.X, b.h * 0.62, b.z - b.d); mark.push({x: m[0], y: m[1], s: (b.w * F) / b.z + 34, f: Math.min(1, cen * 1.8)}); }
    }
    mark.forEach((m) => { if (m.f <= 0) return; const s = m.s + 90 * (1 - m.f); c.strokeStyle = `rgba(255,210,96,${m.f})`; c.lineWidth = 5; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { c.beginPath(); c.moveTo(m.x + a * s, m.y + b * (s + 20) - b * 34); c.lineTo(m.x + a * s, m.y + b * (s + 20)); c.lineTo(m.x + a * s - a * 34, m.y + b * (s + 20)); c.stroke(); }); });
    c.restore();
    // retikel
    c.save(); c.translate(CX, CY); c.strokeStyle = 'rgba(170,255,205,.8)'; c.lineWidth = 2.5; [[-R, 0, -60, 0], [60, 0, R, 0], [0, -R, 0, -60], [0, 60, 0, R]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
    for (let i = -9; i <= 9; i++) if (Math.abs(i) > 1) { const l = i % 3 ? 9 : 18; c.beginPath(); c.moveTo(i * 48, -l); c.lineTo(i * 48, l); c.moveTo(-l, i * 48); c.lineTo(l, i * 48); c.stroke(); } c.beginPath(); c.arc(0, 0, 60, 0, TAU); c.stroke();
    const v = c.createRadialGradient(0, 0, R * 0.55, 0, 0, R); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,8,3,.6)'); c.fillStyle = v; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
    c.strokeStyle = '#123322'; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, R + 12, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(130,255,185,.75)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, R + 26, 0, TAU); c.stroke();
    for (let i = 0; i < 120; i++) { const a = (i / 120) * TAU - (t * TAU) , l = i % 10 ? 10 : 24; c.strokeStyle = i % 30 === 0 ? '#ffd260' : 'rgba(130,255,185,.7)'; c.lineWidth = i % 10 ? 2 : 4; c.beginPath(); c.moveTo(Math.cos(a) * (R + 36), Math.sin(a) * (R + 36)); c.lineTo(Math.cos(a) * (R + 36 + l), Math.sin(a) * (R + 36 + l)); c.stroke(); } c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
