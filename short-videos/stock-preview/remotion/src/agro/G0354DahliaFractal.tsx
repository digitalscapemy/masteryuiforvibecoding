import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0354DahliaFractal: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(660, 540, 60, 760, 540, 1150); b.addColorStop(0, '#3a0c1a'); b.addColorStop(0.55, '#14060c'); b.addColorStop(1, '#050204'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const lf = (a: number, L: number) => { g.save(); g.translate(660, 540); g.rotate(a + wave(t, 1, a) * 0.02); const q = g.createLinearGradient(-90, 0, 90, 0); q.addColorStop(0, '#2f5f3c'); q.addColorStop(0.5, '#1f4a30'); q.addColorStop(1, '#0d2a1c'); g.fillStyle = q; g.beginPath(); g.moveTo(0, -300); g.bezierCurveTo(110, -380, 90, -L * 0.85, 0, -L); g.bezierCurveTo(-90, -L * 0.85, -110, -380, 0, -300); g.fill(); g.strokeStyle = 'rgba(150,196,130,.4)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -300); g.lineTo(0, -L + 10); g.stroke(); g.restore(); }; [0.5, 1.5, 2.6, 3.7, 4.7, 5.8].forEach((a) => lf(a, 590));
    const N = 340, GA = 2.399963, sh = t * 34; const L: number[][] = []; for (let i = 0; i < N + 34; i++) { const n = i + 0; const k = n - 34 + sh; if (k < 0 || k > N) continue; const u = k / N, r = 455 * Math.pow(u, 0.56), a = (n - 34) * GA + sh * GA * 0; L.push([k, u, r, a]); } L.sort((p, q) => q[0] - p[0]);
    const rot = (34 * GA - 13 * TAU) * t; for (const [, u, r, a0] of L) { const a = a0 + rot + (((34 * GA) % TAU) > 0 ? 0 : 0), pu = 1 + 0.07 * Math.sin(TAU * (t * 2 - u * 2)), x = 660 + Math.cos(a) * r * pu * 0.92, y = 540 + Math.sin(a) * r * pu * 0.92, s = (11 + 62 * Math.pow(u, 0.72)) * ss(0, 0.03, u) * (1 - ss(0.95, 1, u) * 0.6), w = s * (0.56 - u * 0.05), al = 1 - ss(0.96, 1, u); g.globalAlpha = al; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(20,0,8,.5)'; g.beginPath(); g.ellipse(4, 0, s * 1.02, w * 1.12, 0, 0, TAU); g.fill(); const c1 = mix('#ffb25c', '#c41f4a', ss(0, 0.5, u)), c2 = mix('#e0562c', '#5a0a26', ss(0, 0.6, u)), q = g.createLinearGradient(-s, 0, s, 0); q.addColorStop(0, mix(c2, '#1c0008', 0.5)); q.addColorStop(0.55, c2); q.addColorStop(0.92, c1); q.addColorStop(1, mix(c1, '#ffffff', 0.45)); g.fillStyle = q; g.beginPath(); g.moveTo(-s * 0.9, 0); g.bezierCurveTo(-s * 0.5, -w * 1.15, s * 0.6, -w * 1.2, s, 0); g.bezierCurveTo(s * 0.6, w * 1.2, -s * 0.5, w * 1.15, -s * 0.9, 0); g.fill(); g.fillStyle = 'rgba(28,0,12,.38)'; g.beginPath(); g.ellipse(-s * 0.08, 0, s * 0.66, w * 0.4, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,206,160,.3)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-s * 0.5, 0); g.lineTo(s * 0.86, 0); g.stroke(); g.restore(); } g.globalAlpha = 1;
    for (let i = 0; i < 40; i++) { const u = fr(t + i / 40), x = 200 + (i * 211) % 1700, y = 1100 - u * 1160 + Math.sin(i) * 40; g.fillStyle = `rgba(255,170,110,${0.5 * Math.sin(u * Math.PI)})`; g.beginPath(); g.arc(x + Math.sin(u * 7 + i) * 30, y, 1.2 + (i % 3), 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
