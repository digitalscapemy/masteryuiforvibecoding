import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Terowong salur darah satu titik lenyap: dinding beralun, sel merah berguling menghala kamera dari cahaya. */
const R = mulberry32(102);
const CELLS = Array.from({length: 76}, (_, i) => ({a: R() * TAU, d: 0.24 + Math.sqrt(R()) * 0.56, z: (i + R() * 0.6) / 76, s: 0.12 + R() * 0.05, r: R() * TAU, k: R() > 0.5 ? 1 : -1, tilt: R()})).sort((a, b) => a.z - b.z);
const N = 48, NEAR = 0.34, FAR = 12;
const cx = (z: number, t: number) => W / 2 + Math.sin(z * 0.42 + TAU * t) * 26 * z ** 0.4 - 0;
const cy = (z: number, t: number) => H / 2 + Math.cos(z * 0.36 + TAU * t) * 18 * z ** 0.4;

export const D102VesselTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = '#3a0610'; g.fillRect(0, 0, W, H);
    const F = 620;
    for (let i = 0; i < N; i++) {
      const u = (i + ((t * 12) % 1)) / N, idx = i - Math.floor(t * 12); // indeks cincin dunia
      const z = NEAR + (FAR - NEAR) * u ** 1.7, fog = Math.min(1, (z / FAR) * 1.25) ** 0.8, band = 0.5 + 0.5 * Math.cos((TAU * idx) / 4), rib = 0.5 + 0.5 * Math.cos((TAU * idx) / 12);
      const w = (idx: number, a: number) => 1 + 0.05 * Math.sin(3 * a + (TAU * idx) / 12) + 0.035 * Math.sin(5 * a - (TAU * idx) / 6);
      g.beginPath();
      for (let k = 0; k <= 72; k++) { const a = (k / 72) * TAU, r = (F * 1.25 * w(idx, a)) / z; g.lineTo(cx(z, t) + Math.cos(a) * r, cy(z, t) + Math.sin(a) * r * 0.92); }
      const c = [92 + 26 * band + 14 * rib, 12 + 10 * band, 26 + 10 * band], f = [255, 176, 120], m = c.map((v, j) => Math.round(v + (f[j] - v) * fog));
      const gr = g.createLinearGradient(0, H / 2 - (F * 1.2) / z, 0, H / 2 + (F * 1.2) / z);
      gr.addColorStop(0, `rgb(${m.map((v) => Math.min(255, v * 1.35 + 14)).join()})`); gr.addColorStop(0.55, `rgb(${m.join()})`); gr.addColorStop(1, `rgb(${m.map((v) => v * (0.62 + 0.38 * fog)).join()})`);
      g.fillStyle = gr; g.fill();
      g.strokeStyle = `rgba(255,150,120,${0.1 + 0.22 * band * (1 - fog)})`; g.lineWidth = 2.4 / z ** 0.5; g.stroke();
    }
    const lx = cx(FAR, t), ly = cy(FAR, t), lg = g.createRadialGradient(lx, ly, 0, lx, ly, 520);
    lg.addColorStop(0, 'rgba(255,244,214,0.96)'); lg.addColorStop(0.16, 'rgba(255,214,160,0.72)'); lg.addColorStop(0.5, 'rgba(255,140,96,0.2)'); lg.addColorStop(1, 'rgba(255,120,90,0)');
    g.fillStyle = lg; g.fillRect(0, 0, W, H);
    const list = CELLS.map((c) => ({c, u: (((c.z - t * 2) % 1) + 1) % 1})).sort((a, b) => b.u - a.u);
    for (const {c, u} of list) {
      const z = 0.42 + 9.4 * u ** 1.5, x = cx(z, t) + (Math.cos(c.a) * c.d * F * 1.06) / z, y = cy(z, t) + (Math.sin(c.a) * c.d * F * 0.98) / z, s = (c.s * F * 1.15) / z;
      const al = Math.min(1, (1 - u) * 6, u * 14), fog = Math.min(0.86, (z / 10) ** 0.75), an = c.r + c.k * TAU * 2 * t, th = c.tilt * TAU + TAU * t * c.k, sq = 0.34 + 0.66 * Math.abs(Math.cos(th));
      const mix = (a: number[], b = [255, 190, 140]) => `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * fog)).join()})`;
      g.save(); g.globalAlpha = al; g.translate(x, y); g.rotate(an * 0.5 * 2);
      // tebal cakera
      const th2 = s * 0.34 * Math.sqrt(1 - sq * sq + 0.02);
      g.fillStyle = mix([112, 8, 22]); g.beginPath(); g.ellipse(0, th2, s, s * sq, 0, 0, TAU); g.ellipse(0, 0, s, s * sq, 0, 0, TAU); g.fill();
      g.fillRect(-s, 0, s * 2, th2);
      let q = g.createRadialGradient(-s * 0.3, -s * 0.35, s * 0.1, 0, 0, s * 1.1);
      q.addColorStop(0, mix([255, 122, 96])); q.addColorStop(0.5, mix([222, 46, 48])); q.addColorStop(1, mix([158, 16, 30]));
      g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, s, s * sq, 0, 0, TAU); g.fill();
      q = g.createRadialGradient(s * 0.1, s * 0.12 * sq, 0, 0, 0, s * 0.62);
      q.addColorStop(0, mix([214, 48, 50])); q.addColorStop(0.55, mix([148, 14, 28])); q.addColorStop(1, 'rgba(160,18,30,0)');
      g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, s * 0.62, s * 0.62 * sq, 0, 0, TAU); g.fill();
      g.strokeStyle = `rgba(255,205,180,${0.55 * (1 - fog)})`; g.lineWidth = s * 0.045; g.beginPath(); g.ellipse(0, 0, s * 0.9, s * 0.9 * sq, 0, Math.PI * 1.08, Math.PI * 1.75); g.stroke();
      g.restore();
    }
    const v = g.createRadialGradient(W / 2, H / 2, 480, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(30,0,8,0)'); v.addColorStop(1, 'rgba(30,0,8,0.72)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#3a0610'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
