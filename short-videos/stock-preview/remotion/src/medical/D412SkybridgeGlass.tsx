import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kamera meluncur dalam jambatan kaca antara dua blok hospital waktu senja. Rusuk dan bandar berulang tepat satu period. */
const DZ = 3, NR = 18, TRAVEL = 12, F = 820, VX = 960, VY = 500, HW = 2.5, FL = 1.7, CE = -1.9;
const CITY = (() => { const r = mulberry32(14); return Array.from({length: 12}, (_, i) => ({s: i % 2 ? 1 : -1, x: 7 + r() * 15, z: (Math.floor(i / 2) / 6) * TRAVEL, w: 2 + r() * 2.4, d: 1.6 + r() * 1.6, h: -1 - r() * 8, c: Math.floor(r() * 3), sd: Math.floor(r() * 999)})); })();
export const D412SkybridgeGlass: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const vx = VX + wave(t, 1) * 24, vy = VY + wave(t, 2) * 5, P = (x: number, y: number, z: number): [number, number] => [vx + (x * F) / z, vy + (y * F) / z];
    const poly = (c: string | CanvasGradient, ...p: [number, number][]) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
    const sky = g.createLinearGradient(0, 0, 0, 760); sky.addColorStop(0, '#0d3b52'); sky.addColorStop(0.35, '#2f6f7e'); sky.addColorStop(0.58, '#f0a06a'); sky.addColorStop(0.68, '#ffd79a'); sky.addColorStop(1, '#d9775a'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    const sun = g.createRadialGradient(vx + 340, vy - 6, 0, vx + 340, vy - 6, 520); sun.addColorStop(0, 'rgba(255,246,214,1)'); sun.addColorStop(0.12, 'rgba(255,232,170,.95)'); sun.addColorStop(0.16, 'rgba(255,214,140,.5)'); sun.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = sun; g.fillRect(0, 0, W, H);
    const cam = t * TRAVEL;
    // bandar
    const bl: {b: (typeof CITY)[0]; z: number}[] = []; for (const b of CITY) for (let k = 0; k < 5; k++) { const z = b.z + k * TRAVEL - ((cam) % (TRAVEL)); if (z > 3 && z < 46) bl.push({b, z}); }
    bl.sort((a, b) => b.z - a.z);
    void TRAVEL;
    for (const {b, z} of bl) { const hz = Math.min(1, z / 44), fd = Math.min(1, (46 - z) / 10), col = (q: number[]) => `rgba(${q.map((v, i) => Math.round(v + ([232, 150, 112][i] - v) * hz * 0.8)).join(',')},${fd})`, x0 = b.s * b.x, x1 = b.s * (b.x + b.w), base = [[24, 62, 84], [32, 78, 96], [18, 50, 74]][b.c];
      poly(col(base), P(x0, b.h, z), P(x1, b.h, z), P(x1, 12, z), P(x0, 12, z)); poly(col(base.map((v) => v * 1.5)), P(x0, b.h, z), P(x0, b.h, z + b.d), P(x0, 12, z + b.d), P(x0, 12, z));
      const r = mulberry32(b.sd), n = 5; for (let j = 0; j < 14; j++) for (let i = 0; i < n; i++) { const on = r() > 0.5; if (!on) continue; const wx = b.x + 0.2 + (i / n) * (b.w - 0.2), wy = b.h + 0.5 + j * 0.8; if (wy > 7) continue; poly(`rgba(255,${200 + r() * 40},140,${0.75 * fd})`, P(b.s * wx, wy, z), P(b.s * (wx + 0.22), wy, z), P(b.s * (wx + 0.22), wy + 0.36, z), P(b.s * wx, wy + 0.36, z)); } }
    // lantai dan siling
    const ZN = 0.9, ZF = NR * DZ, fg = g.createLinearGradient(0, vy, 0, H); fg.addColorStop(0, '#f4b98a'); fg.addColorStop(0.25, '#7fb0ac'); fg.addColorStop(1, '#1c5560'); poly(fg, P(-HW, FL, ZN), P(HW, FL, ZN), P(HW, FL, ZF), P(-HW, FL, ZF));
    const cg = g.createLinearGradient(0, 0, 0, vy); cg.addColorStop(0, '#0f4351'); cg.addColorStop(1, '#a9b9a4'); poly(cg, P(-1.1, CE, ZN), P(1.1, CE, ZN), P(1.1, CE, ZF), P(-1.1, CE, ZF));
    poly('rgba(255,236,196,.9)', P(-0.1, CE + 0.01, ZN), P(0.1, CE + 0.01, ZN), P(0.1, CE + 0.01, ZF), P(-0.1, CE + 0.01, ZF));
    for (const s of [-1, 1]) { poly('rgba(255,209,102,.85)', P(s * 1.05, FL - 0.01, ZN), P(s * 0.95, FL - 0.01, ZN), P(s * 0.95, FL - 0.01, ZF), P(s * 1.05, FL - 0.01, ZF)); poly('rgba(18,72,84,.92)', P(s * HW, FL, ZN), P(s * HW, FL, ZF), P(s * HW, 1.15, ZF), P(s * HW, 1.15, ZN)); }
    const off = cam % DZ;
    for (let i = NR - 1; i >= 0; i--) { const z = i * DZ - off + DZ; if (z < 0.95) continue; const k = Math.min(1, z / 44), c = (a: number, b: number, d: number) => `rgb(${Math.round(a + (246 - a) * k)},${Math.round(b + (190 - b) * k)},${Math.round(d + (140 - d) * k)})`, th = 0.12;
      // cahaya jatuh di lantai
      poly(`rgba(255,222,160,${0.3 * (1 - k)})`, P(-1.9, FL - 0.005, z + 0.5), P(1.6, FL - 0.005, z + 1.1), P(1.6, FL - 0.005, z + 2.3), P(-1.9, FL - 0.005, z + 1.7));
      for (const s of [-1, 1]) { // kaca + kilau
        poly(`rgba(190,235,235,${0.1 + 0.05 * wave(t, 1, i / 6)})`, P(s * HW, -1.2, z), P(s * HW, -1.2, z + DZ), P(s * HW, 1.15, z + DZ), P(s * HW, 1.15, z)); poly('rgba(255,255,255,.13)', P(s * HW, -1.2, z + 0.9), P(s * HW, -1.2, z + 1.5), P(s * HW, 1.15, z + 0.9), P(s * HW, 1.15, z + 0.3));
        poly('rgba(190,235,235,.08)', P(s * HW, -1.2, z), P(s * HW, -1.2, z + DZ), P(s * 1.1, CE, z + DZ), P(s * 1.1, CE, z));
        poly(c(20, 78, 90), P(s * HW, 0.42, z), P(s * HW, 0.42, z + DZ), P(s * HW, 0.52, z + DZ), P(s * HW, 0.52, z));
        poly(c(236, 246, 240), P(s * HW, FL, z), P(s * (HW - th), FL, z), P(s * (HW - th), -1.16, z), P(s * 1.06, CE + th, z), P(s * 1.1, CE, z), P(s * HW, -1.2, z)); poly(c(120, 176, 176), P(s * (HW - th), FL, z), P(s * (HW - th), FL, z + 0.16), P(s * (HW - th), -1.16, z + 0.16), P(s * (HW - th), -1.16, z)); }
      poly(c(236, 246, 240), P(-1.1, CE, z), P(1.1, CE, z), P(1.06, CE + th, z), P(-1.06, CE + th, z));
      if ((i + Math.floor(cam / DZ)) % 2 === 0) for (const s of [-1, 1]) { // pasu tanaman
        const zz = z + 1.5, [px, py] = P(s * 2.0, FL, zz), q = F / zz; g.fillStyle = 'rgba(10,40,48,.3)'; g.beginPath(); g.ellipse(px, py, 0.3 * q, 0.07 * q, 0, 0, TAU); g.fill(); poly(c(244, 240, 226), [px - 0.2 * q, py - 0.42 * q], [px + 0.2 * q, py - 0.42 * q], [px + 0.15 * q, py], [px - 0.15 * q, py]);
        for (let j = 0; j < 7; j++) { const a = -Math.PI / 2 + (j - 3) * 0.3 + wave(t, 2, j / 7) * 0.04, l = (0.75 - Math.abs(j - 3) * 0.06) * q; g.fillStyle = j % 2 ? c(48, 140, 112) : c(30, 108, 92); g.save(); g.translate(px, py - 0.4 * q); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.5, -l * 0.2, l, 0); g.quadraticCurveTo(l * 0.5, l * 0.2, 0, 0); g.fill(); g.restore(); } } }
    const hzg = g.createRadialGradient(vx, vy, 0, vx, vy, 210); hzg.addColorStop(0, 'rgba(255,244,214,.95)'); hzg.addColorStop(1, 'rgba(255,220,160,0)'); g.fillStyle = hzg; g.fillRect(vx - 210, vy - 210, 420, 420);
    const vg = g.createRadialGradient(vx, vy, 420, vx, vy, 1150); vg.addColorStop(0, 'rgba(6,34,44,0)'); vg.addColorStop(1, 'rgba(6,34,44,.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
