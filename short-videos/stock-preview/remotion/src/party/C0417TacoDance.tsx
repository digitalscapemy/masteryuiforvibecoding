import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k: number) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Gaya plastisin: tiga taco comel melompat bergilir di atas pinggan, topping melantun. */
const clay = (c: C, d: string, a: string, x: number, y: number, r: number) => { pf(c, d, rg(c, x - r * 0.35, y - r * 0.45, r * 1.5, mx(a, '#ffffff', 0.42), a, mx(a, '#3a1030', 0.42))); };
const ball = (c: C, x: number, y: number, r: number, a: string) => { el(c, x, y, r, r * 0.97, rg(c, x - r * 0.35, y - r * 0.4, r * 1.5, mx(a, '#ffffff', 0.5), a, mx(a, '#3a1030', 0.45))); es(c, x + r * 0.1, y + r * 0.1, r * 0.55, r * 0.5, 'rgba(255,255,255,.1)', r * 0.05, 0.4, 0, 2); };
const bg = (c: C) => {
  full(c, rg(c, 960, 420, 1250, '#ffb3cf', '#f987b3', '#d9558f')); const r = mulberry32(9); for (let i = 0; i < 240; i++) es(c, r() * W, r() * 800, 20 + r() * 60, 10 + r() * 30, `rgba(255,255,255,${0.05 * r()})`, 3, r() * 3, 0, 2 + r() * 2);
  for (const [x, s, h] of [[150, 1, '#3fa77a'], [1780, 1.15, '#3fa77a']] as [number, number, string][]) at(c, x, 850, 0, s, () => { sh(c, 0, 6, 120, 20, 0.35, '#5a0a40'); clay(c, 'M-44 0L-44 -240C-44 -300 44 -300 44 -240L44 0Z', h, 0, -140, 130); clay(c, 'M-44 -90C-120 -90 -120 -130 -118 -190C-116 -214 -80 -214 -80 -190C-80 -140 -74 -136 -44 -136Z', h, -90, -140, 60); clay(c, 'M44 -120C118 -120 116 -160 114 -210C112 -234 78 -234 78 -210C78 -170 70 -166 44 -166Z', h, 90, -170, 60); ball(c, 0, -290, 24, '#ffdd55'); ball(c, 98, -232, 17, '#ffdd55'); for (let i = 0; i < 9; i++) el(c, ((i * 29) % 70) - 34, -40 - i * 24, 3, 8, 'rgba(255,255,255,.55)'); });
  pf(c, 'M0 850C400 815 1500 815 1920 850L1920 1080L0 1080Z', lg(c, 0, 820, 0, H, '#ffd75e', '#f6b73c', '#dd8f26')); for (let i = 0; i < 90; i++) es(c, r() * W, 870 + r() * 200, 20 + r() * 50, 6 + r() * 12, 'rgba(180,90,10,.12)', 4, 0, 0, 2.4); sh(c, 960, 965, 700, 60, 0.35, '#6a2a00'); el(c, 960, 935, 660, 84, rg(c, 800, 900, 900, '#7fd4ef', '#3fa9d6', '#1f6fa8')); el(c, 960, 924, 590, 62, rg(c, 800, 900, 800, '#c9f1fb', '#7fd0ec', '#4aa9d3'));
};
const TC = [['#ff5f6a', '#ffe15a', '#6fc24a'], ['#6fc24a', '#ff5f6a', '#fff1c4'], ['#ffe15a', '#a46fe0', '#ff5f6a']];
const draw = (c: C, t: number) => {
  for (let k = 0; k < 3; k++) {
    const p = fr(t * 4 + k / 3), air = Math.sin(Math.PI * p), y = -150 * air, sq = 1 + 0.16 * air - 0.2 * Math.exp(-((Math.min(p, 1 - p) / 0.07) ** 2)), r = wave(t, 2, k / 3) * 0.13, x = 540 + k * 420;
    sh(c, x, 920, 170 - 50 * air, 20 - 6 * air, 0.5 - 0.25 * air, '#0a3a5a');
    at(c, x, 912 + y, r, [1.12 / Math.sqrt(sq), 1.12 * sq], () => {
      clay(c, 'M-176 -40C-172 -190 -90 -262 6 -262C104 -262 178 -190 182 -40C182 -12 160 -4 140 -8C60 -24 -60 -24 -134 -8C-156 -4 -176 -12 -176 -40Z', '#e0a13a', 20, -140, 180);
      for (let i = 0; i < 13; i++) { const a = Math.PI + ((i + 0.5) / 13) * Math.PI, j = 15 * Math.abs(wave(t, 4, i * 0.2 + k / 3)); ball(c, Math.cos(a) * 160, -44 + Math.sin(a) * 200 - j, 26 + (i % 3) * 5, TC[k][i % 3]); }
      for (let i = 0; i < 6; i++) { const a = Math.PI + ((i + 0.5) / 6) * Math.PI; at(c, Math.cos(a) * 150, -40 + Math.sin(a) * 192, a + Math.PI / 2, 1, () => clay(c, 'M-34 0C-40 -26 -14 -36 0 -26C14 -38 40 -26 34 0C20 12 -20 12 -34 0Z', '#5cb848', 0, -14, 40)); }
      clay(c, 'M-188 -6C-190 -150 -104 -222 -4 -222C100 -222 188 -150 186 -6C184 12 -186 12 -188 -6Z', '#f7c35a', -10, -110, 200); for (let i = 0; i < 22; i++) el(c, Math.cos(i * 2.4) * 140 * Math.sqrt((i + 1) / 22), -96 + Math.sin(i * 2.4) * 84 * Math.sqrt((i + 1) / 22), 7, 5, 'rgba(190,110,20,.35)', i);
      const b = pulse(fr(t * 2 + k * 0.3), 0.5, 0.03); for (const s of [-1, 1]) { el(c, s * 48, -92, 17, 20 * (1 - b) + 2, '#35182c'); if (b < 0.5) el(c, s * 48 - 5, -99, 6, 7, '#fff'); el(c, s * 88, -62, 22, 14, 'rgba(255,90,110,.5)'); } pf(c, `M-24 -66C-20 ${-34 - 12 * air + 12} 20 ${-34 - 12 * air + 12} 24 -66Z`, '#8c2340'); el(c, 0, -52, 11, 6, '#ff8fa0');
    });
    for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + (i - 1.5) * 0.5; ball(c, x + Math.cos(a) * 250 * 0.7, 912 + y - 300 + 60 - Math.sin(a) * -40 - 90 * Math.sin(Math.PI * fr(p + 0.12)), 15 + (i % 2) * 5, TC[(k + i) % 3][i % 3]); }
  }
};
export const C0417TacoDance: React.FC = () => <Cv draw={draw} bg={bg} />;
