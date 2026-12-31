import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Halftone canvas: syiling digital berputar, larut menjadi titik yang bertaburan lalu bercantum semula. */
const G = 21, CX = 1210, CY = 540, R = 395;
export const W457HalftoneCoin: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    c.fillStyle = '#1743d6'; c.fillRect(0, 0, W, H);
    const an = TAU * t, ca = Math.cos(an), wd = Math.max(0.05, Math.abs(ca)), side = Math.sin(an), dis = Math.max(0, wave(t, 1, -0.25)) ** 1.4;
    const rot = 0.32, cr = Math.cos(rot), sr = Math.sin(rot), nx = Math.ceil(2600 / G), ny = Math.ceil(2200 / G);
    for (let j = -ny / 2; j < ny / 2; j++) for (let i = -nx / 2; i < nx / 2; i++) {
      const gx = (i + (j % 2 ? 0.5 : 0)) * G, gy = j * G * 0.87, x = 960 + gx * cr - gy * sr, y = 540 + gx * sr + gy * cr; if (x < -30 || x > W + 30 || y < -30 || y > H + 30) continue;
      const dx = x - CX, dy = y - CY, h = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453, rn = h - Math.floor(h);
      // latar: gelombang titik biru gelap
      const bw = 0.5 + 0.5 * Math.sin(Math.hypot(x - 200, y - 1100) / 130 - TAU * t); const br = 1.5 + 4.2 * bw * Math.max(0, 1 - Math.abs(y - 1080) / 1000); c.fillStyle = '#0f2fa6'; c.beginPath(); c.arc(x, y, br, 0, TAU); c.fill();
      // syiling (elips) + tebal
      const th = 46 * side, ex = dx / wd, r = Math.hypot(ex, dy), exs = (dx - (th > 0 ? 1 : -1) * Math.min(Math.abs(th), Math.abs(dx))) / wd, rs = Math.hypot(exs, dy); let v = 0, dark = false;
      if (r < R) { const u = ex / R, w = dy / R, q = r / R; v = 0.62 - 0.34 * (u * 0.7 + w * 0.7) * Math.sign(ca || 1) * 1; if (q > 0.86) v += 0.26; else if (q > 0.78) v -= 0.42; else { const bx = Math.abs(u) < 0.5 && Math.abs(w) < 0.5; const hx = Math.max(Math.abs(u) * 0.866 + Math.abs(w) * 0.5, Math.abs(w)); if (hx < 0.5 && hx > 0.38) v += 0.4; else if (hx <= 0.24) v += 0.42; else if (bx && (Math.abs(u) < 0.05 || Math.abs(Math.abs(u) - Math.abs(w) * 1.73) < 0.09) && hx > 0.24 && hx < 0.38) v += 0.35; else v -= 0.14; } }
      else if (rs < R && Math.abs(side) > 0.04) { v = 0.3 + 0.2 * Math.sin(dy / 13); dark = true; }
      if (v <= 0.03) continue; v = Math.min(1, v);
      const k = Math.min(1, Math.max(0, dis * 1.9 - (1 - (dx + dy * 0.4 + R * 1.2) / (R * 2.6)) * 0.95 - rn * 0.25)), a = rn * TAU, sx = x + k * k * (120 + 150 * rn) * (0.4 + 0.6 * Math.cos(a)) , sy = y - k * k * (60 + 190 * rn) + k * 60 * Math.sin(a + TAU * t);
      const s = G * 0.62 * Math.sqrt(v) * (1 - 0.5 * k); if (s < 0.5) continue; c.fillStyle = dark ? '#e08a12' : k > 0.02 ? '#ffe066' : '#ffd21f'; c.beginPath(); c.arc(sx, sy, s, 0, TAU); c.fill();
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#1743d6'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
