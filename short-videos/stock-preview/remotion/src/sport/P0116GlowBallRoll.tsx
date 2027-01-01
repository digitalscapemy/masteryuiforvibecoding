import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Lima bola bercahaya bergolek di green gelap; jejak cahaya panjang melengkung ke cawan bercahaya. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const BL = [['255,70,170', -700, 880, 620, 420], ['80,255,150', 2500, 1000, 1500, 900], ['80,200,255', -500, 260, 560, 1120], ['255,210,70', 2400, 120, 1350, 180], ['180,110,255', 900, 1500, 700, 760]] as [string, number, number, number, number][], HX = 1080, HY = 560;
const at = (b: (typeof BL)[0], k: number): [number, number] => { const a = (1 - k) ** 2, m = 2 * k * (1 - k), c = k * k; return [a * b[1] + m * b[3] + c * HX, a * b[2] + m * b[4] + c * HY]; };

export const P0116GlowBallRoll: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#03080a'}}>
      <Cv d={(c) => {
        const g = c.createRadialGradient(HX, HY, 60, HX, HY, 1200); g.addColorStop(0, '#123a2c'); g.addColorStop(0.5, '#08201c'); g.addColorStop(1, '#020607'); c.fillStyle = g; c.fillRect(0, 0, W, H); const r = mulberry32(5); c.lineWidth = 2; const lit: [number, number, string, number][] = BL.map((b, i) => { const u = fr(t + i / 5), k = 1 - (1 - cl(u / 0.72)) ** 1.5, [x, y] = at(b, k); return [x, y, b[0], u < 0.72 ? 1 : 1 - ss(0.72, 0.8, u)]; });
        for (let i = 0; i < 4200; i++) { const x = r() * W, y = r() * H, l = 8 + r() * 12; let R = 30, G = 70, B = 56, a = 0.25; for (const [lx, ly, q, o] of lit) { const d = Math.exp(-(((x - lx) ** 2 + (y - ly) ** 2) / 32000)) * o; if (d > 0.02) { const v = q.split(',').map(Number); R += v[0] * d; G += v[1] * d; B += v[2] * d; a += d * 0.55; } } c.strokeStyle = `rgba(${Math.min(255, R) | 0},${Math.min(255, G) | 0},${Math.min(255, B) | 0},${Math.min(0.9, a)})`; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3, y - l); c.stroke(); }
        const hp = Math.max(...BL.map((_, i) => pulse(fr(t + i / 5), 0.75, 0.04))), hc = BL[BL.map((_, i) => pulse(fr(t + i / 5), 0.75, 0.04)).indexOf(hp)][0], hg = c.createRadialGradient(HX, HY, 10, HX, HY, 220); hg.addColorStop(0, `rgba(${hp > 0.05 ? hc : '120,255,200'},${0.35 + 0.6 * hp})`); hg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = hg; c.fillRect(HX - 220, HY - 220, 440, 440); c.fillStyle = '#010403'; c.beginPath(); c.ellipse(HX, HY, 50, 40, 0, 0, TAU); c.fill(); c.strokeStyle = '#c9ffe6'; c.lineWidth = 7; c.stroke(); for (let i = 0; i < 2; i++) { const q = fr(t * 5 + i / 2); c.strokeStyle = `rgba(160,255,214,${0.5 * (1 - q) * Math.min(1, q * 6)})`; c.lineWidth = 4; c.beginPath(); c.ellipse(HX, HY, 52 + q * 110, 42 + q * 88, 0, 0, TAU); c.stroke(); }
        c.lineCap = 'round'; BL.forEach((b, i) => { const u = fr(t + i / 5), k = 1 - (1 - cl(u / 0.72)) ** 1.5, tail = 0.5 * (1 - ss(0.7, 0.97, u)); for (const [w, a] of [[54, 0.06], [28, 0.13], [11, 0.6]] as [number, number][]) for (let j = 0; j < 44; j++) { const k0 = Math.max(0, k - tail * (1 - j / 44)), k1 = Math.max(0, k - tail * (1 - (j + 1) / 44)); if (k1 <= 0) continue; const p = at(b, k0), q = at(b, k1); c.strokeStyle = `rgba(${b[0]},${a * (j / 44)})`; c.lineWidth = w * (0.3 + 0.7 * (j / 44)); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } if (u < 0.755) { const [x, y] = at(b, k), s = 1 - 0.35 * ss(0.72, 0.755, u), R = 40 * s, q = c.createRadialGradient(x, y, R * 0.3, x, y, R * 3.4); q.addColorStop(0, `rgba(${b[0]},0.75)`); q.addColorStop(1, `rgba(${b[0]},0)`); c.fillStyle = q; c.beginPath(); c.arc(x, y, R * 3.4, 0, TAU); c.fill(); const l = c.createRadialGradient(x - R * 0.2, y - R * 0.2, 1, x, y, R); l.addColorStop(0, '#fff'); l.addColorStop(0.45, '#fff'); l.addColorStop(1, `rgb(${b[0]})`); c.fillStyle = l; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); const [x2, y2] = at(b, Math.min(1, k + 0.01)); c.save(); c.translate(x, y); c.fillStyle = `rgba(${b[0]},0.45)`; c.fill(new Path2D(dimples(R, k * 50, Math.atan2(y2 - y, x2 - x), 80))); c.restore(); } });
      }} />
    </AbsoluteFill>
  );
};
