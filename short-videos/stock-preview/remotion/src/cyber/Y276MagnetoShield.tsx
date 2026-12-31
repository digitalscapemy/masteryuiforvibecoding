import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Magnetosfera: teras pelayan berbentuk planet dilindungi garis medan biru; ribut zarah jingga dari kiri terpesong mengelilinginya. */
const X = 1180, Y = 560, R = mulberry32(276);
const PT = Array.from({length: 1500}, () => ({b: (R() * 2 - 1), p: R(), k: 2 + Math.floor(R() * 2), s: 1.2 + R() * 2.6, c: R()}));
const STAR = Array.from({length: 180}, () => ({x: R() * W, y: R() * H, r: 0.6 + R() * 1.7, p: R()}));
const BOW = 330;
// laluan: x dari -100 ke W+150; y dipesongkan keluar dari busur parabola
const path = (b: number, u: number) => { const x = -120 + (W + 320) * u, y0 = b * 560, sgn = b >= 0 ? 1 : -1, dx = x - (X - BOW), env = dx > -260 ? Math.sqrt(Math.max(0, (dx + 260) * 420)) * 0.62 : 0, ab = Math.abs(y0), push = env > 0 ? Math.sqrt(ab * ab + env * env * Math.exp(-((ab / 900) ** 2))) : ab; return [x, Y + sgn * push]; };

export const Y276MagnetoShield: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const rad = (x: number, y: number, r: number, s: [number, string][]) => { const b = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, c]) => b.addColorStop(o, c)); return b; };
    g.fillStyle = '#060816'; g.fillRect(0, 0, W, H); g.fillStyle = rad(-160, Y, 1250, [[0, '#a8401a'], [0.35, '#4a1c22'], [1, 'rgba(6,8,22,0)']]); g.fillRect(0, 0, W, H); g.fillStyle = rad(X, Y, 760, [[0, '#153a86'], [0.5, 'rgba(18,40,100,0.6)'], [1, 'rgba(6,8,22,0)']]); g.fillRect(0, 0, W, H);
    for (const s of STAR) { g.fillStyle = `rgba(220,232,255,${0.35 + 0.3 * Math.sin(TAU * (2 * t + s.p))})`; g.fillRect(s.x, s.y, s.r, s.r); }
    // lengkung medan: dipol termampat di kiri, terentang di kanan
    g.lineCap = 'round'; for (let i = 0; i < 7; i++) for (const sg of [-1, 1]) for (const sd of [-1, 1]) {
      const L = 150 + i * 52, st = sd < 0 ? 0.92 - i * 0.045 : 1.15 + i * 0.3, br = 1 + 0.025 * Math.sin(TAU * (2 * t - i * 0.12)); g.beginPath(); for (let k = 0; k <= 40; k++) { const th = (k / 40) * Math.PI * 0.5, r = L * 1.35 * Math.cos(th) ** 2 * br + 0, rr = Math.max(r, 0); const px = X + sd * rr * Math.cos(th) * st, py = Y + sg * (rr * Math.sin(th) * 1.75); k ? g.lineTo(px, py) : g.moveTo(px, py); } const a = (0.75 - i * 0.08) * (0.75 + 0.25 * Math.sin(TAU * (2 * t + i * 0.17))); g.strokeStyle = `rgba(90,190,255,${a * 0.25})`; g.lineWidth = 11; g.stroke(); g.strokeStyle = `rgba(170,228,255,${a})`; g.lineWidth = 2.6; g.stroke();
    }
    // cahaya bergerak di garis medan
    for (let i = 0; i < 48; i++) { const u = (t * (1 + (i % 2)) + i * 0.137) % 1, j = i % 7, sd = i % 3 ? 1 : -1, sg = i % 2 ? 1 : -1, th = (1 - u) * Math.PI * 0.5, L = 150 + j * 52, st = sd < 0 ? 0.92 - j * 0.045 : 1.15 + j * 0.3, r = L * 1.35 * Math.cos(th) ** 2; g.fillStyle = `rgba(235,250,255,${Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(X + sd * r * Math.cos(th) * st, Y + sg * r * Math.sin(th) * 1.75, 3.6, 0, TAU); g.fill(); }
    // zarah jingga
    for (const p of PT) { const u = (p.p + t * p.k) % 1, [x, y] = path(p.b, u), [x2, y2] = path(p.b, Math.max(0, u - 0.011)); if (y < -20 || y > H + 20) continue; const near = Math.exp(-(((x - (X - BOW + 40)) / 170) ** 2)) * Math.exp(-((p.b * 560 / 300) ** 2)), al = Math.min(1, u * 9, (1 - u) * 5) * (0.5 + 0.5 * p.c); g.strokeStyle = near > 0.35 ? `rgba(255,240,205,${al})` : p.c > 0.5 ? `rgba(255,150,60,${al})` : `rgba(255,96,52,${al * 0.9})`; g.lineWidth = p.s * (1 + near); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x, y); g.stroke(); }
    // renjatan busur
    g.beginPath(); for (let k = -40; k <= 40; k++) { const v = k / 40, y = Y + v * 560, dx = ((v * 560) / 0.62) ** 2 / 420 - 260; g.lineTo(X - BOW + dx + 8 * Math.sin(TAU * (3 * t + v * 2)), y); } g.strokeStyle = 'rgba(255,205,140,0.16)'; g.lineWidth = 46; g.stroke(); g.strokeStyle = 'rgba(190,232,255,0.3)'; g.lineWidth = 16; g.stroke(); g.strokeStyle = 'rgba(240,250,255,0.85)'; g.lineWidth = 3.4; g.stroke();
    // teras: planet pelayan
    const RR = 118; g.fillStyle = rad(X, Y, RR * 2.5, [[0.3, 'rgba(110,205,255,0.6)'], [1, 'rgba(110,205,255,0)']]); g.fillRect(X - 320, Y - 320, 640, 640); const b = g.createRadialGradient(X - 50, Y - 46, 8, X, Y, RR); b.addColorStop(0, '#e2f6ff'); b.addColorStop(0.35, '#4d9de8'); b.addColorStop(1, '#0c2a6b'); g.fillStyle = b; g.beginPath(); g.arc(X, Y, RR, 0, TAU); g.fill(); g.save(); g.clip();
    for (let r = -4; r <= 4; r++) { const la = (r / 4.6) * Math.PI * 0.5, y = Y + Math.sin(la) * RR, w = Math.cos(la) * RR; g.fillStyle = 'rgba(6,20,60,0.55)'; g.fillRect(X - w, y - 10, w * 2, 3); for (let i = 0; i < 16; i++) { const lo = (i / 16) * TAU + TAU * t, c = Math.cos(lo); if (c < 0.05) continue; const x = X + Math.sin(lo) * w; g.fillStyle = 'rgba(8,24,70,0.7)'; g.fillRect(x - 8 * c, y - 6, 16 * c, 11); const on = Math.sin(TAU * (t * (2 + ((i + r + 8) % 3)) + i * 0.21 + r * 0.3)) > -0.1; g.fillStyle = on ? '#9dffe0' : '#ffd27a'; g.fillRect(x - 5 * c, y - 3, 6 * c, 5); } }
    g.fillStyle = rad(X - 70, Y - 60, 250, [[0.4, 'rgba(0,0,0,0)'], [1, 'rgba(2,6,24,0.85)']]); g.fillRect(X - RR, Y - RR, RR * 2, RR * 2); g.restore(); g.strokeStyle = 'rgba(190,238,255,0.8)'; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, RR, 2.2, 5.2); g.stroke();
    for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; g.strokeStyle = `rgba(157,255,224,${(1 - u) * 0.9})`; g.lineWidth = 6 * (1 - u) + 1; g.beginPath(); g.ellipse(X, Y + sg * (RR + 4 + 34 * u), 46 + 44 * u, 11 + 9 * u, 0, 0, TAU); g.stroke(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#060816'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
