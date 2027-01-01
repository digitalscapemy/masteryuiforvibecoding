import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const CX = 960;
const B = (() => { const r = mulberry32(23), o: {x: number; y: number; R: number; p: number; f: number; h: number}[] = []; let g = 0; while (o.length < 230 && g++ < 60000) { const k = Math.floor(r() * 3), u = Math.sqrt(r()), a = [[210, 440, 10, 170], [380, 650, 60, 270], [570, 860, 110, 380]][k], y = a[0] + (a[1] - a[0]) * u, w = a[2] + (a[3] - a[2]) * u, x = (r() * 2 - 1) * w, R = o.length < 24 ? 40 + r() * 16 : o.length < 100 ? 22 + r() * 12 : 10 + r() * 9; if (Math.abs(x) > w - R * 0.5) continue; if (o.some((q) => Math.hypot(q.x - x, q.y - y) < (q.R + R) * (o.length < 70 ? 0.8 : 0.6))) continue; o.push({x, y, R, p: r(), f: r(), h: r()}); } for (let i = 0; i < 12; i++) o.push({x: (i % 3 - 1) * 26 + (r() - 0.5) * 8, y: 880 + Math.floor(i / 3) * 26, R: 15, p: r(), f: r(), h: r()}); return o.sort((a, b) => a.R - b.R); })();
const spr: Record<number, HTMLCanvasElement> = {};
const sprite = (h: number) => { if (spr[h]) return spr[h]; const s = document.createElement('canvas'); s.width = s.height = 240; const c = s.getContext('2d', {willReadFrequently: true})!; c.translate(120, 120); const R = 112; let g = c.createRadialGradient(0, 0, R * 0.55, 0, 0, R); const hue = [190, 290, 150, 330][h]; g.addColorStop(0, `hsla(${hue},90%,88%,.12)`); g.addColorStop(0.72, `hsla(${hue},90%,80%,.24)`); g.addColorStop(0.88, `hsla(${hue + 60},95%,75%,.6)`); g.addColorStop(0.95, `hsla(${hue + 130},95%,80%,.8)`); g.addColorStop(1, 'rgba(255,255,255,.85)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
  c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.strokeStyle = `hsla(${hue + 90 * i},95%,78%,.5)`; c.lineWidth = 9 - i * 2; c.beginPath(); c.arc(0, 0, R - 15 - i * 9, 0.3 + i * 0.3, 1.5 + i * 0.2); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.ellipse(-46, -50, 26, 13, -0.75, 0, TAU); c.fill(); c.beginPath(); c.arc(-66, -18, 6, 0, TAU); c.fill(); g = c.createRadialGradient(46, 52, 0, 46, 52, 34); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 100, 100); return (spr[h] = s); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createRadialGradient(CX, 480, 60, CX, 540, 1200); g.addColorStop(0, '#7fc0ef'); g.addColorStop(0.4, '#3f86cf'); g.addColorStop(1, '#153a7d'); c.fillStyle = g; c.fillRect(0, 0, W, H); const f = c.createLinearGradient(0, 900, 0, H); f.addColorStop(0, 'rgba(255,255,255,0)'); f.addColorStop(1, 'rgba(160,210,255,.4)'); c.fillStyle = f; c.fillRect(0, 900, W, 180);
  c.save(); c.translate(CX, 990); c.scale(1, 0.1); const s = c.createRadialGradient(0, 0, 0, 0, 0, 460); s.addColorStop(0, 'rgba(50,90,150,.35)'); s.addColorStop(1, 'rgba(50,90,150,0)'); c.fillStyle = s; c.fillRect(-460, -460, 920, 920); c.restore();
  for (let i = 0; i < 26; i++) { const q = B[(i * 7) % B.length], p = mod(q.p + t), R = 10 + q.h * 34, side = i % 2 ? 1 : -1; c.globalAlpha = Math.sin(p * Math.PI) * 0.6; const x = CX + side * (480 + q.f * 440) + 30 * wave(t, 1, q.h), y = 1120 - p * 1200; c.drawImage(sprite(i % 4), x - R, y - R, R * 2, R * 2); }
  for (const q of B) {
    const p = mod(q.p + t), a = ss(0, 0.24, p), sw = Math.sin(p * 22 + q.f * 6) * (1 - a) * 120, tx = CX + q.x + 5 * wave(t, 2, q.f), ty = q.y + 6 * wave(t, 1, q.h), x = CX + (q.f - 0.5) * 300 + (tx - CX - (q.f - 0.5) * 300) * a + sw, y = 1060 + (ty - 1060) * a, pop = cl((p - 0.965) / 0.035), R = q.R * ss(0, 0.06, p) * (1 + pop * 0.35), w = 1 + 0.05 * wave(t, 4, q.f);
    c.globalAlpha = 1 - pop; c.drawImage(sprite(Math.floor(q.h * 4)), x - R * w, y - R / w, R * 2 * w, (R * 2) / w); if (pop > 0 && pop < 1) { c.fillStyle = '#ffffff'; for (let k = 0; k < 8; k++) { const b = (k / 8) * TAU + q.f; c.beginPath(); c.arc(x + Math.cos(b) * R * (1 + pop * 0.5), y + Math.sin(b) * R * (1 + pop * 0.5), 2.4, 0, TAU); c.fill(); } }
  }
  c.globalAlpha = 1; const gl = c.createRadialGradient(CX, 168, 0, CX, 168, 150); gl.addColorStop(0, 'rgba(255,250,214,1)'); gl.addColorStop(0.35, 'rgba(255,240,180,.45)'); gl.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = gl; c.fillRect(CX - 150, 18, 300, 300); c.fillStyle = '#ffd96b'; c.strokeStyle = '#fffbe8'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 20 : 48, b = -Math.PI / 2 + (i * Math.PI) / 5 + 0.1 * wave(t, 1); c.lineTo(CX + Math.cos(b) * r, 168 + Math.sin(b) * r); } c.closePath(); c.stroke(); c.fill();
};
export const X0026BubbleTree: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#c4e3f8'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
