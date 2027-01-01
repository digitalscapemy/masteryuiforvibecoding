import React from 'react';
import {H, mulberry32, W, wave} from '../lib';
import {rgba, Cv, mod, sm, sprite, word} from './kit0104';
/** Bidai kain menegak penuh bingkai: jalur berpusing mengikut gelombang, sisi teal dan sisi oren membentuk 2028. */
const N = 32, SW = W / N, G = word({y: 325, h: 430, font: 'block', gap: 44});
const side = (k: number) => sprite('bl' + k, W, H, (c) => { const A = k ? '#f58a2c' : '#0f7d84', B = k ? '#0c5f68' : '#ffd9a6'; c.fillStyle = A; c.fillRect(0, 0, W, H); if (k) { for (let j = 0; j < 9; j++) { c.fillStyle = j % 2 ? '#f79b46' : '#ee7a18'; c.fillRect(0, j * 120, W, 120); } } for (const g of G) { c.save(); c.translate(g.x, g.y); c.scale(g.s, g.s); c.lineCap = 'butt'; c.lineJoin = 'miter'; c.strokeStyle = B; c.lineWidth = 94 / g.s; c.stroke(new Path2D(g.d)); c.restore(); } const r = mulberry32(k + 2); for (let i = 0; i < 1100; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.045)' : 'rgba(0,20,30,.05)'; c.fillRect(0, r() * H, W, 1.4); } for (let x = 0; x < W; x += 4) { c.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.04)' : 'rgba(0,20,30,.05)'; c.fillRect(x, 0, 2, H); } });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fff0c9'); g.addColorStop(1, '#ffd79a'); c.fillStyle = g; c.fillRect(0, 0, W, H); const sd = [side(0), side(1)];
  for (let i = 0; i < N; i++) { const u = i / N, p = mod(t - 0.02), a = Math.PI * (sm(0.1 + u * 0.22, 0.28 + u * 0.22, p) + sm(0.56 + u * 0.22, 0.74 + u * 0.22, p)) + 0.05 * wave(t, 2, -u), ca = Math.cos(a), k = Math.abs(ca), w = SW * Math.max(0.04, k) + 0.6, x = i * SW + SW / 2, s = sd[ca < 0 ? 1 : 0], R = s.width / W; c.fillStyle = `rgba(90,40,0,${0.24 * k + 0.05})`; c.fillRect(x - w / 2 + 12, 0, w, H); c.drawImage(s, i * SW * R, 0, SW * R, s.height, x - w / 2, 0, w, H); const q = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0), l = Math.sin(a); q.addColorStop(0, `rgba(0,20,30,${0.2 + 0.4 * Math.max(0, l)})`); q.addColorStop(0.35, `rgba(255,255,255,${0.16 * k})`); q.addColorStop(1, `rgba(0,20,30,${0.26 + 0.4 * Math.max(0, -l)})`); c.fillStyle = q; c.fillRect(x - w / 2, 0, w, H); }
  c.fillStyle = '#f7f1e6'; c.fillRect(0, 0, W, 30); c.fillStyle = 'rgba(0,20,30,.25)'; c.fillRect(0, 30, W, 9);
};
export const N0196FabricBlinds: React.FC = () => <Cv draw={draw} />;
