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

/** Dari atas: kapal terbang putih dan bayangnya melintasi corak bukit pasir yang bergerak satu ulangan. */
const PER = 1080, NR = 9;
const GR = (() => { const r = mulberry32(7); return Array.from({length: 2600}, () => [r() * W, r() * PER, 0.8 + r() * 1.8, r()]); })();
/** Rabung bukit pasir: x sebagai fungsi y yang berkala dalam PER. */
const rx = (i: number, y: number) => { const a = (y / PER) * TAU; return i * 250 - 110 + 70 * Math.sin(a + i * 1.1) + 34 * Math.sin(2 * a + i * 2.3) + 12 * Math.sin(5 * a + i * 0.7); };
const plane = (c: C, f: (k: string) => string | CanvasGradient) => {
  const m = (g: () => void) => { g(); c.save(); c.scale(-1, 1); g(); c.restore(); };
  m(() => { c.fillStyle = f('wing'); c.beginPath(); c.moveTo(20, -50); c.lineTo(292, 118); c.quadraticCurveTo(306, 132, 300, 150); c.lineTo(110, 92); c.lineTo(20, 86); c.fill(); });
  m(() => { c.fillStyle = f('flap'); c.beginPath(); c.moveTo(24, 70); c.lineTo(110, 78); c.lineTo(296, 138); c.lineTo(300, 150); c.lineTo(110, 92); c.lineTo(24, 86); c.fill(); });
  m(() => { c.fillStyle = f('eng'); c.beginPath(); c.roundRect(92, -14, 34, 74, 15); c.fill(); c.beginPath(); c.roundRect(186, 44, 30, 64, 13); c.fill(); });
  m(() => { c.fillStyle = f('wing'); c.beginPath(); c.moveTo(10, 220); c.lineTo(104, 280); c.lineTo(104, 300); c.lineTo(10, 278); c.fill(); });
  c.fillStyle = f('body'); c.beginPath(); c.moveTo(0, -270); c.bezierCurveTo(26, -258, 34, -210, 34, -150); c.lineTo(33, 150); c.bezierCurveTo(30, 230, 14, 300, 0, 318); c.bezierCurveTo(-14, 300, -30, 230, -33, 150); c.lineTo(-34, -150); c.bezierCurveTo(-34, -210, -26, -258, 0, -270); c.fill();
};

export const K127PlaneShadow: React.FC = () => {
  const t = useT(), S = t * PER;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#e8b878'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < NR; i++) {
      const L: number[][] = [], Rr: number[][] = []; for (let y = -20; y <= H + 20; y += 12) { L.push([rx(i, y - S), y]); Rr.push([rx(i + 1, y - S), y]); }
      const x0 = i * 250 - 200, g = lin(c, x0, 0, x0 + 440, 0, [0, '#a8643c'], [0.2, '#cf8f56'], [0.48, '#eebf80'], [0.78, '#fbdfa9'], [1, '#fff0c8']);
      poly(c, g, ...L, ...Rr.reverse());
      // lereng teduh di sebelah kanan rabung
      const sh: number[][] = L.map(([x, y]) => [x + 66 + 34 * Math.sin(((y - S) / PER) * TAU * 2 + i), y]); poly(c, 'rgba(120,62,44,0.55)', ...L, ...sh.reverse()); poly(c, 'rgba(120,62,44,0.22)', ...L, ...L.map(([x, y]) => [x + 128 + 40 * Math.sin(((y - S) / PER) * TAU * 3 + i * 2), y]).reverse());
      // riak pasir
      for (let k = 0; k < 9; k++) { c.strokeStyle = `rgba(150,88,50,${0.10 + 0.012 * k})`; c.lineWidth = 2.2; c.beginPath(); L.forEach(([x, y], q) => { const o = 126 + k * 15 + 7 * Math.sin(((y - S) / PER) * TAU * 9 + k * 0.8); q ? c.lineTo(x + o, y) : c.moveTo(x + o, y); }); c.stroke(); }
      c.strokeStyle = '#fff3d0'; c.lineWidth = 4; c.beginPath(); L.forEach(([x, y], q) => (q ? c.lineTo(x - 1, y) : c.moveTo(x - 1, y))); c.stroke();
    }
    for (const [x, y, s, o] of GR) { const yy = (y + S) % PER; c.fillStyle = o > 0.5 ? 'rgba(255,246,216,0.26)' : 'rgba(112,60,36,0.17)'; c.fillRect(x, yy, s, s); }
    // sekumpulan pokok oasis kecil
    for (const [x, y, n] of [[1650, 240, 7], [360, 700, 5]] as number[][]) { const yy = (y + S) % PER; for (const d of [-PER, 0]) for (let i = 0; i < n; i++) { const X = x + ((i * 47) % 130), Y = yy + d + ((i * 61) % 110); c.fillStyle = 'rgba(90,46,36,0.42)'; c.beginPath(); c.ellipse(X + 13, Y + 14, 21, 13, 0.7, 0, TAU); c.fill(); for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#5f7d45' : '#7f9c57'; c.beginPath(); c.ellipse(X + Math.cos(k * 0.9) * 9, Y + Math.sin(k * 0.9) * 9, 11, 4.4, k * 0.9, 0, TAU); c.fill(); } } }
    const px = 1290 + 16 * wave(t, 1), py = 520 + 12 * wave(t, 1, 0.25), rl = 0.035 * wave(t, 1, 0.1);
    // bayang mengikut rupa bumi
    c.save(); c.translate(px - 330, py + 190 + 10 * wave(t, 3)); c.rotate(rl * 0.6 + 0.02); c.scale(0.86, 0.86); c.transform(1, 0.03 * wave(t, 4), 0.05 * wave(t, 3, 0.2), 1, 0, 0); plane(c, () => 'rgba(84,40,42,0.52)'); c.restore();
    // jejak wap
    for (const s of [-1, 1]) for (let k = 0; k < 14; k++) { const y = py + 100 + k * 44, u = fr(k / 14 + 0); c.fillStyle = `rgba(255,255,255,${0.3 * (1 - u)})`; c.beginPath(); c.ellipse(px + s * 108 + 3 * wave(t, 4, -k * 0.12), y, 9 + k * 1.6, 34, 0, 0, TAU); c.fill(); }
    c.save(); c.translate(px, py); c.rotate(rl); plane(c, (k) => k === 'body' ? lin(c, -34, 0, 34, 0, [0, '#fffefa'], [0.45, '#ffffff'], [1, '#aebccb']) : k === 'eng' ? '#7f93a6' : k === 'flap' ? '#c3cfda' : lin(c, -290, 0, 290, 0, [0, '#ffffff'], [0.5, '#dfe7ee'], [1, '#cdd8e2']));
    c.fillStyle = '#2a7d74'; c.beginPath(); c.moveTo(-5, 210); c.lineTo(5, 210); c.lineTo(4, 326); c.lineTo(-4, 326); c.fill(); c.fillStyle = '#2c3a4d'; c.beginPath(); c.moveTo(-17, -224); c.quadraticCurveTo(0, -246, 17, -224); c.lineTo(20, -208); c.quadraticCurveTo(0, -222, -20, -208); c.fill(); for (const s of [-1, 1]) { c.fillStyle = '#e2b04e'; c.beginPath(); c.moveTo(s * 252, 100); c.lineTo(s * 292, 118); c.quadraticCurveTo(s * 306, 132, s * 300, 150); c.lineTo(s * 262, 138); c.fill(); const on = pulse(t * 5 % 1, 0.5, 0.09); c.fillStyle = s < 0 ? `rgba(255,80,60,${on})` : `rgba(70,240,140,${on})`; c.beginPath(); c.arc(s * 300, 142, 8, 0, TAU); c.fill(); for (const [ex, ey] of [[109, -10], [201, 48]]) { c.fillStyle = '#3d4d60'; c.beginPath(); c.ellipse(s * ex, ey, 13, 6, 0, 0, TAU); c.fill(); } } c.restore();
    c.fillStyle = lin(c, 0, 0, 0, H, [0, 'rgba(255,236,196,0.18)'], [1, 'rgba(120,56,40,0.16)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
