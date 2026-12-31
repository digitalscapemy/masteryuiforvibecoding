import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mikroskopi cahaya terkutub: butir kanji dengan palang Malta berputar, warna gangguan biru/kuning atas magenta. */
const G = (() => {
  const r = mulberry32(64), o: {x: number; y: number; r: number; p: number; q: number; e: number; hx: number; d: number; z: number}[] = [];
  for (let n = 0; n < 5200 && o.length < 92; n++) {
    const R = o.length < 7 ? 120 + r() * 66 : o.length < 30 ? 56 + r() * 44 : 20 + r() * 34, a = r() * TAU, dst = 300 + r() ** 0.75 * 900, x = 960 + Math.cos(a) * dst, y = 540 + Math.sin(a) * dst * 0.66;
    if (x < -120 || x > W + 120 || y < -120 || y > H + 120) continue;
    if (o.every((g) => Math.hypot(g.x - x, g.y - y) > (g.r + R) * 0.99 + 8)) o.push({x, y, r: R, p: r(), q: r() * TAU, e: 0.8 + r() * 0.2, hx: (r() - 0.3) * 0.34, d: r() > 0.5 ? 1 : -1, z: r()});
  }
  return o.sort((a, b) => a.r - b.r);
})();
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const BL = [36, 196, 250], YE = [255, 216, 74], MG = [196, 28, 132], DK = [58, 6, 62], OR = [255, 128, 60];

export const F232StarchPolar: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(960, 540, 60, 960, 540, 1150); bg.addColorStop(0, '#7d1270'); bg.addColorStop(0.5, '#5e0c5e'); bg.addColorStop(1, '#22042c'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // butir luar fokus
    for (let i = 0; i < 40; i++) { const r = mulberry32(i + 200), x = r() * W + Math.sin(TAU * (t + r())) * 26, y = r() * H + Math.cos(TAU * (t + r())) * 20, R = 26 + r() * 80, c = [BL, YE, MG][i % 3], f = g.createRadialGradient(x, y, R * 0.2, x, y, R); f.addColorStop(0, `rgba(${c.join(',')},0.16)`); f.addColorStop(0.75, `rgba(${c.join(',')},0.1)`); f.addColorStop(1, `rgba(${c.join(',')},0)`); g.fillStyle = f; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); }
    for (const s of G) {
      const x = s.x + Math.sin(TAU * (t + s.p)) * 12, y = s.y + Math.cos(TAU * (t + s.p)) * 9, tilt = s.q + Math.sin(TAU * (t + s.z)) * 0.25;
      g.save(); g.translate(x, y); g.rotate(tilt); g.scale(1, s.e);
      const cx = s.hx * s.r, cy = 0;
      g.beginPath(); g.arc(0, 0, s.r, 0, TAU); g.fillStyle = '#000'; g.save(); g.clip();
      // palang berputar: 1/2 pusingan setiap loop (corak simetri 180)
      const a0 = -tilt + TAU * t * 0.5 * s.d + s.z * TAU, cg = g.createConicGradient(a0, cx, cy), N = 48;
      for (let i = 0; i <= N; i++) { const u = i / N, w = Math.sin(TAU * u * 2), m = Math.abs(w) ** 0.62, c = mix(DK, w > 0 ? BL : YE, m), c2 = mix(c, w > 0 ? [180, 250, 255] : OR, Math.max(0, m - 0.8) * 2.2); cg.addColorStop(u, `rgb(${c2.map((v) => v | 0).join(',')})`); }
      g.fillStyle = cg; g.fillRect(-s.r, -s.r, s.r * 2, s.r * 2);
      // gelang pertumbuhan sipi
      const n = Math.max(4, Math.round(s.r / 11));
      for (let i = 1; i <= n; i++) { const k = i / n, q = s.r * k, ox = cx * (1 - k); g.beginPath(); g.arc(ox, 0, q, 0, TAU); g.lineWidth = i % 2 ? 2.4 : 1.2; g.strokeStyle = i % 2 ? `rgba(40,0,50,${0.26 + 0.12 * Math.sin(TAU * (t * 2 - k * 1.5))})` : 'rgba(255,255,255,0.3)'; g.stroke(); }
      const sh = g.createRadialGradient(cx, cy, 0, 0, 0, s.r); sh.addColorStop(0, 'rgba(255,255,255,0.32)'); sh.addColorStop(0.2, 'rgba(255,255,255,0.03)'); sh.addColorStop(0.76, 'rgba(60,0,60,0)'); sh.addColorStop(1, 'rgba(40,0,50,0.75)'); g.fillStyle = sh; g.fillRect(-s.r, -s.r, s.r * 2, s.r * 2);
      g.fillStyle = 'rgba(30,0,40,0.9)'; g.beginPath(); g.arc(cx, cy, Math.max(2, s.r * 0.045), 0, TAU); g.fill();
      g.restore();
      g.lineWidth = 2.6; g.strokeStyle = 'rgba(255,225,250,0.55)'; g.beginPath(); g.arc(0, 0, s.r - 1.5, 0, TAU); g.stroke(); g.lineWidth = 5; g.strokeStyle = 'rgba(30,0,40,0.4)'; g.beginPath(); g.arc(0, 0, s.r + 2.5, 0, TAU); g.stroke();
      g.restore();
    }
    // tengah tenang untuk teks + medan pandang bulat
    const v = g.createRadialGradient(960, 540, 480, 960, 540, 1130); v.addColorStop(0, 'rgba(14,0,20,0)'); v.addColorStop(1, 'rgba(14,0,20,0.72)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) { const r = mulberry32(i + 800), x = r() * W + Math.sin(TAU * (t + r())) * 30, y = r() * H + Math.sin(TAU * (t * 2 + r())) * 14; g.fillStyle = `rgba(255,220,250,${0.2 + 0.2 * Math.sin(TAU * (t * 2 + r()))})`; g.beginPath(); g.arc(x, y, 1 + r() * 2.2, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#22042c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
