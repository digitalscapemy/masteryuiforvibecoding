import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Selimut haba kecemasan: kerutan foil emas dan perak dikira piksel (medan voronoi berlipat + gelombang), kilauan mengalir. Abstrak penuh, tengah lebih tenang untuk teks. */
const CW = 560, CH = 315, SD = (() => { const r = mulberry32(31); return Array.from({length: 80}, () => ({x: r() * 1.9 - 0.06, y: r() * 1.12 - 0.06, a: r() * TAU, b: r(), s: 0.3 + r() * 0.7, p: r(), k: 1 + Math.floor(r() * 2)})); })();
export const D471FoilBlanket: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useMemo(() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }, []);
  /** dua muka terdekat setiap piksel (statik) → muka rata berkerut, normal berayun ikut masa */
  const near = useMemo(() => { const CS = SD.map((s) => [Math.cos(s.a), Math.sin(s.a)]); const A = new Uint8Array(CW * CH), B = new Uint8Array(CW * CH), E = new Float32Array(CW * CH); for (let j = 0, q = 0; j < CH; j++) for (let i = 0; i < CW; i++, q++) { const x = i / CH + 0.02 * Math.sin(j / 21), y = j / CH + 0.02 * Math.sin(i / 27); let d1 = 9, d2 = 9, a = 0, b = 0; for (let k = 0; k < SD.length; k++) { const s = SD[k], dx = x - s.x, dy = y - s.y, c = CS[k][0], n = CS[k][1], u = (dx * c + dy * n) * (0.55 + s.s * 0.5), v = (-dx * n + dy * c) * (1.5 - s.s * 0.4), d = Math.hypot(u, v); if (d < d1) { d2 = d1; b = a; d1 = d; a = k; } else if (d < d2) { d2 = d; b = k; } } A[q] = a; B[q] = b; E[q] = d2 - d1; } return {A, B, E}; }, []);
  useLayoutEffect(() => {
    const o = off.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(CW, CH), d = im.data, nx = SD.map((s) => Math.cos(s.a * 2.3) * 0.5 + 0.13 * Math.sin(TAU * (t * s.k + s.p))), ny = SD.map((s) => Math.sin(s.a * 1.7) * 0.5 + 0.13 * Math.cos(TAU * (t * s.k + s.p))), lx = 0.34 * Math.cos(TAU * t), ly = 0.3 * Math.sin(TAU * t);
    for (let j = 0, q = 0, p = 0; j < CH; j++) for (let i = 0; i < CW; i++, q++, p += 4) {
      const u = i / CW, v = j / CH, a = near.A[q], b = near.B[q], e = near.E[q], w = Math.min(0.5, 0.5 * Math.exp(-e * 11)), cm = Math.exp(-(((u - 0.5) / 0.3) ** 2) - ((v - 0.5) / 0.3) ** 2) * 0.55;
      const fo = 0.22 * Math.sin(TAU * (u * 2.2 + v * 0.7 - t) + 2 * Math.sin(v * 5)), fg = 0.18 * Math.sin(TAU * (u * 0.8 - v * 1.9 + t) + 1.4 * Math.sin(u * 7)), mc = 0.05 * Math.sin(u * 46 + 2.4 * Math.sin(v * 21)) + 0.04 * Math.sin(v * 38 - 2 * Math.sin(u * 27));
      const X = (nx[a] * (1 - w) + nx[b] * w) * (1 - cm) + fo + mc, Y = (ny[a] * (1 - w) + ny[b] * w) * (1 - cm) + fg + mc, r = X * 1.5 + lx, s = Y * 1.5 + ly;
      // persekitaran pantulan: jalur terang & gelap
      let m = 0.5 + 0.5 * Math.sin(r * 5.2 + 1.1) * Math.cos(s * 4.4 - 0.6); m = m * m * (3 - 2 * m); const sp = Math.max(0, 1 - Math.hypot(r - 0.25, s + 0.3) * 1.9) ** 3, cr = Math.exp(-e * 70) * 0.42, sv = Math.min(1, Math.max(0, (Math.sin(TAU * (u * 0.55 + v * 0.35) + X * 1.6 + 2.2) - 0.35) * 2.4));
      const L = Math.min(1, 0.1 + m * 0.74 + sp * 0.9), g0 = [60 + L * 196, 28 + L * 176, 4 + L * L * 118], g1 = [58 + L * 192, 66 + L * 186, 80 + L * 176], z = 1 + cr * (m > 0.5 ? 0.6 : -0.7), h = sp * 80;
      d[p] = (g0[0] + (g1[0] - g0[0]) * sv) * z + h; d[p + 1] = (g0[1] + (g1[1] - g0[1]) * sv) * z + h; d[p + 2] = (g0[2] + (g1[2] - g0[2]) * sv) * z + h * 0.8; d[p + 3] = 255;
    }
    o.putImageData(im, 0, 0); const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(off, 0, 0, W, H);
    // garis lipatan tajam + kilau bintang
    const rr = mulberry32(5); g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const s = SD[i % SD.length], x = s.x * H, y = s.y * H, l = 60 + rr() * 170, a = s.a + rr() * 0.6, k = 0.5 + 0.5 * Math.sin(TAU * (t * s.k + rr())); g.strokeStyle = `rgba(255,250,225,${0.1 + 0.42 * k})`; g.lineWidth = 1 + rr() * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 9, y + Math.sin(a) * l * 0.5 - 9, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (let i = 0; i < 26; i++) { const x = rr() * W, y = rr() * H, k = Math.max(0, Math.sin(TAU * (t * (1 + (i % 2)) + rr()))) ** 8, r = (20 + rr() * 44) * k; if (r < 2) continue; g.fillStyle = `rgba(255,255,245,${k})`; g.beginPath(); for (let q = 0; q < 8; q++) { const a = (q * Math.PI) / 4, R = q % 2 ? r * 0.1 : r; g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.closePath(); g.fill(); }
  }, [t, off, near]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
