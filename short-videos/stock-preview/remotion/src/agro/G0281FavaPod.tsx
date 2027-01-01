import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0281FavaPod: React.FC = () => {
  const t = useT();
  const F = useMemo(() => { const r = mulberry32(77); return {bg: R(2600).map(() => [r() * W, r() * H, r() * TAU, 12 + r() * 30, r()]), rim: R(1500).map(() => [r(), r(), r(), r()]), b: R(7).map(() => R(150).map(() => [Math.sqrt(r()), r() * TAU, r()]))}; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#efe9dd'; g.fillRect(0, 0, W, H); g.lineCap = 'round'; for (const [x, y, a, l, k] of F.bg) { g.strokeStyle = k > 0.5 ? 'rgba(255,255,255,.65)' : 'rgba(205,194,172,.4)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, l, a, a + 1.6); g.stroke(); }
    const X = (u: number) => 170 + u * 1580, Yc = (u: number) => 690 + Math.sin(u * Math.PI) * 70, hw = (u: number) => 158 * Math.pow(Math.sin(Math.PI * (0.03 + u * 0.94)), 0.42) * (1 + 0.05 * Math.cos(u * 7 * TAU + 3.3));
    const shp = (k: number, o: number) => { g.beginPath(); for (let i = 0; i <= 80; i++) g.lineTo(X(i / 80), Yc(i / 80) - hw(i / 80) * k + o); for (let i = 80; i >= 0; i--) g.lineTo(X(i / 80), Yc(i / 80) + hw(i / 80) * k + o); g.closePath(); };
    g.fillStyle = 'rgba(120,104,76,.28)'; shp(1.06, 34); g.fill(); const q = g.createLinearGradient(0, 540, 0, 920); q.addColorStop(0, '#9cc85e'); q.addColorStop(1, '#4f8738'); g.fillStyle = q; shp(1, 0); g.fill();
    for (const [u, v, a, k] of F.rim) { const s = v > 0.5 ? 1 : -1, x = X(u), y = Yc(u) + s * hw(u) * (0.8 + k * 0.24); g.strokeStyle = ['rgba(190,224,130,.5)', 'rgba(70,120,50,.45)', 'rgba(130,180,80,.5)'][Math.floor(a * 3)]; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 10 + a * 20, x + 26, y + (a - 0.5) * 24); g.stroke(); }
    g.fillStyle = '#dfe8c6'; shp(0.78, 4); g.fill(); g.fillStyle = '#fbfbef'; shp(0.72, 8); g.fill(); for (const [u, v, a] of F.rim) { const x = X(0.03 + u * 0.94), y = Yc(u) + (v * 2 - 1) * hw(u) * 0.7 + 8; g.strokeStyle = a > 0.5 ? 'rgba(255,255,255,.9)' : 'rgba(196,206,170,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 9 + a * 10, a * 6, a * 6 + 1.9); g.stroke(); }
    R(6).forEach((i) => { const u = 0.115 + i * 0.154, k = hold(t - i * 0.07 + 0.1, 0.05, 0.25, 0.45, 0.7), sq = pulse(t - i * 0.07 + 0.1, 0.72, 0.025) * 0.12, x = X(u), y = Yc(u) + 6 - k * 300, r0 = 88 - Math.abs(i - 2.5) * 5; g.fillStyle = `rgba(120,140,80,${0.42 - k * 0.22})`; g.beginPath(); g.ellipse(x, Yc(u) + 26, r0 * (1.06 - k * 0.3), r0 * (0.8 - k * 0.3), 0, 0, TAU); g.fill(); g.save(); g.translate(x, y); g.rotate(k * (i % 2 ? 0.7 : -0.7) + wave(t, 1, i * 0.1) * 0.05); g.scale(1 + sq, 0.84 - sq); const m = g.createRadialGradient(-26, -34, 6, 0, 0, r0 * 1.1); m.addColorStop(0, '#d3ee9c'); m.addColorStop(0.5, '#98c75c'); m.addColorStop(1, '#5d963e'); g.fillStyle = m; g.beginPath(); g.moveTo(-r0, 4); g.bezierCurveTo(-r0, -r0 * 1.05, -14, -r0 * 1.1, 4, -r0 * 0.88); g.bezierCurveTo(40, -r0 * 1.1, r0 * 1.04, -r0 * 0.8, r0, 6); g.bezierCurveTo(r0 * 0.9, r0 * 1.1, -r0 * 0.9, r0 * 1.1, -r0, 4); g.fill(); for (const [d, a, c] of F.b[i]) { const px0 = Math.cos(a) * d * r0 * 0.94, py = Math.sin(a) * d * r0 * 0.9; g.strokeStyle = c > 0.55 ? 'rgba(226,246,180,.45)' : 'rgba(74,120,46,.3)'; g.lineWidth = 1.9; g.beginPath(); g.arc(px0, py, 7 + c * 10, c * 20, c * 20 + 1.8); g.stroke(); } g.strokeStyle = '#3f5a2c'; g.lineWidth = 9; g.beginPath(); g.moveTo(-20, -r0 * 0.9); g.quadraticCurveTo(4, -r0 * 0.74, 28, -r0 * 0.92); g.stroke(); g.restore(); });
    g.strokeStyle = '#5f9a40'; g.lineWidth = 22; g.beginPath(); g.moveTo(184, 690); g.quadraticCurveTo(110, 680, 70, 630); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(1742, 694); g.quadraticCurveTo(1800, 690, 1830, 660); g.stroke();
  };
  return <Cv draw={draw} />;
};
