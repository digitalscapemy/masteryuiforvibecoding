import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** boneka tali musang; menari dengan tali dan palang kawalan */
const wd = (c: C2, d: string, k: string) => { P(c, d, lg(c, -70, -70, 70, 90, `0 ${mix(k, '#ffffff', 0.35)},0.5 ${k},1 ${mix(k, '#2a0e04', 0.35)}`), '#3a1a0c', 3.5); c.save(); c.clip(new Path2D(d)); for (let i = -6; i < 14; i++) P(c, `M-160 ${i * 17}Q0 ${i * 17 + 14} 160 ${i * 17 - 5}`, null, '#3a1a0c1c', 3); c.restore(); }; const pin = (c: C2, x: number, y: number) => { E(c, x, y, 8, 8, '#e8b84a', '#5a3208', 2.5); L(c, [[x - 4, y - 3], [x + 4, y + 3]], '#5a3208', 2); };
export const C0873FoxMarionette: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #0f3f48,0.7 #1f6a70,1 #0c2f38')); for (let i = 0; i < 12; i++) { c.fillStyle = lg(c, i * 166, 0, i * 166 + 166, 0, '0 #05232a 0.55,0.45 #3f9a9a 0.3,1 #05232a 0.55'); c.fillRect(i * 166, 0, 167, 850); } P(c, 'M0 850H1920V1080H0Z', lg(c, 0, 850, 0, 1080, '0 #b8763c,1 #5a3014')); for (let i = -12; i < 13; i++) L(c, [[700 + i * 110, 850], [700 + i * 210, 1080]], '#4a260f88', 4); c.fillStyle = '#e8b06a'; c.fillRect(0, 850, W, 5); E(c, 700, 940, 560, 100, rg(c, 700, 940, 560, '0 #ffe9b0 0.55,1 #ffe9b0 0')); P(c, 'M560 0H840L1260 950H140Z', lg(c, 0, 0, 0, 950, '0 #ffe9b0 0.28,1 #ffe9b0 0.02'));
    const b = Math.abs(wave(t, 4)), X = 700 + 70 * wave(t, 2), Y = 590 - 46 * b, tl = 0.1 * wave(t, 2, 0.12), sw = wave(t, 4, 0.1), bx = 700 + 52 * wave(t, 2, 0.06), by = 110 + 14 * wave(t, 4, 0.2), ba = 0.12 * wave(t, 2, 0.05); const J = (x: number, y: number): number[] => [X + x * Math.cos(tl) - y * Math.sin(tl), Y + x * Math.sin(tl) + y * Math.cos(tl)], bar = (u: number): number[] => [bx + u * Math.cos(ba), by + u * Math.sin(ba)];
    const la = -2.3 + 0.75 * wave(t, 4, 0.05), ra = -0.84 - 0.75 * wave(t, 4, 0.3), sL = J(-66, -44), sR = J(66, -44), eL = [sL[0] + 92 * Math.cos(la + 0.9), sL[1] + 92 * Math.sin(la + 0.9)], eR = [sR[0] + 92 * Math.cos(ra - 0.9), sR[1] + 92 * Math.sin(ra - 0.9)], hL = [eL[0] + 86 * Math.cos(la), eL[1] + 86 * Math.sin(la)], hR = [eR[0] + 86 * Math.cos(ra), eR[1] + 86 * Math.sin(ra)], kl = (s: number) => Math.max(0, wave(t, 4, s > 0 ? 0 : 0.5)); const legs = [-1, 1].map((s) => { const h = J(s * 38, 96), up = kl(s), a1 = Math.PI / 2 - s * 0.15 - s * up * 0.9, kx = h[0] + 96 * Math.cos(a1), ky = h[1] + 96 * Math.sin(a1), a2 = Math.PI / 2 + s * up * 0.5; return {h, k: [kx, ky], f: [kx + 92 * Math.cos(a2), ky + 92 * Math.sin(a2)], s}; });
    shadow(c, X + 10, 958, 190 - b * 40, 26, 0.5, '#2a1204'); const hd = J(0, -150), ht = tl * 1.4 + 0.1 * wave(t, 4, 0.2); const str = (p: number[], q: number[]) => L(c, [p, q], '#fff3d8cc', 2.4); str(bar(-170), hL); str(bar(170), hR); str(bar(-40), [hd[0] - 50, hd[1] - 60]); str(bar(40), [hd[0] + 50, hd[1] - 60]); str([bx, by + 60], legs[0].k); str([bx + 20, by + 60], legs[1].k);
    const limb = (p: number[], q: number[], w: number, k: string) => at(c, p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0]), 1, 1, () => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); wd(c, `M-10 ${-w * 0.7}Q${l * 0.3} ${-w} ${l + 8} ${-w * 0.6}Q${l + 18} 0 ${l + 8} ${w * 0.6}Q${l * 0.3} ${w} -10 ${w * 0.7}Q-20 0 -10 ${-w * 0.7}Z`, k); }); at(c, ...(J(-20, 84) as [number, number]), 0.5 + 0.35 * sw, 1, 1, () => { wd(c, 'M0 -10C-80 -30 -170 -10 -210 60C-180 90 -70 70 0 30Z', '#e8702a'); wd(c, 'M-150 10C-180 20 -200 40 -210 60C-190 78 -160 76 -138 70C-150 50 -154 30 -150 10Z', '#fff0d8'); });
    legs.forEach((g) => { limb(g.h, g.k, 24, '#2f8f8a'); limb(g.k, g.f, 19, '#e8702a'); at(c, g.f[0], g.f[1], 0, 1, 1, () => wd(c, `M-22 -16H22L${g.s * 40 + 10} 20H${g.s * 40 - 50}Z`, '#5a2f18')); pin(c, g.k[0], g.k[1]); }); at(c, X, Y, tl, 1, 1, () => { wd(c, 'M-74 -66Q0 -92 74 -66Q92 40 62 112Q0 134 -62 112Q-92 40 -74 -66Z', '#2f8f8a'); wd(c, 'M-34 -74L0 20L34 -74Z', '#fff0d8'); [44, 78].forEach((y) => E(c, 0, y, 7, 7, '#e8b84a', '#5a3208', 2)); }); [[sL, eL, hL], [sR, eR, hR]].forEach(([p, q, h]) => { limb(p, q, 20, '#2f8f8a'); limb(q, h, 17, '#e8702a'); E(c, h[0], h[1], 22, 22, '#5a2f18', '#3a1a0c', 3); pin(c, p[0], p[1]); pin(c, q[0], q[1]); });
    at(c, hd[0], hd[1], ht, 1, 1, () => { for (const s of [-1, 1]) { wd(c, `M${s * 34} -58L${s * 84} -140L${s * 104} -34Z`, '#e8702a'); P(c, `M${s * 58} -62L${s * 82} -110L${s * 92} -48Z`, '#5a2f18'); } wd(c, 'M0 -84C66 -84 112 -50 108 -4C100 34 40 48 0 78C-40 48 -100 34 -108 -4C-112 -50 -66 -84 0 -84Z', '#e8702a'); P(c, 'M0 78C-40 48 -100 34 -108 -4C-70 -14 -30 4 0 30C30 4 70 -14 108 -4C100 34 40 48 0 78Z', '#fff0d8', '#3a1a0c', 3); for (const s of [-1, 1]) { const bl = 1 - pulse(t, 0.4, 0.012); E(c, s * 42, -18, 12, 15 * bl + 1, '#1a0e0a'); E(c, s * 42 + 4, -24, 4, 4 * bl, '#fff'); } E(c, 0, 68, 17, 14, '#1a0e0a'); E(c, -5, 63, 5, 4, '#ffffff88'); });
    at(c, bx, by, ba, 1, 1, () => { at(c, 10, 30, 0, 1, 1, () => B(c, -200, -13, 400, 26, 13, '#00000044')); B(c, -200, -14, 400, 28, 14, lg(c, 0, -14, 0, 14, '0 #f2c48a,0.5 #c98a4a,1 #7a4a20'), '#3a1a0c', 3); B(c, -16, -40, 32, 116, 12, lg(c, -16, 0, 16, 0, '0 #c98a4a,0.4 #f2c48a,1 #7a4a20'), '#3a1a0c', 3); [-170, -40, 40, 170].forEach((x) => pin(c, x, 0)); }); vig(c, 0.45, '#031418', 760, 560); grain(c, 0.06);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
