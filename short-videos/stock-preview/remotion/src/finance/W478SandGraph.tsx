import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Taman zen: bola keluli melukis alur carta menurun di atas pasir bergaris, kemudian garu meratakannya semula. */
const PTS: [number, number][] = [[190, 420], [360, 350], [520, 470], [690, 400], [860, 580], [1040, 520], [1210, 700], [1390, 640], [1590, 830]];
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
/** laluan licin Catmull-Rom */
const PATH = (() => { const o: [number, number][] = []; for (let i = 0; i < PTS.length - 1; i++) { const p0 = PTS[Math.max(0, i - 1)], p1 = PTS[i], p2 = PTS[i + 1], p3 = PTS[Math.min(PTS.length - 1, i + 2)]; for (let k = 0; k < 30; k++) { const u = k / 30, f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u); o.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } } o.push(PTS[PTS.length - 1]); return o; })();
const NOISE = (() => { let s = 7; return Array.from({length: 4200}, () => { s = (s * 16807) % 2147483647; const a = s / 2147483647; s = (s * 16807) % 2147483647; const b = s / 2147483647; s = (s * 16807) % 2147483647; return [a * W, b * H, s / 2147483647]; }); })();
const ROCK: [number, number, number, string][] = [[1560, 300, 120, '#5d625f'], [1690, 400, 70, '#7c817b'], [300, 850, 90, '#6a6f6b']];
export const W478SandGraph: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const n = PATH.length - 1, dr = ez((t - 0.03) / 0.55), hd = dr * n, rk = ez((t - 0.68) / 0.26), rx = -140 + 2200 * rk;
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f0dfbe'); g.addColorStop(1, '#cfb384'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // jarak ke alur (untuk lengkungkan garis garu): anjakan garis di kiri garu = 0
    const on = (x: number) => x > rx, i1 = Math.floor(hd);
    const rock = (x: number, y: number) => { let d = 0; for (const [a, b, r] of ROCK) { const q = Math.hypot(x - a, y - b); if (q < r + 170) d += Math.sign(y - b || 1) * (r * 0.95) * Math.exp(-(((q - r * 0.4) / (r * 0.9)) ** 2)) ; } return d; };
    for (let y = -30; y < H + 40; y += 19) { const P: [number, number][] = []; for (let x = -10; x <= W + 10; x += 14) P.push([x, y + rock(x, y) * 0.55 + 3 * Math.sin(x / 210 + y / 90)]); for (const [o, w, col] of [[3.2, 7, 'rgba(120,88,46,.38)'], [-2.6, 5, 'rgba(255,248,226,.75)']] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1] + o) : c.moveTo(p[0], p[1] + o))); c.stroke(); } }
    for (const [x, y, s] of NOISE) { c.fillStyle = s > 0.5 ? 'rgba(255,250,235,.38)' : 'rgba(110,78,40,.28)'; c.fillRect(x, y, 1.4 + s * 1.6, 1.4 + s); }
    // alur bola
    c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); c.beginPath(); c.rect(rx, 0, W * 2, H); c.clip();
    if (i1 > 1) for (const [w, col, ox, oy] of [[64, '#dcc59b', 0, 0], [60, 'rgba(255,248,228,.85)', -7, -8], [52, '#d5bb8c', 0, 0], [40, 'rgba(120,86,44,.55)', -5, -6], [34, '#b99a68', 1, 2], [18, '#ccb080', 5, 6]] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= i1; i++) c.lineTo(PATH[i][0] + ox, PATH[i][1] + oy); c.stroke(); }
    c.restore(); void on;
    // batu
    for (const [x, y, r, col] of ROCK) { const s = c.createRadialGradient(x + 22, y + 28, r * 0.4, x + 22, y + 28, r * 1.35); s.addColorStop(0, 'rgba(60,40,18,.6)'); s.addColorStop(1, 'rgba(60,40,18,0)'); c.fillStyle = s; c.fillRect(x - r * 1.6, y - r * 1.6, r * 3.4, r * 3.4); const q = c.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r); q.addColorStop(0, '#c9cdc3'); q.addColorStop(0.45, col); q.addColorStop(1, '#2d312f'); c.fillStyle = q; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * TAU, k = r * (1 + 0.07 * Math.sin(a * 3 + x) + 0.04 * Math.sin(a * 5)); c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k * 0.84); } c.fill(); }
    // bola
    const lv = ez((t - 0.6) / 0.07), rt = t > 0.67 ? ez((t - 0.92) / 0.08) : 0, f = hd - i1, A = PATH[Math.min(n, i1)], B = PATH[Math.min(n, i1 + 1)]; let bx = A[0] + (B[0] - A[0]) * f, by = A[1] + (B[1] - A[1]) * f, br = 44, al = 1; if (t > 0.6) { br = 44 * (1 + 0.5 * lv); al = 1 - lv; by -= 120 * lv; } if (rt > 0) { bx = PATH[0][0]; by = PATH[0][1] - 120 * (1 - rt); al = rt; br = 44 * (1.5 - 0.5 * rt); }
    if (al > 0.01) { c.globalAlpha = al; const s = c.createRadialGradient(bx + 24, by + 28, 6, bx + 24, by + 28, 70); s.addColorStop(0, 'rgba(60,38,14,.65)'); s.addColorStop(1, 'rgba(60,38,14,0)'); c.fillStyle = s; c.fillRect(bx - 60, by - 60, 170, 170); const q = c.createRadialGradient(bx - 15, by - 17, 3, bx, by, br); q.addColorStop(0, '#fff'); q.addColorStop(0.25, '#dbe3ea'); q.addColorStop(0.7, '#7d8994'); q.addColorStop(1, '#2f3841'); c.fillStyle = q; c.beginPath(); c.arc(bx, by, br, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,220,160,.6)'; c.lineWidth = 4; c.beginPath(); c.arc(bx, by, br - 5, 0.3, 1.5); c.stroke(); c.globalAlpha = 1; }
    // garu bambu
    if (rk > 0.001 && rk < 0.999) { c.fillStyle = 'rgba(60,38,14,.35)'; c.fillRect(rx + 16, 30, 46, H - 40); for (let y = 36; y < H - 20; y += 38) { c.fillStyle = '#8d6330'; c.fillRect(rx - 34, y, 44, 12); c.fillStyle = '#e0b571'; c.fillRect(rx - 34, y, 44, 5); } const q = c.createLinearGradient(rx, 0, rx + 42, 0); q.addColorStop(0, '#f0cf92'); q.addColorStop(0.4, '#c99a55'); q.addColorStop(1, '#7d5526'); c.fillStyle = q; c.fillRect(rx, 16, 42, H - 32); c.save(); c.translate(rx + 40, 540); c.fillStyle = '#c99a55'; c.fillRect(0, -17, 1400, 34); c.fillStyle = '#f0cf92'; c.fillRect(0, -17, 1400, 9); c.restore(); }
    const v = c.createLinearGradient(0, 0, W, H); v.addColorStop(0, `rgba(255,246,220,${0.24 + 0.03 * wave(t, 1)})`); v.addColorStop(0.5, 'rgba(255,246,220,0)'); v.addColorStop(1, 'rgba(90,56,20,.28)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#e3cda3'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
