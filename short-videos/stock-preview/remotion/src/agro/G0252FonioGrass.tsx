import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0252FonioGrass: React.FC = () => {
  const t = useT();
  const G = useMemo(() => { const r = mulberry32(13), o: number[][] = []; for (let l = 0; l < 4; l++) for (let i = 0; i < 95 - l * 14; i++) o.push([l, r() * 2020 - 50, r(), r(), r()]); return o; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#f9d9bf'); b.addColorStop(0.5, '#f6b995'); b.addColorStop(1, '#e48f6d'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.fillStyle = '#fff1dc'; g.beginPath(); g.arc(1480, 400, 130, 0, TAU); g.fill();
    const hill = (y: number, a: number, k: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 20) g.lineTo(x, y + Math.sin(x / k + y) * a + Math.sin(x / k * 2.3) * a * 0.3); g.lineTo(W, H); g.fill(); }; hill(560, 40, 420, '#eea582'); hill(640, 34, 300, '#dd8a70');
    g.fillStyle = '#8c5460'; for (const [x, s] of [[420, 1], [1120, 0.66]]) { g.save(); g.translate(x, 640); g.scale(s, s); g.beginPath(); g.moveTo(-26, 6); g.quadraticCurveTo(-20, -90, -30, -130); g.lineTo(-90, -170); g.lineTo(-24, -150); g.lineTo(-40, -200); g.lineTo(-6, -156); g.lineTo(20, -210); g.lineTo(18, -150); g.lineTo(84, -176); g.lineTo(28, -128); g.quadraticCurveTo(20, -90, 28, 6); g.fill(); for (const [a, c] of [[-92, -176], [-42, -206], [20, -214], [84, -182]]) { g.beginPath(); g.ellipse(a, c, 46, 15, 0, 0, TAU); g.fill(); } g.restore(); }
    g.lineCap = 'round'; let last = -1;
    for (const [l, x, a, c, d] of G) { if (l !== last) { hill(760 + l * 86, 22, 260 + l * 60, ['#c97566', '#a95c62', '#7f4560', '#4d2f52'][l]); last = l; } const s = 0.55 + l * 0.24, y = 800 + l * 92 + a * 30, L = (230 + c * 130) * s, w = 0.3 + 0.28 * Math.sin(TAU * (t * 2 - x / 1100 + l * 0.2)) + 0.07 * Math.sin(TAU * (t * 3 - x / 300)), pts: number[][] = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([x + Math.sin(w * u * 1.5) * L * u, y - Math.cos(w * u * 1.3) * L * u]); }
      g.strokeStyle = [['#e7a87a', '#f5cf9c'], ['#efc07f', '#d8956a'], ['#f7dc96', '#e5b066'], ['#fff0b8', '#f2c672']][l][d > 0.5 ? 1 : 0]; g.lineWidth = 2.6 * s + 0.6; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
      const [tx, ty] = pts[10]; for (let f = 0; f < 3; f++) { const an = w * 1.7 + (f - 1) * 0.28 + d * 0.1, FL = (96 - Math.abs(f - 1) * 14) * s; g.lineWidth = 1.5 * s + 0.4; g.beginPath(); g.moveTo(tx, ty); let X = tx, Y = ty; for (let q = 1; q <= 8; q++) { const A = an + q * 0.07 * (1 + w); X += Math.sin(A) * FL / 8; Y -= Math.cos(A) * FL / 8; g.lineTo(X, Y); g.moveTo(X + Math.cos(A) * 5.5 * s, Y + Math.sin(A) * 5.5 * s); g.lineTo(X, Y); g.lineTo(X - Math.cos(A) * 5.5 * s, Y - Math.sin(A) * 5.5 * s); g.moveTo(X, Y); } g.stroke(); }
      if (d > 0.3) { g.lineWidth = 2.2 * s; g.beginPath(); g.moveTo(pts[3][0], pts[3][1]); g.quadraticCurveTo(pts[3][0] + 40 * s * (d - 0.4) * 3, pts[3][1] - 60 * s, pts[3][0] + (70 * (d - 0.5) * 3 + w * 60) * s, pts[3][1] - 40 * s); g.stroke(); } }
    for (let i = 0; i < 40; i++) { const u = fr(t + i / 40), x = -60 + u * 2040, y = 380 + (i * 89) % 560 + Math.sin(u * 12 + i) * 24; g.globalAlpha = Math.sin(u * Math.PI) * 0.8; g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(x, y, 2 + (i % 3), 0, TAU); g.fill(); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
