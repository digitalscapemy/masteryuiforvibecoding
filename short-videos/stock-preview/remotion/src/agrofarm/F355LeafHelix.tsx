import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Heliks DNA 3D yang tulang belakangnya berdaun: dua lilitan zamrud, anak tangga emas, berputar penuh. */
type V = [number, number, number];
const N = 62, LEN = 2300, RAD = 205;
export const F355LeafHelix: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const bg = c.createRadialGradient(1280, 480, 60, 1180, 540, 1300);
    bg.addColorStop(0, '#0f5a4a'); bg.addColorStop(0.45, '#07332f'); bg.addColorStop(1, '#02110f'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const til = -0.98, yaw = 0.35;
    const proj = ([x, y, z]: V) => {
      const X = x * Math.cos(til) - y * Math.sin(til), Y = x * Math.sin(til) + y * Math.cos(til);
      const X2 = X * Math.cos(yaw) + z * Math.sin(yaw), Z2 = -X * Math.sin(yaw) + z * Math.cos(yaw), k = 1500 / (1500 + Z2);
      return {x: 1235 + X2 * k, y: 545 + Y * k, k, z: Z2};
    };
    // debu jauh
    const r = mulberry32(5);
    for (let i = 0; i < 120; i++) { const x = r() * W, y = r() * H, q = 1 + r() * 3.4, p = r(), k = 1 + Math.floor(r() * 2); c.globalAlpha = 0.12 + 0.18 * (0.5 + 0.5 * wave(t, k, p)); c.fillStyle = i % 4 ? '#7fe0b0' : '#ffd98a'; c.beginPath(); c.arc(x + wave(t, 1, p) * 18, y + wave(t, k, p + 0.3) * 14, q, 0, TAU); c.fill(); }
    c.globalAlpha = 1;
    type Item = {z: number; f: () => void}; const items: Item[] = [];
    const strand = (i: number, s: number): V => { const a = TAU * t + i * 0.36 + s * Math.PI; return [(i / (N - 1) - 0.5) * LEN, Math.cos(a) * RAD, Math.sin(a) * RAD]; };
    const shade = (z: number) => Math.max(0.16, Math.min(1, 0.62 - z / 560));
    const ball = (p: ReturnType<typeof proj>, R: number, hue: 'g' | 'y' | 'c', sh: number) => {
      const q = R * p.k, g = c.createRadialGradient(p.x - q * 0.35, p.y - q * 0.4, q * 0.08, p.x, p.y, q), L = (a: number, b: number, d: number) => `rgb(${a * sh},${b * sh},${d * sh})`;
      if (hue === 'g') { g.addColorStop(0, L(230, 255, 214)); g.addColorStop(0.35, L(92, 220, 128)); g.addColorStop(1, L(10, 92, 72)); }
      else if (hue === 'y') { g.addColorStop(0, L(255, 250, 220)); g.addColorStop(0.35, L(255, 206, 92)); g.addColorStop(1, L(160, 82, 14)); }
      else { g.addColorStop(0, L(225, 255, 250)); g.addColorStop(0.35, L(86, 226, 208)); g.addColorStop(1, L(8, 96, 110)); }
      c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, q, 0, TAU); c.fill();
    };
    for (let i = 0; i < N; i++) {
      const A = strand(i, 0), B = strand(i, 1);
      if (i % 2 === 0) for (let k = 1; k < 10; k++) { const u = k / 10, m = proj([A[0], A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u]); items.push({z: m.z, f: () => ball(m, 12.5, k < 5 ? 'y' : 'c', shade(m.z))}); }
      [A, B].forEach((q, s) => {
        const p = proj(q); items.push({z: p.z, f: () => ball(p, 27, 'g', shade(p.z))});
        for (const h of [0.33, 0.66]) { const m = proj(strand(i + h, s)); items.push({z: m.z, f: () => ball(m, 24, 'g', shade(m.z))}); }
        if (i % 3 === s) {
          const a = TAU * t + i * 0.36 + s * Math.PI, fl = wave(t, 2, i * 0.11) * 0.12, o = RAD + 26;
          const base = proj([q[0], Math.cos(a) * o, Math.sin(a) * o]), tip = proj([q[0] + 92, Math.cos(a + 0.1 + fl) * (o + 150), Math.sin(a + 0.1 + fl) * (o + 150)]);
          const e1 = proj([q[0] + 2, Math.cos(a - 0.26) * (o + 78), Math.sin(a - 0.26) * (o + 78)]), e2 = proj([q[0] + 88, Math.cos(a + 0.24) * (o + 66), Math.sin(a + 0.24) * (o + 66)]), sh = shade(base.z);
          items.push({z: base.z - 4, f: () => {
            const g = c.createLinearGradient(base.x, base.y, tip.x, tip.y); g.addColorStop(0, `rgb(${24 * sh},${120 * sh},${70 * sh})`); g.addColorStop(1, `rgb(${170 * sh},${240 * sh},${120 * sh})`);
            c.fillStyle = g; c.beginPath(); c.moveTo(base.x, base.y); c.quadraticCurveTo(e1.x * 1.5 - (base.x + tip.x) * 0.25, e1.y * 1.5 - (base.y + tip.y) * 0.25, tip.x, tip.y); c.quadraticCurveTo(e2.x * 1.5 - (base.x + tip.x) * 0.25, e2.y * 1.5 - (base.y + tip.y) * 0.25, base.x, base.y); c.fill();
            c.strokeStyle = `rgba(235,255,200,${0.7 * sh})`; c.lineWidth = 2.4; c.beginPath(); c.moveTo(base.x, base.y); c.lineTo(tip.x, tip.y); c.stroke();
          }});
        }
      });
    }
    items.sort((a, b) => b.z - a.z).forEach((i) => i.f());
    // kilat maklumat berlari sepanjang heliks
    c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) for (const s of [0, 1]) { const u = ((t + k / 3) % 1), p = proj(strand(u * (N - 1), s)); const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 120 * p.k), o = 0.75 * Math.sin(Math.PI * u) * shade(p.z); g.addColorStop(0, `rgba(255,240,170,${o})`); g.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = g; c.fillRect(p.x - 140, p.y - 140, 280, 280); }
    for (let i = 0; i < 16; i++) { const x = r() * W, y = r() * H, q = 16 + r() * 46, p = r(), g = c.createRadialGradient(x, y + wave(t, 1, p) * 26, 0, x, y + wave(t, 1, p) * 26, q); g.addColorStop(0, `rgba(140,255,190,${0.05 + r() * 0.07})`); g.addColorStop(0.8, 'rgba(140,255,190,0.04)'); g.addColorStop(1, 'rgba(140,255,190,0)'); c.fillStyle = g; c.fillRect(x - 80, y - 110, 160, 220); }
    c.globalCompositeOperation = 'source-over';
    const l = c.createLinearGradient(0, 0, 900, 0); l.addColorStop(0, 'rgba(2,17,15,0.75)'); l.addColorStop(1, 'rgba(2,17,15,0)'); c.fillStyle = l; c.fillRect(0, 0, 900, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
