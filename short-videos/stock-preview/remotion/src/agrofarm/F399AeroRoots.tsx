import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kebuk aeroponik gelap: akar putih tergantung dari dulang, muncung menyembur kabus bergulung, titis terkumpul di hujung lalu jatuh. */
type Pt = [number, number]; type Rt = {p: Pt[]; w: number; ph: number; pl: number; hair: {u: number; s: number; l: number}[]};
const r0 = mulberry32(399), PLX = [300, 730, 1180, 1620], TOPY = 268;
const RT: Rt[] = PLX.flatMap((x, pl) => Array.from({length: 13}, (_, i) => { const d = (i - 6) / 6, l = (560 - Math.abs(d) * 210) * (0.78 + r0() * 0.36), a = d * 175 + (r0() - 0.5) * 40, b = (r0() - 0.5) * 80; return {p: [[x + d * 34, TOPY - 6], [x + d * 60 + b * 0.3, TOPY + l * 0.3], [x + a * 0.9 + b, TOPY + l * 0.62], [x + a + (r0() - 0.5) * 70, TOPY + l]] as Pt[], w: 11 - Math.abs(d) * 4, ph: r0(), pl, hair: Array.from({length: 20}, () => ({u: 0.16 + r0() * 0.8, s: r0() > 0.5 ? 1 : -1, l: 16 + r0() * 44}))}; }));
const FOG = Array.from({length: 46}, () => ({x: r0(), y: 560 + r0() * 520, r: 150 + r0() * 230, k: r0() > 0.6 ? 2 : 1, p: r0(), d: r0() > 0.5 ? 1 : -1, o: 0.05 + r0() * 0.09}));

export const F399AeroRoots: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.globalCompositeOperation = 'source-over';
    const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#04161d'); bg.addColorStop(0.5, '#0b3a47'); bg.addColorStop(1, '#12606a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? 'rgba(150,230,230,0.03)' : 'rgba(0,0,0,0.1)'; c.fillRect(i * 214, 260, 212, H); }
    c.globalCompositeOperation = 'lighter';
    const fog = (lo: number, hi: number) => { for (let i = lo; i < hi; i++) { const f = FOG[i], u = (f.x + t * f.k * f.d + 4) % 1, x = -360 + u * (W + 720), y = f.y + wave(t, 1, f.p) * 40, e = Math.min(1, u * 8, (1 - u) * 8), g = c.createRadialGradient(x, y, 0, x, y, f.r); g.addColorStop(0, `rgba(160,236,232,${f.o * e})`); g.addColorStop(0.5, `rgba(130,214,214,${f.o * 0.5 * e})`); g.addColorStop(1, 'rgba(120,210,210,0)'); c.fillStyle = g; c.fillRect(x - f.r, y - f.r, f.r * 2, f.r * 2); } };
    fog(0, 26);
    c.globalCompositeOperation = 'source-over';
    // akar
    const sway = (r: Rt, u: number) => (wave(t, 1, r.ph) * 17 + wave(t, 2, r.ph * 3) * 7) * u * u;
    const at = (r: Rt, u: number): Pt => { const v = 1 - u, q = [0, 1].map((k) => v ** 3 * r.p[0][k] + 3 * v * v * u * r.p[1][k] + 3 * v * u * u * r.p[2][k] + u ** 3 * r.p[3][k]); return [q[0] + sway(r, u), q[1]]; };
    for (const r of RT) {
      for (const h of r.hair) { const [x, y] = at(r, h.u); c.strokeStyle = `rgba(214,246,236,${0.32})`; c.lineWidth = 1.7; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + h.s * h.l * 0.6, y + 5, x + h.s * h.l, y + h.l * 0.5 + wave(t, 2, r.ph + h.u) * 4); c.stroke(); }
      for (let i = 0; i < 26; i++) { const u = i / 26, a = at(r, u), b = at(r, (i + 1.1) / 26), w = Math.max(1.6, r.w * (1 - u * 0.78)); c.strokeStyle = '#5f8f8c'; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = '#eefcf4'; c.lineWidth = w * 0.6; c.beginPath(); c.moveTo(a[0] - w * 0.16, a[1]); c.lineTo(b[0] - w * 0.16, b[1]); c.stroke(); }
      // titis: menuruni akar, membesar di hujung, jatuh
      for (const o of [0, 0.5]) { const u = (t * 2 + r.ph + o) % 1; let x: number, y: number, s: number; if (u < 0.55) { [x, y] = at(r, 0.25 + (u / 0.55) * 0.75); s = 3 + 5 * (u / 0.55); s *= Math.min(1, u * 10); } else { [x, y] = at(r, 1); const v = (u - 0.55) / 0.45; y += v * v * (H + 20 - y) + 5; s = 8; } c.fillStyle = 'rgba(150,240,246,0.9)'; c.beginPath(); c.moveTo(x, y - s * 1.9); c.bezierCurveTo(x + s * 0.5, y - s * 0.7, x + s, y - s * 0.3, x + s, y + s * 0.2); c.arc(x, y + s * 0.2, s, 0, Math.PI); c.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.5, y - s * 0.7, x, y - s * 1.9); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - s * 0.3, y, s * 0.26, 0, TAU); c.fill(); }
    }
    // dulang atas + tumbuhan di atasnya
    const pl = c.createLinearGradient(0, 196, 0, 272); pl.addColorStop(0, '#eafaf6'); pl.addColorStop(0.3, '#a9cfcb'); pl.addColorStop(1, '#2f5f63'); c.fillStyle = pl; c.fillRect(0, 206, W, 60); c.fillStyle = '#06222a'; c.fillRect(0, 264, W, 8); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(0, 205, W, 4);
    for (const [i, x] of PLX.entries()) { c.fillStyle = '#17363c'; c.beginPath(); c.roundRect(x - 62, 192, 124, 30, 10); c.fill(); const g = c.createLinearGradient(0, 222, 0, 300); g.addColorStop(0, '#1d464d'); g.addColorStop(1, '#0a2229'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 54, 220); c.lineTo(x + 54, 220); c.lineTo(x + 42, 296); c.lineTo(x - 42, 296); c.fill(); c.strokeStyle = 'rgba(170,230,226,0.35)'; c.lineWidth = 3; for (let q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(x + q * 20, 226); c.lineTo(x + q * 16, 292); c.stroke(); }
      const sw = wave(t, 1, i * 0.23) * 0.03; for (const [a, l] of [[-1.25, 170], [1.22, 176], [-0.85, 200], [0.8, 196], [-0.42, 214], [0.4, 210], [0, 206]]) { c.save(); c.translate(x, 196); c.rotate(a + sw + wave(t, 2, i * 0.2 + a) * 0.02); const gg = c.createLinearGradient(0, 0, 0, -l); gg.addColorStop(0, '#1f7a4c'); gg.addColorStop(1, Math.abs(a) > 0.6 ? '#4fb56a' : '#a5e27a'); c.fillStyle = gg; c.beginPath(); c.moveTo(0, 4); c.bezierCurveTo(-58, -l * 0.34, -50, -l * 0.9, 0, -l); c.bezierCurveTo(50, -l * 0.9, 58, -l * 0.34, 0, 4); c.fill(); c.strokeStyle = 'rgba(230,255,214,0.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l * 0.86); c.stroke(); c.restore(); } }
    // muncung + semburan
    c.globalCompositeOperation = 'lighter';
    for (const [i, x] of [90, 515, 955, 1400, 1840].entries()) { const pw = 0.6 + 0.4 * wave(t, 3, i * 0.21); c.save(); c.translate(x, 1030); const g = c.createRadialGradient(0, 0, 10, 0, 0, 560); g.addColorStop(0, `rgba(226,255,252,${0.55 * pw})`); g.addColorStop(0.35, `rgba(170,240,236,${0.2 * pw})`); g.addColorStop(1, 'rgba(150,230,230,0)'); c.fillStyle = g; c.globalAlpha = 0.16; for (let q = 0; q < 9; q++) { const wd = 60 + q * 30; c.beginPath(); c.moveTo(-5, 0); c.lineTo(-wd, -560); c.lineTo(wd, -560); c.lineTo(5, 0); c.fill(); } c.globalAlpha = 1; for (let k = 0; k < 44; k++) { const u = (t * (4 + (k % 3)) + k * 0.173) % 1, a = ((k * 0.618) % 1 - 0.5) * 0.86, d = 24 + u * 520; c.fillStyle = `rgba(236,255,255,${(1 - u) * 0.75 * pw})`; c.beginPath(); c.arc(Math.sin(a) * d, -Math.cos(a) * d, 1.5 + (k % 3) * 0.9, 0, TAU); c.fill(); } c.restore(); }
    fog(26, 46);
    const fl = c.createLinearGradient(0, 860, 0, H); fl.addColorStop(0, 'rgba(170,240,236,0)'); fl.addColorStop(1, 'rgba(170,240,236,0.42)'); c.fillStyle = fl; c.fillRect(0, 860, W, 220);
    c.globalCompositeOperation = 'source-over';
    for (const x of [90, 515, 955, 1400, 1840]) { c.fillStyle = '#0a2a31'; c.beginPath(); c.roundRect(x - 26, 1034, 52, 60, 8); c.fill(); c.fillStyle = '#7fc9c6'; c.beginPath(); c.moveTo(x - 15, 1036); c.lineTo(x - 7, 1012); c.lineTo(x + 7, 1012); c.lineTo(x + 15, 1036); c.fill(); }
    const v = c.createRadialGradient(W / 2, 560, 560, W / 2, 560, 1180); v.addColorStop(0, 'rgba(0,10,14,0)'); v.addColorStop(1, 'rgba(0,10,14,0.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
