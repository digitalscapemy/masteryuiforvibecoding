import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek: ular memakan ekor sendiri; sisik emas dan biru mengalir tanpa henti dalam bulatan. */
const CX = 1130, CY = 540, R = 330;
type T = {x: number; y: number; a: number; w: number; h: number; k: number; n: number; m: number; z: number};
const TS = (() => { const r = mulberry32(5), o: T[] = []; // latar: gelang sepusat
  for (let q = 24; q < 1360; q += 21) { if (q > R - 84 && q < R + 84) continue; const n = Math.max(6, Math.round((TAU * q) / 21)); for (let i = 0; i < n; i++) { const a = ((i + (Math.round(q / 21) % 2) * 0.5) / n) * TAU, x = CX + Math.cos(a) * q, y = CY + Math.sin(a) * q; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; o.push({x, y, a: a + Math.PI / 2 + (r() - 0.5) * 0.12, w: ((TAU * q) / n) * 0.87, h: 18, k: 0, n: r(), m: q, z: a}); } } return o; })();
const BODY = (() => { const r = mulberry32(9), o: {a: number; q: number; j: number; n: number}[] = []; const N = 120; for (let j = -4; j <= 4; j++) for (let i = 0; i < N; i++) o.push({a: ((i + (Math.abs(j) % 2) * 0.5) / N) * TAU, q: j * 17.5, j, n: r()}); return o; })();
export const W483OuroborosDebt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    c.fillStyle = '#d9c9a6'; c.fillRect(0, 0, W, H); const tile = (x: number, y: number, a: number, w: number, h: number, col: string) => { const ca = Math.cos(a), sa = Math.sin(a), X = w / 2, Y = h / 2; c.fillStyle = col; c.beginPath(); c.moveTo(x - ca * X + sa * Y, y - sa * X - ca * Y); c.lineTo(x + ca * X + sa * Y, y + sa * X - ca * Y); c.lineTo(x + ca * X - sa * Y, y + sa * X + ca * Y); c.lineTo(x - ca * X - sa * Y, y - sa * X + ca * Y); c.fill(); };
    const rgb = (v: number[], k: number) => `rgb(${v.map((u) => Math.max(0, Math.min(255, u * k)) | 0).join(',')})`;
    for (const q of TS) { const inn = q.m < R, sh = 0.8 + 0.34 * q.n + 0.14 * Math.sin(q.z * 3 + q.m / 60 - TAU * t) + 0.35 * Math.max(0, Math.sin(TAU * (t + q.n))) ** 14; let col: number[]; if (inn) { const ray = Math.sin(q.z * 12 + TAU * 1 * t * 1) > 0 ? 1 : 0; col = q.m < 60 ? [240, 188, 74] : q.m < 88 ? [160, 54, 40] : ray ? [34, 78, 132] : [24, 52, 98]; } else { const b = Math.floor((q.m - R) / 21); col = b === 5 || b === 6 ? [212, 158, 60] : b === 8 ? [150, 48, 38] : (Math.floor(q.z / TAU * 48 + (b % 2)) + b) % 5 === 0 ? [44, 96, 150] : [22, 46, 88]; } tile(q.x, q.y, q.a, q.w, q.h, rgb(col, sh)); }
    // badan: kepala di sudut hp, ekor memasuki mulut
    const HP = -0.95, spin = TAU * t; c.fillStyle = '#17305c'; c.beginPath(); c.arc(CX, CY, R + 84, 0, TAU); c.arc(CX, CY, R - 84, 0, TAU, true); c.fill();
    for (const b of BODY) { const a = b.a, d = ((HP - a) % TAU + TAU) % TAU / TAU; // d=0 kepala, 1 = ekor
      const wd = d > 0.72 ? Math.max(0.2, 1 - ((d - 0.72) / 0.28) * 0.8) : 1, q = R + b.q * wd; const bg = Math.abs(b.q) > 71; if (d < 0.05 && false) continue; if (bg) { const x = CX + Math.cos(a) * (R + Math.sign(b.q) * 77), y = CY + Math.sin(a) * (R + Math.sign(b.q) * 77); tile(x, y, a + Math.PI / 2, 15.5, 11, rgb([22, 46, 88], 0.9 + 0.3 * b.n)); continue; }
      const f = a * 20 - spin * 1 * 2, dia = Math.sin(f) * 46 , inD = Math.abs(b.q) < Math.abs(dia) * 0.9, ed = Math.abs(b.j) === 4 || Math.abs(b.j) === 3; let col = inD ? (Math.sin(f) > 0 ? [240, 190, 72] : [190, 60, 42]) : ed ? [36, 116, 96] : [58, 156, 122]; if (Math.abs(b.j) === 4) col = [22, 84, 74]; const lt = 1.06 - 0.3 * (b.q / 84) * Math.sin(a + 0.8) * -1; tile(CX + Math.cos(a) * q, CY + Math.sin(a) * q, a + Math.PI / 2, 15.6, 15.6 * wd, rgb(col, lt * (0.86 + 0.26 * b.n) + 0.4 * Math.max(0, Math.sin(TAU * (t + b.n))) ** 16)); }
    // kepala
    const op = 0.24 + 0.09 * wave(t, 4), hx = CX + Math.cos(HP) * R, hy = CY + Math.sin(HP) * R, da = HP + Math.PI / 2; c.save(); c.translate(hx, hy); c.rotate(da);
    const S = 11.5; for (let pass = 0; pass < 2; pass++) for (let gy = -9; gy <= 9; gy++) for (let gx = -8; gx <= 18; gx++) { const up = gy < 0 ? -1 : 1, x0 = gx * S, y0 = gy * S; if (gy === 0 && gx > 4) continue; const e = ((x0 - 52) / 142) ** 2 + (y0 / 101) ** 2; if (e > 1) continue; const jaw = gx > 4 ? 1 : 0; if (pass !== (jaw ? 1 : 0)) continue; c.save(); if (jaw) { c.translate(34, 0); c.rotate(up * op); c.translate(-34, 0); } const n = (Math.sin(gx * 12.9 + gy * 78.2) * 43758.5) % 1, m = Math.abs(n); let col = [58, 156, 122]; if (e > 0.76) col = [18, 74, 66]; else if (Math.abs(gy) === 1 && jaw) col = gx > 8 && gx % 2 === 0 ? [255, 246, 226] : [186, 44, 40]; else if (gx < 1) col = [88, 190, 146]; const ey = Math.hypot(x0 - 22, Math.abs(y0) - 52); if (ey < 20) col = [255, 220, 104]; if (ey < 9) col = [20, 14, 16]; tile(x0, y0, (m - 0.5) * 0.16, S * 0.89, S * 0.89, rgb(col, 0.88 + 0.26 * m)); c.restore(); }
    c.restore();
    const v = c.createRadialGradient(CX, CY, 420, CX, CY, 1300); v.addColorStop(0, 'rgba(10,12,30,0)'); v.addColorStop(1, 'rgba(10,12,30,.62)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#d9c9a6'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
