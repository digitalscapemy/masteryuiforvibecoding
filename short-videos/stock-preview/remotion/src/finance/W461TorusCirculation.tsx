import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Canvas 3D: torus aliran modal; ribuan titik beredar, satu sektor krisis merah mengelilingi gelung. */
const R = 330, r0 = 135, CX = 1190, CY = 540;
const PT = (() => { const r = mulberry32(5), o: {a: number; b: number; w: number; s: number; k: number}[] = []; for (let i = 0; i < 3600; i++) o.push({a: r() * TAU, b: r() * TAU, w: 0.94 + r() * 0.12, s: r(), k: i % 3 === 0 ? 2 : 1}); return o; })();
export const W461TorusCirculation: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createRadialGradient(CX, CY, 60, CX, CY, 1200); g.addColorStop(0, '#5a2a9c'); g.addColorStop(0.45, '#2c1260'); g.addColorStop(1, '#0c0424'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const tx = -0.95 + 0.16 * wave(t, 1), tz = 0.42 + 0.1 * wave(t, 1, 0.25), cx = Math.cos(tx), sx = Math.sin(tx), cz = Math.cos(tz), sz = Math.sin(tz);
    const pj = (a: number, b: number, w: number) => { const q = R + Math.cos(b) * r0 * w, x = Math.cos(a) * q, y = Math.sin(a) * q, z = Math.sin(b) * r0 * w, y1 = y * cx - z * sx, z1 = y * sx + z * cx, x2 = x * cz - y1 * sz, y2 = x * sz + y1 * cz, k = 1100 / (1100 - z1); return [CX + x2 * k, CY + y2 * k, z1, k]; };
    const hot = TAU * t; const heat = (a: number) => { let d = ((a - hot) % TAU + TAU) % TAU; if (d > Math.PI) d -= TAU; return Math.exp(-((d / 0.62) ** 2)); };
    // garis meridian nipis
    c.lineWidth = 1.6; for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU + (TAU / 48) * t; for (let j = 0; j < 30; j++) { const p = pj(a, (j / 30) * TAU, 1), q = pj(a, ((j + 1) / 30) * TAU, 1), f = 0.5 + p[2] / 900, h = heat(a); c.strokeStyle = `rgba(${170 + 85 * h},${150 - 60 * h},${255 - 170 * h},${Math.max(0.03, 0.2 * f)})`; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } }
    const L: number[][] = []; for (const p of PT) { const a0 = p.a + TAU * p.k * t, h = heat(a0), jam = h * 0.1 * Math.sin(p.s * 40 + TAU * 6 * t), b = p.b + TAU * t * (p.s > 0.5 ? 1 : -1) * 1, w = p.w * (1 + h * 0.34 * Math.sin(p.s * 90 + TAU * 3 * t) + jam); const q = pj(a0, b, w); L.push([q[0], q[1], q[2], q[3], h, p.s]); }
    L.sort((m, n) => m[2] - n[2]);
    for (const [x, y, z, k, h, s] of L) { const f = Math.min(1, Math.max(0.1, 0.5 + z / 760)), sz2 = (1.6 + 3 * s) * k * (0.6 + 0.6 * f) * (1 + 0.5 * h); const cr = 196 + 59 * h - 40 * s * (1 - h), cg = 255 - 175 * h, cb = 90 - 20 * h + 60 * s * (1 - h); if (s > 0.86) { c.fillStyle = `rgba(${cr},${cg},${cb},${0.14 * f})`; c.beginPath(); c.arc(x, y, sz2 * 3.4, 0, TAU); c.fill(); } c.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${f})`; c.beginPath(); c.arc(x, y, sz2, 0, TAU); c.fill(); }
    const hp = pj(hot, 0, 1), hg = c.createRadialGradient(hp[0], hp[1], 0, hp[0], hp[1], 260); hg.addColorStop(0, `rgba(255,70,60,${0.22 + 0.06 * wave(t, 8)})`); hg.addColorStop(1, 'rgba(255,70,60,0)'); c.fillStyle = hg; c.fillRect(hp[0] - 260, hp[1] - 260, 520, 520);
  }, [t]);
  return <AbsoluteFill style={{background: '#0c0424'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
