// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const lgr = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: any[][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((q) => g.addColorStop(q[0], q[1])); return g; };
const X = 1250, LH = 46, NL = 11;
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lgr(c, 0, 0, 0, H, [[0, '#fbf0df'], [1, '#ecd4b2']]); c.fillRect(0, 0, W, H); c.fillStyle = '#e6c79e'; c.fillRect(0, 880, W, 200); c.fillStyle = 'rgba(120,70,20,.25)'; c.beginPath(); c.ellipse(X + 40, 968, 480, 50, 0, 0, TAU); c.fill();
  c.fillStyle = '#fffaf2'; c.beginPath(); c.ellipse(X, 940, 430, 64, 0, 0, TAU); c.fill(); c.fillStyle = '#eadfce'; c.beginPath(); c.ellipse(X, 946, 350, 46, 0, 0, TAU); c.fill(); const u = fr(t * 4), TUR = t * 4, top = 400;
  const pool = (k, f) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, q = 300 * k * (1 + 0.05 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 5 + TAU * t)); c.lineTo(X + q * Math.cos(a), 934 + q * 0.15 * Math.sin(a)); } c.fill(); }; pool(1.03, '#8a4a12'); pool(1, '#b8691c'); pool(0.94, '#d1842c');
  // tindanan: lingkaran berterusan, turun satu lapisan setiap pusingan
  const PT = (s) => { const lay = s, d = s / NL, a = -TAU * s + TAU * TUR * 0 + 0.0, R = 62 + 150 * Math.pow(d, 1.5) + 26 * ss(0.75, 1, d), y = top + LH * s * (1 - 0.01 * ss(0.5, 1, d)); return [X + R * Math.cos(a + TAU * TUR), y + R * 0.25 * Math.sin(a + TAU * TUR), Math.sin(a + TAU * TUR), R, d]; };
  c.lineCap = 'round'; const SG = []; const st = 48; for (let k = Math.floor(NL * st) - 1; k >= 0; k--) { const s0 = k / st, s1 = (k + 1.3) / st; SG.push([PT(s0), PT(s1), s0]); }
  const fade = (d) => 1; const dr = (p, q, w) => { const L = [[w + 7, '#6b3508', 0, 3], [w, '#b5661a', 0, 0], [w * 0.72, '#d98a30', 0, -3], [w * 0.34, '#f6bd6a', 0, -w * 0.22], [w * 0.13, '#fff0cf', 0, -w * 0.3]]; return L; };
  for (let lay = NL - 1; lay >= 0; lay--) for (const half of [-1, 1]) { const G = SG.filter((g) => Math.floor(g[2]) === lay && (half < 0 ? g[0][2] <= 0 : g[0][2] > 0)); for (let j = 0; j < 5; j++) for (const [p, q] of G) { const w = 44 + 12 * p[4], [lw, col, , oy] = dr(0, 0, w)[j]; const sh = 0.72 + 0.28 * ((p[0] - X) / -p[3] * 0.5 + 0.5); c.strokeStyle = j < 3 ? mix('#5a2c06', col, j === 0 ? 1 : sh) : col; if (j === 4 && (p[2] < 0.1 || p[0] > X + p[3] * 0.4)) continue; c.globalAlpha = j === 4 ? 0.85 : 1; c.lineWidth = lw; c.beginPath(); c.moveTo(p[0], p[1] + oy); c.lineTo(q[0], q[1] + oy); c.stroke(); } c.globalAlpha = 1; }
  // tali jatuh ke titik pendaratan yang beredar
  const ld = PT(0), N2 = 40, RP = rg(N2 + 1, (i) => { const k = i / N2, e = Math.pow(k, 5), a = TAU * TUR - (1 - k) * 2.2; return [X + (ld[3] * e) * Math.cos(a) , lp(-30, top + ld[3] * 0.25 * Math.sin(TAU * TUR), k), 1 - k]; });
  for (let j = 0; j < 5; j++) for (let i = 0; i < N2; i++) { const p = RP[i], q = RP[i + 1], w = 40 + 34 * Math.pow(p[2], 3), [lw, col] = dr(0, 0, w)[j], ox = j > 2 ? -w * 0.24 : j === 2 ? -w * 0.06 : 0; c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(p[0] + ox, p[1]); c.lineTo(q[0] + ox, q[1]); c.stroke(); }
};

/** cecair likat bergelung seperti tali: tali turun dan bergelung. */
export const Z0897ViscousCoil: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
