import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0237SproutStalk: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(620, 380, 60, 900, 540, 1300); b.addColorStop(0, '#eef7fd'); b.addColorStop(0.5, '#bcd9ec'); b.addColorStop(1, '#86aecb'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const fl = g.createLinearGradient(0, 860, 0, H); fl.addColorStop(0, 'rgba(255,255,255,0)'); fl.addColorStop(1, 'rgba(255,255,255,.5)'); g.fillStyle = fl; g.fillRect(0, 860, W, 220);
    const s0 = g.createRadialGradient(0, 0, 10, 0, 0, 380); s0.addColorStop(0, 'rgba(30,60,80,.5)'); s0.addColorStop(1, 'rgba(30,60,80,0)'); g.save(); g.translate(640, 1000); g.scale(1, 0.16); g.fillStyle = s0; g.fillRect(-400, -400, 800, 800); g.restore();
    const cx = 620, N = 76, L: {x: number; y: number; z: number; r: number; i: number; a: number}[] = [];
    for (let i = 0; i < N; i++) { const a = i * 2.39996 + t * TAU, y = 940 - i * 9.6, rad = 128 - i * 0.55; L.push({x: cx + Math.cos(a) * rad, y: y + Math.sin(a) * 20, z: Math.sin(a), r: 54 - i * 0.28, i, a}); }
    const stalk = () => { const q = g.createLinearGradient(cx - 80, 0, cx + 80, 0); q.addColorStop(0, '#5f8448'); q.addColorStop(0.4, '#c5dc9c'); q.addColorStop(1, '#4b6b3a'); g.fillStyle = q; g.beginPath(); g.moveTo(cx - 74, 992); g.lineTo(cx - 46, 190); g.lineTo(cx + 46, 190); g.lineTo(cx + 74, 992); g.ellipse(cx, 992, 74, 16, 0, 0, Math.PI); g.fill(); };
    const spr = (q: typeof L[0]) => { const d = 0.62 + 0.38 * (q.z * 0.5 + 0.5), m = g.createRadialGradient(q.x - q.r * 0.35, q.y - q.r * 0.42, 2, q.x, q.y, q.r * 1.05); m.addColorStop(0, mix('#2a4a24', '#effbb8', d)); m.addColorStop(0.45, mix('#1c3a1c', '#93c95a', d)); m.addColorStop(1, mix('#10240f', '#3f7a38', d)); g.fillStyle = m; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.fill();
      g.save(); g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.clip(); const o = Math.cos(q.a) * q.r * 0.8; g.translate(q.x + o, q.y); g.strokeStyle = `rgba(232,250,190,${0.35 + 0.3 * d})`; g.lineWidth = 2; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(0, q.r * 0.9); g.bezierCurveTo(k * q.r * 0.34, q.r * 0.3, k * q.r * 0.46, -q.r * 0.3, k * q.r * 0.2, -q.r * 0.9); g.stroke(); } g.strokeStyle = 'rgba(28,64,28,.55)'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-q.r * 0.7, q.r * 0.7); g.bezierCurveTo(-q.r * 0.9, -q.r * 0.3, q.r * 0.1, -q.r * 0.8, q.r * 0.34, -q.r * 0.6); g.bezierCurveTo(q.r * 0.6, 0, q.r * 0.2, q.r * 0.7, -q.r * 0.1, q.r); g.stroke(); g.restore(); };
    L.sort((a, b2) => a.z - b2.z); L.filter((q) => q.z < 0).forEach(spr); stalk(); L.filter((q) => q.z >= 0).forEach(spr);
    R(17).map((i) => ({a: i * 2.4 + t * TAU, k: i})).sort((a, b2) => Math.sin(a.a) - Math.sin(b2.a)).forEach(({a, k}) => { const up = 1 - k / 17, le = 130 + 110 * up, th = Math.cos(a) * (0.35 + up * 0.85), wd = 56 * (0.5 + 0.5 * Math.abs(Math.sin(a))) + 18; g.save(); g.translate(cx + Math.cos(a) * 26, 196 + Math.sin(a) * 10); g.rotate(th); const q = g.createLinearGradient(-wd, 0, wd, 0), d = Math.sin(a) * 0.5 + 0.5; q.addColorStop(0, mix('#2b5a34', '#79b75a', d)); q.addColorStop(0.5, mix('#4a7a44', '#c5e58e', d)); q.addColorStop(1, mix('#1f4a2c', '#4f9448', d)); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(wd, -le * 0.2, wd * 1.1, -le * 0.8, 0, -le); g.bezierCurveTo(-wd * 1.1, -le * 0.8, -wd, -le * 0.2, 0, 0); g.fill(); g.strokeStyle = 'rgba(240,252,206,.75)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -le * 0.9); g.stroke(); g.restore(); });
  };
  return <Cv draw={draw} />;
};
