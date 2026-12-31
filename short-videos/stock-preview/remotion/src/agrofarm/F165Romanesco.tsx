import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Romanesco fraktal: kuntum dalam kuntum, umur bertambah 8 indeks setiap loop jadi pusaran sentiasa keluar. */
const GA = TAU * 0.381966, K = 8, N = 104, TW = ((K * GA) % TAU) > Math.PI ? ((K * GA) % TAU) - TAU : (K * GA) % TAU;
let bumps: HTMLCanvasElement[] | null = null;
const make = () => [['#f2ffb0', '#b5dc4e', '#5d9427', '#1d4a1c'], ['#dcf58c', '#94c43a', '#457c22', '#153a18'], ['#b8dd6a', '#6fa32e', '#2f611e', '#0e2c14'], ['#7fb045', '#46792a', '#1f4a1b', '#081d0e']].map((c) => {
  const k = document.createElement('canvas'); k.width = k.height = 96; const g = k.getContext('2d')!, r = g.createRadialGradient(34, 30, 2, 48, 48, 47);
  r.addColorStop(0, c[0]); r.addColorStop(0.32, c[1]); r.addColorStop(0.74, c[2]); r.addColorStop(1, c[3]); g.fillStyle = r; g.beginPath(); g.arc(48, 48, 47, 0, TAU); g.fill(); return k;
});
const SUB = Array.from({length: 60}, (_, i) => { const n = 59 - i, r = Math.sqrt(n / 59); return {a: n * GA, r, s: 0.05 + 0.2 * r, h: Math.pow(1 - r, 0.8)}; });
const drops = (() => { const r = mulberry32(7); return Array.from({length: 40}, () => ({x: r() * W, y: r() * H, r: 1 + r() * 3.4, p: r()})); })();

export const F165Romanesco: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    bumps ??= make();
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(1240, 520, 200, 1240, 520, 1400); bg.addColorStop(0, '#24513a'); bg.addColorStop(0.5, '#123027'); bg.addColorStop(1, '#07140f'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const d of drops) { g.globalAlpha = 0.2 + 0.2 * Math.sin(TAU * (t + d.p)); g.fillStyle = '#bfe58a'; g.beginPath(); g.arc(d.x, d.y, d.r, 0, TAU); g.fill(); }
    g.globalAlpha = 1; const cx = 1270, cy = 560;
    const sh = g.createRadialGradient(cx + 40, cy + 70, 420, cx + 40, cy + 70, 800); sh.addColorStop(0, 'rgba(2,10,6,.75)'); sh.addColorStop(1, 'rgba(2,10,6,0)'); g.fillStyle = sh; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * TAU + 0.2 + 0.03 * Math.sin(TAU * (t + i / 11)), l = 760 + 70 * Math.sin(i * 2.3);
      g.save(); g.translate(cx, cy + 20); g.rotate(a); const lg = g.createLinearGradient(400, -120, l, 160); lg.addColorStop(0, '#2c6a3c'); lg.addColorStop(0.6, '#3f8a4a'); lg.addColorStop(1, '#7fb868'); g.fillStyle = lg;
      g.beginPath(); g.moveTo(200, 0); g.bezierCurveTo(420, -240, l - 120, -210, l, -20); g.bezierCurveTo(l - 90, 190, 420, 220, 200, 0); g.fill();
      g.clip(); g.strokeStyle = 'rgba(214,240,180,.7)'; g.lineWidth = 9; g.beginPath(); g.moveTo(240, 0); g.quadraticCurveTo(l * 0.7, 14, l - 18, -18); g.stroke(); g.lineWidth = 3.5;
      for (let k = 0; k < 5; k++) for (const d of [-1, 1]) { g.beginPath(); g.moveTo(480 + k * 56, 4); g.quadraticCurveTo(540 + k * 52, d * 40, 566 + k * 48, d * (128 - k * 17)); g.stroke(); }
      g.restore();
    }
    g.fillStyle = sh; g.fillRect(0, 0, W, H);
    for (let j = N; j > -K; j--) {
      const a = j + t * K; if (a < 0.05 || a > N) continue;
      const u = a / N, r = 620 * Math.pow(u, 0.8), th = j * GA + t * TW, s = (6 + 118 * Math.pow(u, 0.3)) * Math.min(1, a * 1.4, (N - a) / 7);
      const X = cx + Math.cos(th) * r, Y = cy + Math.sin(th) * r * 0.93 - (1 - u) * 70, ox = Math.cos(th), oy = Math.sin(th), lit = -(ox * 0.6 + oy * 0.8) * u;
      const base = lit > 0.35 ? 0 : lit > -0.2 ? 1 : lit > -0.55 ? 2 : 3;
      g.globalAlpha = 0.5; g.fillStyle = '#06170c'; g.beginPath(); g.arc(X + 7, Y + 10, s * 0.98, 0, TAU); g.fill(); g.globalAlpha = 1;
      g.drawImage(bumps[3], X - s, Y - s, s * 2, s * 2);
      for (const q of SUB) {
        const b = q.a + th, px = X + Math.cos(b) * q.r * s * 0.8 + ox * q.h * s * 0.95 * u, py = Y + Math.sin(b) * q.r * s * 0.8 + oy * q.h * s * 0.8 * u - q.h * s * 0.42, z = q.s * s;
        const l2 = -(Math.cos(b) * 0.6 + Math.sin(b) * 0.8) * q.r, m = Math.max(0, Math.min(3, base + (l2 > 0.3 || q.h > 0.62 ? -1 : l2 < -0.35 ? 1 : 0) + (q.r > 0.9 ? 1 : 0)));
        g.drawImage(bumps[m], px - z, py - z, z * 2, z * 2);
      }
    }
    const v = g.createLinearGradient(0, 0, W, H); v.addColorStop(0, 'rgba(240,255,190,.12)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,12,6,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
