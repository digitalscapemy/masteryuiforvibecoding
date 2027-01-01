import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0396CrotonAutumn: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(96); return {b: R(900).map(() => [r() * 1980 - 30, r() * 1120 - 20, r(), r(), r()]), l: R(210).map(() => [r(), r() * 2 - 1, r(), r()])}; }, []);
  const PA = ['#d9202c', '#f56a1c', '#ffc61c', '#f2e24a', '#6fb52c', '#1f7a3f', '#2c4a9c', '#6a2c8f', '#b01f6a', '#e0304c'];
  const LF = [[1120, 960, -58, 0.95], [1870, 900, 62, 1.0], [1230, 1040, -36, 1.12], [1790, 1020, 42, 1.14], [1000, 1060, -82, 0.86], [1930, 1070, 84, 0.8], [1330, 1040, -19, 1.24], [1680, 1030, 23, 1.26], [1500, 1050, 2, 1.38], [1390, 1110, -48, 0.8], [1620, 1110, 50, 0.8], [1505, 1120, -8, 0.78]];
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#f5bf2c'; g.fillRect(0, 0, W, H); g.lineCap = 'round'; for (const [x, y, a, b, c] of D.b) { const q = Math.sin(x / 300 + 1) * 0.6 + Math.cos(y / 240) * 0.6 + Math.sin(TAU * t + x / 400) * 0.06, l = 60 + a * 70; g.strokeStyle = ['#f9cc3c', '#f2b31f', '#ffdb66', '#eda616', '#fbd24f'][Math.floor(c * 5)]; g.lineWidth = 20 + b * 16; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l); g.stroke(); }
    for (let i = 0; i < 60; i++) { const [, , a, b, c] = D.b[i * 9], x = 760 + a * 1200, y = 950 + b * 130; g.strokeStyle = ['#2c4a9c', '#3f6bc4', '#1c2f6b', '#6a2c8f'][Math.floor(c * 4)]; g.lineWidth = 32; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 110, y + 8); g.stroke(); }
    LF.forEach(([x, y, a, s], n) => { g.save(); g.translate(x, y); g.rotate((a + wave(t, 1, n * 0.13) * 2.6) / 57.3); g.scale(s, s); const L = 680, wd = (u: number) => 96 * Math.pow(Math.sin(Math.PI * Math.min(0.99, 0.09 + u * 0.9)), 0.75); const sh = (o: number) => { g.beginPath(); for (let i = 0; i <= 20; i++) g.lineTo(-wd(i / 20) * o, -i / 20 * L); for (let i = 20; i >= 0; i--) g.lineTo(wd(i / 20) * o, -i / 20 * L); g.closePath(); }; g.fillStyle = 'rgba(120,50,20,.28)'; g.save(); g.translate(20, 24); sh(1.06); g.fill(); g.restore(); g.fillStyle = '#1c2f4c'; sh(1.1); g.fill(); g.fillStyle = PA[(n * 3 + 5) % 10]; sh(1); g.fill();
      for (const [u, v, c, e] of D.l) { const w = wd(u) * 0.84, X = v * w, Y = -u * L, m = v > 0 ? 1 : -1, ph = (u * 0.9 + Math.abs(v) * 0.38 + c * 0.16 + n * 0.23 - t) * 10, i0 = ((Math.floor(ph) % 10) + 10) % 10, col = mix(PA[i0], PA[(i0 + 1) % 10], ss(0.55, 1, fr(ph))), an = -Math.PI / 2 + m * 0.85, l = 24 + e * 20; g.strokeStyle = col; g.lineWidth = 11 + c * 7; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(an) * l * (1 - Math.abs(v) * 0.5), Y + Math.sin(an) * l); g.stroke(); g.strokeStyle = mix(col, '#ffffff', 0.35); g.lineWidth = 2.6; g.beginPath(); g.moveTo(X - 3, Y - 4); g.lineTo(X - 3 + Math.cos(an) * l * 0.5, Y - 4 + Math.sin(an) * l * 0.5); g.stroke(); }
      const vc = mix(PA[(n * 3) % 10], '#fff3b0', 0.6); g.strokeStyle = vc; g.lineWidth = 11; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, -L * 0.93); g.stroke(); g.lineWidth = 5; for (let i = 1; i < 11; i++) for (const m of [-1, 1]) { const u = i / 12; g.beginPath(); g.moveTo(0, -u * L); g.quadraticCurveTo(m * wd(u) * 0.5, -u * L - 18, m * wd(u) * 0.86, -u * L - 52); g.stroke(); } g.restore(); });
  };
  return <Cv draw={draw} />;
};
