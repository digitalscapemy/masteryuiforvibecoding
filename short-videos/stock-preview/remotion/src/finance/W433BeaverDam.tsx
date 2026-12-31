import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek: memerang menggigit dahan di atas empangan; air tasik beralun di kiri, anak sungai tenang di kanan. */
const S = 15, NX = Math.ceil(W / S) + 1, NY = Math.ceil(H / S) + 1;
const J = (() => { const r = mulberry32(2); return Array.from({length: NX * NY}, () => [r(), r(), r(), r()]); })();
type C3 = [number, number, number];
const ell = (x: number, y: number, cx: number, cy: number, a: number, b: number, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot), dx = x - cx, dy = y - cy; return ((dx * c + dy * s) / a) ** 2 + ((-dx * s + dy * c) / b) ** 2; };
const seg = (x: number, y: number, x0: number, y0: number, x1: number, y1: number) => { const u = Math.max(0, Math.min(1, ((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2))); return Math.hypot(x - x0 - u * (x1 - x0), y - y0 - u * (y1 - y0)); };
const LOGS = (() => { const r = mulberry32(7); return Array.from({length: 22}, (_, i) => { const y = 1060 - i * 19 - r() * 8, w = 430 - i * 13; const cx = 1090 + (r() - 0.5) * 40, a = (r() - 0.5) * 0.4; return [cx - Math.cos(a) * w * 0.6, y - Math.sin(a) * w * 0.6, cx + Math.cos(a) * w * 0.6, y + Math.sin(a) * w * 0.6, r()]; }); })();
export const W433BeaverDam: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    c.fillStyle = '#e9dcc0'; c.fillRect(0, 0, W, H);
    const slap = Math.max(0, wave(t, 2)) ** 6, chew = wave(t, 8) * 5, blink = Math.abs(((t * 2 + 0.3) % 1) - 0.5) < 0.02, bx = 1130, by = 560 + 5 * wave(t, 2, 0.25);
    const tl = -0.25 - 0.5 * slap;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const n = J[j * NX + i], x = i * S + (j % 2) * S * 0.5 - 6, y = j * S; let q: C3, gl = 0;
      // langit + matahari + bukit
      const sd = Math.hypot(x - 420, y - 300); q = [246 - y * 0.05, 214 - y * 0.03, 150 + y * 0.06];
      if (sd < 110) { q = [243, 168, 62]; gl = 0.15 * wave(t, 1, n[0]); } else if (sd < 420) { const a = Math.atan2(y - 300, x - 420), k = Math.sin(a * 12 + TAU * t) > 0.1 ? 1 : 0; q = k ? [250, 201, 112] : [247, 219, 160]; }
      const h1 = 520 - 70 * Math.sin(x / 260 + 0.6) - 30 * Math.sin(x / 97), h2 = 610 - 46 * Math.sin(x / 190 + 2) - 40 * Math.abs(Math.sin(x / 46));
      if (y > h1) q = [122, 176, 160]; if (y > h2) q = n[1] > 0.5 ? [44, 112, 98] : [60, 134, 108];
      // air: kiri tinggi, kanan rendah
      const lk = 690 + 7 * wave(t, 2, -x / 420), rv = 930 + 5 * wave(t, 3, -x / 300), side = x < 1090;
      if (side ? y > lk : y > rv) { const d = (y - (side ? lk : rv)) / 380, w = Math.sin(x / 70 + y / 26 - TAU * 2 * t) + 0.6 * Math.sin(x / 34 - y / 40 + TAU * 3 * t); q = [30 + 60 * (1 - d) + 18 * w, 128 + 50 * (1 - d) + 22 * w, 148 + 34 * (1 - d) + 18 * w]; if (y < (side ? lk : rv) + S) q = [226, 246, 238]; if (side && Math.abs(x - 420) < 90 - (y - 690) * 0.12 && w > 0.5) q = [250, 204, 118]; }
      if (!side && x > 1400 && y > 800 + (x - 1400) * -0.12 && y <= rv) q = n[0] > 0.5 ? [112, 150, 74] : [142, 172, 88];
      // empangan
      for (const L of LOGS) if (seg(x, y, L[0], L[1], L[2], L[3]) < 14) q = L[4] > 0.66 ? [128, 112, 92] : L[4] > 0.33 ? [92, 78, 66] : [168, 148, 116];
      if (x > 1220 && x < 1330 - Math.max(0, 800 - y) * 0.4 && y > 720 && y < 960) { const f = Math.sin(y / 30 + x / 60 - TAU * 6 * t); q = [120 + 60 * f, 200 + 30 * f, 208 + 24 * f]; }
      const u = (x - bx) / 1.3 + bx, v = (y - by - 130) / 1.3 + by + 130;
      // memerang (menghadap kiri)
      if (ell(u, v, bx + 250, by + 90, 150, 46, tl) < 1) q = (Math.round((u + v) / 34) + Math.round((u - v) / 34)) % 2 ? [92, 60, 44] : [66, 42, 32];
      if (ell(u, v, bx + 50, by + 20, 156, 124, 0.12) < 1) q = n[2] > 0.5 ? [146, 84, 44] : [168, 100, 54];
      if (ell(u, v, bx - 6, by + 60, 92, 78, 0) < 1) q = [206, 154, 98];
      if (ell(u, v, bx + 96, by + 108, 70, 30, 0) < 1) q = [104, 58, 34];
      if (ell(u, v, bx - 40, by - 134, 28, 28) < 1 || ell(u, v, bx + 52, by - 122, 26, 26) < 1) q = [104, 58, 34];
      if (ell(u, v, bx - 20, by - 70, 102, 84, -0.1) < 1) q = n[2] > 0.5 ? [160, 94, 50] : [178, 108, 60];
      if (ell(u, v, bx - 86, by - 44 + chew * 0.4, 56, 40, 0) < 1) q = [222, 174, 118];
      if (ell(u, v, bx - 122, by - 68, 24, 17) < 1) q = [40, 24, 20];
      if (ell(u, v, bx - 44, by - 98, 17, blink ? 5 : 17) < 1) q = [28, 18, 18];
      if (u > bx - 118 && u < bx - 76 && v > by - 22 + chew * 0.4 && v < by + 8 + chew * 0.4) q = [255, 250, 232];
      // dahan digigit
      const lx = bx - 300, ly = by + 46 + chew, rx = bx + 50, ry = by + 6 - chew; if (seg(u, v, lx, ly, rx, ry) < 15) q = [232, 176, 96]; if (ell(u, v, lx - 26, ly - 26, 44, 24, 0.7) < 1 || ell(u, v, lx - 40, ly + 24, 44, 22, -0.4) < 1) q = [120, 172, 84];
      if (ell(u, v, bx - 60, by + 34 + chew, 34, 22) < 1) q = [104, 58, 34];
      const sh = 0.88 + 0.24 * n[0] + gl + 0.1 * Math.max(0, Math.sin(TAU * (2 * t + n[3]))) ** 6, z = S * 0.44, a = (n[1] - 0.5) * 0.22; const cc = Math.cos(a) * z, ss = Math.sin(a) * z, X = x + (n[2] - 0.5) * 2, Y = y + (n[3] - 0.5) * 2;
      c.fillStyle = `rgb(${Math.min(255, q[0] * sh) | 0},${Math.min(255, q[1] * sh) | 0},${Math.min(255, q[2] * sh) | 0})`; c.beginPath(); c.moveTo(X - cc + ss, Y - ss - cc); c.lineTo(X + cc + ss, Y + ss - cc); c.lineTo(X + cc - ss, Y + ss + cc); c.lineTo(X - cc - ss, Y - ss + cc); c.fill();
    }
    const vg = c.createRadialGradient(900, 500, 500, 900, 540, 1250); vg.addColorStop(0, 'rgba(60,30,10,0)'); vg.addColorStop(1, 'rgba(60,30,10,.4)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#e9dcc0'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
