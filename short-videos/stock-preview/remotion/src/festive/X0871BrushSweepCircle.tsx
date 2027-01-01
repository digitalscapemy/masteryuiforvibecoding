// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const lg = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const cu = (c, p, f, s, w, closed) => { c.beginPath(); const n = p.length; if (closed) { c.moveTo((p[n - 1][0] + p[0][0]) / 2, (p[n - 1][1] + p[0][1]) / 2); for (let i = 0; i < n; i++) { const q = p[(i + 1) % n]; c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[n - 1][0], p[n - 1][1]); } fs(c, f, s, w); };
const rr = (c, x, y, w, h, r, f, s, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); fs(c, f, s, lw); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const rn = (s, n, fn) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => fn(r, i)); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mx(mx(hs(i, j), hs(i + 1, j), u), mx(hs(i, j + 1), hs(i + 1, j + 1), u), v); };
const blos = (c, x, y, r, rot, f, mid = '#ffd35a', n = 5) => tr(c, x, y, rot, r, r, () => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; el(c, Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.5, 0.42, a, f); } ci(c, 0, 0, 0.2, mid); });

const BR = rn(6, 64, (r, i) => ({o: (i / 63 - 0.5) * 2, w: 2 + 4 * r(), a: 0.5 + 0.5 * r(), e: 0.55 + 0.5 * r(), j: r()}));

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, lg(g, 0, 0, W, H, '#f7f2e6', '#efe7d3', '#e5dac0')); for (let i = 0; i < 1100; i++) { const x = hs(i, 1) * W, y = hs(i, 2) * H, a = hs(i, 3) * TAU, l = 12 + 46 * hs(i, 4); cu(g, [[x, y], [x + Math.cos(a) * l * 0.5 + 6, y + Math.sin(a) * l * 0.5], [x + Math.cos(a + 0.6) * l, y + Math.sin(a + 0.6) * l]], null, hs(i, 5) > 0.5 ? 'rgba(140,110,60,.16)' : 'rgba(255,255,255,.5)', 1.6); } spk(g, 8000, 7, '#7a5f34', 0.12, 2); });
t = fr(t + 0.6); const k = sm(0.06, 0.56, t), fade = 1 - sm(0.82, 0.97, t), cx = 760, cy = 545, R = 330, A0 = -2.3, SW = TAU * 0.965, th = (q) => A0 + q * SW, wd = (q) => 62 * (0.72 + 0.4 * Math.sin(q * Math.PI * 1.1 + 0.5)) * (1 - 0.25 * q);
op(c, fade, () => { c.lineCap = 'butt'; for (let pass = 0; pass < 2; pass++) for (const b of BR) { const n = 96, lim = k; let on = false; c.beginPath(); for (let i = 0; i <= n; i++) { const q = i / n; if (q > lim) break; const dry = sm(0.4, 1.02, q) * (0.35 + 0.65 * Math.abs(b.o)) * 1.2, gap = pass === 0 && vn(q * 46 + b.j * 90, b.o * 9) < dry * b.e; const r = R + b.o * wd(q) * (pass ? 0.8 : 1) + 5 * Math.sin(q * 9 + b.j), x = cx + Math.cos(th(q)) * r * 1.02, y = cy + Math.sin(th(q)) * r * 0.97; if (gap || (pass && q > 0.5 * b.e + 0.1)) { on = false; continue; } if (on) c.lineTo(x, y); else c.moveTo(x, y); on = true; } c.strokeStyle = pass ? `rgba(12,12,14,${0.4 * b.a})` : `rgba(26,25,27,${0.82 * b.a + 0.1})`; c.lineWidth = b.w + (pass ? 2.4 : 1.4); c.stroke(); } for (let i = 0; i < 26; i++) { const q = 0.02 + 0.9 * hs(i, 1); if (q > k) continue; const r = R + (hs(i, 2) > 0.5 ? 1 : -1) * (wd(q) + 14 + 60 * hs(i, 3) ** 2); ci(c, cx + Math.cos(th(q)) * r, cy + Math.sin(th(q)) * r, 1.5 + 6 * hs(i, 4) ** 2, 'rgba(26,25,27,.8)'); } });
const dn = sm(0.01, 0.06, t) * (1 - sm(0.56, 0.62, t)), rest = [1480, 640], bxx = mx(rest[0], cx + Math.cos(th(k)) * R, sm(0, 0.06, t) * (1 - sm(0.57, 0.72, t))), byy = mx(rest[1], cy + Math.sin(th(k)) * R, sm(0, 0.06, t) * (1 - sm(0.57, 0.72, t))) - (1 - dn) * 30, tl = 0.5 + 0.14 * Math.sin(th(k)) * dn, bend = dn * 0.9 * Math.cos(th(k) + 1.6);
c.save(); c.translate(bxx + 50 * (1 - dn) + 30, byy + 60 * (1 - dn) + 24); c.rotate(tl); el(c, 0, -240, 24, 260, 0, 'rgba(70,45,20,.2)'); c.restore(); c.save(); c.translate(bxx, byy); c.rotate(tl); c.beginPath(); c.moveTo(-34, -190); c.bezierCurveTo(-62, -110, -40 - bend * 40, -40, -bend * 46, 6); c.bezierCurveTo(40 - bend * 10, -40, 62, -110, 34, -190); c.closePath(); c.fillStyle = lg(c, -50, 0, 50, 0, '#3b3636', '#16151a', '#4a4444'); c.fill(); for (let i = -4; i < 5; i++) cu(c, [[i * 7, -186], [i * 11, -100], [-bend * 40 + i * 3, -14]], null, 'rgba(255,255,255,.09)', 2); rr(c, -38, -246, 76, 64, 8, lg(c, -38, 0, 38, 0, '#f2d28a', '#c7963a', '#7a5414')); rr(c, -24, -640, 48, 400, 14, lg(c, -24, 0, 24, 0, '#b5573a', '#7d2a1f', '#43130f')); rr(c, -14, -630, 7, 380, 3, 'rgba(255,220,190,.4)'); ci(c, 0, -646, 20, '#e0b452'); c.restore();
op(c, 1, () => { rr(c, 1560, 860, 96, 96, 10, '#b92b25'); blos(c, 1608, 908, 38, 0.3, '#f7f2e6', '#b92b25', 6); });
};

/** Berus besar melukis bulatan dakwat dengan hujung bulu kering. */
export const X0871BrushSweepCircle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
