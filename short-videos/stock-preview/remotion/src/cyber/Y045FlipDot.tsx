import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const C = 64, R = 34, D = 28, X0 = (W - C * D) / 2 + D / 2, Y0 = (H - R * D) / 2 + D / 2;
/** Bingkai imej: 0 kosong+tepi beralun, 1 mangga buka, 2 mangga tutup, 3 kunci. */
const pic = (n: number, x: number, y: number): number => {
  const cx = 31.5, dx = x - cx;
  if (n === 1 || n === 2) {
    const lift = n === 1 ? -4 : 0, body = Math.abs(dx) <= 10.6 && y >= 16 && y <= 29 && !(Math.abs(dx) > 9.6 && (y === 16 || y === 29));
    if (body) return Math.hypot(dx, y - 21) < 2.3 || (Math.abs(dx) < 1 && y > 21 && y < 27) ? 0 : 1;
    const q = Math.hypot(dx, (y - (11 + lift)) * 1), arch = y <= 11 + lift && q >= 5 && q <= 8.2, legL = dx < 0 && Math.abs(dx) >= 5 && Math.abs(dx) <= 8 && y > 11 + lift && y < 16, legR = dx > 0 && Math.abs(dx) >= 5 && Math.abs(dx) <= 8 && y > 11 + lift && y < (n === 1 ? 11 : 16);
    return arch || legL || legR ? 1 : 0;
  }
  if (n === 3) { const q = Math.hypot(x - 17, y - 16.5); if (q <= 8.2 && q >= 3.6) return 1; if (Math.abs(y - 16.5) < 1.8 && x > 24 && x < 50) return 1; return (x >= 40 && x <= 42 && y > 17 && y < 24) || (x >= 46 && x <= 48 && y > 17 && y < 22) ? 1 : 0; }
  return 0;
};
const SEQ = [2, 3, 1, 2]; const AT = [0.0, 0.3, 0.6, 0.8];
const ord = (n: number, x: number, y: number) => n === 1 ? x / C : n === 2 ? Math.hypot(x - 31.5, y - 16.5) / 36 : (x + y) / (C + R);
/** Papan flip-dot mekanikal: ribuan cakera kuning terbalik beralun, mangga jadi kunci, terbuka, tertutup. */
export const Y045FlipDot: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#2b2d30'); bg.addColorStop(1, '#0f1012'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) {
      const x = X0 + i * D, y = Y0 + j * D;
      // keadaan semasa + flip
      let cur = 0, prev = 0, k = 1;
      for (let s = 0; s < 4; s++) { const n = SEQ[s], d = (((t - AT[s] - ord(n, i, j) * 0.1) % 1) + 1) % 1, nx = (((AT[(s + 1) % 4] + ord(SEQ[(s + 1) % 4], i, j) * 0.1 - AT[s] - ord(n, i, j) * 0.1) % 1) + 1) % 1; if (d < nx) { cur = pic(n, i, j); prev = pic(SEQ[(s + 3) % 4], i, j); k = Math.min(1, d / 0.03); break; } }
      // riak hiasan tepi
      const e = Math.min(i, C - 1 - i, j, R - 1 - j); if (e < 2) { const p = (i + j) % 8, w = (((t * 8 + p) % 8) + 8) % 8; cur = w < 4 ? 1 : 0; prev = 1 - cur; k = Math.min(1, (w % 4) / 0.6); }
      const flip = cur !== prev && k < 1, a = flip ? k * Math.PI : Math.PI, front = a > Math.PI / 2 ? cur : prev, sq = Math.max(0.08, Math.abs(Math.cos(a)));
      c.fillStyle = '#08090a'; c.fillRect(x - D / 2 + 1, y - D / 2 + 1, D - 2, D - 2);
      c.save(); c.translate(x, y); c.rotate(Math.PI / 4);
      c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.ellipse(2.4, 0, 11.6, 11.6 * sq, 0, 0, TAU); c.fill();
      const li = 1 - Math.hypot(i - 18, j - 6) / 80 + (flip ? 0.25 * Math.sin(k * Math.PI) : 0);
      c.fillStyle = front ? `rgb(${Math.round(255 * Math.min(1, 0.62 + li * 0.45))},${Math.round(212 * Math.min(1, 0.6 + li * 0.45))},${Math.round(38 + 40 * li)})` : `rgb(${Math.round(30 + 26 * li)},${Math.round(32 + 26 * li)},${Math.round(36 + 26 * li)})`;
      c.beginPath(); c.ellipse(0, 0, 11.6, 11.6 * sq, 0, 0, TAU); c.fill();
      c.strokeStyle = front ? 'rgba(255,255,220,.6)' : 'rgba(255,255,255,.12)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, 0, 10.4, 10.4 * sq, 0, Math.PI * 0.8, Math.PI * 1.5); c.stroke();
      c.restore();
    }
    const v = c.createRadialGradient(W * 0.45, H * 0.4, 300, W * 0.5, H * 0.5, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#4a4e53'; c.lineWidth = 16; c.strokeRect(20, 20, W - 40, H - 40); c.strokeStyle = '#83898f'; c.lineWidth = 3; c.strokeRect(12, 12, W - 24, H - 24);
  });
  return <AbsoluteFill style={{background: '#0f1012'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
