import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** bola api Scotland berpusing di jalan: bulatan api meninggalkan jejak. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const SP = rnd(19, 260, 5), HW = rep(11, (i) => ({x: i * 185 - 40, h: 210 + ((i * 53) % 90), c: ['#1b2034', '#20263c', '#181d30'][i % 3]}));
const BL = [[520, 560, 190, 0, 1], [960, 520, 230, 0.33, -1], [1420, 565, 185, 0.66, 1]] as const;

export const N0862SwingingFireballs: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0c0f1c'}}>
      <Cv d={(c) => {
bg(c, ['#070a16', '#141a33', '#2a1a22']);
for (const s of SP.slice(0, 90)) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * s[2]})`; c.beginPath(); c.arc(s[0] * W, s[1] * 360, 1 + s[3], 0, TAU); c.fill(); }
for (const h of HW) { const y = 800 - h.h; c.fillStyle = h.c; c.fillRect(h.x, y, 180, h.h + 60); c.fillStyle = '#0e1220'; c.beginPath(); c.moveTo(h.x - 8, y); c.lineTo(h.x + 90, y - 74); c.lineTo(h.x + 188, y); c.fill(); c.fillRect(h.x + 120, y - 84, 26, 64); const g = BL.reduce((s, b) => s + Math.exp(-(((h.x + 90 - b[0]) / 330) ** 2)) * (0.7 + 0.3 * Math.sin(TAU * (t * 4 + b[3]))), 0); c.fillStyle = `rgba(255,120,40,${0.16 * g})`; c.fillRect(h.x, y, 180, h.h + 60); for (const [wx, wy] of [[24, 40], [112, 40], [24, 120], [112, 120]]) { c.fillStyle = (wx + wy + h.x) % 3 > 1 ? 'rgba(255,206,110,.9)' : '#0b0f1a'; c.fillRect(h.x + wx, y + wy, 42, 52); c.fillStyle = h.c; c.fillRect(h.x + wx + 19, y + wy, 4, 52); } }
const gd = c.createLinearGradient(0, 850, 0, H); gd.addColorStop(0, '#1a1822'); gd.addColorStop(1, '#08090f'); c.fillStyle = gd; c.fillRect(0, 850, W, 230);
c.globalCompositeOperation = 'lighter';
for (const [x, y, r, p, d] of BL) {
  c.save(); c.translate(x, 960); c.scale(1, 0.16); rg(c, 0, 0, 480, [[0, 'rgba(255,130,40,.5)'], [1, 'rgba(255,130,40,0)']]); c.restore(); rg(c, x, y, r * 2, [[0, 'rgba(255,90,20,.20)'], [1, 'rgba(255,90,20,0)']]);
  const q = d * TAU * (t * 5) + p * TAU;
  for (let i = 150; i >= 0; i--) { const u = i / 150, a = q - d * u * TAU * 0.92, w = r + 5 * Math.sin(a * 5 + p * 9) + u * 16 * Math.sin(a * 11 + i), X = x + Math.cos(a) * w, Y = y + Math.sin(a) * w, s = 34 * (1 - u) ** 0.7 + 4, A = (1 - u) ** 1.4; c.fillStyle = `rgba(255,${Math.round(70 + 150 * (1 - u) ** 2)},${Math.round(20 + 80 * (1 - u) ** 5)},${0.13 * A + 0.02})`; c.beginPath(); c.arc(X, Y, s * 1.5, 0, TAU); c.fill(); }
  const X = x + Math.cos(q) * r, Y = y + Math.sin(q) * r; rg(c, X, Y, 90, [[0, 'rgba(255,250,220,1)'], [0.3, 'rgba(255,200,90,.8)'], [1, 'rgba(255,90,10,0)']]); c.strokeStyle = 'rgba(255,190,120,.5)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
}
SP.forEach((s, i) => { const b = BL[i % 3], k = md(t * (2 + (i % 3)) + s[0]), a = s[1] * TAU, v = b[2] * (1 + k * (0.3 + s[2] * 0.7)); const X = b[0] + Math.cos(a) * v + k * 40 * b[4], Y = b[1] + Math.sin(a) * v - 60 * k + 190 * k * k; c.fillStyle = `rgba(255,${160 + Math.round(s[3] * 80)},80,${(1 - k) * 0.9})`; c.beginPath(); c.arc(X, Y, 1.2 + s[4] * 2.2, 0, TAU); c.fill(); });
c.globalCompositeOperation = 'source-over';
      }} />
    </AbsoluteFill>
  );
};
