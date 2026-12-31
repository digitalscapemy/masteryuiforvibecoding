import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro: tendon sebagai tali berpintal tiga lembar. Di tengah gentian terurai, kemudian berpintal kemas semula. */
const r = mulberry32(58);
const STR = 3, FB = 24;
const FIB = Array.from({length: STR * FB}, (_, i) => ({s: i % STR, a: (Math.floor(i / STR) / FB) * TAU + r() * 0.15, c: r(), fr: r(), fa: (r() - 0.5) * 2, fl: 0.5 + r() * 0.5, w: 7 + r() * 5}));
const MOTE = Array.from({length: 70}, () => ({x: r() * W, y: r() * H, p: r(), s: 1.5 + r() * 4}));
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D240TendonRope: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0d2036'); bg.addColorStop(0.5, '#1d4463'); bg.addColorStop(1, '#0a1828'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const gl = g.createRadialGradient(960, 540, 20, 960, 540, 900); gl.addColorStop(0, 'rgba(120,210,235,0.35)'); gl.addColorStop(1, 'rgba(120,210,235,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const c = (t + 0.4) % 1, fray = sm(0.08, 0.36, c) * (1 - sm(0.56, 0.86, c)), heal = sm(0.52, 0.66, c) * (1 - sm(0.86, 0.98, c));
    const pull = Math.sin(TAU * 3 * t) * 6;
    // bayang
    const sh = g.createLinearGradient(0, 640, 0, 860); sh.addColorStop(0, 'rgba(0,0,0,0.5)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(0, 640, W, 220);
    const SEG: {z: number; x0: number; y0: number; x1: number; y1: number; c: string; w: number}[] = [];
    const step = 24;
    for (const f of FIB) {
      let P: number[] | null = null;
      for (let x = -40; x <= W + 40; x += step) {
        const d = (x - 960) / 300, k = Math.exp(-(d ** 4)) * fray; // kawasan urai
        const tw = x * 0.0078 - TAU * t * 1 * 0 + (f.s / STR) * TAU + k * 0.6, R = 74 * (1 - 0.3 * Math.exp(-(d ** 2)) * fray);
        const cy = Math.sin(tw) * R, cz = Math.cos(tw) * R, a = f.a + x * 0.0052, rr = 66;
        const loose = k * (f.fr > 0.45 ? 1 : 0.25) * f.fl * 210;
        const y = 540 + cy + Math.sin(a) * rr + Math.sign(Math.sin(f.a + tw) || 1) * loose * (0.5 + 0.5 * Math.sin(x * 0.012 + f.fa * 5 + Math.sin(TAU * (t + f.fr)) * 0.6)) + pull * Math.sin(x / 600), z = cz + Math.cos(a) * rr + k * f.fa * 60;
        if (P) {
          const l = Math.max(0, 0.3 + 0.5 * ((z + 140) / 280) - 0.34 * ((y - 540) / 170)), wv = Math.max(0, Math.cos(TAU * ((x / W) * 1 - 2 * t + 0.1))) ** 10 * 0.25, q = l + wv + f.c * 0.12;
          const hl = heal * Math.exp(-(d ** 2)) * 0.6;
          const col = [Math.min(255, 262 * q * (1 - hl * 0.55) + 8), Math.min(255, 240 * q + hl * 30), Math.min(255, 204 * q + hl * 90)].map(Math.round);
          SEG.push({z: (z + P[2]) / 2, x0: P[0], y0: P[1], x1: x, y1: y, c: `rgb(${col})`, w: f.w * (1 - k * 0.35)});
        }
        P = [x, y, z];
      }
    }
    SEG.sort((a, b) => a.z - b.z); g.lineCap = 'round';
    for (const s of SEG) {g.strokeStyle = 'rgba(40,26,14,0.55)'; g.lineWidth = s.w + 3; g.beginPath(); g.moveTo(s.x0, s.y0 + 1.5); g.lineTo(s.x1, s.y1 + 1.5); g.stroke(); g.strokeStyle = s.c; g.lineWidth = s.w; g.beginPath(); g.moveTo(s.x0, s.y0); g.lineTo(s.x1, s.y1); g.stroke();}
    // zarah pemulihan
    for (const m of MOTE) {const u = (t * 2 + m.p) % 1, tx = 760 + m.p * 400, ty = 540 + (m.y > 540 ? 110 : -110), x = m.x + (tx - m.x) * u * u, y = m.y + (ty - m.y) * u * u, o = Math.sin(u * Math.PI) * (0.25 + 0.75 * Math.max(heal, fray * 0.6)); const q = g.createRadialGradient(x, y, 0, x, y, m.s * 4); q.addColorStop(0, `rgba(210,250,255,${o})`); q.addColorStop(1, 'rgba(110,220,245,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, m.s * 4, 0, TAU); g.fill();}
    const v = g.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(6,14,26,0.85)'); v.addColorStop(0.22, 'rgba(6,14,26,0)'); v.addColorStop(0.78, 'rgba(6,14,26,0)'); v.addColorStop(1, 'rgba(6,14,26,0.85)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#0d2036'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
