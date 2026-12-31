import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Koklea: tiub berlingkar dua setengah pusingan, gelombang emas merambat dari tapak ke puncak; unjuran 3D kiraan sendiri. */
const N = 520, TURN = 2.75;
export const D156CochleaWave: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(1230, 500, 60, 1000, 540, 1250); q.addColorStop(0, '#4a2a78'); q.addColorStop(0.45, '#24123f'); q.addColorStop(1, '#0c0618'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const CX = 1210, CY = 560, tl = 0.98 + 0.05 * Math.sin(TAU * t), ct = Math.cos(tl), st = Math.sin(tl), sw = 0.1 * Math.sin(TAU * t);
    const P = (u: number) => { const a = -Math.PI / 2 + u * TURN * TAU + sw, r = 400 * (1 - u) ** 0.86 * 0.93 + 34, z = 250 * u ** 1.15 - 90; const x = Math.cos(a) * r, y = Math.sin(a) * r; return {x: CX + x, y: CY + y * ct - z * st, d: y * st + z * ct, r: 88 * (1 - u) ** 0.62 + 15, a}; };
    const S = Array.from({length: N + 1}, (_, i) => ({u: i / N, ...P(i / N)})); const inlet = Array.from({length: 90}, (_, i) => { const k = 1 - i / 90, p = S[0], n = S[2], dx = p.x - n.x, dy = p.y - n.y, l = Math.hypot(dx, dy); return {u: -k * 0.45, x: p.x + (dx / l) * k * 1300, y: p.y + (dy / l) * k * 1300 - 40 * k * k, d: p.d - 1, r: p.r * (1 + 0.1 * k), a: p.a}; });
    const env = (u: number) => { let m = 0; for (let k = 0; k < 5; k++) { const c = -0.6 + ((t * 4 + k) % 5) * 0.36; m += Math.exp(-(((u - c) / 0.075) ** 2)); } return Math.min(1, m); };
    // bayang
    g.save(); g.translate(CX + 10, 960); g.scale(1, 0.16); q = g.createRadialGradient(0, 0, 20, 0, 0, 520); q.addColorStop(0, 'rgba(0,0,0,0.55)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-540, -540, 1080, 1080); g.restore();
    const A = [...inlet, ...S];
    for (let i = 0; i < A.length - 1; i++) { const p = A[i], n = A[i + 1], m = A[Math.max(0, i - 1)], n2 = A[Math.min(A.length - 1, i + 2)], nr = (a: {x: number; y: number}, b: {x: number; y: number}) => { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l, dx / l, dy / l]; }, [ax, ay] = nr(m, n), [bx, by, ux, uy] = nr(p, n2), k = env(p.u), li = 0.74 + 0.3 * ((p.d + 420) / 840), r = p.r * (1 + 0.05 * k), r2 = n.r * (1 + 0.05 * env(n.u)), up = 1, hp = 0.5 + 0.22 * ay;
      const x0 = p.x + ax * up * r, y0 = p.y + ay * up * r, x1 = p.x - ax * up * r, y1 = p.y - ay * up * r, X0 = n.x + bx * up * r2 + ux * 1.4, Y0 = n.y + by * up * r2 + uy * 1.4, X1 = n.x - bx * up * r2 + ux * 1.4, Y1 = n.y - by * up * r2 + uy * 1.4;
      q = g.createLinearGradient(x0, y0, x1, y1); const c = (a: number[], b: number[]) => `rgb(${a.map((v, j) => Math.round(Math.min(255, (v + (b[j] - v) * k * 0.8) * li))).join()})`; q.addColorStop(0, c([40, 18, 78], [120, 50, 60])); q.addColorStop(0.06, c([96, 58, 156], [212, 120, 62])); q.addColorStop(hp - 0.17, c([150, 104, 208], [255, 190, 90])); q.addColorStop(hp, c([222, 192, 255], [255, 244, 200])); q.addColorStop(hp + 0.17, c([150, 104, 208], [255, 190, 90])); q.addColorStop(0.94, c([96, 58, 156], [212, 120, 62])); q.addColorStop(1, c([36, 16, 72], [110, 44, 60])); g.fillStyle = q; g.beginPath(); g.moveTo(x0, y0); g.lineTo(X0, Y0); g.lineTo(X1, Y1); g.lineTo(x1, y1); g.fill();
      if (i % 3 === 0) { const amp = r * 0.34 * k * Math.sin(TAU * (p.u * 22 - t * 24)); g.strokeStyle = `rgba(255,${Math.round(216 + 30 * k)},${Math.round(150 + 60 * k)},${0.3 + 0.7 * k})`; g.lineWidth = 3.4; g.beginPath(); g.moveTo(p.x - ax * ay * r * 0.1, p.y - ay * ay * r * 0.1); g.lineTo(p.x - ax * ay * (r * 0.5 + amp), p.y - ay * ay * (r * 0.5 + amp)); g.stroke(); } }
    const tip = A[A.length - 1]; g.fillStyle = '#e9d2ff'; g.beginPath(); g.arc(tip.x, tip.y, tip.r, 0, TAU); g.fill();
    // gelang bunyi menyusuri salur masuk
    for (let k = 0; k < 5; k++) { const u = (k / 5 + t * 4) % 1, p = inlet[Math.min(89, Math.floor(u * 89))]; g.strokeStyle = `rgba(255,216,140,${0.85 * Math.sin(Math.PI * u)})`; g.lineWidth = 7; g.beginPath(); g.ellipse(p.x, p.y, 22, p.r + 26, 0, 0, TAU); g.stroke(); }
    for (let i = 0; i < 44; i++) { const u = (i * 0.618 + t) % 1; g.fillStyle = `rgba(214,184,255,${0.5 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc((i * 271) % W, 1060 - u * 1040, 1.5 + (i % 3), 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#0c0618'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
