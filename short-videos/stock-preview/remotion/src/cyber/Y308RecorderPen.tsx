import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pen pintar menulis lengkung cahaya; tulisan terurai jadi titik data yang dihisap keluar ke kanan atas. */
const path = (u: number) => { const a = TAU * u; return [690 + 420 * Math.sin(a) + 90 * Math.sin(3 * a + 0.6), 640 + 210 * Math.sin(2 * a + 0.4) + 46 * Math.cos(5 * a)]; };
const N = 5200;
const R = (() => { const r = mulberry32(12); return Array.from({length: N}, () => [r(), r(), r(), r()]); })();
const COL = (k: number) => (k < 0.3 ? [120 + k * 400, 240 - k * 300, 255] : [255 - (1 - k) * 15, 90 + (0.6 - k) * 90, 200 - k * 40]);

export const Y308RecorderPen: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, c = cv.getContext('2d', {willReadFrequently: true})!, s = cv.width / W;
    c.setTransform(s, 0, 0, s, 0, 0);
    const g = c.createRadialGradient(700, 640, 60, 760, 600, 1300); g.addColorStop(0, '#1c1535'); g.addColorStop(0.5, '#0d0a1e'); g.addColorStop(1, '#05040c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // kertas: grid titik samar
    c.fillStyle = 'rgba(160,150,220,0.16)'; for (let y = 60; y < H; y += 60) for (let x = 60; x < W; x += 60) c.fillRect(x, y, 3, 3);
    // jejak dakwat
    const M = 260, tail = 0.52; c.lineCap = 'round';
    for (let i = M; i > 0; i--) {
      const a = (i / M) * tail, p = path(t - a), q = path(t - a + tail / M), k = i / M, o = (1 - k) ** 1.3;
      c.strokeStyle = `rgba(90,220,255,${0.13 * o})`; c.lineWidth = 34; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
      c.strokeStyle = `rgba(${190 + 60 * (1 - k)},${245},255,${o})`; c.lineWidth = 3 + 7 * (1 - k); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
    }
    // titik data
    for (let i = 0; i < N; i++) {
      const [r1, r2, r3, r4] = R[i], age = (t * 1 + r1) % 1, born = t - age, p = path(born), e = Math.max(0, age - 0.12) / 0.88, f = e * e;
      const sx = 1560 + 120 * r2, sy = 150 + 130 * r3, sw = Math.sin(e * 7 + r4 * TAU) * 90 * e * (1 - e) * 2.4;
      const x = p[0] + (sx - p[0]) * f + (r2 - 0.5) * 60 * age + sw, y = p[1] + (sy - p[1]) * f + (r3 - 0.5) * 60 * age - sw * 0.8 - 130 * Math.sin(Math.PI * f);
      const o = Math.min(1, age * 9) * Math.min(1, (1 - age) * 7), z = (1.6 + r4 * 4.6) * (1 - 0.45 * f), [cr, cg, cb] = COL(age);
      c.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${o * 0.9})`; c.fillRect(x - z / 2, y - z / 2, z, z);
    }
    // penerima merah
    const rg = c.createRadialGradient(1620, 215, 4, 1620, 215, 260); rg.addColorStop(0, 'rgba(255,60,130,0.8)'); rg.addColorStop(0.25, 'rgba(255,40,120,0.28)'); rg.addColorStop(1, 'rgba(255,40,120,0)'); c.fillStyle = rg; c.fillRect(1340, -60, 560, 560);
    for (let i = 0; i < 4; i++) { const k = (t * 3 + i / 4) % 1; c.strokeStyle = `rgba(255,90,150,${Math.sin(Math.PI * k) * 0.8})`; c.lineWidth = 4; c.beginPath(); c.arc(1620, 215, 170 * (1 - k) + 16, 0, TAU); c.stroke(); }
    c.fillStyle = '#ffd6e6'; c.beginPath(); c.arc(1620, 215, 15, 0, TAU); c.fill();
    // pen
    const [px, py] = path(t), q = path(t + 0.01), tilt = -0.62 + Math.max(-0.16, Math.min(0.16, (q[0] - px) * 0.004));
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.save(); c.translate(px, py); c.rotate(0.35); c.scale(1, 0.3); c.beginPath(); c.ellipse(210, 30, 230, 60, 0, 0, TAU); c.fill(); c.restore();
    c.save(); c.translate(px, py); c.rotate(tilt + Math.PI / 2 - 0.35);
    // batang sepanjang -y
    const m = c.createLinearGradient(-34, 0, 34, 0); m.addColorStop(0, '#0f0f18'); m.addColorStop(0.22, '#8d93a8'); m.addColorStop(0.36, '#e9edf8'); m.addColorStop(0.55, '#4a4e60'); m.addColorStop(1, '#0c0c14');
    c.fillStyle = m; c.beginPath(); c.moveTo(-3, -4); c.lineTo(3, -4); c.lineTo(15, -66); c.lineTo(-15, -66); c.fill();
    const b = c.createLinearGradient(-36, 0, 36, 0); b.addColorStop(0, '#08060f'); b.addColorStop(0.28, '#4b3f78'); b.addColorStop(0.4, '#8b7cc4'); b.addColorStop(0.62, '#2b2347'); b.addColorStop(1, '#07050d');
    c.fillStyle = b; c.beginPath(); c.moveTo(-15, -66); c.lineTo(15, -66); c.quadraticCurveTo(34, -120, 34, -190); c.lineTo(34, -590); c.quadraticCurveTo(34, -622, 0, -622); c.quadraticCurveTo(-34, -622, -34, -590); c.lineTo(-34, -190); c.quadraticCurveTo(-34, -120, -15, -66); c.fill();
    c.fillStyle = m; c.fillRect(-35, -204, 70, 16); c.fillRect(-35, -512, 70, 10);
    c.fillStyle = '#12101f'; c.beginPath(); c.roundRect(-11, -480, 22, 190, 11); c.fill();
    for (let i = 0; i < 9; i++) { const v = 0.35 + 0.65 * Math.abs(Math.sin(TAU * (t * 5 + i * 0.13))); c.fillStyle = i < v * 9 ? '#ff4d8d' : '#3b2b4d'; c.fillRect(-6, -306 - i * 19, 12, 11); }
    const eg = c.createRadialGradient(0, -240, 1, 0, -240, 46); eg.addColorStop(0, 'rgba(255,77,120,1)'); eg.addColorStop(0.3, 'rgba(255,60,120,0.5)'); eg.addColorStop(1, 'rgba(255,60,120,0)'); c.fillStyle = eg; c.fillRect(-46, -286, 92, 92);
    c.restore();
    const tg = c.createRadialGradient(px, py, 2, px, py, 90); tg.addColorStop(0, 'rgba(230,255,255,1)'); tg.addColorStop(0.18, 'rgba(110,230,255,0.6)'); tg.addColorStop(1, 'rgba(60,180,255,0)'); c.fillStyle = tg; c.fillRect(px - 90, py - 90, 180, 180);
  }, [t]);
  return <AbsoluteFill style={{background: '#05040c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
