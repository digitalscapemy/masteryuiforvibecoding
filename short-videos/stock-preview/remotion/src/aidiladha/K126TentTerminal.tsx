import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Dewan terminal: barisan bumbung fabrik berbentuk kon menjulang, cahaya fajar bergerak dari kon ke kon. */
const S = 22, CW = 9, NZ = 6, F = 900, PIT = 0.30;
const kon = (u: number, v: number) => { const x = Math.abs(u - 0.5) * 2, y = Math.abs(v - 0.5) * 2, r = Math.min(1, Math.hypot(x, y)); return 4.6 * Math.pow(1 - r, 1.7) + 1.05 * (1 - Math.max(x, y)) - 0.9 * (Math.pow(x * y, 3)) + 0.5; };

export const K126TentTerminal: React.FC = () => {
  const t = useT(), cp = Math.cos(PIT), sp = Math.sin(PIT), cam = 0.7 * wave(t, 1);
  const P = (x: number, y: number, z: number) => { const Y = y - 1.7, zc = z * cp + Y * sp, yc = Y * cp - z * sp; return [960 + ((x - cam) * F) / zc, 640 - (yc * F) / zc, zc]; };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#7fb2d6'], [0.55, '#f7d9b4'], [0.8, '#ffeccb'], [1, '#d9cdbf']); c.fillRect(0, 0, W, H);
    const hz = P(0, 1.7, 400)[1];
    // lantai berkilat
    c.fillStyle = lin(c, 0, hz, 0, H, [0, '#fbe6c6'], [0.3, '#cfc9c6'], [1, '#7f93a8']); c.fillRect(0, hz, W, H - hz);
    // gunung dan langit di hujung
    poly(c, '#c79a92', [0, hz], [0, hz - 40], [240, hz - 86], [430, hz - 40], [700, hz - 74], [930, hz - 38], [1180, hz - 90], [1420, hz - 44], [1660, hz - 78], [1920, hz - 36], [1920, hz]);
    c.fillStyle = rad(c, 960, hz - 40, 700, [0, 'rgba(255,248,220,0.95)'], [0.2, 'rgba(255,236,190,0.55)'], [1, 'rgba(255,226,170,0)']); c.fillRect(0, 0, W, H);
    for (let i = -9; i <= 9; i++) { const a = P(i * 4.5, 0, 3.2), b = P(i * 4.5, 0, 200); c.strokeStyle = 'rgba(90,110,136,0.2)'; c.lineWidth = 2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    for (let j = 0; j < 22; j++) { const y = P(0, 0, 3.4 + j * j * 0.22 + j)[1]; c.strokeStyle = 'rgba(90,110,136,0.16)'; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (let r = NZ - 1; r >= 0; r--) {
      const z0 = 5 + r * CW, fog = r / (NZ + 1.5);
      const mast = (x: number, z: number) => { const a = P(x, 0, z), b = P(x, 6.0, z), k = F / a[2]; if (a[2] < 1) return; c.fillStyle = lin(c, 0, a[1], 0, a[1] + k * 5, [0, `rgba(70,92,120,${0.3 * (1 - fog)})`], [1, 'rgba(70,92,120,0)']); c.fillRect(a[0] - 0.3 * k, a[1], 0.6 * k, k * 5); for (const [w, f0] of [[0.3, '#8ea3b8'], [0.2, '#dfe8ef'], [0.08, '#ffffff']] as [number, string][]) { c.fillStyle = f0; c.beginPath(); c.moveTo(a[0] - w * k * 1.1 - (w < 0.3 ? 0.06 * k : 0), a[1]); c.lineTo(b[0] - w * k * 0.8 - (w < 0.3 ? 0.05 * k : 0), b[1]); c.lineTo(b[0] + w * k * 0.6, b[1]); c.lineTo(a[0] + w * k * 0.9, a[1]); c.fill(); } c.fillStyle = '#4d6780'; c.beginPath(); c.ellipse(a[0], a[1], 0.55 * k, 0.14 * k, 0, 0, TAU); c.fill(); if (fog) { c.fillStyle = `rgba(255,232,200,${fog * 0.55})`; c.fillRect(Math.min(a[0], b[0]) - 0.36 * k, b[1], 0.72 * k, a[1] - b[1]); } };
      for (let m = -3; m <= 3; m++) mast(m * CW + CW / 2, z0 + CW);
      for (const cx of [-4, 4, -3, 3, -2, 2, -1, 1, 0]) {
        const sun = Math.max(0, wave(t, 1, -(r * 0.13 + cx * 0.09))) ** 1.4, br = 1 + 0.05 * wave(t, 1, r * 0.2 + cx * 0.15);
        const V = (i: number, j: number) => { const u = i / S, v = j / S; return [cx * CW + (u - 0.5) * CW, 6 + kon(u, v) * br, z0 + v * CW]; };
        for (let j = S - 1; j >= 0; j--) for (let i = 0; i < S; i++) {
          const a = V(i, j), b = V(i + 1, j), d = V(i + 1, j + 1), e = V(i, j + 1), pa = P(a[0], a[1], a[2]), pb = P(b[0], b[1], b[2]), pd = P(d[0], d[1], d[2]), pe = P(e[0], e[1], e[2]); if (pa[2] < 1 || (pa[0] < -200 && pb[0] < -200) || (pa[0] > W + 200 && pb[0] > W + 200) || (pa[1] < -60 && pe[1] < -60)) continue;
          const gx = (b[1] - a[1]) / (CW / S), gz = (e[1] - a[1]) / (CW / S), up = Math.min(1, (a[1] - 6) / 5.2), n = Math.sqrt(1 + gx * gx + gz * gz), k = 0.5 + 0.34 * (gx * 0.7 + gz * 0.75) / n, glow = 0.18 + 0.42 * up + sun * (0.14 + 0.5 * up);
          let R = 122 + 92 * k + 86 * glow, Gc = 142 + 82 * k + 62 * glow, B = 176 + 66 * k + 4 * glow; const q = Math.min(1, fog * 1.0); R += (255 - R) * q * 0.75; Gc += (232 - Gc) * q * 0.75; B += (202 - B) * q * 0.75;
          const f = `rgb(${Math.min(255, R) | 0},${Math.min(253, Gc) | 0},${Math.min(248, B) | 0})`; c.fillStyle = f; c.strokeStyle = i % (S / 2) === 0 && false ? '#8aa' : f; c.lineWidth = 1; c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(pb[0], pb[1]); c.lineTo(pd[0], pd[1]); c.lineTo(pe[0], pe[1]); c.closePath(); c.fill(); c.stroke();
        }
        // jahitan: jejari dan tepi berkabel
        const ln = (q: number[][], s: string, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); let on = false; for (const v of q) { const p = P(v[0], v[1] - 0.02, v[2]); if (p[2] < 1) { on = false; continue; } on ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); on = true; } c.stroke(); };
        const kk = F / (z0 + CW / 2), o = 1 - fog; for (let a = 0; a < 16; a++) { const an = (a / 16) * TAU, m = Math.max(Math.abs(Math.cos(an)), Math.abs(Math.sin(an))); ln(Array.from({length: 13}, (_, i) => V(S * (0.5 + (Math.cos(an) * 0.5 / m) * (0.09 + 0.91 * i / 12)), S * (0.5 + (Math.sin(an) * 0.5 / m) * (0.09 + 0.91 * i / 12)))), `rgba(82,110,142,${0.24 * o})`, Math.max(1, 0.03 * kk)); }
        ln([0, 1, 2, 3, 4].map((i) => V((i * S) / 4, 0)), `rgba(66,92,122,${0.75 * o})`, 0.1 * kk); ln([0, 1, 2, 3, 4].map((i) => V(0, (i * S) / 4)), `rgba(66,92,122,${0.55 * o})`, 0.08 * kk); ln([0, 1, 2, 3, 4].map((i) => V(S, (i * S) / 4)), `rgba(66,92,122,${0.55 * o})`, 0.08 * kk);
        // cincin puncak
        const rg = Array.from({length: 21}, (_, i) => { const a = (i / 20) * TAU; const v = V(S * (0.5 + 0.055 * Math.cos(a)), S * (0.5 + 0.055 * Math.sin(a))); return P(v[0], v[1] - 0.05, v[2]); }); if (rg[0][2] > 1) { poly(c, `rgb(255,${244 + 8 * sun | 0},${206 + 40 * sun | 0})`, ...rg); c.strokeStyle = `rgba(66,92,122,${0.9 * o})`; c.lineWidth = 0.09 * kk; c.beginPath(); rg.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); }
        // tompok cahaya pada lantai
        const g = P(cx * CW, 0, z0 + CW / 2), gr = (2.6 * F) / g[2]; c.save(); c.translate(g[0], g[1]); c.scale(1, 0.2); c.fillStyle = rad(c, 0, 0, gr, [0, `rgba(255,244,212,${0.55 * sun})`], [1, 'rgba(255,240,200,0)']); c.beginPath(); c.arc(0, 0, gr, 0, TAU); c.fill(); c.restore();
      }
    }
    c.fillStyle = lin(c, 0, 0, 0, 300, [0, 'rgba(40,66,100,0.3)'], [1, 'rgba(40,66,100,0)']); c.fillRect(0, 0, W, 300);
  }} /></AbsoluteFill>;
};
