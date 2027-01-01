// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Putar y (a) kemudian x (b). */
const R3 = (p: number[], a: number, b: number) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = p[2] * Math.cos(a) - p[0] * Math.sin(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x: number, y: number) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v), A = hs(a, b), B = hs(a + 1, b), C = hs(a, b + 1), D = hs(a + 1, b + 1); return A + (B - A) * p + (C - A) * q + (A - B - C + D) * p * q; };
const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * vn(x, y); x = x * 2 + 17.3; y = y * 2 + 9.1; a *= 0.5; } return s; };
const glow = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(0.35, `rgba(${k},${a * 0.35})`); g.addColorStop(1, `rgba(${k},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
const pth = (c: CanvasRenderingContext2D, P: number[][], z = true) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (z) c.closePath(); };
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const HT = (x, z) => 62 * (fbm(x * 0.0042 + 8, z * 0.0042 + 3, 4) - 0.45) * 2.2 + 30 * Math.sin(x * 0.004 + 1) , PT = (() => { const O = []; for (let i = 0; i < 15500; i++) { const x = (hs(i, 1) - 0.5) * 2500, z = (hs(i, 2) - 0.5) * 1500; O.push([x, -HT(x, z), z, 0, hs(i, 3)]); } const A = -0.42, ca = Math.cos(A), sa = Math.sin(A), put = (u, v, w, k) => { const tl = 0.2, y = v * Math.cos(tl) - w * Math.sin(tl), q = v * Math.sin(tl) + w * Math.cos(tl); O.push([u * ca - q * sa + 60, -y - 8, u * sa + q * ca + 40, 1, k]); }; for (let i = 0; i < 6200; i++) { const a = hs(i, 11), b = hs(i, 12), e = hs(i, 13), u = (a - 0.5) * 760, k = Math.abs(a - 0.5) * 2, hw = 92 * Math.pow(1 - Math.pow(k, 2.6), 0.6) * (a < 0.5 ? 1 : 0.9), sh = 120 + 70 * k * k; if (i < 3600) { const th = Math.PI * (b * 0.94 + 0.03); if (b < 0.42 && a > 0.4 && a < 0.52 && e > 0.25) continue; put(u, 20 + sh * (1 - Math.sin(th)), -Math.cos(th) * hw, e); } else if (i < 4700) { if (fr(a * 15) > 0.5 && e > 0.2) continue; put(u, sh + 14, (b * 2 - 1) * hw * 0.95, e); } else if (i < 5600) { const m = i % 3, mu = [-210, 20, 220][m], L = [300, 380, 210][m]; if (m === 2) put(mu + b * 190, sh + 16 + b * 70, 0, e); else put(mu + (e - 0.5) * 9, sh + b * L, (hs(i, 14) - 0.5) * 9, e); } else { const m = i % 2, mu = [-210, 20][m], yy = 220 + (i % 4 < 2 ? 60 : 160); put(mu + (e - 0.5) * 6, sh + yy, (b * 2 - 1) * 120, e); } } return O; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#010807'], [0.5, '#03140f'], [1, '#010605']]); c.fillRect(0, 0, W, H); const yaw = 0.26 * Math.sin(TAU * t), sw = fr(t * 2) * 3000 - 1500; c.globalCompositeOperation = 'lighter';
  const pj = (x, y, z) => { const q = R3([x, y, z], yaw, 0.52), f = 1950 / (1700 - q[2]); return [960 + q[0] * f, 760 + q[1] * f, f]; };
  for (const [x, y, z, s, h] of PT) { const p = pj(x, y, z); if (p[0] < 0 || p[0] > W || p[1] > H) continue; let d = sw - x; if (d < 0) d += 3000; const nw = Math.exp(-d / 90), tr = Math.exp(-d / 900), l = 0.42 + 0.62 * tr + 0.9 * nw, el = s ? 1 : cl(0.5 - y / 150), S2 = (s ? 4 : 3.4) * p[2] * (1 + 0.5 * nw); c.fillStyle = s ? `rgba(${Math.round(150 + 105 * nw)},255,${Math.round(150 + 90 * nw)},${Math.min(1, l * (0.6 + 0.4 * h))})` : `rgba(${Math.round(10 + 130 * nw)},${Math.round(90 + 150 * el)},${Math.round(90 + 50 * el + 60 * nw)},${Math.min(1, l * (0.5 + 0.5 * h))})`; c.fillRect(p[0] - S2 / 2, p[1] - S2 / 2, S2, S2); }
  const A = pj(sw, -560, -700), B = pj(sw, -560, 700), L = rg(41, (i) => { const z = (i / 40 - 0.5) * 1500; return pj(sw, -HT(sw, z), z); }), al = Math.sin(Math.PI * fr(t * 2)) ** 0.5; const M = pj(sw, -520, 0); pth(c, [M, ...L]); c.fillStyle = `rgba(90,255,170,${0.07 * al})`; c.fill(); c.strokeStyle = `rgba(190,255,215,${0.85 * al})`; c.lineWidth = 3; pth(c, L, false); c.stroke(); glow(c, M[0], M[1], 60, '160,255,200', 0.8 * al); c.fillStyle = `rgba(230,255,240,${al})`; c.beginPath(); c.ellipse(M[0], M[1], 26, 8, 0, 0, TAU); c.fill();
};

/** imbasan sonar mendedahkan dasar laut dan bangkai kapal titik: sapuan cahaya. */
export const Z0927SonarSeabed: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
