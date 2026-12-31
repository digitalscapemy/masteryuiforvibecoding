import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tali jut tiga lembar berpintal: setiap gentian ialah heliks atas heliks, disusun ikut kedalaman. */
const NF = 58, NS = 150, R = 104, RS = 112, KX = TAU / 760, L = 2300;
const fib = (() => { const r = mulberry32(13); return Array.from({length: NF}, () => ({c: r(), w: 3.4 + r() * 3.6, d: 0.94 + r() * 0.12})); })();
const hairs = (() => { const r = mulberry32(27); return Array.from({length: 230}, () => ({x: r() * L - L / 2, a: r() * TAU, l: 26 + r() * 90, b: (r() - 0.5) * 60, w: 0.8 + r() * 1.6, c: r()})); })();
const dust = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, r: 1.5 + r() * 4, p: r()})); })();
const SHADE = Array.from({length: 24}, (_, i) => { const v = i / 23, m = (a: number, b: number, c: number) => Math.round(v < 0.55 ? a + (b - a) * (v / 0.55) : b + (c - b) * ((v - 0.55) / 0.45)); return `rgb(${m(38, 176, 250)},${m(22, 124, 222)},${m(10, 66, 164)})`; });

export const F163JuteRope: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(620, 300, 60, 900, 540, 1300); bg.addColorStop(0, '#2f6a54'); bg.addColorStop(0.5, '#174436'); bg.addColorStop(1, '#081c17'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const d of dust) { const y = (((d.y / H - t) % 1) + 1) % 1; g.globalAlpha = 0.35 * Math.sin(Math.PI * y); g.fillStyle = '#e9d9a8'; g.beginPath(); g.arc(d.x + Math.sin(TAU * (t + d.p)) * 26, y * H, d.r, 0, TAU); g.fill(); }
    g.globalAlpha = 1; g.save(); g.translate(W / 2, H / 2 + 20); g.rotate(-0.2); g.lineCap = 'round';
    for (let i = 0; i < 9; i++) { g.globalAlpha = 0.09; g.fillStyle = '#03100c'; g.beginPath(); g.ellipse(40, 120 + i * 9, L / 2, 215 - i * 11, 0, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
    const at = (s: number, j: number, x: number, d: number) => {
      const f = KX * x + (s / 3) * TAU + (t / 3) * TAU, p = (j / NF) * TAU - KX * 1.7 * x - f + t * TAU;
      return [R * Math.sin(f) + RS * d * Math.sin(p), R * Math.cos(f) + RS * d * Math.cos(p), Math.sin(p), Math.cos(p)];
    };
    const Q: {x: number; y: number; X: number; Y: number; z: number; v: number; w: number}[] = [], dx = L / NS;
    for (let s = 0; s < 3; s++) for (let j = 0; j < NF; j++) {
      let a = at(s, j, -L / 2, fib[j].d);
      for (let k = 1; k <= NS; k++) {
        const x = -L / 2 + k * dx, b = at(s, j, x, fib[j].d);
        if (b[3] > -0.12 && b[1] > -90) { const f = KX * x + ((s + t) / 3) * TAU, lit = 0.42 + 0.34 * b[3] - 0.42 * b[2] + 0.2 * Math.cos(f) - 0.14 * Math.sin(f) + (fib[j].c - 0.5) * 0.42; Q.push({x: x - dx, y: a[0], X: x + 2, Y: b[0], z: a[1] + b[1], v: lit, w: fib[j].w}); }
        a = b;
      }
    }
    Q.sort((a, b) => a.z - b.z);
    for (const q of Q) { g.strokeStyle = SHADE[Math.max(0, Math.min(23, Math.round((q.v * 0.78 + (q.z / 430) * 0.26 - 0.06) * 23)))]; g.lineWidth = q.w + 3.4; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.X, q.Y); g.stroke(); }
    for (const h of hairs) {
      const a = h.a + t * TAU, z = Math.cos(a); if (z < -0.5) continue; const y = Math.sin(a) * 196, dir = Math.sin(a) > 0 ? 1 : -1;
      g.globalAlpha = Math.min(1, (z + 0.5) * 1.6) * 0.75; g.strokeStyle = h.c > 0.5 ? '#f3dca4' : '#c29a58'; g.lineWidth = h.w; g.beginPath(); g.moveTo(h.x, y); g.quadraticCurveTo(h.x + h.b, y + dir * h.l * 0.6 * Math.abs(Math.sin(a)), h.x + h.b * 1.6 + 16, y + dir * h.l * Math.abs(Math.sin(a))); g.stroke();
    }
    g.restore(); g.globalAlpha = 1;
    const v = g.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(4,16,12,.55)'); v.addColorStop(0.25, 'rgba(4,16,12,0)'); v.addColorStop(0.75, 'rgba(4,16,12,0)'); v.addColorStop(1, 'rgba(4,16,12,.7)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
