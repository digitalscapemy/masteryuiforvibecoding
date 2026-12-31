import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kaleidoskop emosi: serpihan kaca berwarna dipantul dalam dua belas sektor, corak berubah perlahan, tepi gelap. */
const C = ['#ff4f7b', '#ffb02e', '#2ec4b6', '#5b5bf0', '#ff7f50', '#9be564', '#e056fd', '#48b8ff'], N = 12;
export const D199MindKaleidoscope: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useRef<HTMLCanvasElement | null>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!, RD = 520, A = Math.PI / N, SW = 1060, SH = 340; if (!off.current) { off.current = document.createElement('canvas'); off.current.width = SW; off.current.height = SH; }
    // satu sektor dilukis pada kanvas kecil (skala 2), kemudian dicermin
    const s = off.current.getContext('2d', {willReadFrequently: true})!; s.setTransform(2, 0, 0, 2, 0, 20); s.clearRect(0, -10, SW, SH); s.lineJoin = 'round'; s.fillStyle = '#20124a'; s.fillRect(0, -10, 540, 180);
    const pt = (r: number, a: number) => [Math.cos(a) * r, Math.sin(a) * r];
    for (let i = 0; i < 26; i++) { const r = 26 + ((i * 61) % 490), a0 = ((i * 0.37) % 1) * A, a = a0 + 0.16 * Math.sin(TAU * (t + i * 0.19)), rr = r + 34 * Math.sin(TAU * ((1 + (i % 2)) * t + i * 0.31)), z = 34 + (i % 5) * 15 + rr * 0.07, sp = (i % 2 ? 1 : -1) * TAU * t + i, [x, y] = pt(rr, a), n = 3 + (i % 4), c = C[i % 8]; s.beginPath(); for (let k = 0; k < n; k++) { const b = sp + (k / n) * TAU, q = z * (k % 2 && n > 4 ? 0.55 : 1); s.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } s.closePath(); const G = s.createLinearGradient(x - z, y - z, x + z, y + z); G.addColorStop(0, '#ffffff'); G.addColorStop(0.28, c); G.addColorStop(1, C[(i + 3) % 8]); s.globalAlpha = 0.8; s.fillStyle = G; s.fill(); s.globalAlpha = 0.9; s.strokeStyle = 'rgba(255,255,255,0.75)'; s.lineWidth = 1.6; s.stroke(); }
    s.globalAlpha = 1; for (let i = 0; i < 12; i++) { const [x, y] = pt(50 + i * 40, A * (0.5 + 0.5 * Math.sin(TAU * (t + i * 0.21)))); s.fillStyle = i % 2 ? '#fff3c4' : '#20124a'; s.beginPath(); s.arc(x, y, 5 + (i % 3) * 3, 0, TAU); s.fill(); }
    g.setTransform(2, 0, 0, 2, 0, 0); let q: CanvasGradient = g.createRadialGradient(960, 540, 300, 960, 540, 1150); q.addColorStop(0, '#2a1a5e'); q.addColorStop(0.5, '#120a2c'); q.addColorStop(1, '#05030f'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const wheel = (cx: number, cy: number, sc: number, rot: number) => { for (let i = 0; i < N * 2; i++) { g.save(); g.translate(cx, cy); g.scale(sc, sc); g.rotate(rot + Math.floor(i / 2) * 2 * A); if (i % 2) g.scale(1, -1); g.beginPath(); g.moveTo(-0.5, -0.4); g.lineTo(RD, -0.8); g.arc(0, 0, RD, -0.0015, A + 0.0025); g.lineTo(-0.5, 0.4); g.closePath(); g.clip(); g.drawImage(off.current!, 0, -10, SW / 2, SH / 2); g.restore(); } };
    const rot = (TAU / N) * t; wheel(960, 540, 0.985, rot);
    q = g.createRadialGradient(960, 540, 250, 960, 540, 516); q.addColorStop(0, 'rgba(8,4,26,0)'); q.addColorStop(1, 'rgba(8,4,26,0.55)'); g.fillStyle = q; g.beginPath(); g.arc(960, 540, 514, 0, TAU); g.fill();
    // gelang loyang tiub
    for (const [r, w, c] of [[518, 20, '#8a5a24'], [518, 12, '#e8b765'], [514, 3, '#fff0c6']] as [number, number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(960, 540, r, 0, TAU); g.stroke(); }
    q = g.createRadialGradient(960, 540, 0, 960, 540, 120); q.addColorStop(0, `rgba(255,250,220,${0.6 + 0.25 * Math.sin(TAU * 2 * t)})`); q.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = q; g.beginPath(); g.arc(960, 540, 120, 0, TAU); g.fill();
    for (let i = 0; i < 50; i++) { const sd = i % 2 ? 1 : -1, u = (i * 0.618 + t) % 1, x = 960 + sd * (560 + ((i * 83) % 400)), y = H - u * H, z = 5 + (i % 4) * 4; g.save(); g.translate(x, y); g.rotate(i + TAU * t * sd); g.globalAlpha = 0.6 * Math.sin(Math.PI * u); g.fillStyle = C[i % 8]; g.beginPath(); g.moveTo(0, -z); g.lineTo(z * 0.9, z * 0.7); g.lineTo(-z * 0.9, z * 0.6); g.fill(); g.restore(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#120a2c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
