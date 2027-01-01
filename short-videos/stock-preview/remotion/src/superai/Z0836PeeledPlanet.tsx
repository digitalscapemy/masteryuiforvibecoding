// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const T = 8, NS = 430, NW = 2, R = 300, CX = 1280, CY = 420;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, W, H, [[0, '#fff3df'], [1, '#f4d3aa']]); c.fillRect(0, 0, W, H); const o = 0.5 - 0.5 * Math.cos(TAU * t), e = lp(0.03, 0.74, o), spin = TAU * t, Q = [], LT = [-0.5, -0.62, 0.6];
  c.fillStyle = 'rgba(150,90,40,.2)'; c.beginPath(); c.ellipse(CX + 20, 1020, 330, 30, 0, 0, TAU); c.fill();
  const sph = (v, ph, rr) => { const la = Math.PI * cl(v), y = -Math.cos(la), q = Math.sin(la); return [rr * q * Math.cos(ph), rr * y, rr * q * Math.sin(ph)]; };
  const vw = (p) => { const q = R3(p, 0, -0.34); return [CX + q[0], CY + q[1], q[2]]; };
  const pt = (s, w) => { const v = (s * (T + 1) + w - 1 + 0) / T - 0 * w, ph = s * (T + 1) * TAU + spin, d = e - s; const A = sph(v, ph, R); if (d <= 0) return A; const k = ss(0, 0.09, d), f = sph(cl((e * (T + 1) + w - 1) / T), ph, R), rho = R * (1.12 - 0.5 * d), yy = f[1] + d * 2150 + (w - 0.5) * 84, B = [rho * Math.cos(ph) * (0.55 + 0.45 * Math.sin(Math.PI * cl(e))) , yy, rho * Math.sin(ph) * (0.55 + 0.45 * Math.sin(Math.PI * cl(e)))]; return [0, 1, 2].map((i) => lp(A[i], B[i], k)); };
  const shade = (P) => { const a = P[0], b = P[1], d = P[3], u = [0, 1, 2].map((i) => b[i] - a[i]), v = [0, 1, 2].map((i) => d[i] - a[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map((q) => q / l); };
  for (let i = 0; i < NS; i++) for (let j = 0; j < NW; j++) { const s0 = i / NS, s1 = (i + 1.06) / NS, w0 = j / NW, w1 = (j + 1) / NW, P = [pt(s0, w0), pt(s1, w0), pt(s1, w1), pt(s0, w1)].map(vw), n = shade(P), pe = s0 < e; let z = (P[0][2] + P[2][2]) / 2; const front = n[2] < 0; if (!pe && z < -10) continue; const L = Math.abs(n[0] * LT[0] + n[1] * LT[1] + n[2] * LT[2]), lit = pe ? 0.35 + 0.65 * L : cl(0.25 + 0.85 * Math.max(0, ((P[0][0] - CX) * LT[0] + (P[0][1] - CY) * LT[1] + z * LT[2]) / R)); const inner = pe && !front; const m = fbm(i * 0.11, j * 0.7 + 3, 2); Q.push([z + (pe ? 6 : 0), P, inner ? mix('#c9a36b', '#fff6e2', lit) : mix(mix('#7a2a0c', '#ff9a3a', lit), '#ffd27a', m > 0.5 ? 0.3 : 0)]); }
  // teras
  const NA = 18, NB = 48; for (let i = 0; i < NA; i++) for (let j = 0; j < NB; j++) { const P = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]].map(([a, b]) => vw(sph(a / NA, b / NB * TAU + spin, R * 0.9))), z = (P[0][2] + P[2][2]) / 2; if (z < -6) continue; const L = cl(0.2 + 0.9 * Math.max(0, ((P[0][0] - CX) * LT[0] + (P[0][1] - CY) * LT[1] + z * LT[2]) / (R * 0.9))), on = hs(i * 7 + 1, j) > 0.55, pu = 0.5 + 0.5 * Math.sin(TAU * (2 * t + hs(i, j))); Q.push([z - 24, P, mix(mix('#052f3c', '#148a94', L), '#b8fff0', on ? 0.25 + 0.6 * pu : 0), 1]); }
  Q.sort((a, b) => a[0] - b[0]); c.lineJoin = 'round'; for (const [z, P, f, k] of Q) { pth(c, P); c.fillStyle = f; c.fill(); c.strokeStyle = k ? 'rgba(3,40,50,.8)' : f; c.lineWidth = k ? 2.5 : 1.2; c.stroke(); }
};

/** planet dikupas seperti oren mendedahkan teras litar: jalur kulit membuka. */
export const Z0836PeeledPlanet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
