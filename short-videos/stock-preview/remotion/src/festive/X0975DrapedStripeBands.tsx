// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const rg = (c, x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };



const draw = (c, t) => {
re(c, 0, 0, W, H, '#fff6ee'); const a = TAU * t, B = [[960 + 560 * Math.cos(a), 540 + 250 * Math.sin(a), 330], [960 + 620 * Math.cos(a + 2.1), 540 + 300 * Math.sin(a + 2.1), 250], [960 + 540 * Math.cos(a + 4.2), 540 + 260 * Math.sin(a + 4.2), 290]], n = 34, sp = 52, off = fr(t * 2) * sp, D = (x, y) => { let yy = 0, l = 0; for (const [u, v, r] of B) { const d = Math.hypot(x - u, (y - v)) / r; if (d < 1) { const k = (1 - d * d) ** 1.5; yy += (y - v) * 0.85 * k - 44 * k; l += k; } } return [y + yy, l]; }; for (let j = -3; j < n; j++) { const y0 = (j + 0) * sp * 1 + off - 80, T = [], U = []; for (let x = -10; x <= W + 10; x += 12) { T.push([x, D(x, y0)[0]]); U.push([x, D(x, y0 + sp / 2)[0]]); } const P = [...T, ...U.reverse()]; pl(c, P, '#d3222c'); }
for (const [u, v, r] of B) { ci(c, u, v - 20, r * 1.05, rg(c, u - r * 0.28, v - r * 0.5, r * 1.3, 'rgba(255,255,255,.5)', [0.3, 'rgba(255,255,255,.1)'], [0.62, 'rgba(90,0,20,.18)'], 'rgba(90,0,20,0)')); ci(c, u + 20, v + r * 0.42, r * 0.95, rg(c, u + 20, v + r * 0.42, r * 0.95, 'rgba(90,0,20,.2)', 'rgba(90,0,20,0)')); } re(c, 0, 0, W, H, rg(c, 960, 540, 1250, 'rgba(0,0,0,0)', [0.6, 'rgba(0,0,0,0)'], 'rgba(90,0,20,.35)'));
};

/** Jalur optik merah putih membonjol seperti sfera yang bergerak di bawahnya. */
export const X0975DrapedStripeBands: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
