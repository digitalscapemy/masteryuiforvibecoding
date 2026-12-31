import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Canvas kawanan: ratusan anak panah mengikut laluan berkala; panik merah merebak, semua membelok serentak. */
const P = (() => { const r = mulberry32(9); return Array.from({length: 620}, () => { const a = r() * TAU, d = Math.sqrt(r()); return {ox: Math.cos(a) * d, oy: Math.sin(a) * d, p: (r() - 0.5) * 0.05, z: r(), w: r()}; }); })();
const lead = (t: number) => [760 + 470 * Math.sin(TAU * t) + 60 * Math.sin(TAU * 3 * t + 1), 540 + 250 * Math.sin(TAU * 2 * t + 0.4) + 40 * Math.cos(TAU * 3 * t)];
export const W463HerdSwarm: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createRadialGradient(760, 540, 80, 860, 540, 1250); g.addColorStop(0, '#15305a'); g.addColorStop(0.5, '#0b1a38'); g.addColorStop(1, '#040916'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(120,170,230,.07)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(760, 540, 120 + i * 130, 0, TAU); c.stroke(); }
    const at = (q: (typeof P)[0], s: number) => { const l = lead(s + q.p), a = lead(s + q.p + 0.01), b = lead(s + q.p - 0.01), h = Math.atan2(a[1] - b[1], a[0] - b[0]), sp = Math.hypot(a[0] - b[0], a[1] - b[1]) / 60, sq = 0.62 + 0.38 * Math.sin(TAU * 2 * s + 1.2), L = 250 * (0.75 + 0.45 * sp), B = 150 * (0.65 + 0.6 * sq), x = q.ox * L, y = q.oy * B + 26 * Math.sin(TAU * (3 * s + q.w)); return [l[0] + Math.cos(h) * x - Math.sin(h) * y, l[1] + Math.sin(h) * x + Math.cos(h) * y, h]; };
    // gelombang panik: fasa ikut kedudukan sepanjang kawanan
    for (const q of [...P].sort((m, n) => m.z - n.z)) {
      const a = at(q, t), b = at(q, t + 0.004), e = at(q, t - 0.004), h = Math.atan2(b[1] - e[1], b[0] - e[0]);
      const pn = Math.max(0, Math.sin(TAU * (2 * t - (1 - q.ox) * 0.11 + 0.2))) ** 5, sc = (0.5 + 0.75 * q.z) * (1 + 0.35 * pn), al = 0.35 + 0.65 * q.z;
      c.globalAlpha = al * 0.5; c.strokeStyle = pn > 0.4 ? '#ff5a48' : '#37b9c9'; c.lineWidth = 2.4 * sc; c.beginPath(); for (let k = 1; k <= 6; k++) { const z = at(q, t - k * 0.0035); c.lineTo(z[0], z[1]); } c.stroke();
      c.globalAlpha = al; const m = (u: number, v: number) => Math.round(u + (v - u) * pn); c.fillStyle = `rgb(${m(110 + 90 * q.w, 255)},${m(226, 84)},${m(222, 66)})`; c.save(); c.translate(a[0], a[1]); c.rotate(h); c.scale(sc, sc); c.beginPath(); c.moveTo(19, 0); c.lineTo(-12, -10.5); c.lineTo(-5, 0); c.lineTo(-12, 10.5); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,10,30,.28)'; c.beginPath(); c.moveTo(19, 0); c.lineTo(-5, 0); c.lineTo(-12, 10.5); c.closePath(); c.fill(); c.restore();
    }
    c.globalAlpha = 1; for (let i = 0; i < 70; i++) { const x = (i * 283) % 1920, y = (i * 197) % 1080; c.fillStyle = `rgba(170,210,255,${0.14 + 0.12 * wave(t, 1 + (i % 3), i * 0.17)})`; c.beginPath(); c.arc(x, y, 1.6, 0, TAU); c.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#040916'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
