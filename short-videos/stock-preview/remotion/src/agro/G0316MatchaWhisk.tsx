import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ball = (g: CanvasRenderingContext2D, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); q.addColorStop(0, hi); q.addColorStop(0.45, mid); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

export const G0316MatchaWhisk: React.FC = () => {
  const t = useT();
  const pr = useMemo(() => { const r = mulberry32(34); return R(330).map(() => [Math.sqrt(r()), r() * TAU, r(), r()]); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#f3ecdc'; g.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(150,130,90,${r() * 0.13})`; g.lineWidth = 1 + r(); const x = r() * W, y = r() * H, a = r() * 6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20, x + Math.cos(a + 0.6) * 42, y + Math.sin(a + 0.6) * 42); g.stroke(); }
    const cx = 1290, cy = 560; for (let i = 0; i < 70; i++) { const q = 470 + (i % 35) * 2.3, a0 = -2.4 + r() * 0.16, a1 = a0 + 5.5 - r() * 0.9 * (i % 35) / 20; g.strokeStyle = `rgba(28,26,24,${0.1 + r() * 0.34})`; g.lineWidth = 1 + r() * 3.4; g.beginPath(); g.arc(cx, cy, q, a0, a1); g.stroke(); }
    g.fillStyle = 'rgba(60,46,20,.3)'; g.beginPath(); g.arc(cx + 26, cy + 38, 412, 0, TAU); g.fill(); ball(g, cx, cy, 410, '#5f5a56', '#2b2826', '#0f0e0d'); for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(${i % 2 ? '120,112,100' : '10,9,8'},.3)`; g.lineWidth = 2 + (i % 4); g.beginPath(); g.arc(cx + Math.sin(i) * 3, cy + Math.cos(i * 2) * 3, 356 + i * 2, i, i + 2.6); g.stroke(); } g.fillStyle = '#171615'; g.beginPath(); g.arc(cx, cy, 352, 0, TAU); g.fill();
    const wk = hold(t, 0.03, 0.08, 0.7, 0.78), fo = hold(t, 0.08, 0.66, 0.8, 0.99), zz = TAU * t * 30, wx = cx + Math.sin(zz) * 96 * wk + 20, wy = cy + 30 + Math.sin(TAU * t * 2) * 84 * wk, ms = (1 - wk) ;
    const m = g.createRadialGradient(cx - 90, cy - 110, 30, cx, cy, 320); m.addColorStop(0, '#a9c64a'); m.addColorStop(0.7, '#6f9a2c'); m.addColorStop(1, '#3f651a'); g.fillStyle = m; g.beginPath(); g.arc(cx, cy, 316, 0, TAU); g.fill(); g.save(); g.beginPath(); g.arc(cx, cy, 314, 0, TAU); g.clip();
    for (let i = 0; i < 46; i++) { const a = i * 0.137 * TAU + Math.sin(TAU * t) * 0.3, q = 40 + (i * 47) % 260; g.strokeStyle = i % 3 ? 'rgba(198,220,110,.3)' : 'rgba(60,96,20,.25)'; g.lineWidth = 6 + (i % 5) * 3; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, q, a, a + 0.7 + (i % 4) * 0.2); g.stroke(); }
    for (const [q, a, k, z] of pr) { const th = k * 0.8, f = ss(th, th + 0.2, fo); if (f <= 0) continue; const an = a + 0.25 * Math.sin(TAU * t + z * 3), x = cx + Math.cos(an) * q * 292, y = cy + Math.sin(an) * q * 292, s = (7 + z * 21) * f; g.fillStyle = 'rgba(96,130,40,.35)'; g.beginPath(); g.arc(x + 2, y + 4, s, 0, TAU); g.fill(); g.fillStyle = ['#d3e48a', '#c1d871', '#e2eda6'][Math.floor(z * 3)]; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,235,.7)'; g.beginPath(); g.arc(x - s * 0.3, y - s * 0.35, s * 0.22, 0, TAU); g.fill(); }
    for (let i = 0; i < 3; i++) { const u = fr(t * 15 + i / 3); g.strokeStyle = `rgba(232,244,180,${0.5 * (1 - u) * wk})`; g.lineWidth = 7; g.beginPath(); g.ellipse(wx, wy, 60 + u * 130, 50 + u * 110, 0, 0, TAU); g.stroke(); } g.restore();
    g.strokeStyle = 'rgba(200,190,170,.4)'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, 380, 3.3, 4.6); g.stroke();
    const hx = wx + 250 + ms * 60, hy = wy - 330 - ms * 110, lx = wx + ms * 70, ly = wy - ms * 150, ang = Math.atan2(ly - hy, lx - hx), L = Math.hypot(lx - hx, ly - hy); g.save(); g.translate(hx + 30, hy + 50); g.rotate(ang - Math.PI / 2); g.fillStyle = 'rgba(20,16,8,.25)'; g.fillRect(-34, -40, 68, L * 0.5); g.restore(); g.save(); g.translate(hx, hy); g.rotate(ang - Math.PI / 2); const tip = L + 20; for (const pass of [0, 1]) for (let i = 0; i < 46; i++) { const u = i / 45, sgn = u * 2 - 1, sp = Math.sin(zz + Math.PI / 2) * 16 * wk; g.strokeStyle = pass ? (i % 2 ? '#ecd9a0' : '#cfb26c') : '#8a6c34'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(sgn * 32, L * 0.46); g.bezierCurveTo(sgn * (pass ? 84 : 66), L * 0.66, sgn * (pass ? 80 : 60) + sp * 0.4, tip * 0.9, sgn * (pass ? 52 : 36) + sp, tip + (1 - sgn * sgn) * 22 - 10); g.stroke(); } const h = g.createLinearGradient(-34, 0, 34, 0); h.addColorStop(0, '#a8863f'); h.addColorStop(0.35, '#f4e3ad'); h.addColorStop(1, '#8f6e30'); g.fillStyle = h; g.beginPath(); g.roundRect(-33, -60, 66, L * 0.5 + 60, 12); g.fill(); g.strokeStyle = 'rgba(110,80,30,.5)'; g.lineWidth = 2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 12, -50); g.lineTo(i * 12, L * 0.46); g.stroke(); } g.strokeStyle = '#2b2420'; g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-34, L * 0.46 + i * 8); g.quadraticCurveTo(0, L * 0.46 + 8 + i * 8, 34, L * 0.46 + i * 8); g.stroke(); } g.restore();
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(122,160,44,.5)'; g.beginPath(); g.arc(700 + r() * 230, 900 + r() * 120, 1 + r() * 5, 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
