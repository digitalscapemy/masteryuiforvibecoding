import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ball = (g: CanvasRenderingContext2D, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); q.addColorStop(0, hi); q.addColorStop(0.45, mid); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

export const G0346SichuanPepper: React.FC = () => {
  const t = useT();
  const PC = [[620, 560, 1.5, 0], [260, 300, 0.8, 0.3], [980, 260, 0.9, 0.62], [300, 860, 0.9, 0.8], [1020, 870, 0.75, 0.45]];
  const nz = useMemo(() => { const r = mulberry32(8); return R(90).map(() => [r() * TAU, Math.sqrt(r()), r()]); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(620, 520, 40, 760, 540, 1250); b.addColorStop(0, '#2c0c12'); b.addColorStop(0.45, '#12060a'); b.addColorStop(1, '#050304'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
    for (const [x, y, s, ph] of PC) for (let i = 0; i < 9; i++) { const u = fr(t * 2 + i / 9 + ph), rd = (120 + u * 620) * s, o = Math.sin(u * Math.PI) * (1 - u) * 0.9; g.strokeStyle = `rgba(${i % 2 ? '255,90,60' : '255,196,90'},${o * 0.5})`; g.lineWidth = 2.2 + (1 - u) * 2.4; g.beginPath(); for (let k = 0; k <= 220; k++) { const a = (k / 220) * TAU, z = Math.sin(a * 36 + t * TAU * 12 * (i % 2 ? 1 : -1)) * 9 * (1 - u) * s + Math.sin(a * 14 - t * TAU * 6) * 5 * s; g.lineTo(x + Math.cos(a) * (rd + z), y + Math.sin(a) * (rd + z) * 0.92); } g.stroke(); }
    const st = Math.floor(t * 50), rz = mulberry32(st + 1); for (let i = 0; i < 7; i++) { const A = PC[0], B = PC[1 + Math.floor(rz() * 4)], a0 = rz() * 6; if (rz() > 0.42) continue; g.strokeStyle = 'rgba(255,214,140,.75)'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k <= 12; k++) { const u = k / 12, j = Math.sin(u * Math.PI) * 52; g.lineTo(lerp(A[0] + Math.cos(a0) * 150, B[0], u) + (rz() - 0.5) * j, lerp(A[1] + Math.sin(a0) * 130, B[1], u) + (rz() - 0.5) * j); } g.stroke(); } g.globalCompositeOperation = 'source-over';
    for (const [x, y, s, ph] of [...PC].reverse()) { const k = 0.35 + 0.65 * hold(t * 2 + ph, 0.05, 0.3, 0.5, 0.95), vb = Math.sin(t * TAU * 60) * 2.6 * k; g.save(); g.translate(x + vb, y + Math.cos(t * TAU * 50) * 2 * k); g.scale(s, s); g.rotate(ph * 5 + wave(t, 1, ph) * 0.1); g.strokeStyle = '#6b4a2c'; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 110); g.quadraticCurveTo(8, 160, -14, 200); g.stroke(); g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(16, 30, 150, 126, 0, 0, TAU); g.fill();
      for (const m of [-1, 1]) { g.save(); g.rotate(m * k * 0.42); g.translate(m * k * 34, 0); const q = g.createRadialGradient(m * 50 - 30, -40, 10, m * 46, 10, 140); q.addColorStop(0, '#f0705a'); q.addColorStop(0.45, '#b3242a'); q.addColorStop(1, '#4a0a14'); g.fillStyle = q; const sh = () => { g.beginPath(); g.moveTo(0, -116); g.bezierCurveTo(m * 90, -128, m * 146, -50, m * 132, 24); g.bezierCurveTo(m * 120, 90, m * 54, 122, 0, 112); g.bezierCurveTo(m * 30 * k, 50, m * 30 * k, -50, 0, -116); g.closePath(); }; sh(); g.fill(); g.save(); g.clip(); for (const [a, d, z] of nz) { const X = m * 62 + Math.cos(a) * d * 84, Y = Math.sin(a) * d * 118; g.fillStyle = 'rgba(60,4,12,.55)'; g.beginPath(); g.arc(X + 2, Y + 3, 7 + z * 6, 0, TAU); g.fill(); g.fillStyle = mix('#a81f28', '#ff9a7a', z * 0.7); g.beginPath(); g.arc(X, Y, 5.5 + z * 5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,226,206,.7)'; g.beginPath(); g.arc(X - 2, Y - 2.4, 1.8, 0, TAU); g.fill(); } g.restore(); g.fillStyle = '#f3d6a0'; g.beginPath(); g.moveTo(0, -116); g.bezierCurveTo(m * 30 * k, -50, m * 30 * k, 50, 0, 112); g.bezierCurveTo(m * 62 * k, 60, m * 62 * k, -60, 0, -116); g.fill(); g.fillStyle = 'rgba(160,104,50,.45)'; g.beginPath(); g.moveTo(0, -116); g.bezierCurveTo(m * 30 * k, -50, m * 30 * k, 50, 0, 112); g.bezierCurveTo(m * 44 * k, 50, m * 44 * k, -50, 0, -116); g.fill(); g.restore(); }
      ball(g, 0, 0, 62 * ss(0.3, 0.9, k) + 6, '#c9c5d0', '#22202a', '#050408'); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(-20, -24, 12 * k, 7 * k, -0.6, 0, TAU); g.fill(); g.restore(); }
  };
  return <Cv draw={draw} />;
};
