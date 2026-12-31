import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kanvas 3D: puluhan kad mengalir pada jalur bersimpul tanpa hujung, disusun ikut kedalaman. */
const N = 34, r = mulberry32(2), P0 = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, s: 0.6 + r() * 2.4, p: r()}));
type V = [number, number, number];
const lerp = (a: number[], b: number[], u: number) => a.map((v, i) => v + (b[i] - v) * u);
const CS = [[255, 61, 148], [146, 76, 255], [52, 130, 255], [40, 224, 226]];
const col = (u: number) => { const k = ((u % 1) + 1) % 1 * 4, i = Math.floor(k); return lerp(CS[i % 4], CS[(i + 1) % 4], k - i); };

export const W147CardMobius: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(960, 520, 60, 960, 540, 1150); bg.addColorStop(0, '#2b1660'); bg.addColorStop(0.45, '#140b38'); bg.addColorStop(1, '#060314'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    P0.forEach((p) => { g.fillStyle = `rgba(200,190,255,${0.18 + 0.3 * Math.max(0, wave(t, 2, p.p))})`; g.beginPath(); g.arc(p.x, p.y, p.s, 0, TAU); g.fill(); });
    const tx = 0.86 + wave(t, 1) * 0.07, tz = -0.2 + wave(t, 1, 0.25) * 0.06, cx = Math.cos(tx), sx = Math.sin(tx), cz = Math.cos(tz), sz = Math.sin(tz);
    const proj = (p: V) => { const y1 = p[1] * cx - p[2] * sx, z1 = p[1] * sx + p[2] * cx, x2 = p[0] * cz - y1 * sz, y2 = p[0] * sz + y1 * cz, k = 1750 / (1750 + z1); return [960 + x2 * k, 540 + y2 * k, z1]; };
    // titik pada jalur: a = sudut sepanjang, w = lebar; kad melengkung ikut permukaan
    const M = (a: number, w: number, lift = 0): V => { const h = a, R = 480, q = R + w * Math.cos(h), n = lift; return [Math.cos(a) * (q - n * Math.sin(h)) * 1.3, Math.sin(a) * (q - n * Math.sin(h)), w * Math.sin(h) + n * Math.cos(h)]; };
    const L = 0.158, HW = 150, cards = Array.from({length: N}, (_, i) => { const a = (((i / N) + t * (4 / N)) % 1) * TAU; const c = proj(M(a, 0)); return {i, a, z: c[2]}; }).sort((m, n) => n.z - m.z);
    const quad = (a0: number, a1: number, w0: number, w1: number, l = 0) => { const n = 5, A: number[][] = []; for (let k = 0; k <= n; k++) A.push(proj(M(a0 + ((a1 - a0) * k) / n, w0, l))); for (let k = n; k >= 0; k--) A.push(proj(M(a0 + ((a1 - a0) * k) / n, w1, l))); g.beginPath(); A.forEach((p, k) => (k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
    cards.forEach(({a, z}) => {
      const a0 = a - L / 2, a1 = a + L / 2, e = 1e-3, p = M(a, 0), pa = M(a + e, 0), pw = M(a, 1); // normal + cahaya
      const u = [pa[0] - p[0], pa[1] - p[1], pa[2] - p[2]], v = [pw[0] - p[0], pw[1] - p[1], pw[2] - p[2]], nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...nn), ny = (nn[1] / l) * cx - (nn[2] / l) * sx, nz = (nn[1] / l) * sx + (nn[2] / l) * cx, face = nz > 0 ? -1 : 1;
      const li = 0.72 + 0.5 * Math.abs(nz) ** 0.8 + 0.12 * -ny * face, fog = Math.max(0.5, 1.12 - (z + 600) / 2300), c = col(a / TAU + t * 0).map((q) => Math.min(255, q * li * fog)), rgb = (k: number, o = 1) => `rgba(${c.map((q) => Math.min(255, q * k) | 0).join(',')},${o})`;
      g.lineJoin = 'round'; quad(a0, a1, -HW, HW); const s0 = proj(M(a, -HW)), s1 = proj(M(a, HW)), gr = g.createLinearGradient(s0[0], s0[1], s1[0] + 0.01, s1[1]); gr.addColorStop(0, rgb(1.25)); gr.addColorStop(1, rgb(0.62)); g.fillStyle = gr; g.fill(); g.strokeStyle = rgb(1.7, 0.95); g.lineWidth = 2.6; g.stroke();
      if (Math.abs(nz) > 0.08) {
        if (face > 0) { quad(a - L * 0.36, a - L * 0.08, HW * 0.34, HW * 0.66); g.fillStyle = `rgba(255,226,140,${0.95 * fog})`; g.fill(); for (let k = 0; k < 4; k++) { quad(a - L * 0.02, a + L * 0.06, -HW * 0.76 + k * HW * 0.4, -HW * 0.76 + k * HW * 0.4 + HW * 0.27); g.fillStyle = `rgba(255,255,255,${0.85 * fog})`; g.fill(); } quad(a + L * 0.24, a + L * 0.31, -HW * 0.76, -HW * 0.1); g.fillStyle = `rgba(255,255,255,${0.5 * fog})`; g.fill(); }
        else { quad(a - L * 0.34, a - L * 0.1, -HW, HW); g.fillStyle = `rgba(10,5,30,${0.75})`; g.fill(); quad(a + L * 0.06, a + L * 0.24, -HW * 0.7, HW * 0.3); g.fillStyle = `rgba(255,255,255,${0.65 * fog})`; g.fill(); }
      }
      const gl = Math.exp(-(((((a / TAU - t * 1 + 2) % 1) - 0.5) / 0.045) ** 2)); if (gl > 0.03) { quad(a0, a1, -HW, HW); g.fillStyle = `rgba(255,255,255,${0.42 * gl})`; g.fill(); }
    });
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
