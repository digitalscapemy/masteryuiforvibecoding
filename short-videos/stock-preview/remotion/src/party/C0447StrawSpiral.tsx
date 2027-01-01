import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Abstrak: deretan penyedut kertas berjalur, jalur gula berpilin naik turun memenuhi bingkai. */
const CS = [['#e8344e', '#fffaf2'], ['#1fa7a8', '#fffaf2'], ['#ffc12e', '#fffaf2'], ['#f58ab0', '#fffaf2'], ['#2a5caa', '#fffaf2'], ['#fffaf2', '#58b368'], ['#e8344e', '#ffd9a0'], ['#1f2a4a', '#ffc12e']];
const bg = (c: C) => full(c, '#1b6f74');
const draw = (c: C, t: number) => {
  c.translate(W / 2, H / 2); c.rotate(0.17); c.translate(-W / 2, -H / 2); const n = 19, w = 124;
  const lay = (k: number) => { for (let i = 0; i < n; i++) { if (i % 2 !== k) continue; const x = -180 + i * w * 1.0, q = CS[(i * 3) % 8], R = k ? 58 : 50, P = [150, 110, 190, 130][i % 4], dir = (i >> 1) % 2 ? 1 : -1, off = fr(t * 2 * dir) * P, y0 = -260 + 24 * wave(t, 1, i * 0.13), cut = i % 5 === 2; sh(c, x + 26, H / 2, 86, 1000, 0.5, '#06282c'); c.save(); c.beginPath(); c.rect(x - R, cut ? 120 + 46 * wave(t, 1, i * 0.1) : -300, 2 * R, 2000); c.clip(); c.fillStyle = q[1]; c.fillRect(x - R, -300, 2 * R, 1800);
    for (let j = -3; j < 14; j++) { const y = j * P + off; c.beginPath(); for (let m = 0; m <= 10; m++) { const a = -Math.PI / 2 + (m / 10) * Math.PI; c.lineTo(x + Math.sin(a) * R, y - ((a + Math.PI / 2) / Math.PI) * P * 0.62); } for (let m = 10; m >= 0; m--) { const a = -Math.PI / 2 + (m / 10) * Math.PI; c.lineTo(x + Math.sin(a) * R, y + P * 0.5 - ((a + Math.PI / 2) / Math.PI) * P * 0.62); } c.closePath(); c.fillStyle = q[0]; c.fill(); }
    c.fillStyle = lg(c, x - R, 0, x + R, 0, 'rgba(20,20,50,.5)', [0.18, 'rgba(20,20,50,.08)'], [0.34, 'rgba(255,255,255,.5)'], [0.5, 'rgba(255,255,255,.05)'], [0.78, 'rgba(20,20,50,.16)'], 'rgba(20,20,50,.6)'); c.fillRect(x - R, -300, 2 * R, 1900); c.restore(); if (cut) { const y = 120 + 46 * wave(t, 1, i * 0.1); el(c, x, y, R, 17, q[1]); el(c, x, y, R - 8, 12, lg(c, x - R, 0, x + R, 0, '#5a4a4a', '#2a2030')); es(c, x, y, R - 3, 14.5, '#ffffff', 4); } void y0; } };
  lay(0); lay(1);
};
export const C0447StrawSpiral: React.FC = () => <Cv draw={draw} bg={bg} />;
