import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Op art: papan dam dengan dua bonjol sfera mengelilingi satu sama lain; satu lekuk biru di tengah. Petak dilukis sebagai poligon terpiuh. */
const S = 60, NX = 40, NY = 26;
export const Y479CheckerWarp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#f7f6f2'; c.fillRect(0, 0, W, H);
    const a = TAU * t, B = [{x: 960 + 470 * Math.cos(a), y: 540 + 170 * Math.sin(a), r: 400, k: 0.72}, {x: 960 - 470 * Math.cos(a), y: 540 - 170 * Math.sin(a), r: 320, k: -0.6}];
    const f = (x: number, y: number): [number, number] => { let X = x, Y = y; for (const b of B) { const dx = X - b.x, dy = Y - b.y, d = Math.hypot(dx, dy); if (d < b.r && d > 0.01) { const u = d / b.r, q = (b.k > 0 ? Math.sin((u * Math.PI) / 2) ** 0.72 : u ** 1.9) / u; X = b.x + dx * q; Y = b.y + dy * q; } } return [X + 9 * wave(t, 1, y / 600), Y + 9 * wave(t, 1, x / 700 + 0.3)]; };
    const off = -120;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if ((i + j) & 1) continue; const x = i * S + off - 60, y = j * S + off, p: [number, number][] = [], n = 4; for (let k = 0; k < n; k++) p.push(f(x + (S * k) / n, y)); for (let k = 0; k < n; k++) p.push(f(x + S, y + (S * k) / n)); for (let k = 0; k < n; k++) p.push(f(x + S - (S * k) / n, y + S)); for (let k = 0; k < n; k++) p.push(f(x, y + S - (S * k) / n)); const m = f(x + S / 2, y + S / 2), d2 = Math.hypot(m[0] - B[1].x, m[1] - B[1].y); c.fillStyle = d2 < B[1].r * 0.98 ? `rgb(${Math.round(20 + 10 * (1 - d2 / 320))},${Math.round(60 + 40 * (1 - d2 / 320))},${Math.round(190 + 50 * (1 - d2 / 320))})` : '#111114'; c.beginPath(); p.forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill(); }
    // teduhan sfera dan lekuk
    let g = c.createRadialGradient(B[0].x - 130, B[0].y - 150, 20, B[0].x, B[0].y, B[0].r); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(0.4, 'rgba(255,255,255,0)'); g.addColorStop(0.75, 'rgba(0,0,20,.16)'); g.addColorStop(1, 'rgba(0,0,20,.5)'); c.fillStyle = g; c.beginPath(); c.arc(B[0].x, B[0].y, B[0].r, 0, TAU); c.fill();
    g = c.createRadialGradient(B[1].x, B[1].y, 10, B[1].x, B[1].y, B[1].r); g.addColorStop(0, 'rgba(0,10,60,.62)'); g.addColorStop(0.6, 'rgba(0,10,60,.14)'); g.addColorStop(1, 'rgba(255,255,255,.12)'); c.fillStyle = g; c.beginPath(); c.arc(B[1].x, B[1].y, B[1].r, 0, TAU); c.fill();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
