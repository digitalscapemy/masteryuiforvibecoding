// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const r = mulberry32(238), S = 30, SX = 1180, SY = 560, TL = [];
const colr = (x, y, n) => { const dx = x - SX, dy = y - SY, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), ray = Math.cos(a * 12); if (d < 205) return ['#ffc928', '#ffb400', '#ffd85e'][n % 3]; if (d < 236) return ['#c4452b', '#a83822'][n % 2]; if (d < 236 + 150 * (0.55 + 0.45 * ray)) return ['#ff8a1f', '#ffa733', '#f26a1b'][n % 3]; const b = (d / 60 + 0.6 * Math.sin(a * 6)) % 3; return b < 1 ? ['#1f5fae', '#2a72c4'][n % 2] : b < 2 ? ['#eef3f4', '#d6e6ea'][n % 2] : ['#0f3f7d', '#17508f', '#3a8fb8'][n % 3]; };
for (let R = 0; R < 47; R++) { const q = 14 + R * S, n = Math.max(1, Math.round((TAU * q) / S)); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + R * 0.37, x = SX + Math.cos(a) * q, y = SY + Math.sin(a) * q; if (x < -30 || x > W + 30 || y < -30 || y > H + 30) continue; const w = S * 0.46; TL.push({x, y, a: a + Math.PI / 2 + (r() - 0.5) * 0.12, c: colr(x, y, Math.floor(r() * 6)), p: [[-w, -w], [w, -w], [w, w], [-w, w]].map(([u, v]) => [u + (r() - 0.5) * 5, v + (r() - 0.5) * 5]), s: r(), d: Math.hypot(x - SX, y - SY)}); } }
const SITE = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU - 1.2, x = SX + Math.cos(a) * (210 + (i % 2) * 90), y = SY + Math.sin(a) * (210 + (i % 2) * 90); let b = 0; TL.forEach((q, k) => { if (Math.hypot(q.x - x, q.y - y) < Math.hypot(TL[b].x - x, TL[b].y - y)) b = k; }); SITE.push(b); }
const draw = (g, t) => {
  g.fillStyle = '#b9b3a4'; g.fillRect(0, 0, W, H); const N = 16, T = t * N, k = Math.floor(T), u = T - k, sw = t * TAU;
  const tile = (q, dz = 0, al = 1, glow = 0) => { g.save(); g.translate(q.x, q.y); g.rotate(q.a); if (dz) g.scale(1 + dz, 1 + dz); g.globalAlpha = al; g.fillStyle = 'rgba(50,40,25,.5)'; g.fillRect(-S * 0.44 + 2 + dz * 14, -S * 0.44 + 3 + dz * 20, S * 0.9, S * 0.9); g.fillStyle = q.c; g.beginPath(); q.p.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.fill(); const sh = 0.5 + 0.5 * Math.sin(q.a * 2 + q.s * 5 + sw * (1 + Math.floor(q.s * 2))); g.fillStyle = `rgba(255,255,255,${0.04 + 0.2 * sh * sh + glow})`; g.beginPath(); g.moveTo(...q.p[0]); g.lineTo(...q.p[1]); g.lineTo(...q.p[3]); g.fill(); g.fillStyle = 'rgba(0,0,0,.14)'; g.beginPath(); g.moveTo(...q.p[2]); g.lineTo(...q.p[3]); g.lineTo(q.p[3][0] + 4, q.p[3][1] - 5); g.lineTo(q.p[2][0] - 2, q.p[2][1] - 5); g.fill(); g.restore(); };
  const st = new Map(); SITE.forEach((b, i) => { let age = (((T - i - 0.5) % N) + N) % N; st.set(b, age > N - 3.2 ? Math.max(0, 1 - (age - N + 3.2) / 1.2) : 1); });
  TL.forEach((q, i) => { const v = st.has(i) ? st.get(i) : 1; if (v < 1) { g.fillStyle = '#8f8877'; g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.fillRect(-S * 0.46, -S * 0.46, S * 0.92, S * 0.92); g.restore(); } if (v > 0) tile(q, 0, v, st.has(i) ? 0.7 * Math.exp(-((((T - SITE.indexOf(i) - 0.5) % N) + N) % N) * 2.2) : 0); });
  const v0 = g.createLinearGradient(0, 0, 900, 0); v0.addColorStop(0, 'rgba(8,24,52,.5)'); v0.addColorStop(1, 'rgba(8,24,52,0)'); g.fillStyle = v0; g.fillRect(0, 0, 900, H);
  const A = TL[SITE[k]], B = TL[SITE[(k + 1) % N]], m = ez((u - 0.62) / 0.36), hx = A.x + (B.x - A.x) * m, hy = A.y + (B.y - A.y) * m, dz = u < 0.5 ? 0.9 * (1 - ez(u / 0.5)) : 0.9 * ez((u - 0.56) / 0.12);
  const bx = 1900, by = -40, ex = (bx + hx) / 2 + 130 - (hy - 560) * 0.3, ey = (by + hy) / 2 + 120;
  const limb = (x0, y0, x1, y1, w, c, c2) => { g.lineCap = 'round'; g.strokeStyle = 'rgba(20,16,8,.28)'; g.lineWidth = w; g.beginPath(); g.moveTo(x0 + 20, y0 + 34); g.lineTo(x1 + 20, y1 + 34); g.stroke(); g.strokeStyle = c; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = c2; g.lineWidth = w * 0.3; g.beginPath(); g.moveTo(x0 - w * 0.14, y0 - w * 0.14); g.lineTo(x1 - w * 0.14, y1 - w * 0.14); g.stroke(); };
  limb(bx, by, ex, ey, 70, '#f4f1ea', '#fff'); limb(ex, ey, hx, hy, 48, '#dfe4e6', '#fff'); for (const [x, y, q] of [[ex, ey, 46], [hx, hy, 38]]) { g.fillStyle = '#14345f'; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); g.fillStyle = '#ffc928'; g.beginPath(); g.arc(x, y, q * 0.38, 0, TAU); g.fill(); }
  g.save(); g.translate(hx, hy); g.rotate(0.5); g.fillStyle = '#14345f'; for (const s of [-1, 1]) g.fillRect(s * (20 + dz * 6) - 5, 26, 10, 34); g.restore(); if (u < 0.5) tile({...A, x: hx - 20, y: hy + 46}, 0.3 * dz, 1);
};
/** Robot memasang jubin mozek satu demi satu pada dinding matahari. */
export const Z0238TesseraSetter: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
