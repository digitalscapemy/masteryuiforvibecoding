import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Burung hantu kebijaksanaan bermata bulat: mata kelip, jubin dada beralun. Teknik: mozek. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const rE = mulberry32(70), ZM = 18, JO = A(7200, () => rE());
const owl = (x: number, y: number, t: number) => { const X = 700, dx = x - X, ax = Math.abs(dx), bl = Math.max(pulse(t, 0.25, 0.02), pulse(t, 0.7, 0.02), pulse(t, 0.76, 0.02)), ht = 10 * wave(t, 1); const hx = Math.abs(dx - ht * (y < 480 ? 1 : 0)), ex = Math.hypot(hx - 100, y - 330), br = y + hx * -0.55; if (hx < 26 && y > 360 && y < 450 && hx < 26 * (1 - (y - 360) / 92) + 3) return 7; if (ex < 96) { if (Math.abs(y - 330) > 96 * (1 - bl) && ex < 70) return 10; if (ex < 30) return 1; if (ex < 70) return 2; if (ex < 82) return 3; return 4; } if (y < 300 && br < 120 && br > 78 && hx < 236 && y > 130) return 4; if (hx < 232 && y > 170 && y < 500 && Math.hypot(hx / 236, (y - 340) / 176) < 1) return hx < 60 ? 5 : 6; if (hx > 130 && hx < 222 && y > 104 && y <= 240 && (hx - 130) * 1.35 > 222 - y) return 6; if (y > 440 && y < 900 && Math.hypot(ax / 250, (y - 650) / 262) < 1) { if (ax > 158 + 22 * Math.sin(y * 0.02)) return (Math.floor(y / 54) + Math.floor(ax / 40)) % 2 ? 8 : 6; const r = Math.floor((y + ax * 0.35 * Math.abs(Math.sin(dx * 0.045))) / 44); return r % 2 ? 9 : 5; } if (y >= 880 && y < 940 && ax > 30 && ax < 120 && Math.floor(ax / 18) % 2) return 7; if (y >= 916 && y < 956 && ax < 480) return 11; return 0; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#3c342c'); const K = [['#0f3a5c', '#1c5f88'], ['#120f14', '#2a2228'], ['#f2a81e', '#ffd75a'], ['#7a3a14', '#9c4f1e'], ['#f6ead0', '#fffaf0'], ['#e6c88e', '#f4deb0'], ['#8a5426', '#b0743a'], ['#e0782a', '#f29a42'], ['#5a3318', '#7a4822'], ['#b98240', '#d6a45c'], ['#a86a34', '#c48a4c'], ['#4a3220', '#6a4a30']]; for (let j = 0; j < 60; j++) for (let i = 0; i < 107; i++) { const x = i * ZM + 9, y = j * ZM + 9, r = JO[j * 107 + i], s = owl(x, y, t); let k = M(K[s][0], K[s][1], r); if (!s) { const d = Math.hypot(x - 700, y - 500), ri = Math.floor(d / 54 - t * 4) % 4; k = ((ri % 4) + 4) % 4 === 0 && d > 330 ? M('#2f86a8', '#6fc0cc', r) : k; if (x < 54 || x > 1872 || y < 36 || y > 1044) k = (i + j) % 4 < 2 ? M('#e0a84a', '#f4c870', r) : M('#8a2f22', '#b0442e', r); if (x > 1270 && x < 1840 && y > 60) { const h = Math.hypot(((x - 1560 + 1000) % 190) - 95, ((y + 60) % 190) - 95); if (Math.abs(h - 20 - 8 * os(t, 2, x / 2000)) < 9) k = M('#f2c14e', '#ffe08a', r); } } const g = Math.pow(Math.max(0, Math.sin(x * 0.005 + y * 0.006 - TAU * t + r * 0.8)), 16); c.save(); c.translate(x, y); c.rotate((r - 0.5) * 0.2); c.fillStyle = g > 0.02 ? M(k, '#ffffff', g * 0.6) : k; c.fillRect(-7.9, -7.9, 15.8, 15.8); c.fillStyle = '#ffffff24'; c.fillRect(-7.9, -7.9, 15.8, 3.4); c.fillStyle = '#00000022'; c.fillRect(-7.9, 5, 15.8, 3); c.restore(); }
};

export const Z0097OwlMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
