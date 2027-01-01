import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0265GemCorn: React.FC = () => {
  const t = useT(), C = ['#e8356d', '#8a3fd1', '#2f7de0', '#28b8c8', '#57c84d', '#f7c52e', '#f57e2c', '#f7a8c9', '#c9e7f7', '#a3173f', '#4b2a9c', '#fff0d0'];
  const K = useMemo(() => { const r = mulberry32(88); let c = 0; return R(26 * 16).map((i) => { if (r() < 0.55) c = Math.floor(r() * 12); return [c, r()]; }); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(640, 480, 30, 700, 540, 1150); b.addColorStop(0, '#2c2036'); b.addColorStop(0.5, '#120c18'); b.addColorStop(1, '#040306'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.save(); g.translate(660, 560); g.rotate(0.3 + wave(t, 1) * 0.02);
    const husk = (a: number, L: number, w: number, c1: string, c2: string, ph: number) => { g.save(); g.translate(0, 400); g.rotate(a + wave(t, 1, ph) * 0.025); const q = g.createLinearGradient(-w, 0, w, 0); q.addColorStop(0, c2); q.addColorStop(0.5, c1); q.addColorStop(1, c2); g.fillStyle = q; g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(w * 1.3, -L * 0.1, w, -L * 0.75, 0, -L); g.bezierCurveTo(-w, -L * 0.75, -w * 1.3, -L * 0.1, 0, 40); g.fill(); g.strokeStyle = 'rgba(120,90,40,.35)'; g.lineWidth = 2; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 4, 30); g.quadraticCurveTo(i * w * 0.28, -L * 0.5, i * 3, -L * 0.94); g.stroke(); } g.restore(); };
    husk(-1.25, 400, 76, '#e9d8a2', '#a98c4c', 0); husk(1.3, 420, 80, '#e2cd90', '#9a7c40', 0.3); husk(-0.72, 520, 90, '#f3e6b8', '#b79a58', 0.5); husk(0.78, 500, 90, '#efe0ac', '#ad8f4e', 0.7);
    const n = 16, rows = 26, rot = t * TAU; for (let j = 0; j < rows; j++) { const v = j / (rows - 1), y = -400 + v * 800, rr = 142 * Math.pow(Math.sin(Math.PI * (0.13 + v * 0.66)), 0.55), o: number[][] = []; for (let i = 0; i < n; i++) { const th = (i / n) * TAU + rot + (j % 2) * 0.02; if (Math.cos(th) > -0.05) o.push([th, i]); } o.sort((p, q) => Math.cos(p[0]) - Math.cos(q[0])); for (const [th, i] of o) { const z = Math.max(0, Math.cos(th)), x = Math.sin(th) * rr, [ci, rn] = K[j * 16 + i], w = (rr * 2 * Math.PI) / n * 0.53 * (0.25 + 0.75 * z) + 2, h = 17, L = 0.3 + 0.7 * Math.max(0, z * 0.75 - Math.sin(th) * 0.5), c = mix('#0a0510', C[ci], Math.min(1, L + 0.12)); g.fillStyle = '#1b1014'; g.beginPath(); g.roundRect(x - w - 1, y - h - 1, w * 2 + 2, h * 2 + 2, 8); g.fill(); const q = g.createLinearGradient(x - w, y - h, x + w * 0.4, y + h); q.addColorStop(0, mix(c, '#ffffff', 0.35 * L)); q.addColorStop(0.45, c); q.addColorStop(1, mix(c, '#ffffff', 0.28)); g.fillStyle = q; g.beginPath(); g.roundRect(x - w, y - h, w * 2, h * 2, [9, 9, 10, 10]); g.fill(); g.fillStyle = `rgba(255,255,255,${0.9 * L * L})`; g.beginPath(); g.ellipse(x - w * 0.3, y - h * 0.45, w * 0.3, 4, -0.2, 0, TAU); g.fill(); const gl = pulse(t * 2, rn, 0.05); if (gl > 0.3 && z > 0.5 && rn > 0.5) { g.strokeStyle = `rgba(255,255,255,${gl})`; g.lineWidth = 2; const s = 20 * gl; g.beginPath(); g.moveTo(x - s, y - 6); g.lineTo(x + s, y - 6); g.moveTo(x, y - 6 - s); g.lineTo(x, y - 6 + s); g.stroke(); } } }
    husk(-0.34, 300, 74, '#f7ecc4', '#c3a664', 0.2); husk(0.36, 280, 72, '#f3e4b4', '#b99b58', 0.6); husk(0.02, 210, 74, '#fff5d2', '#cdb272', 0.9); g.fillStyle = '#b79a58'; g.beginPath(); g.roundRect(-26, 410, 52, 90, 14); g.fill(); g.restore();
  };
  return <Cv draw={draw} />;
};
