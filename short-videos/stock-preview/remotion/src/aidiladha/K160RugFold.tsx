import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Papercraft lembut: sejadah melipat dirinya dua kali, kemudian terbuka semula atas lantai simen. */
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const RW = 460, RH = 860;
const TER = (() => { const r = mulberry32(61); return Array.from({length: 420}, () => ({x: r() * W, y: r() * H, s: 3 + r() * 13, a: r() * TAU, k: Math.floor(r() * 5), n: 4 + Math.floor(r() * 3), q: Array.from({length: 7}, () => 0.6 + r() * 0.6)})); })();
/** Corak muka sejadah dilukis pada koordinat tempatan (pusat 0,0). */
const face = (c: C) => {
  c.fillStyle = '#5b3a86'; c.fillRect(-RW / 2, -RH / 2, RW, RH); c.fillStyle = '#f0dcb6'; c.fillRect(-RW / 2 + 20, -RH / 2 + 20, RW - 40, RH - 40); c.fillStyle = '#7a4fa8'; c.fillRect(-RW / 2 + 28, -RH / 2 + 28, RW - 56, RH - 56);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { c.save(); c.translate(-168 + i * 42, s * (RH / 2 - 58)); c.rotate(TAU / 8); c.fillStyle = i % 2 ? '#e2574c' : '#f0dcb6'; c.fillRect(-11, -11, 22, 22); c.fillStyle = '#5b3a86'; c.fillRect(-4.6, -4.6, 9.2, 9.2); c.restore(); } for (let i = 0; i < 16; i++) for (const s of [-1, 1]) { c.save(); c.translate(s * (RW / 2 - 58), -322 + i * 43); c.rotate(TAU / 8); c.fillStyle = i % 2 ? '#f0dcb6' : '#e2574c'; c.fillRect(-10, -10, 20, 20); c.restore(); }
  c.fillStyle = '#f0dcb6'; c.fillRect(-146, -350, 292, 700); c.fillStyle = '#4a2c70'; c.fillRect(-139, -343, 278, 686); const M = (g: number) => { c.beginPath(); c.moveTo(-126 + g, 330 - g); c.lineTo(-126 + g, -90); c.bezierCurveTo(-126 + g, -190, -44, -196, 0, -300 + g * 1.7); c.bezierCurveTo(44, -196, 126 - g, -190, 126 - g, -90); c.lineTo(126 - g, 330 - g); c.closePath(); }; M(0); c.fillStyle = '#e2574c'; c.fill(); M(10); c.fillStyle = '#f0dcb6'; c.fill(); M(16); c.fillStyle = '#b63f4c'; c.fill();
  c.strokeStyle = '#f0dcb6'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -256); c.lineTo(0, -160); c.stroke(); c.fillStyle = '#f3c25c'; c.beginPath(); c.moveTo(-22, -160); c.lineTo(22, -160); c.lineTo(30, -116); c.lineTo(0, -84); c.lineTo(-30, -116); c.fill(); for (let k = 0; k < 8; k++) { c.save(); c.translate(0, 70); c.rotate((k / 8) * TAU); c.fillStyle = k % 2 ? '#f0dcb6' : '#f3c25c'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(20, -38, 0, -84); c.quadraticCurveTo(-20, -38, 0, 0); c.fill(); c.restore(); } c.fillStyle = '#7a4fa8'; c.beginPath(); c.arc(0, 70, 17, 0, TAU); c.fill(); for (const s of [-1, 1]) for (let q = 0; q < 3; q++) { c.fillStyle = '#f0dcb6'; c.save(); c.translate(s * 74, 196 + q * 42); c.rotate(TAU / 8); c.fillRect(-7, -7, 14, 14); c.restore(); }
};
const back = (c: C) => { c.fillStyle = '#d9c6e6'; c.fillRect(-RW / 2, -RH / 2, RW, RH); c.strokeStyle = 'rgba(122,79,168,0.28)'; c.lineWidth = 3; for (let i = 0; i < 24; i++) { c.beginPath(); c.moveTo(-RW / 2, -RH / 2 + i * 37); c.lineTo(RW / 2, -RH / 2 + i * 37); c.stroke(); } c.strokeStyle = 'rgba(122,79,168,0.5)'; c.lineWidth = 5; c.strokeRect(-RW / 2 + 16, -RH / 2 + 16, RW - 32, RH - 32); c.save(); c.globalAlpha = 0.24; c.scale(-1, 1); face(c); c.restore(); };

export const K160RugFold: React.FC = () => {
  const t = fr(useT() + 0.02), f1 = ease((t - 0.1) / 0.17) * (1 - ease((t - 0.76) / 0.16)), f2 = ease((t - 0.31) / 0.16) * (1 - ease((t - 0.6) / 0.15));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#ece5da'; c.fillRect(0, 0, W, H); for (const p of TER) { c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = ['#d5a99a', '#b9b3c9', '#9fb7ae', '#cfc4b2', '#e7c78e'][p.k]; c.beginPath(); for (let i = 0; i < p.n; i++) { const a = (i / p.n) * TAU; c.lineTo(Math.cos(a) * p.s * p.q[i], Math.sin(a) * p.s * p.q[i]); } c.fill(); c.restore(); }
    c.fillStyle = lin(c, 0, 0, W, H, [0, 'rgba(255,250,236,0.62)'], [0.55, 'rgba(255,250,236,0.18)'], [1, 'rgba(120,96,120,0.2)']); c.fillRect(0, 0, W, H);
    // bayang tingkap berkisi bergerak perlahan
    c.save(); c.translate(24 * wave(t, 1), 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 70 + i * 190 - j * 84, y = 60 + j * 300; poly(c, 'rgba(255,244,204,0.6)', [x, y], [x + 160, y], [x + 82, y + 268], [x - 78, y + 268]); } c.restore();
    // daun kering kecil dan sepasang selipar
    c.save(); c.translate(1610, 760); c.rotate(0.12); for (const s of [-1, 1]) { c.save(); c.translate(s * 62, 0); c.scale(s, 1); c.fillStyle = 'rgba(80,56,90,0.28)'; c.beginPath(); c.ellipse(12 * s, 16, 42, 112, 0, 0, TAU); c.fill(); c.fillStyle = '#a4623c'; c.beginPath(); c.moveTo(-28, -100); c.bezierCurveTo(8, -128, 48, -100, 42, -40); c.bezierCurveTo(36, 0, 42, 40, 36, 74); c.bezierCurveTo(30, 116, -28, 116, -32, 74); c.bezierCurveTo(-38, 20, -44, -60, -28, -100); c.fill(); c.fillStyle = '#d9a06c'; c.beginPath(); c.ellipse(4, 2, 28, 98, 0, 0, TAU); c.fill(); c.strokeStyle = '#5b3a2a'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, 2); c.quadraticCurveTo(-6, -38, 5, -66); c.quadraticCurveTo(20, -36, 38, -8); c.stroke(); c.restore(); } c.restore();
    c.save(); c.translate(960, 540); c.rotate(-0.05);
    const hy = -RH / 2, yb = RH / 2, mid = RH / 4, L = RH / 2;
    const fringe = (yy: number, s: number, k = 1) => { c.fillStyle = '#f0dcb6'; for (let i = 0; i < 38; i++) c.fillRect((-RW / 2 + 4 + i * 12) * k, s > 0 ? yy - 1 : yy - 19 * k, 4.6 * k, 20 * k); };
    const flat = (y0: number, y1: number, fn: (q: C) => void) => { c.save(); c.beginPath(); c.rect(-RW / 2 - 1, y0, RW + 2, y1 - y0); c.clip(); fn(c); c.restore(); };
    /** Kepak berengsel di fy ke arah dir, sudut ang (0 rata, PI terlipat). Jalur demi jalur supaya kekal bersambung pada engsel. */
    const flap = (fy: number, dir: number, len: number, ang: number, front: (q: C) => void, rear: (q: C) => void, fs: number, rs: number, fl = false) => {
      const n = 26, ca = Math.cos(ang), sa = Math.sin(ang), at = (d: number) => { const k = 1 + (d * sa) / 1500; return [fy + dir * d * ca * k, k]; };
      const e = at(len); c.fillStyle = `rgba(70,44,84,${0.24 * Math.min(1, sa * 3)})`; poly(c, c.fillStyle as string, [-RW / 2 + 4, fy + 4], [RW / 2 + 6, fy + 4], [RW / 2 + 8 + sa * 74, e[0] + sa * 58], [-RW / 2 + 8 + sa * 74, e[0] + sa * 58]);
      const vis = ca >= 0; for (let i = 0; i < n; i++) { const d0 = (len * i) / n, d1 = (len * (i + 1)) / n, A = at(d0), B = at(d1), s0 = fy + dir * d0, s1 = fy + dir * d1, m = vis ? fs : rs, q0 = m * s0, q1 = m * s1, sy = (B[0] - A[0]) / (q1 - q0), k = (A[1] + B[1]) / 2; if (Math.abs(sy) < 0.002) continue; c.save(); c.translate(0, A[0]); c.scale(k, sy); c.translate(0, -q0); c.beginPath(); c.rect(-RW / 2 - 1, Math.min(q0, q1) - 0.7, RW + 2, Math.abs(q1 - q0) + 1.4); c.clip(); (vis ? front : rear)(c); const dk = vis ? 0.42 * sa : 0.3 * sa; c.fillStyle = `rgba(40,16,60,${dk})`; c.fillRect(-RW / 2 - 1, -RH / 2, RW + 2, RH); c.restore(); }
      if (fl) fringe(e[0], dir * (ca >= 0 ? 1 : -1), e[1]); };
    const shd = (y0: number, y1: number, d: number) => { c.fillStyle = 'rgba(70,44,84,0.3)'; c.fillRect(-RW / 2 + d, y0 + d * 1.2, RW, y1 - y0); };
    const a1 = f1 * Math.PI, a2 = f2 * Math.PI; void L; void hy;
    if (f2 <= 0) { shd(f1 > 0 ? 0 : hy, yb, 8 + 5 * f1); flat(0, yb, face); fringe(yb, 1); flap(0, -1, yb, a1, face, back, 1, 1, true); if (f1 > 0.985) fringe(yb, 1); }
    else { shd(0, mid, 14); flat(0, mid, (q) => { q.save(); q.scale(1, -1); back(q); q.restore(); }); flap(mid, 1, mid, a2, back, back, -1, 1, true); }
    const r1 = Math.max(0, (f1 - 0.9) / 0.1), r2 = Math.max(0, (f2 - 0.9) / 0.1); if (r1 > 0) { c.fillStyle = lin(c, 0, -7, 0, 8, [0, '#8a63b4'], [0.5, '#d3b6ea'], [1, '#6b479a']); c.beginPath(); c.roundRect(-RW / 2, -5 * r1, RW, 10 * r1, 5 * r1); c.fill(); } if (r2 > 0) { c.fillStyle = lin(c, 0, mid - 8, 0, mid + 12, [0, '#d3b6ea'], [0.4, '#8a63b4'], [1, '#4a2c70']); c.beginPath(); c.roundRect(-RW / 2, mid - 8 * r2, RW, 20 * r2, 10 * r2); c.fill(); }
    c.restore();
  }} /></AbsoluteFill>;
};
