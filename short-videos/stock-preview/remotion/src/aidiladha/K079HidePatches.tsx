import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Abstrak kulit lembu: tompok hitam dan coklat mengalir, bercantum dan berpisah (metaball), arah bulu ikut kontur. */
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
const GW = 320, GH = 180;
type B = {x: number; y: number; r: number; ax: number; ay: number; kx: number; ky: number; p: number; c: number};
const BL: B[] = (() => { const r = mulberry32(23); return Array.from({length: 30}, (_, i) => ({x: ((i % 6) + 0.5 + (r() - 0.5) * 0.8) * (W / 6), y: (Math.floor(i / 6) + 0.5 + (r() - 0.5) * 0.8) * (H / 5), r: 80 + r() * 105, ax: 60 + r() * 90, ay: 40 + r() * 80, kx: r() > 0.5 ? 1 : -1, ky: r() > 0.7 ? 2 : 1, p: r(), c: r() > 0.3 ? 0 : 1})); })();
const HR = (() => { const r = mulberry32(44); return Array.from({length: 9000}, () => ({x: r() * W, y: r() * H, l: 13 + r() * 18, a: (r() - 0.5) * 0.5, b: r(), w: 1.1 + r() * 1.5})); })();
export const K079HidePatches: React.FC = () => {
  const t = useT(), off = React.useRef<HTMLCanvasElement | null>(null);
  const draw = (c: CanvasRenderingContext2D) => {
    const S = W / GW, b = BL.map((q) => ({x: q.x + Math.cos(TAU * (t * q.kx + q.p)) * q.ax, y: q.y + Math.sin(TAU * (t * q.ky + q.p)) * q.ay, r: q.r * (1 + 0.16 * Math.sin(TAU * (t + q.p * 3))), c: q.c}));
    const f = new Float32Array((GW + 1) * (GH + 1)), g = new Float32Array((GW + 1) * (GH + 1));
    for (let j = 0; j <= GH; j++) for (let i = 0; i <= GW; i++) { const x = i * S, y = j * S, wx = x + 26 * Math.sin(y / 74 + 1) + 12 * Math.sin(y / 29 + x / 60), wy = y + 24 * Math.sin(x / 81) + 11 * Math.sin(x / 31 + y / 50); let v = 0, m = 0; for (const q of b) { const d = (wx - q.x) ** 2 + (wy - q.y) ** 2, e = (q.r * q.r) / (d + 700); const z = e * e; v += z; if (q.c) m += z; } f[j * (GW + 1) + i] = v; g[j * (GW + 1) + i] = m / (v + 1e-6); }
    const at = (F: Float32Array, x: number, y: number) => { const X = Math.min(GW - 0.001, Math.max(0, x / S)), Y = Math.min(GH - 0.001, Math.max(0, y / S)), i = X | 0, j = Y | 0, u = X - i, v = Y - j, k = j * (GW + 1) + i; return (F[k] * (1 - u) + F[k + 1] * u) * (1 - v) + (F[k + GW + 1] * (1 - u) + F[k + GW + 2] * u) * v; };
    // asas halus (640x360) kemudian helaian bulu
    if (!off.current) { off.current = document.createElement('canvas'); off.current.width = W / 2; off.current.height = H / 2; } const o = off.current.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(W / 2, H / 2), px = im.data; const T0 = 0.92;
    for (let y = 0; y < H / 2; y++) for (let x = 0; x < W / 2; x++) { const v = at(f, x * 2, y * 2), m = at(g, x * 2, y * 2), e = Math.max(0, Math.min(1, (v - T0) / 0.09)), dk = Math.max(0, Math.min(1, (m - 0.42) / 0.16)), i = (y * (W / 2) + x) * 4, sh = 1 - 0.05 * Math.sin(x / 90 + y / 60); const C = [38 + dk * 108, 30 + dk * 48, 29 + dk * 13]; px[i] = (248 * (1 - e) + C[0] * e) * sh; px[i + 1] = (240 * (1 - e) + C[1] * e) * sh; px[i + 2] = (226 * (1 - e) + C[2] * e) * sh; px[i + 3] = 255; }
    o.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(off.current, 0, 0, W, H); c.lineCap = 'round';
    for (const h of HR) { const v = at(f, h.x, h.y), m = at(g, h.x, h.y), a = 0.5 + 0.55 * Math.sin(h.x / 420 + 0.6) + 0.4 * Math.cos(h.y / 330) + h.a + 0.06 * Math.sin(TAU * (t * 2 - h.x / 900)), inP = v > T0 - 0.02, gl = Math.max(0, Math.sin(TAU * (t - (h.x + h.y * 0.6) / 2600))) ** 8; const col = inP ? (m > 0.5 ? `hsla(${22 + h.b * 6},${50 + h.b * 14}%,${24 + h.b * 20 + gl * 18}%,.6)` : `hsla(${20 + h.b * 10},${12 + h.b * 8}%,${8 + h.b * 15 + gl * 20}%,.62)`) : `hsla(${34 + h.b * 8},${36}%,${78 + h.b * 20}%,.72)`; c.strokeStyle = col; c.lineWidth = h.w; c.beginPath(); c.moveTo(h.x, h.y); c.quadraticCurveTo(h.x + Math.cos(a - 0.2) * h.l * 0.5, h.y + Math.sin(a - 0.2) * h.l * 0.5, h.x + Math.cos(a) * h.l, h.y + Math.sin(a) * h.l); c.stroke(); }
    const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,250,236,.2)'); gr.addColorStop(0.5, 'rgba(255,250,236,0)'); gr.addColorStop(1, 'rgba(50,28,14,.28)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
