// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const rgr = (c: CanvasRenderingContext2D, x: number, y: number, r0: number, r1: number, s: any[][], X = x, Y = y) => { const g = c.createRadialGradient(X, Y, r0, x, y, r1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const F = 620, R = 100, CL = 200;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#f9df8c'; c.fillRect(0, 0, W, H);
  const cam = t * 2 * CL, sw = 14 * Math.sin(TAU * t), pr = (x, y, z) => { const k = F / Math.max(6, z); return [960 + (x - sw) * k, 540 + (y - 10 * Math.cos(TAU * t)) * k]; };
  const wall = (w, u, v, d) => w === 0 ? [-R - d, u, v] : w === 1 ? [R + d, u, v] : w === 2 ? [u, -R - d, v] : [u, R + d, v];
  const fogc = (b, k, l) => { const A = [[38, 74, 66], [64, 112, 96], [28, 58, 54], [84, 134, 108]][b], f = 1 - Math.exp(-k / 900); return `rgb(${A.map((v, i) => Math.round(lp(v * l, [249, 223, 140][i], f))).join(',')})`; };
  for (let n = 11; n >= -1; n--) {
    const z0 = n * CL - (cam % CL), m = n + Math.floor(cam / CL);
    for (let w = 0; w < 4; w++) {
      const sub = [];
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (!(a === 1 && b === 1)) sub.push([a, b]);
      const quad = (u0, u1, v0, v1, d, f) => { if (v1 <= 7) return; v0 = Math.max(7, v0); const P = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => pr(...wall(w, u, v, d))); pth(c, P); c.fillStyle = f; c.fill(); };
      const g = 200 / 3, hz = z0 + g, zz = z0 + CL;
      // sisi dalam lubang besar
      const e = (u0, v0, u1, v1, f) => { if (Math.max(v0, v1) <= 7) return; v0 = Math.max(7, v0); v1 = Math.max(7, v1); pth(c, [pr(...wall(w, u0, v0, 0)), pr(...wall(w, u1, v1, 0)), pr(...wall(w, u1, v1, 34)), pr(...wall(w, u0, v0, 34))]); c.fillStyle = f; c.fill(); };
      e(-R + g, hz + g, -R + 2 * g, hz + g, fogc(3, hz + g, 1.25)); e(-R + g, hz, -R + g, hz + g, fogc(w, hz, 0.75)); e(-R + 2 * g, hz, -R + 2 * g, hz + g, fogc(w, hz, 0.9));
      for (const [a, b] of sub) { const u0 = -R + a * g, v0 = z0 + b * g; quad(u0 - 0.15, u0 + g + 0.15, v0 - 0.2, v0 + g + 0.2, 0, fogc(w, v0 + g / 2, 1 + 0.12 * ((a + b) % 2)));
        const s = g / 3; quad(u0 + s, u0 + 2 * s, v0 + s, v0 + 2 * s, 0, fogc(w, v0 + g / 2, 0.42)); quad(u0 + s + 4, u0 + 2 * s, v0 + s + 5, v0 + 2 * s, 0, `rgba(255,${205 + 30 * Math.sin(TAU * (2 * t + m * 0.5 + a * 0.3))},110,${0.35 + 0.6 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + m * 0.5 + (a * 3 + b) * 0.21 + w * 0.25)))})`);
        for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) if (!(p === 1 && q === 1) && v0 > 0 && v0 < 900) quad(u0 + (p + 0.36) * s, u0 + (p + 0.64) * s, v0 + (q + 0.36) * s, v0 + (q + 0.64) * s, 0, fogc(w, v0, 0.5)); }
      c.strokeStyle = 'rgba(255,240,190,.14)'; c.lineWidth = 2; if (z0 > 10) { pth(c, [pr(...wall(w, -R, z0, 0)), pr(...wall(w, R, z0, 0))], false); c.stroke(); }
    }
  }
  glow(c, 960 - sw * 0.3, 540, 330, '255,248,214', 0.9);
  c.fillStyle = rgr(c, 960, 540, 380, 1150, [[0, 'rgba(6,24,24,0)'], [1, 'rgba(6,24,24,.62)']]); c.fillRect(0, 0, W, H);
};

/** lorong span Menger berongga segi empat: kamera terbang ke dalam tanpa henti. */
export const Z0813SpongeCorridor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
