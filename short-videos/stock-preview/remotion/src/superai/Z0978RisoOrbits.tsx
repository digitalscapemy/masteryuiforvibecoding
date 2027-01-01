// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const GR = rg(5200, (i) => [hs(i, 1) * 1920, hs(i, 2) * 1080, 0.8 + 1.6 * hs(i, 3)]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const P1 = '#ff4f9a', B1 = '#2a4fd8', PR = '#5a1f8f', PA = '#f6f0e2', CX = 1230, CY = 540; c.fillStyle = PA; c.fillRect(0, 0, W, H);
  const ht = (x, y, R, k, f, s = 13) => { c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); c.fillStyle = k; const n = Math.ceil(R / s) + 1; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const px = (i + (j & 1) * 0.5) * s, py = j * s * 0.86, v = cl(f(px / R, py / R)); if (v > 0.02) { c.beginPath(); c.arc(x + px, y + py, s * 0.74 * Math.sqrt(v), 0, TAU); c.fill(); } } c.restore(); };
  c.fillStyle = B1; c.globalAlpha = 0.16; for (let i = 0; i < 64; i++) for (let j = 0; j < 36; j++) { const x = 15 + i * 30, y = 15 + j * 30, v = 0.5 + 0.5 * Math.sin(x * 0.006 + y * 0.009 - TAU * 2 * t); c.beginPath(); c.arc(x, y, 1 + 7 * v * cl((x - 300) / 1300), 0, TAU); c.fill(); } c.globalAlpha = 1;
  const OB = [[250, 80, 2, 0.1, 30], [390, 128, 1, 0.55, 54], [560, 190, 1, 0.9, 74]], rot = -0.28, pt = (i, a) => { const [A, B] = OB[i], x = A * Math.cos(a), y = B * Math.sin(a); return [CX + x * Math.cos(rot) - y * Math.sin(rot), CY + x * Math.sin(rot) + y * Math.cos(rot)]; };
  const arc = (i, a, b) => { c.strokeStyle = B1; c.lineWidth = 6; c.setLineDash([3, 17]); c.lineCap = 'round'; c.beginPath(); for (let k = 0; k <= 80; k++) { const p = pt(i, lp(a, b, k / 80)); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); c.setLineDash([]); };
  const plan = (i) => { const [, , n, ph, R] = OB[i], a = TAU * (n * t + ph), p = pt(i, a), q = R * (1 + 0.16 * Math.sin(a)); c.fillStyle = PA; c.beginPath(); c.arc(p[0], p[1], q + 5, 0, TAU); c.fill(); c.fillStyle = i === 1 ? P1 : B1; c.beginPath(); c.arc(p[0], p[1], q, 0, TAU); c.fill(); ht(p[0] + 5, p[1] - 4, q, i === 1 ? B1 : P1, (x, y) => (i === 2 ? 0.5 + 0.6 * Math.sin(y * 9 + 0.7 * Math.sin(x * 3 + TAU * t)) : 0.5 + 0.8 * (x * 0.7 + y * 0.6)), 9); if (i === 2) { c.save(); c.translate(p[0], p[1]); c.rotate(-0.42); c.strokeStyle = P1; c.lineWidth = 13; c.beginPath(); c.ellipse(0, 0, q * 1.75, q * 0.42, 0, -0.35, Math.PI + 0.35); c.stroke(); c.strokeStyle = B1; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, q * 2, q * 0.5, 0, -0.3, Math.PI + 0.3); c.stroke(); c.restore(); } return a; };
  for (let i = 0; i < 3; i++) arc(i, Math.PI, TAU); for (let i = 2; i >= 0; i--) { const a = fr(OB[i][2] * t + OB[i][3]); if (a >= 0.5) plan(i); }
  const R = 172; c.fillStyle = P1; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill(); ht(CX + 8, CY + 6, R, B1, (x, y) => -0.1 + 0.75 * (x * 0.75 + y * 0.66) + 0.34 * (0.5 + 0.5 * Math.sin(y * 7 + 1.4 * Math.sin(x * 2.4 + TAU * t) + TAU * t)), 13); c.strokeStyle = PR; c.lineWidth = 5; c.beginPath(); c.arc(CX + 3, CY + 3, R + 2, 0, TAU); c.stroke();
  for (let i = 0; i < 3; i++) arc(i, 0, Math.PI); for (let i = 0; i < 3; i++) { const a = fr(OB[i][2] * t + OB[i][3]); if (a < 0.5) plan(i); }
  const star = (x, y, r, k, a) => { c.fillStyle = k; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.22 : r; c.lineTo(q * Math.cos(i * TAU / 8), q * Math.sin(i * TAU / 8)); } c.fill(); c.restore(); }; for (let i = 0; i < 26; i++) { const x = hs(i, 11) * W, y = hs(i, 12) * H, r = (9 + 18 * hs(i, 13)) * (0.75 + 0.25 * Math.sin(TAU * ((1 + i % 3) * t + hs(i, 14)))); star(x + 4, y + 3, r, P1, 0.2); star(x, y, r, B1, 0.2); }
  { const k = fr(t + 0.2), x = lp(-200, 2200, k), y = lp(240, 60, k); c.fillStyle = P1; c.beginPath(); c.moveTo(x, y - 13); c.lineTo(x - 210, y + 18); c.lineTo(x, y + 13); c.fill(); c.fillStyle = B1; c.beginPath(); c.arc(x, y, 17, 0, TAU); c.fill(); }
  c.fillStyle = PA; c.globalAlpha = 0.6; for (const [x, y, r] of GR) c.fillRect(x, y, r, r); c.globalAlpha = 1;
};

/** planet dan orbit cetakan riso: planet beredar, titik separa ton bergeser. */
export const Z0978RisoOrbits: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
