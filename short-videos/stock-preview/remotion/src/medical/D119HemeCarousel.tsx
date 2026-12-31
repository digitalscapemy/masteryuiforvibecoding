import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Hemoglobin: empat subunit sfera berpusing, kumpulan heme di pusat setiap satu disinggahi molekul oksigen. */
const R = mulberry32(119);
type A = {x: number; y: number; z: number; r: number; c: number[]; u: number};
const COL = [[232, 72, 86], [84, 126, 232], [232, 72, 86], [84, 126, 232]];
const CEN = [[-1, -0.78, 0.55], [1, -0.78, -0.55], [1, 0.78, 0.55], [-1, 0.78, -0.55]].map((c) => c.map((v) => v * 112));
const AT: A[] = [];
CEN.forEach((c, u) => { for (let i = 0; i < 92; i++) { const z = 1 - (2 * i + 1) / 92, a = i * 2.39996, s = Math.sqrt(1 - z * z), k = 104 * (0.86 + 0.2 * R()), l = R() * 34 - 14; AT.push({x: c[0] + s * Math.cos(a) * k, y: c[1] + s * Math.sin(a) * k * 0.94, z: c[2] + z * k, r: 33 + R() * 10, c: COL[u].map((v) => v + l), u}); } });
const HEME = CEN.map((c) => c.map((v) => v * 1.92));
const BG = Array.from({length: 22}, () => ({x: R() * W, y: R() * H, s: 30 + R() * 80, p: R()}));
export const D119HemeCarousel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createRadialGradient(1230, 480, 60, 1000, 540, 1250); q.addColorStop(0, '#fff3ea'); q.addColorStop(0.45, '#ffd3c7'); q.addColorStop(1, '#e78f94'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (const b of BG) { const y = b.y + Math.sin(TAU * (t + b.p)) * 26; q = g.createRadialGradient(b.x, y, 0, b.x, y, b.s); q.addColorStop(0, 'rgba(255,255,255,0.3)'); q.addColorStop(0.8, 'rgba(255,255,255,0.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(b.x, y, b.s, 0, TAU); g.fill(); }
    const CX = 1240, CY = 530 + 10 * Math.sin(TAU * t), ry = TAU * t, tx = 0.34 + 0.12 * Math.sin(TAU * t), cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(tx), sx = Math.sin(tx);
    const rot = (x: number, y: number, z: number) => { const a = x * cy + z * sy, b = -x * sy + z * cy; return [a, y * cx - b * sx, y * sx + b * cx]; };
    q = g.createRadialGradient(0, 0, 10, 0, 0, 330); q.addColorStop(0, 'rgba(120,30,50,0.42)'); q.addColorStop(1, 'rgba(120,30,50,0)'); g.save(); g.translate(CX + 20, 975); g.scale(1, 0.14); g.fillStyle = q; g.fillRect(-340, -340, 680, 680); g.restore();
    type D = {z: number; f: () => void}; const L: D[] = [];
    const sph = (x: number, y: number, z: number, r: number, c: number[], al = 1) => L.push({z, f: () => { const p = 1 + z / 1500, X = CX + x * p, Y = CY + y * p, rr = r * p, k = 0.62 + 0.38 * Math.min(1, (z + 260) / 480); g.globalAlpha = al; const G = g.createRadialGradient(X - rr * 0.36, Y - rr * 0.42, rr * 0.08, X, Y, rr); const m = (f2: number, w = 0) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v * f2 * k + w)))).join()})`; G.addColorStop(0, m(1.15, 82)); G.addColorStop(0.35, m(1.08, 8)); G.addColorStop(0.8, m(0.8)); G.addColorStop(1, m(0.56)); g.fillStyle = G; g.beginPath(); g.arc(X, Y, rr, 0, TAU); g.fill(); g.globalAlpha = 1; }});
    for (const a of AT) { const [x, y, z] = rot(a.x * 1.04, a.y * 1.04, a.z * 1.04); sph(x, y, z, a.r, a.c); }
    HEME.forEach((h, i) => {
      const [x, y, z] = rot(h[0], h[1], h[2]); // cakera heme emas + oksigen
      for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, [u, v, w] = rot(h[0] + Math.cos(a) * 36, h[1] + Math.sin(a) * 36, h[2]); sph(u, v, w, 15, [255, 196, 74]); } sph(x, y, z, 19, [190, 92, 40]);
      const s = (t * 2 + i / 4) % 1, on = s < 0.24 ? s / 0.24 : s < 0.62 ? 1 : 1 - (s - 0.62) / 0.38, e = on * on * (3 - 2 * on), far = 1 - e, al = Math.min(1, s * 12, (1 - s) * 9), dir = s < 0.5 ? 1 : -1, o = [h[0] * (1.22 + far * 1.7), h[1] * (1.22 + far * (0.9 * dir + 0.5)), h[2] * (1.35 + far * 1.4)];
      for (const d of [-1, 1]) { const an = TAU * (t * 2) + i, [u, v, w] = rot(o[0] + Math.cos(an) * 17 * d, o[1] + Math.sin(an) * 17 * d, o[2]); sph(u, v, w + 6, 25, [92, 214, 226], al); }
    });
    L.sort((a, b) => a.z - b.z).forEach((d) => d.f());
  }, [t]);
  return <AbsoluteFill style={{background: '#ffd3c7'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
