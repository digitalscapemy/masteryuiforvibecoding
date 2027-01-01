import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
/** Kira gambar piksel demi piksel pada resolusi kecil, kemudian besarkan licin. */
const px = (g: CanvasRenderingContext2D, w: number, h: number, f: (x: number, y: number) => number[], X = 0, Y = 0, WW = W, HH = H) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently: true})!, m = k.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i += 4) { const v = f((u + 0.5) / w, (j + 0.5) / h); m.data[i] = v[0]; m.data[i + 1] = v[1]; m.data[i + 2] = v[2]; m.data[i + 3] = v.length > 3 ? v[3] : 255; }
  k.putImageData(m, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, X, Y, WW, HH);
};
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0255EinkornAncient: React.FC = () => {
  const t = useT();
  const bg = useMemo(() => mulberry32(3)(), []);
  const draw = (g: CanvasRenderingContext2D) => {
    const fx = 0.33 + 0.02 * wave(t, 3) + 0.012 * wave(t, 7, 0.3), fy = 0.62 + 0.02 * wave(t, 4, 0.2), fl = 0.95 + 0.06 * wave(t, 5) + 0.05 * wave(t, 11, 0.4);
    px(g, 640, 360, (u, v) => { const n = ns(u * 9 + bg, v * 6) * 0.5 + ns(u * 24, v * 15) * 0.28 + ns(u * 70, v * 44) * 0.14 + ns(u * 190, v * 110) * 0.08, e = ns(u * 9 + bg + 0.02, v * 6 + 0.03) * 0.5 + ns(u * 24 + 0.05, v * 15 + 0.06) * 0.28 + ns(u * 70 + 0.12, v * 44 + 0.12) * 0.14, sh = 1 + (e - n + 0.04) * 4.2, d = Math.hypot((u - fx) * 1.5, v - fy), l = Math.max(0.1, 1.25 * fl - d * 1.35) * sh; return [lerp(150, 226, n) * l, lerp(104, 172, n) * l * 0.95, lerp(66, 118, n) * l * 0.86]; });
    g.lineCap = 'round'; g.lineJoin = 'round'; const st = (p: number[][], c: string, w: number, sd: number) => { const r = mulberry32(sd); for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 7)); for (let q = 0; q < n; q++) { if (r() < 0.1) continue; const x = lerp(a[0], b[0], q / n), y = lerp(a[1], b[1], q / n); g.fillStyle = c; g.globalAlpha = 0.34 + r() * 0.3; g.beginPath(); g.arc(x + (r() - 0.5) * w * 0.4, y + (r() - 0.5) * w * 0.4, w * (0.35 + r() * 0.3), 0, TAU); g.fill(); } } g.globalAlpha = 1; };
    R(6).forEach((i) => { const x = 210 + i * 128, H0 = 400 + (i * 37) % 90, s = wave(t, 1, i * 0.12) * 34, P = R(9).map((q) => { const u = q / 8; return [x + s * u * u, 960 - u * H0]; }); st(P, '#5b2413', 12, i + 2); const [X, Y] = P[8]; R(9).forEach((q) => { const y = Y + 8 - q * 19, xx = X + s * 0.02 * q; for (const m of [-1, 1]) { st([[xx, y], [xx + m * 20, y - 16], [xx + m * 15, y - 36]], '#8e3315', 15, i * 40 + q * 3 + m); if (q % 2 === 0) st([[xx + m * 16, y - 36], [xx + m * (34 + q * 1.5) + s * 0.3, y - 130]], '#3a1a10', 4.5, i * 90 + q + m); } }); st([[x + s * 0.3, 760], [x + 46 + s * 0.3, 700], [x + 70 + s * 0.4, 730]], '#5b2413', 9, i + 60); });
    const wk = wave(t, 2), ax = 420 + wave(t, 1) * 46, ay = 190; const au = [[ax - 190, ay + 40], [ax - 130, ay - 20], [ax - 40, ay - 46], [ax + 60, ay - 10], [ax + 170, ay], [ax + 212, ay + 50], [ax + 190, ay + 110], [ax + 40, ay + 128], [ax - 90, ay + 116], [ax - 150, ay + 96], [ax - 230, ay + 108], [ax - 250, ay + 76], [ax - 190, ay + 40]]; g.fillStyle = 'rgba(146,58,24,.5)'; g.beginPath(); au.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill(); st(au, '#2f160e', 13, 300); st([[ax - 206, ay + 30], [ax - 250, ay - 10], [ax - 240, ay - 56]], '#2f160e', 9, 301); st([[ax - 186, ay + 26], [ax - 200, ay - 30], [ax - 172, ay - 70]], '#2f160e', 9, 302); st([[ax + 210, ay + 50], [ax + 240, ay + 90 + wk * 8], [ax + 236, ay + 140]], '#2f160e', 7, 303);
    [[-110, 1], [-60, -1], [110, 1], [168, -1]].forEach(([dx, m], i) => st([[ax + dx, ay + 112], [ax + dx + m * wk * 22, ay + 170], [ax + dx + m * wk * 34 - 4, ay + 220]], '#2f160e', 11, 310 + i));
    const sx = 1120, sy = 640, sa = -0.2 + 0.24 * wave(t, 2, 0.1); const ro = (a: number, b: number) => [sx + a * Math.cos(sa) - b * Math.sin(sa), sy + a * Math.sin(sa) + b * Math.cos(sa)]; st(R(12).map((i) => { const a = -2.6 + i * 0.24; return ro(Math.cos(a) * 130, Math.sin(a) * 130); }), '#2f160e', 17, 330); R(8).forEach((i) => { const a = -2.5 + i * 0.3; st([ro(Math.cos(a) * 112, Math.sin(a) * 112), ro(Math.cos(a + 0.1) * 92, Math.sin(a + 0.1) * 92), ro(Math.cos(a + 0.2) * 112, Math.sin(a + 0.2) * 112)], '#e9d3a6', 9, 340 + i); }); st([ro(-112, -66), ro(-140, 40), ro(-150, 130)], '#5b2413', 22, 360);
    R(14).forEach((i) => st([[1010 + i * 20, 905 + (i % 2) * 20], [1011 + i * 20, 907 + (i % 2) * 20]], '#8e3315', 20, 380 + i));
  };
  return <Cv draw={draw} />;
};
