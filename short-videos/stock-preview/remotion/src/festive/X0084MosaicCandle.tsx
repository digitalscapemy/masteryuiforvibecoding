import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const Q = 24, CX = 620;
const TL = rg(8, Math.ceil(W / Q + 1) * Math.ceil(H / Q + 1), (r, i) => { const n = Math.ceil(W / Q + 1), x = (i % n) * Q + 10, y = Math.floor(i / n) * Q + 10; return {x: x + (r() - 0.5) * 3, y: y + (r() - 0.5) * 3, a: (r() - 0.5) * 0.26, k: r(), s: Q - 2.6 - r() * 1.6}; });
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#2b1d18'; c.fillRect(0, 0, W, H); const fx = 18 * wave(t, 2), top = 190 + 22 * wave(t, 3), top2 = 300 + 18 * wave(t, 4, 0.3);
  for (const q of TL) {
    const dx = q.x - CX, d = Math.hypot(dx, (q.y - 340) * 0.9), pl = 0.5 + 0.5 * wave(t, 2, q.k); let f = '';
    const fl = (tp: number, w: number, bot: number) => { if (q.y < tp || q.y > bot) return false; const v = (q.y - tp) / (bot - tp), h = w * Math.sin(Math.min(1, v * 0.82 + 0.02) * Math.PI) ** 0.8 * (0.4 + 0.75 * v); return Math.abs(dx - fx * (1 - v) * (1 - v)) < h; };
    if (fl(top2, 44, 444)) f = mix('#fff3b0', '#ffffff', pl * 0.6); else if (fl(top + 60, 78, 452)) f = mix('#ffb52e', '#ffd968', pl); else if (fl(top, 112, 458)) f = mix('#e8641f', '#ff8f3a', pl);
    else if (Math.abs(dx) < 8 && q.y > 440 && q.y < 486) f = '#3a2018';
    else if (q.y > 470 && q.y < 880 && Math.abs(dx) < 92) { const u = dx / 92; f = u < -0.5 ? '#c9483e' : u < 0.1 ? '#dd5f4c' : u < 0.6 ? '#b53a38' : '#8f2a30'; if (q.y < 510 + 40 * Math.abs(Math.sin(dx * 0.05 + 1))) f = mix('#f5b49a', '#ffe0c0', pl * 0.5); if (Math.abs(((q.y + dx * 0.5) % 110) - 55) < 13) f = '#e8b848'; }
    else if (q.y > 870 && q.y < 950 && Math.abs(dx) < 220 - Math.abs(q.y - 900) * 1.4) f = q.y < 894 ? '#f0cf78' : '#c9963a';
    else { const lx = Math.abs(dx) - 210, ly = q.y - 850; if (lx > -90 && lx < 150 && Math.abs(ly + lx * 0.32) < 46 * Math.sin(((lx + 90) / 240) * Math.PI) * (0.78 + 0.3 * Math.abs(Math.sin(lx * 0.07)))) f = Math.abs(ly + lx * 0.32) < 7 ? '#8fd0a0' : mix('#1f6a50', '#2f8f68', q.k); else for (const [a, b] of [[-130, 830], [-164, 866], [130, 830], [164, 866]]) if (Math.hypot(dx - a, q.y - b) < 27) f = mix('#c9302f', '#ef6a5a', q.k); }
    if (!f) { const a = Math.atan2(q.y - 340, dx), ray = Math.floor(((a + Math.PI) / TAU) * 32) % 2, gl = cl(1 - (d - 120 - 40 * wave(t, 2, -d / 700)) / 620); f = q.y > 950 ? mix('#8a5a3a', '#a9714a', q.k) : mix(mix(ray ? '#1d5a66' : '#174b58', '#2b7480', q.k * 0.6), ray ? '#ffc86a' : '#e88f4a', gl * 0.85); }
    const w = pulse(t, mod(d / 1700 + q.k * 0.03), 0.03) * 0.3, s = q.s / 2; c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.fillStyle = mix(mix(f, '#1a0f0a', (q.k - 0.5) * 0.16 + 0.08), '#fff6dc', w); c.beginPath(); c.moveTo(-s, -s + q.k * 3); c.lineTo(s - q.k * 2, -s); c.lineTo(s, s - q.k * 2); c.lineTo(-s + 2, s); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-s + 1, -s + 2, q.s - 4, 2.6); c.restore();
  }
  const v = c.createRadialGradient(CX, 400, 300, 860, 540, 1300); v.addColorStop(0, 'rgba(255,200,110,.1)'); v.addColorStop(1, 'rgba(15,10,10,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};
export const X0084MosaicCandle: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#2b1d18'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
