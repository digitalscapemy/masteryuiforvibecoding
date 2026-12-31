import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tirai kalungan marigold: untaian beralun tiga lapis kedalaman, tengah terbuka untuk teks. */
let SPR: HTMLCanvasElement[] | null = null;
const flower = (c: string[], seed: number) => {
  const k = document.createElement('canvas'), S = 220; k.width = k.height = S; const g = k.getContext('2d')!, r = mulberry32(seed); g.translate(S / 2, S / 2);
  const sh = g.createRadialGradient(8, 14, 40, 8, 14, 108); sh.addColorStop(0, 'rgba(50,6,6,.6)'); sh.addColorStop(1, 'rgba(50,6,6,0)'); g.fillStyle = sh; g.beginPath(); g.arc(0, 0, 109, 0, TAU); g.fill();
  for (let q = 7; q >= 0; q--) { const R = 12 + q * 11.5, n = 7 + q * 4; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + q * 0.7 + r() * 0.12, L = 21 + q * 1.1, X = Math.cos(a) * R, Y = Math.sin(a) * R, lit = -(Math.cos(a) * 0.55 + Math.sin(a) * 0.83) * (R / 95); g.save(); g.translate(X, Y); g.rotate(a); const m = lit > 0.35 ? 0 : lit > -0.15 ? 1 : lit > -0.6 ? 2 : 3; g.fillStyle = c[3]; g.beginPath(); g.ellipse(-3, 2, L * 0.74, L * 0.66, 0, 0, TAU); g.fill(); g.fillStyle = c[m]; g.beginPath(); for (let j = 0; j <= 16; j++) { const b = (j / 16) * TAU, rr = L * 0.64 * (1 + 0.13 * Math.cos(5 * b + q)); j ? g.lineTo(Math.cos(b) * rr, Math.sin(b) * rr * 0.92) : g.moveTo(rr, 0); } g.fill(); g.strokeStyle = c[Math.max(0, m - 1)]; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, L * 0.5, -0.9, 0.9); g.stroke(); g.restore(); } }
  return k;
};
const PAL = [['#ffd76a', '#fdb021', '#ec8a0c', '#a84a06'], ['#fff09a', '#ffd93b', '#f3b414', '#b57408'], ['#ff9b62', '#f2602a', '#cf3a14', '#7d1a0c']];
type St = {x: number; z: number; n: number; s: number; p: number; k: number};
const STR: St[] = (() => { const r = mulberry32(25), o: St[] = []; for (const [z, N, s] of [[0, 25, 25], [1, 19, 39], [2, 11, 60]] as const) for (let i = 0; i < N; i++) { const x = ((i + 0.5) / N) * (W + 120) - 60 + (r() - 0.5) * 16, d = Math.abs(x - W / 2) / (W / 2), full = z === 0 ? 0.34 + 0.75 * d ** 1.6 : z === 1 ? 0.2 + 1.0 * d ** 1.7 : 0.05 + 1.25 * d ** 2.3; if (z === 2 && d < 0.42) continue; o.push({x, z, n: Math.max(3, Math.round((H * full) / (s * 1.56))), s, p: r() * 0.12, k: i}); } return o; })();
const BOK = (() => { const r = mulberry32(4); return Array.from({length: 34}, () => ({x: r() * W, y: r() * H, r: 20 + r() * 80, p: r(), c: r() > 0.5})); })();
const PET = (() => { const r = mulberry32(52); return Array.from({length: 36}, () => ({x: r() * W, y: r(), s: 6 + r() * 11, p: r(), a: r() * TAU, c: Math.floor(r() * 3)})); })();

export const F191MarigoldGarland: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    SPR ??= PAL.flatMap((c, i) => [flower(c, i * 5 + 1), flower(c, i * 5 + 2)]); const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    const bg = g.createRadialGradient(W / 2, 620, 60, W / 2, 560, 1150); bg.addColorStop(0, '#c2354a'); bg.addColorStop(0.45, '#861a36'); bg.addColorStop(1, '#350818'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (const b of BOK) { g.globalAlpha = 0.1 + 0.07 * wave(t, 1, b.p); g.fillStyle = b.c ? '#ffb65c' : '#ff7a6a'; g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
    const petals = (half: number) => PET.forEach((p, i) => { if (i % 2 !== half) return; const y = (p.y + t) % 1; g.save(); g.translate(p.x + wave(t, 2, p.p) * 40, y * (H + 60) - 30); g.rotate(p.a + TAU * t * (i % 3 ? 1 : -1)); g.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(TAU * (t * 2 + p.p)))); g.fillStyle = PAL[p.c][1]; g.beginPath(); g.moveTo(0, -p.s); g.bezierCurveTo(p.s, -p.s, p.s, p.s, 0, p.s); g.bezierCurveTo(-p.s * 0.7, p.s * 0.4, -p.s * 0.7, -p.s * 0.6, 0, -p.s); g.fill(); g.restore(); });
    for (let z = 0; z < 3; z++) {
      for (const s of STR) if (s.z === z) {
        const pt = (i: number) => { const u = (i + 1) / 16, w = (wave(t, 1, s.p - u * 0.12 + s.x / 5200) * 30 + wave(t, 2, s.p * 2 - u * 0.2 + s.x / 2600) * 11) * Math.pow(u, 1.25) * (s.s / 32); return [s.x + w, -14 + i * s.s * 1.56]; };
        g.strokeStyle = '#5b2a12'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= s.n; i++) { const [x, y] = pt(i); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
        for (let i = 0; i < s.n; i++) { const [x, y] = pt(i), c = (i + s.k) % 7 === 3 ? 2 : (s.k + Math.floor(i / 3)) % 2, d = s.s * 1.18; g.save(); g.translate(x, y); g.rotate(i * 1.3 + s.k); g.drawImage(SPR![c * 2 + (i % 2)], -d, -d, d * 2, d * 2); g.restore(); }
        const [x, y] = pt(s.n), [x0, y0] = pt(s.n - 1), a = Math.atan2(y - y0, x - x0) - Math.PI / 2; g.save(); g.translate(x, y - s.s * 0.3); g.rotate(a * 1.5); for (const d of [-0.62, 0.62, 0]) { g.save(); g.rotate(d); g.fillStyle = d ? '#3f7d35' : '#6aa845'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(s.s * 0.5, s.s * 0.5, s.s * 0.35, s.s * 1.3, 0, s.s * 1.75); g.bezierCurveTo(-s.s * 0.35, s.s * 1.3, -s.s * 0.5, s.s * 0.5, 0, 0); g.fill(); g.strokeStyle = 'rgba(225,245,170,.6)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, s.s * 1.5); g.stroke(); g.restore(); } g.restore();
      }
      if (z < 2) { petals(z); g.fillStyle = ['rgba(92,12,32,.4)', 'rgba(70,8,26,.2)'][z]; g.fillRect(0, 0, W, H); }
    }
    const top = g.createLinearGradient(0, 0, 0, 300); top.addColorStop(0, 'rgba(40,4,14,.55)'); top.addColorStop(1, 'rgba(40,4,14,0)'); g.fillStyle = top; g.fillRect(0, 0, W, 300);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
