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

/** Makro permukaan kubah: sisik jubin berkilat bertukar warna dalam gelombang serong. */
const NX = 25, NY = 17, CW = 88, RH = 66;
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (a: number[], o = 1) => `rgba(${a.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(',')},${o})`;
const RAMP = [[18, 120, 128], [44, 176, 168], [142, 226, 200], [246, 214, 128], [226, 122, 150], [126, 78, 170], [48, 60, 140]];
const ramp = (u: number) => { const v = fr(u) * RAMP.length, i = Math.floor(v), f = v - i; return mx(RAMP[i % 7], RAMP[(i + 1) % 7], f * f * (3 - 2 * f)); };
const JIT = (() => { const r = mulberry32(6); return Array.from({length: 900}, () => [r(), r(), r()]); })();

export const K166DomeScales: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#0c2a3a'; c.fillRect(0, 0, W, H);
    // sfera besar: baris melengkung, sisik mengecil ke atas
    const map = (i: number, j: number) => { const v = j / NY, a = (i - NX / 2) / NX, sq = 1 - 0.3 * Math.max(0, 1 - v) ** 1.5, y = 1150 - (NY - j) * RH * (0.62 + 0.42 * v) + 0 - 260 * a * a * -1 * 1.1 - 90, x = 960 + a * NX * CW * (0.8 + 0.28 * v) * sq; return [x, y, 0.72 + 0.36 * v, a]; };
    for (let j = NY + 1; j >= 0; j--) for (let i = -1; i <= NX + 1; i++) {
      const o = (j & 1) * 0.5, [x, y, s, a] = map(i + o, j), q = JIT[(i + 2 + j * 29) % 900], w = CW * 0.56 * s * 1.04, h = RH * 1.72 * s; if (y > H + 180 || y < -150) continue;
      const ph = (i + o) * 0.018 + j * 0.034, col = ramp(ph - t + q[0] * 0.03), lift = pulse(t * 2, fr((i + o) * 0.024 + j * 0.03 + q[1] * 0.02), 0.07), ry = lift * 13 * s, li = 0.72 + 0.34 * Math.cos(a * 3.2 + 0.7) - 0.18 * (j / NY) + q[2] * 0.1;
      const P = (g: number, dy: number) => { c.beginPath(); c.moveTo(x - w * g, y - h * 0.52 * g + dy); c.lineTo(x + w * g, y - h * 0.52 * g + dy); c.lineTo(x + w * g, y + h * 0.02 + dy); c.bezierCurveTo(x + w * g, y + h * 0.36 * g + dy, x + w * 0.34 * g, y + h * 0.46 * g + dy, x, y + h * 0.62 * g + dy); c.bezierCurveTo(x - w * 0.34 * g, y + h * 0.46 * g + dy, x - w * g, y + h * 0.36 * g + dy, x - w * g, y + h * 0.02 + dy); c.closePath(); };
      P(1.02, 10 + ry * 1.4); c.fillStyle = `rgba(4,16,30,${0.4 + 0.12 * lift})`; c.fill(); P(1, -ry * 0.3); c.fillStyle = css(mx(col, [255, 236, 190], 0.34).map((v) => v * li)); c.fill(); P(0.915, -ry * 0.3 - 1); const sh = c.createLinearGradient(x - w, y - h * 0.4, x + w * 0.7, y + h * 0.6); sh.addColorStop(0, css(col.map((v) => v * li * 1.28 + 26))); sh.addColorStop(0.45, css(col.map((v) => v * li))); sh.addColorStop(1, css(col.map((v) => v * li * 0.56))); c.fillStyle = sh; c.fill();
      // motif dalam: titisan berlapis dan titik
      c.save(); P(0.915, -ry * 0.3 - 1); c.clip(); P(0.6, -ry * 0.3 + h * 0.03); c.strokeStyle = css(mx(col, [255, 250, 232], 0.75), 0.72); c.lineWidth = 3.2 * s; c.stroke(); P(0.34, -ry * 0.3 + h * 0.08); c.fillStyle = css(ramp(ph - t + 0.42).map((v) => v * li * 1.05)); c.fill(); c.fillStyle = css(mx(col, [255, 250, 232], 0.85), 0.9); c.beginPath(); c.arc(x, y + h * 0.1 - ry * 0.3, 4 * s, 0, TAU); c.fill();
      // kilat kaca
      c.fillStyle = `rgba(255,255,255,${0.12 + 0.52 * lift})`; c.beginPath(); c.moveTo(x - w * 0.8, y - h * 0.1); c.quadraticCurveTo(x - w * 0.7, y + h * 0.26, x - w * 0.24, y + h * 0.42); c.quadraticCurveTo(x - w * 0.5, y + h * 0.12, x - w * 0.52, y - h * 0.14); c.fill(); c.restore();
    }
    c.fillStyle = rad(c, 700 + 240 * wave(t, 1), 380, 700, [0, 'rgba(255,250,226,0.24)'], [1, 'rgba(255,250,226,0)']); c.fillRect(0, 0, W, H);
    c.fillStyle = lin(c, 0, 0, 0, 380, [0, 'rgba(8,30,48,0.62)'], [1, 'rgba(8,30,48,0)']); c.fillRect(0, 0, W, 380); c.fillStyle = rad(c, 960, 620, 1200, [0.55, 'rgba(4,14,32,0)'], [1, 'rgba(4,14,32,0.62)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
