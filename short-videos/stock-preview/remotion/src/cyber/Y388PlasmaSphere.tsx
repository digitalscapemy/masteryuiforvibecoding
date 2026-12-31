import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bola plasma gergasi di atas bandar mini: kilat menari dari teras ke kaca dan menyambar menara. */
const CX = 700, CY = 470, R = 390;
const BL = (() => { const r = mulberry32(12); return Array.from({length: 13}, (_, i) => ({a: (i / 13) * TAU, k: r() < 0.5 ? 1 : -1, p: r(), q: Array.from({length: 6}, () => [r() * TAU, 1 + Math.floor(r() * 4), 2 + r() * 7, 0.4 + r()])})); })();
const CT = (() => { const r = mulberry32(33); let x = -20; const o: [number, number, number, number][] = []; while (x < W) { const w = 40 + r() * 70; o.push([x, w, 60 + r() * 150 + 90 * Math.exp(-(((x - 700) / 380) ** 2)), r()]); x += w + 4; } return o; })();
export const Y388PlasmaSphere: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over';
    const bg = c.createRadialGradient(CX, CY, 60, CX, CY, 1300); bg.addColorStop(0, '#3a0f63'); bg.addColorStop(0.35, '#1c0a3d'); bg.addColorStop(1, '#070414'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const pu = 0.5 + 0.5 * Math.sin(TAU * t * 3);
    // bandar belakang bercahaya
    CT.forEach(([x, w, h, k], i) => { const y = H - 40 - h, hit = Math.max(0, 1 - Math.abs(x + w / 2 - CX) / 420); const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, `rgb(${Math.round(42 + 90 * hit)},${Math.round(20 + 20 * hit)},${Math.round(84 + 80 * hit)})`); g.addColorStop(1, '#0a0618'); c.fillStyle = g; c.fillRect(x, y, w, h + 40); c.fillStyle = `rgba(255,120,240,${0.25 + 0.6 * hit})`; c.fillRect(x, y, w, 3); const nx = Math.floor(w / 16), ny = Math.floor(h / 22); for (let a = 0; a < nx; a++) for (let b = 0; b < ny; b++) { const s = (Math.sin((i * 13 + a * 7 + b * 29) * 12.9898) * 43758.5453) % 1, on = Math.abs(s) > 0.45; if (on) { c.fillStyle = `rgba(${Math.abs(s) > 0.75 ? '255,190,120' : '150,190,255'},${0.35 + 0.55 * Math.max(0, Math.sin(TAU * (t * (1 + (Math.floor(Math.abs(s) * 100) % 4)) + s)))})`; c.fillRect(x + 7 + a * 16, y + 12 + b * 22, 7, 10); } } if (k > 0.72) { c.fillStyle = '#2a1454'; c.fillRect(x + w / 2 - 2, y - 46, 4, 46); } });
    c.globalCompositeOperation = 'lighter';
    // isi bola
    const gg = c.createRadialGradient(CX, CY, 20, CX, CY, R); gg.addColorStop(0, `rgba(255,120,240,${0.5 + 0.15 * pu})`); gg.addColorStop(0.25, 'rgba(170,50,230,0.32)'); gg.addColorStop(0.8, 'rgba(70,40,200,0.12)'); gg.addColorStop(1, 'rgba(110,130,255,0.4)'); c.fillStyle = gg; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
    c.lineCap = 'round'; c.lineJoin = 'round';
    const bolt = (x0: number, y0: number, x1: number, y1: number, q: number[][], amp: number, w: number, col: string) => {
      const n = 46, pts: [number, number][] = [], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
      for (let i = 0; i <= n; i++) { const k = i / n, e = Math.sin(Math.PI * k) ** 0.7; let o = 0; q.forEach(([p, m, f, a], j) => { o += Math.sin(p + f * (1 + j * 0.9) * k * 3 + TAU * m * t * (j % 2 ? 2 : -1) * (1 + (j % 3))) * a / (1 + j * 0.55); }); pts.push([x0 + dx * k + nx * o * amp * e, y0 + dy * k + ny * o * amp * e]); }
      [[w * 7, 0.1], [w * 3.2, 0.26], [w, 1]].forEach(([lw, al], z) => { c.strokeStyle = z === 2 ? '#fff0ff' : col; c.globalAlpha = al; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }); c.globalAlpha = 1; return pts;
    };
    BL.forEach((b, i) => {
      const a = b.a + 0.55 * Math.sin(TAU * (t * 2 * b.k + b.p)) + 0.22 * Math.sin(TAU * (t * 5 + b.p * 3)), ex = CX + Math.cos(a) * (R - 6), ey = CY + Math.sin(a) * (R - 6), on = 0.55 + 0.45 * Math.sin(TAU * (t * 7 + b.p * 5)), col = i % 3 === 0 ? '#6a7bff' : i % 3 === 1 ? '#ff4fd8' : '#b04dff';
      const pts = bolt(CX + Math.cos(a) * 52, CY + Math.sin(a) * 52, ex, ey, b.q, 30, 1.6 + 2.6 * on, col);
      [16, 27, 36].forEach((m, j) => { const [px, py] = pts[m], s = j % 2 ? 1 : -1, aa = a + s * (0.45 + 0.2 * Math.sin(TAU * (t * 3 + b.p + j * 0.3))), l = 70 + 60 * (1 - m / 46) * 2; let ax = px + Math.cos(aa) * l, ay = py + Math.sin(aa) * l; const rr = Math.hypot(ax - CX, ay - CY); if (rr > R - 8) { ax = CX + ((ax - CX) / rr) * (R - 8); ay = CY + ((ay - CY) / rr) * (R - 8); } bolt(px, py, ax, ay, b.q.slice(2), 11, 1.1, col); });
      const s = c.createRadialGradient(ex, ey, 0, ex, ey, 74); s.addColorStop(0, `rgba(255,190,255,${0.75 * on + 0.15})`); s.addColorStop(0.3, 'rgba(200,80,255,0.32)'); s.addColorStop(1, 'rgba(120,60,255,0)'); c.fillStyle = s; c.beginPath(); c.arc(ex, ey, 74, 0, TAU); c.fill();
    });
    // sambaran keluar ke menara
    [[430, 0.0, 860], [760, 0.33, 800], [960, 0.66, 850]].forEach(([x, p, y], i) => { const k = (t * 3 + p) % 1, o = k < 0.3 ? Math.sin((k / 0.3) * Math.PI) : 0; if (o > 0.02) { const a = Math.atan2(y - CY, x - CX), sx = CX + Math.cos(a) * R, sy = CY + Math.sin(a) * R; c.save(); c.globalAlpha = 1; bolt(sx, sy, x, y + 10, BL[i].q, 16, 4 * o, '#ff4fd8'); const g = c.createRadialGradient(x, y + 10, 0, x, y + 10, 150); g.addColorStop(0, `rgba(255,200,255,${o})`); g.addColorStop(1, 'rgba(200,60,255,0)'); c.fillStyle = g; c.fillRect(x - 150, y - 140, 300, 300); c.restore(); } });
    // teras
    const k = c.createRadialGradient(CX, CY, 0, CX, CY, 150 + 20 * pu); k.addColorStop(0, '#ffffff'); k.addColorStop(0.3, 'rgba(255,170,250,0.95)'); k.addColorStop(1, 'rgba(255,60,220,0)'); c.fillStyle = k; c.beginPath(); c.arc(CX, CY, 170, 0, TAU); c.fill(); c.globalCompositeOperation = 'source-over'; const cg = c.createRadialGradient(CX - 16, CY - 18, 2, CX, CY, 56); cg.addColorStop(0, '#fff'); cg.addColorStop(0.5, '#ffb0f2'); cg.addColorStop(1, '#8a2bd0'); c.fillStyle = cg; c.beginPath(); c.arc(CX, CY, 54, 0, TAU); c.fill();
    // kaca
    c.strokeStyle = 'rgba(190,190,255,0.75)'; c.lineWidth = 5; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 16; c.beginPath(); c.arc(CX, CY, R - 30, 3.55, 4.4); c.stroke(); c.lineWidth = 8; c.beginPath(); c.arc(CX, CY, R - 30, 4.5, 4.62); c.stroke(); c.strokeStyle = 'rgba(160,170,255,0.3)'; c.lineWidth = 12; c.beginPath(); c.arc(CX, CY, R - 24, 0.4, 1.1); c.stroke();
  }, [t]);
  return <AbsoluteFill style={{background: '#070414'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
