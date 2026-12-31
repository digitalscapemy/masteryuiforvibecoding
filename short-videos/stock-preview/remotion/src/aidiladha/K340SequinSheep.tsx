import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

// Labuci dua muka: sapuan membalikkan setiap labuci dan menampakkan biri-biri.
const S = 25, r = mulberry32(340), CX = 700, CY = 540;
const wool: [number, number, number][] = [[-210, -10, 130], [-120, -120, 125], [10, -150, 130], [140, -105, 125], [200, 10, 130], [110, 95, 130], [-20, 110, 130], [-140, 90, 125], [0, 0, 190]];
const zone = (x: number, y: number) => {
  const dx = x - CX, dy = y - CY, el = (a: number, b: number, p: number, q: number, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot), u = (dx - a) * c + (dy - b) * s, v = -(dx - a) * s + (dy - b) * c; return (u / p) ** 2 + (v / q) ** 2 < 1; };
  if (el(338, -92, 17, 17)) return 3;
  if (el(272, -232, 82, 52) || el(215, -190, 60, 50)) return 1;
  if (el(310, -70, 96, 132, -0.25) || el(196, -100, 74, 32, -0.35)) return 2;
  if (wool.some(([a, b, q]) => el(a, b, q, q))) return 1;
  if (dy > 100 && dy < 372 && [-170, -75, 85, 175].some((a) => Math.abs(dx - a) < 27)) return 2;
  return 0;
};
const pts = Array.from({length: Math.ceil(H / (S * 0.86)) + 2}, (_, j) => Array.from({length: Math.ceil(W / S) + 2}, (_, i) => { const x = i * S + (j % 2 ? S / 2 : 0), y = j * S * 0.86; return {x, y, z: zone(x, y), a: r(), b: r(), k: 1 + Math.floor(r() * 3)}; })).flat();
const BACK = [[242, 134, 118], [250, 245, 232], [58, 46, 74], [250, 245, 232]], FRONT = [16, 104, 122];
const ss = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
export const K340SequinSheep: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#0a2f3a'; c.fillRect(0, 0, W, H);
    for (const p of pts) {
      const d = ((p.x + p.y * 0.35) / (W + H * 0.35)) * 0.26 + p.a * 0.018, q = (t + 0.5) % 1;
      // q 0.5 = frame 0 (gambar penuh); hidup 0.08..0.42, padam 0.6..0.94
      const f = ss((q - 0.08 - d) / 0.06) - ss((q - 0.6 - d) / 0.06), th = f * Math.PI, co = Math.cos(th), col = co < 0 ? BACK[p.z] : FRONT;
      const tilt = wave(t, p.k, p.b), sheen = 0.5 + 0.5 * Math.sin(TAU * (p.x / 520 + p.y / 760 - t * 2) + tilt * 0.9 + p.a * 1.6), l = 0.74 + 0.34 * sheen + 0.18 * Math.abs(Math.sin(th));
      const ry = Math.max(1.2, Math.abs(co) * 13.6);
      c.fillStyle = 'rgba(4,20,28,0.35)'; c.beginPath(); c.ellipse(p.x + 1.5, p.y + 3, 13.6, ry, 0, 0, TAU); c.fill();
      c.fillStyle = `rgb(${col.map((v) => Math.min(255, Math.round(v * l))).join()})`; c.beginPath(); c.ellipse(p.x, p.y, 13.6, ry, 0, 0, TAU); c.fill();
      c.strokeStyle = `rgba(255,255,255,${(0.1 + 0.42 * sheen).toFixed(3)})`; c.lineWidth = 1.5; c.beginPath(); c.ellipse(p.x, p.y, 11, ry * 0.8, 0, Math.PI * 1.05, Math.PI * 1.7); c.stroke();
      if (ry > 5) { c.fillStyle = 'rgba(4,20,28,0.45)'; c.beginPath(); c.arc(p.x, p.y - ry * 0.5, 1.6, 0, TAU); c.fill(); }
      const g = Math.max(0, wave(t, p.k + 1, p.a)) ** 14; if (p.b > 0.93 && g > 0.02) { const s = g * 17; c.fillStyle = `rgba(255,255,255,${(g * 0.95).toFixed(3)})`; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8, R = i % 2 ? s * 0.2 : s; c.lineTo(p.x + Math.cos(a) * R, p.y + Math.sin(a) * R); } c.fill(); }
    }
  }, [t]);
  return <div style={{width: W, height: H, position: 'relative', background: '#0a2f3a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /><div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 40% 45%, rgba(255,255,255,0.08), rgba(0,0,0,0) 45%, rgba(3,16,24,0.42) 100%)'}} /></div>;
};
