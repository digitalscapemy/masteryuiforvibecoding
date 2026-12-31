import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek jubin kaca: buah koko belah dengan biji susu, daun dan latar turquoise; gelombang kilau melintas. Ruang teks kanan. */
type T = {x: number; y: number; a: number; w: number; h: number; c: number[]; p: number; g: number; tl: number; ta: number};
const CX = 640, CY = 540;
const TILES: T[] = (() => {
  const r = mulberry32(12), o: T[] = [], occ = new Map<string, T[]>(), key = (x: number, y: number) => `${Math.floor(x / 40)},${Math.floor(y / 40)}`;
  const hit = (x: number, y: number, d: number) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of occ.get(key(x + i * 40, y + j * 40)) ?? []) if (Math.hypot(q.x - x, q.y - y) < (d + Math.min(q.w, q.h)) * 0.5) return true; return false; };
  const put = (x: number, y: number, a: number, w: number, h: number, c: number[], g = 0) => { if (x < -20 || x > W + 20 || y < -20 || y > H + 20 || hit(x, y, Math.min(w, h) * 0.93)) return; const j = 1 + (r() - 0.5) * 0.22, q = {x, y, a: a + (r() - 0.5) * 0.12, w: w * (0.94 + r() * 0.08), h: h * (0.94 + r() * 0.08), c: c.map((v) => Math.max(0, Math.min(255, v * j + (r() - 0.5) * 12))), p: r(), g, tl: r(), ta: r() * TAU}; o.push(q); const k = key(x, y); if (!occ.has(k)) occ.set(k, []); occ.get(k)!.push(q); };
  const tilt = -0.42, ro = (x: number, y: number, ox = CX, oy = CY, t = tilt): [number, number] => [ox + x * Math.cos(t) - y * Math.sin(t), oy + x * Math.sin(t) + y * Math.cos(t)];
  const pod = (th: number, k: number): [number, number] => { const s = Math.sin(th), c = Math.cos(th), pinch = s < -0.75 ? 1 - (-s - 0.75) * 0.9 : 1; return [c * 232 * k * pinch * (s < 0 ? 0.94 : 1), s * 420 * (k > 0.6 ? k : k * 0.98)]; };
  const loop = (f: (th: number) => [number, number], c: (th: number) => number[], s: number, g = 0, t = tilt, ox = CX, oy = CY) => { let th = 0, pr = f(0); while (th < TAU - 0.001) { const q = f(th), d = Math.hypot(f(th + 0.01)[0] - q[0], f(th + 0.01)[1] - q[1]) / 0.01, [x, y] = ro(q[0], q[1], ox, oy, t), e = f(th + 0.02), [x2, y2] = ro(e[0], e[1], ox, oy, t); put(x, y, Math.atan2(y2 - y, x2 - x), s, s * 0.9, c(th), g); th += (s * 1.06) / d; pr = q; } return pr; };
  // biji dahulu: dua lajur ulas susu + tengah
  const beans: [number, number, number][] = []; for (let i = 0; i < 6; i++) { const y = -230 + i * 88; beans.push([-62, y, 0.35], [62, y + 24, -0.35]); } 
  for (const [bx, by, ba] of beans) { const sc = 1 - Math.abs(by) / 1150; for (const [k, s] of [[1, 15], [0.68, 15], [0.36, 14], [0.05, 12]]) loop((th) => { const x = Math.cos(th) * 57 * k * sc, y = Math.sin(th) * 39 * k * sc; return [bx + x * Math.cos(ba) - y * Math.sin(ba), by + x * Math.sin(ba) + y * Math.cos(ba)]; }, (th) => (k === 1 ? (Math.sin(th) > 0.2 ? [206, 176, 150] : [246, 232, 206]) : k > 0.5 ? [255, 248, 230] : [240, 220, 190]), s, 0.6); }
  const RI = [[1, [150, 66, 26]], [0.955, [214, 104, 30]], [0.91, [240, 152, 42]], [0.865, [250, 196, 74]], [0.82, [252, 222, 134]]] as [number, number[]][];
  for (const [k, c] of RI) loop((th) => pod(th, k), (th) => { const n = Math.sin(th * 9) > 0.35 && k > 0.9; return n ? [120, 44, 20] : Math.cos(th) > 0.2 ? c.map((v) => v * 0.84) : c; }, 20, k > 0.9 ? 0.3 : 0.5);
  for (let k = 0.78; k > 0.02; k -= 0.045) loop((th) => pod(th, k), () => [104, 40, 34], 16);
  // tangkai
  for (let i = 0; i < 8; i++) for (const q of [-11, 11]) { const [x, y] = ro(q + i * i * 0.9, -438 - i * 20); put(x, y, tilt - 1.4, 20, 19, [110, 72, 40]); }
  // daun
  const leaf = (ox: number, oy: number, a: number, L: number, B: number, c1: number[], c2: number[]) => { for (let u = 0.02; u < 1; u += 20 / L) { const [x, y] = [ox + Math.cos(a) * u * L, oy + Math.sin(a) * u * L]; put(x, y, a, 19, 12, [226, 226, 130], 0.6); } for (const s of [-1, 1]) for (let v = 1; v < 9; v++) for (let u = 0.01; u < 1; u += 19 / L) { const h = B * Math.sin(Math.PI * u ** 0.8), d = v * 18; if (d > h) continue; const x = ox + Math.cos(a) * u * L - Math.sin(a) * s * d, y = oy + Math.sin(a) * u * L + Math.cos(a) * s * d; put(x, y, a + s * 0.5, 18, 17, d > h - 18 ? c2.map((v2) => v2 * 0.7) : (v + Math.floor(u * L / 38)) % 3 === 0 ? c1.map((q) => q * 1.2) : s > 0 ? c1 : c2, 0.25); } };
  leaf(470, 120, -2.75, 380, 88, [54, 140, 74], [30, 104, 72]); leaf(500, 90, -0.12, 430, 92, [96, 168, 62], [44, 124, 70]); leaf(860, 880, 0.5, 340, 78, [54, 140, 74], [30, 104, 72]); leaf(340, 900, 2.6, 330, 76, [96, 168, 62], [44, 124, 70]);
  // latar: gelang sepusat mengalir
  for (let d = 18; d < 1500; d += 23.5) { const n = Math.ceil((TAU * d) / 24); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + (Math.round(d / 23.5) % 2) * 0.5 * (TAU / n), x = CX + Math.cos(a) * d, y = CY + Math.sin(a) * d * 1.02; if (x > W + 14 || y < -14 || y > H + 14 || x < -14) continue; const b = Math.round(d / 23.5), far = Math.min(1, Math.max(0, (x - 1050) / 500)), band = b % 9 === 0 ? [240, 206, 110] : b % 9 < 5 ? [44, 160, 170] : [26, 122, 146], pale = [[196, 230, 222], [212, 238, 230], [184, 222, 218]][b % 3]; put(x, y, a + Math.PI / 2, 21, 20, band.map((v, k) => v + (pale[k] - v) * far * (b % 9 === 0 ? 0.6 : 1)), b % 9 === 0 ? 0.8 : 0.12); } }
  return o;
})();

export const F138CacaoMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#3a2f2a'; g.fillRect(0, 0, W, H);
    for (const q of TILES) {
      const ph = (q.x * 0.8 + q.y * 0.6) / 1700, w1 = Math.max(0, Math.cos(TAU * (t - ph))) ** 14, tw = Math.max(0, Math.cos(TAU * (2 * t - q.tl) + Math.cos(q.ta))) ** 18, b = 0.88 + 0.1 * Math.sin(TAU * (t - ph * 1.6) + q.p) + w1 * (0.28 + q.tl * 0.3) + tw * q.g * 0.5, ad = w1 * (22 + q.g * 60) + tw * q.g * 60;
      const c = (k: number, e = 0) => `rgb(${q.c.map((v) => Math.min(255, v * b * k + ad + e) | 0).join(',')})`;
      g.save(); g.translate(q.x, q.y); g.rotate(q.a); const x = -q.w / 2, y = -q.h / 2;
      g.fillStyle = 'rgba(16,10,8,.6)'; g.fillRect(x + 1.4, y + 2, q.w, q.h); g.fillStyle = c(0.78); g.fillRect(x, y, q.w, q.h); g.fillStyle = c(1); g.fillRect(x + 1.2, y + 1.2, q.w - 3.4, q.h - 3.4); g.fillStyle = c(1.12, 14); g.fillRect(x + 1.2, y + 1.2, q.w - 3.4, 2.2); g.fillRect(x + 1.2, y + 1.2, 2.2, q.h - 3.4);
      if (w1 * q.tl > 0.42 || tw * q.g > 0.45) { g.fillStyle = `rgba(255,255,250,${Math.min(0.85, w1 * q.tl + tw * q.g * 0.7)})`; g.beginPath(); g.moveTo(x + 3, y + 3); g.lineTo(x + q.w * 0.62, y + 3); g.lineTo(x + 3, y + q.h * 0.62); g.fill(); }
      g.restore();
    }
    const v = g.createRadialGradient(900, 500, 500, 960, 540, 1250); v.addColorStop(0, 'rgba(20,10,6,0)'); v.addColorStop(1, 'rgba(20,10,6,.42)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#3a2f2a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
