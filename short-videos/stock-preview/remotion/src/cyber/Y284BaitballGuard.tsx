import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kawanan ikan cahaya berpusar membentuk sfera mengelilingi teras data; bayang jerung merah mengitari di luar. */
const X = 1180, Y = 540, R = mulberry32(284);
const F = Array.from({length: 1250}, () => ({lat: Math.asin(R() * 2 - 1), lo: R() * TAU, r: 225 + 95 * R() ** 1.6, k: 1 + Math.floor(R() * 2), s: 0.65 + R() * 0.75, c: R(), p: R()}));
const SN = Array.from({length: 120}, () => ({x: R() * W, y: R() * H, r: 0.8 + R() * 2.4, p: R(), d: 14 + R() * 30}));

export const Y284BaitballGuard: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const rad = (x: number, y: number, r: number, s: [number, string][]) => { const b = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, c]) => b.addColorStop(o, c)); return b; };
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#12598c'); bg.addColorStop(0.4, '#093463'); bg.addColorStop(1, '#030d24'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) { const x = 240 + i * 230 + 50 * Math.sin(TAU * (t + i * 0.17)), a = 0.05 + 0.035 * Math.sin(TAU * (t * 2 + i * 0.29)), b = g.createLinearGradient(0, 0, 0, 900); b.addColorStop(0, `rgba(170,235,255,${a * 2})`); b.addColorStop(1, 'rgba(170,235,255,0)'); g.fillStyle = b; g.beginPath(); g.moveTo(x - 24, -10); g.lineTo(x + 46, -10); g.lineTo(x - 110, 920); g.lineTo(x - 330, 920); g.fill(); }
    for (const s of SN) { g.fillStyle = `rgba(190,235,255,${0.22 + 0.16 * Math.sin(TAU * (2 * t + s.p))})`; g.beginPath(); g.arc(s.x + s.d * Math.sin(TAU * (t + s.p)), s.y + s.d * 0.6 * Math.cos(TAU * (t + s.p * 3)), s.r, 0, TAU); g.fill(); }
    const pulse = 0.5 + 0.5 * Math.sin(TAU * 3 * t);
    // jerung: dua ekor mengelilingi, elips condong; kawanan melekuk berhampiran jerung
    const sh = [0, 0.5].map((p) => { const a = TAU * (t + p + 0.68), q = Math.sin(a); return {x: X + Math.cos(a) * 610, y: Y + 60 + q * 150, z: q, dx: -Math.sin(a), s: 1 + 0.32 * q}; });
    const shark = (s: typeof sh[0]) => { const f = s.dx >= 0 ? 1 : -1, w = Math.max(0.45, Math.min(1, Math.abs(s.dx) * 2.2)), tl = Math.sin(TAU * 6 * t) * 20; g.save(); g.translate(s.x, s.y); g.scale(f * w * s.s * 1.1, s.s * 1.1); g.fillStyle = rad(0, 0, 250, [[0, 'rgba(255,60,70,0.4)'], [1, 'rgba(255,60,70,0)']]); g.fillRect(-260, -260, 520, 520); g.fillStyle = s.z > 0 ? '#4a1024' : '#3a1530'; g.beginPath(); g.moveTo(176, 4); g.bezierCurveTo(130, -40, 40, -50, -30, -34); g.lineTo(-40, -36); g.bezierCurveTo(-90, -24, -130, -10, -158, -4 + tl * 0.4); g.lineTo(-216, -64 + tl); g.bezierCurveTo(-200, -20 + tl, -200, 10 + tl, -206, 44 + tl); g.lineTo(-158, 10 + tl * 0.4); g.bezierCurveTo(-100, 26, -20, 40, 50, 38); g.bezierCurveTo(110, 36, 150, 24, 176, 4); g.fill(); g.beginPath(); g.moveTo(34, -44); g.lineTo(-22, -108); g.lineTo(-40, -34); g.fill(); g.beginPath(); g.moveTo(56, 28); g.lineTo(0, 98); g.lineTo(6, 34); g.fill(); g.strokeStyle = 'rgba(255,110,110,0.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(176, 4); g.bezierCurveTo(130, -40, 40, -50, -30, -34); g.stroke(); g.fillStyle = '#ff5a5a'; g.beginPath(); g.arc(126, -12, 6.5, 0, TAU); g.fill(); for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(255,120,120,0.5)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(86 - i * 11, -12); g.quadraticCurveTo(80 - i * 11, 4, 86 - i * 11, 20); g.stroke(); } g.restore(); };
    sh.filter((s) => s.z <= 0).forEach(shark);
    const pts = F.map((f) => { const lo = f.lo + TAU * t * f.k * 1, bend = 0.22 * Math.sin(3 * f.lat + TAU * t), la = f.lat, w = 1 + 0.05 * Math.sin(TAU * (2 * t + f.p)) + 0.05 * Math.sin(lo * 2 + TAU * t), r = f.r * w, cx = Math.cos(la) * r, x0 = Math.cos(lo + bend) * cx, z = Math.sin(lo + bend) * cx, y0 = Math.sin(la) * r * 1.05, ti = 0.28; let x = X + x0 * Math.cos(ti) - y0 * Math.sin(ti), y = Y + x0 * Math.sin(ti) * 0.9 + y0 * Math.cos(ti) + z * 0.16; for (const s of sh) { const dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy); if (d < 330) { const q = ((330 - d) / 330) ** 2 * 80; x += (dx / d) * q; y += (dy / d) * q; } } const vx = -Math.sin(lo + bend), an = Math.atan2(vx * Math.sin(ti) * 0.9 + Math.cos(lo + bend) * 0.16, vx * Math.cos(ti)); return {x, y, z: z / r, an, f}; });
    const fish = (p: typeof pts[0]) => { const d = 0.5 + 0.5 * p.z, s = p.f.s * (0.62 + 0.55 * d) * 1.25, fl = Math.abs(Math.sin(TAU * (3 * t + p.f.p) + p.f.lo)) ** 6, al = 0.3 + 0.7 * d; g.save(); g.translate(p.x, p.y); g.rotate(p.an); g.scale(s, s); g.fillStyle = p.f.c > 0.86 ? `rgba(122,255,200,${al})` : `rgba(${(140 + 100 * d + 30 * fl) | 0},${(180 + 60 * d + 20 * fl) | 0},${(214 + 40 * d) | 0},${al})`; g.beginPath(); g.moveTo(13, 0); g.quadraticCurveTo(3, -5.6, -8, -0.6); g.lineTo(-15, -5.4); g.lineTo(-13, 0); g.lineTo(-15, 5.4); g.lineTo(-8, 0.6); g.quadraticCurveTo(3, 5.6, 13, 0); g.fill(); if (d > 0.55) { g.fillStyle = `rgba(255,255,255,${fl * 0.95})`; g.beginPath(); g.ellipse(1, -1.4, 7, 1.7, 0, 0, TAU); g.fill(); } g.restore(); };
    pts.sort((a, b) => a.z - b.z); pts.filter((p) => p.z < -0.05).forEach(fish);
    // teras
    g.fillStyle = rad(X, Y, 250, [[0, `rgba(150,255,215,${0.75 + 0.2 * pulse})`], [0.4, 'rgba(70,220,190,0.32)'], [1, 'rgba(70,220,190,0)']]); g.fillRect(X - 260, Y - 260, 520, 520);
    for (let i = 2; i >= 0; i--) { const y = Y - 40 + i * 42; g.fillStyle = i % 2 ? '#2fbf9a' : '#25a385'; g.beginPath(); g.ellipse(X, y + 28, 62, 21, 0, 0, Math.PI); g.lineTo(X - 62, y); g.lineTo(X + 62, y); g.lineTo(X + 62, y + 28); g.fill(); g.fillStyle = '#a5ffe0'; g.beginPath(); g.ellipse(X, y, 62, 21, 0, 0, TAU); g.fill(); g.fillStyle = '#5fe0bd'; g.beginPath(); g.ellipse(X, y, 48, 15, 0, 0, TAU); g.fill(); }
    pts.filter((p) => p.z >= -0.05 && !(Math.hypot(p.x - X, p.y - Y) < 105 && p.f.c < 0.72)).forEach(fish);
    sh.filter((s) => s.z > 0).forEach(shark);
    for (let i = 0; i < 26; i++) { const u = (t * (1 + (i % 2)) + i * 0.137) % 1, x = 200 + ((i * 397) % 1600) + 16 * Math.sin(TAU * (3 * t + i * 0.3)), y = H + 20 - u * (H + 60), r = (3 + (i % 4) * 3) * (0.6 + 0.5 * u); g.strokeStyle = `rgba(200,240,255,${0.55 * Math.sin(Math.PI * u)})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); }
    g.fillStyle = rad(X - 120, Y, 1300, [[0.45, 'rgba(2,8,24,0)'], [1, 'rgba(2,8,24,0.8)']]); g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#030d24'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
