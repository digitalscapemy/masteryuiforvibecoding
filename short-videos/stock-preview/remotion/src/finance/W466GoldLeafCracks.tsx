import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lakuer hitam dengan kepingan emas; retakan menjalar dari kiri, celah melebar menampakkan hitam, kemudian menutup. */
type C = {p: [number, number][]; cx: number; cy: number; d: number; n: number; r: number};
const CELLS = (() => { // Voronoi ringkas melalui potongan separuh satah
  const r = mulberry32(23), S: [number, number][] = []; for (let j = -1; j < 11; j++) for (let i = -1; i < 17; i++) S.push([i * 122 + 60 + (r() - 0.5) * 118 + (j % 2) * 60, j * 112 + 50 + (r() - 0.5) * 108]);
  const o: C[] = []; S.forEach((s, k) => { let p: [number, number][] = [[s[0] - 300, s[1] - 300], [s[0] + 300, s[1] - 300], [s[0] + 300, s[1] + 300], [s[0] - 300, s[1] + 300]]; S.forEach((q, m) => { if (m === k) return; const dx = q[0] - s[0], dy = q[1] - s[1]; if (dx * dx + dy * dy > 360000) return; const mx = (q[0] + s[0]) / 2, my = (q[1] + s[1]) / 2, f = (z: [number, number]) => (z[0] - mx) * dx + (z[1] - my) * dy, n: [number, number][] = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], fa = f(a), fb = f(b); if (fa <= 0) n.push(a); if (fa * fb < 0) { const u = fa / (fa - fb); n.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } } p = n; }); if (p.length > 2) { const q: [number, number][] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], sd = Math.round(a[0] + b[0]) * 7 + Math.round(a[1] + b[1]) * 13, w = mulberry32(sd); q.push(a); for (let m = 1; m < 5; m++) { const u = m / 5, nn = (w() - 0.5) * 0.12, flip = a[0] + a[1] * 3 < b[0] + b[1] * 3; const uu = flip ? u : u; void uu; const jx = Math.sin((a[0] + (b[0] - a[0]) * u) * 0.21 + (a[1] + (b[1] - a[1]) * u) * 0.33) * 5; void nn; q.push([a[0] + (b[0] - a[0]) * u + jx, a[1] + (b[1] - a[1]) * u + jx * 0.7]); } }); o.push({p: q, cx: s[0], cy: s[1], d: Math.hypot(s[0] - 380, s[1] - 640) / 1500, n: r(), r: r()}); } }); return o; })();
const SPK = (() => { const r = mulberry32(8); return Array.from({length: 900}, () => [r() * W, r() * H, 0.6 + r() * 1.8, r()]); })();
export const W466GoldLeafCracks: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#1a1214'); g.addColorStop(1, '#050405'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const [x, y, s, p] of SPK) { c.fillStyle = `rgba(214,120,60,${0.16 + 0.12 * wave(t, 1, p)})`; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    const sw = -400 + 2700 * ((t * 2) % 1), swa = Math.sin(Math.PI * ((t * 2) % 1));
    for (const q of CELLS) {
      const s = 0.5 - 0.5 * Math.cos(TAU * Math.min(1, Math.max(0, (t - q.d * 0.3) / 0.7))), k = 0.992 - 0.17 * s * (0.6 + 0.6 * q.n), a = s * (q.r - 0.5) * 0.16, dx = (q.cx - 380) * 0.02 * s, dy = (q.cy - 640) * 0.03 * s, ca = Math.cos(a) * k, sa = Math.sin(a) * k;
      const path = (ox: number, oy: number) => { c.beginPath(); for (const [x, y] of q.p) { const X = x - q.cx, Y = y - q.cy; c.lineTo(q.cx + dx + ox + X * ca - Y * sa, q.cy + dy + oy + X * sa + Y * ca); } c.closePath(); };
      path(5 + 7 * s, 7 + 9 * s); c.fillStyle = 'rgba(0,0,0,.55)'; c.fill();
      const lt = 0.62 + 0.3 * q.n + 0.16 * Math.sin(q.cx / 260 - q.cy / 190 + 1) + s * (q.r - 0.5) * 0.5 + 0.55 * swa * Math.exp(-(((q.cx + q.cy * 0.5 - sw) / 210) ** 2)), gg = c.createLinearGradient(q.cx - 70, q.cy - 70, q.cx + 80, q.cy + 80), col = (m: number) => `rgb(${Math.min(255, 214 * m) | 0},${Math.min(255, 158 * m) | 0},${Math.min(255, 66 * m) | 0})`; gg.addColorStop(0, col(lt * 1.28)); gg.addColorStop(0.5, col(lt)); gg.addColorStop(1, col(lt * 0.74)); path(0, 0); c.fillStyle = gg; c.fill(); c.strokeStyle = col(lt * 1.55); c.lineWidth = 1.8; c.stroke();
      c.save(); path(0, 0); c.clip(); c.strokeStyle = `rgba(255,236,170,${0.13 + 0.1 * q.n})`; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 5; i++) { const yy = q.cy + dy - 56 + i * 27 + q.n * 14; c.moveTo(q.cx + dx - 90, yy); c.quadraticCurveTo(q.cx + dx, yy + (q.r - 0.5) * 46, q.cx + dx + 90, yy + (q.n - 0.5) * 26); } c.stroke(); c.restore();
    }
    const v = c.createRadialGradient(820, 500, 380, 900, 540, 1250); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,.72)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#0a0607'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
