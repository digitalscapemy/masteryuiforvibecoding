import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mikrograf SEM: batang rambut kelabu dengan sisik kutikula bertindih, gelombang perapi biru melicinkan sisik yang terangkat. */
type Fb = {x: number; y: number; a: number; R: number; n: number; seed: number; b: number};
const FB: Fb[] = [{x: 1500, y: 60, a: 0.5, R: 80, n: 26, seed: 3, b: 0.42}, {x: 340, y: 930, a: -0.12, R: 105, n: 26, seed: 7, b: 0.55}, {x: 1010, y: 560, a: 0.27, R: 235, n: 17, seed: 1, b: 1}];
const noise = (s: number) => {const r = mulberry32(s), A = Array.from({length: 7}, (_, i) => [2 + i * 2, r() * TAU, (r() - 0.3) / (1 + i * 0.5)]); return (x: number) => A.reduce((q, [k, p, a]) => q + Math.sin(x * k + p) * a, 0);};
const EDGE = FB.map((f) => Array.from({length: f.n + 3}, (_, i) => noise(f.seed * 100 + i * 7)));
const r0 = mulberry32(4), GRAIN = Array.from({length: 2600}, () => [r0() * W, r0() * H, r0(), 1 + r0() * 1.6]);

export const D229HairCuticle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(900, 300, 50, 960, 540, 1200); bg.addColorStop(0, '#4b5056'); bg.addColorStop(1, '#14171b'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    FB.forEach((f, fi) => {
      g.save(); g.translate(f.x, f.y); g.rotate(f.a + 0.012 * Math.sin(TAU * (t + fi * 0.3)));
      const L = 2700, st = L / f.n, R = f.R;
      // bayang
      const sh = g.createLinearGradient(0, R, 0, R * 1.9); sh.addColorStop(0, 'rgba(0,0,0,0.65)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(-L / 2, R * 0.6, L, R * 1.4);
      const wx = ((t + fi * 0.33) % 1) * (L + 1600) - L / 2 - 800; // kedudukan gelombang perapi
      const roll = (t % 1);
      for (let i = f.n + 1; i >= -1; i--) {
        const x = -L / 2 + (i + 0) * st, e = EDGE[fi][(i + 1) % (f.n + 3)], d = (x - wx) / 420;
        const smo = Math.exp(-d * d), lift = (1 - smo) * (0.5 + 0.5 * Math.sin(i * 2.1 + fi)) , open = 6 + lift * 34 * (R / 200);
        const pts: [number, number][] = [];
        for (let k = 0; k <= 48; k++) {const v = -1 + k / 24, an = Math.asin(Math.max(-1, Math.min(1, v))), rg = e(an * 1.15) * 13 * (R / 200) * (0.55 + lift * 0.7); pts.push([x + st + Math.sqrt(1 - v * v) * R * 0.34 + rg + lift * 10, v * (R + open * 0.4 * Math.abs(v) ** 3)]);}
        const base = f.b * (0.8 + 0.12 * Math.sin(i * 3.7)), gr = g.createLinearGradient(0, -R, 0, R), tint = smo * 0.55;
        const c = (l: number) => {const q = Math.min(255, l * base); return `rgb(${Math.round(q * (1 - tint * 0.42))},${Math.round(q * (1 - tint * 0.06))},${Math.round(Math.min(255, q + tint * 60))})`;};
        gr.addColorStop(0, c(232)); gr.addColorStop(0.1, c(172)); gr.addColorStop(0.32, c(212 + smo * 36)); gr.addColorStop(0.62, c(124)); gr.addColorStop(0.9, c(70)); gr.addColorStop(1, c(150));
        // bayang di bawah sisik
        g.fillStyle = `rgba(0,0,0,${0.28 + lift * 0.4})`; g.beginPath(); g.moveTo(x - 60, -R); pts.forEach(([a, b]) => g.lineTo(a + open * 0.8 + 5, b)); g.lineTo(x - 60, R); g.fill();
        g.fillStyle = gr; g.beginPath(); g.moveTo(x - 80, -R); pts.forEach(([a, b]) => g.lineTo(a, b)); g.lineTo(x - 80, R); g.closePath(); g.fill();
        // tepi terang SEM
        for (const [w, o] of [[7, 0.22], [3, 0.85]]) {g.strokeStyle = `rgba(${245 - tint * 120},${250 - tint * 20},255,${o * f.b * (0.55 + lift * 0.45 + smo * 0.2)})`; g.lineWidth = w * (R / 200 + 0.2); g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a, b], k) => (k ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke();}
        // alur halus
        const q = mulberry32(i * 31 + fi * 7 + 90); for (let k = 0; k < 12; k++) {const v = -0.9 + q() * 1.8, l = st * (0.3 + q() * 0.5), a = x + st * 0.2 + q() * st * 0.5; g.strokeStyle = `rgba(${q() > 0.5 ? '255,255,255' : '0,0,0'},${0.1 * f.b})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(a, v * R); g.lineTo(a + l, v * R + (q() - 0.5) * 6); g.stroke();}
      }
      // titisan perapi mengikut gelombang
      if (fi === 2) {const q = mulberry32(55); for (let k = 0; k < 40; k++) {const a = q(), b = q() * 2 - 1, s = 4 + q() * 13, x = wx - 330 + a * 660, o = Math.exp(-(((x - wx) / 260) ** 2)); const y = b * R * 0.86; const m = g.createRadialGradient(x - s * 0.3, y - s * 0.4, 0, x, y, s); m.addColorStop(0, `rgba(255,255,255,${o})`); m.addColorStop(0.4, `rgba(140,214,255,${0.75 * o})`); m.addColorStop(1, `rgba(40,120,190,${0.35 * o})`); g.fillStyle = m; g.beginPath(); g.ellipse(x, y, s * 1.25, s, 0, 0, TAU); g.fill();}}
      g.restore(); void roll;
      if (fi < 2) {g.fillStyle = 'rgba(20,24,30,0.22)'; g.fillRect(0, 0, W, H);}
    });
    for (const [x, y, a, s] of GRAIN) {g.fillStyle = a > 0.5 ? `rgba(255,255,255,${(a - 0.5) * 0.16})` : `rgba(0,0,0,${(0.5 - a) * 0.3})`; g.fillRect(x, y, s, s);}
    const v = g.createRadialGradient(960, 540, 500, 960, 540, 1180); v.addColorStop(0, 'rgba(5,7,10,0)'); v.addColorStop(1, 'rgba(5,7,10,0.72)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#14171b'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
