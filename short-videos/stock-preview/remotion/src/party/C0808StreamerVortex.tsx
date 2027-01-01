import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();

/** pusaran pita krep panjang membentuk terowong; berpusing menuju kamera */
const K = ['#ff4d6d', '#ff9f1c', '#ffe14d', '#2ec4b6', '#3a86ff', '#9b5de5'], N = 12, S = 44;
export const C0808StreamerVortex: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0c1033'); const vx = 960 + 40 * wave(t, 1), vy = 540 + 26 * wave(t, 1, 0.25);
    const pt = (a: number, z: number, r: number) => { const q = 900 / z, off = 1 - 1 / (1 + z * 0.12); return [lerp(960, vx, off) + Math.cos(a) * r * q, lerp(540, vy, off) + Math.sin(a) * r * q]; };
    for (let j = S - 1; j >= 0; j--) { const z0 = 0.62 * Math.pow(1.088, j), z1 = z0 * 1.091, fog = clamp(1.15 - z0 / 16);
      for (let i = 0; i < N; i++) { const e = (z: number) => { const l = Math.log(z); return [(i * TAU) / N + TAU * t + l * 1.25, 0.3 + 0.1 * Math.sin(l * 5 + (i % 6) * 2 - TAU * t * 2), 1.05 + 0.13 * Math.sin(l * 4 + (i % 6) * 1.7 + TAU * t)]; }, [a, w, rr] = e(z0), [a1, w1, r1] = e(z1);
        const tw = 0.5 + 0.5 * Math.sin(Math.log(z0) * 9 + (i % 6) * 1.3 + TAU * t * 3), k = mix(mix(K[i % 6], i % 2 ? '#ffffff' : '#2a0a4a', tw * 0.3), '#0c1033', 1 - fog), dk = mix(k, '#1a0a3a', 0.22);
        L(c, [pt(a - w, z0, rr), pt(a, z0, rr * 1.07), pt(a1, z1, r1 * 1.07), pt(a1 - w1, z1, r1)], dk, 1.2, true, dk); L(c, [pt(a, z0, rr * 1.07), pt(a + w * 0.7, z0, rr), pt(a1 + w1 * 0.7, z1, r1), pt(a1, z1, r1 * 1.07)], k, 1.2, true, k); L(c, [pt(a + w * 0.7, z0, rr), pt(a1 + w1 * 0.7, z1, r1)], al('#ffffff', 0.5 * fog), 4 / z0); } }
    c.globalCompositeOperation = 'lighter'; full(c, rg(c, vx, vy, 420, '0 #ffe9c9 0.95,0.25 #ffb37a 0.5,1 #ff6f91 0')); c.globalCompositeOperation = 'source-over';
    const r = mulberry32(8); for (let i = 0; i < 90; i++) { const a = r() * TAU + TAU * t, z = 0.5 + 9 * mod(r() - t * (1 + (i % 2))), p = pt(a, z, 0.35 + r() * 0.5), s = 26 / z, f = clamp(1.1 - z / 9) * sm(0.5, 1.1, z); c.globalAlpha = f; at(c, p[0], p[1], a * 3 + t * TAU * 2, s, s * Math.cos(TAU * (t * 3 + r())), () => { c.fillStyle = K[i % 6]; c.fillRect(-0.6, -0.35, 1.2, 0.7); }); } c.globalAlpha = 1;
    vig(c, 0.5, '#050720'); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
