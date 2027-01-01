import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W} from '../lib';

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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
/** Warna logam dari k 0..1 melalui senarai hentian. */
const ramp = (s: string[], k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * (s.length - 1), i = Math.floor(q); return mx(s[i], s[i + 1], q - i); };
const GR = ['#4c2c06', '#8f5b14', '#d39a34', '#ffe29a', '#fff8dc', '#e8b14a', '#9a6418'];
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };

/** Ukiran logam: gelang emas India bergolek masuk dan bertindih, permata berkelip atas sutera fuchsia. */
const bg = (c: C) => { c.drawImage(fld((x, y) => { const u = x * 0.0032 - y * 0.0046 + 0.9 * Math.sin(x * 0.002 + y * 0.0016), v = (0.5 + 0.5 * Math.sin(u * 3.4)) ** 2, f = y > 800 ? 1.0 : 0.8; return [(118 + 124 * v) * f, (10 + 62 * v) * f, (74 + 92 * v) * f]; }), 0, 0, W, H); c.fillStyle = lg(c, 0, 760, 0, 860, 'rgba(50,0,30,0)', 'rgba(50,0,30,.32)', 'rgba(50,0,30,0)'); c.fillRect(0, 760, W, 100); vig(c, 0.45, '#2a0018'); };
const ban = (k: number) => mk((c) => { c.translate(190, 190); const R = 160, w = 30 + (k % 2) * 8; for (let i = 0; i < 180; i++) { const a = (i / 180) * TAU, b = ((i + 1.3) / 180) * TAU, q = 0.5 + 0.5 * Math.sin(a * 2 + 0.9) * Math.cos(a * 3 - 0.5); c.beginPath(); c.arc(0, 0, R, a, b); c.arc(0, 0, R - w, b, a, true); c.closePath(); c.fillStyle = ramp(GR, 0.12 + 0.78 * q); c.fill(); } es(c, 0, 0, R - 2, R - 2, '#fff0b8', 3); es(c, 0, 0, R - w + 2, R - w + 2, '#6a3e0a', 4); es(c, 0, 0, R - 7, R - 7, 'rgba(90,50,8,.6)', 2); es(c, 0, 0, R - w + 8, R - w + 8, 'rgba(90,50,8,.6)', 2); const n = 24, m = R - w / 2; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, x = Math.cos(a) * m, y = Math.sin(a) * m; if (k === 0 || (k === 2 && i % 2)) { const h = k ? ['#1fa86a', '#0a5a34'] : i % 2 ? ['#e8284a', '#7f0a20'] : ['#f4f8ff', '#9fb4d0']; el(c, x, y, 9.5, 9.5, '#7a4c10'); el(c, x, y, 7.5, 7.5, rg(c, x - 2.5, y - 3, 10, '#ffffff', h[0], h[1])); } else at(c, x, y, a, 1, () => { ps(c, 'M-9 0C-4 -9 4 -9 9 0C4 9 -4 9 -9 0', 'rgba(80,44,6,.75)', 2.6); el(c, 0, 0, 2.6, 2.6, '#fff3c4'); }); } }, 380, 380, 2);
let BN: HTMLCanvasElement[] | null = null, ED: number = 0;
const edge = (c: C, x: number, y: number, k: number) => { const w = 168, h = 38; void ED; c.beginPath(); c.ellipse(x, y, w, w * 0.15, 0, 0, Math.PI); c.lineTo(x - w, y - h); c.ellipse(x, y - h, w, w * 0.15, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = lg(c, x - w, 0, x + w, 0, ...GOLD); c.fill(); for (let i = 0; i < 17; i++) { const a = ((i + 0.5) / 17) * Math.PI, X = x - Math.cos(a) * w, Y0 = y - h / 2 + Math.sin(a) * w * 0.15, s = Math.sin(a); if (k === 1) at(c, X, Y0, 0, [s, 1], () => ps(c, 'M-9 0C-4 -9 4 -9 9 0C4 9 -4 9 -9 0', 'rgba(80,44,6,.8)', 2.6)); else { el(c, X, Y0, 9 * s + 1, 9, '#7a4c10'); el(c, X, Y0, 7 * s + 1, 7, k ? '#1fa86a' : i % 2 ? '#e8284a' : '#eef4ff'); } } ps(c, `M${x - w} ${y - h}A${w} ${w * 0.15} 0 0 0 ${x + w} ${y - h}`, '#fff3c4', 3); el(c, x, y - h, w, w * 0.15, '#6a3e0a'); el(c, x, y - h, w - 9, w * 0.15 - 3, '#4a0a2c'); };
const draw = (c: C, t: number) => {
  BN ??= [0, 1, 2].map(ban); const X = 1330, G = 890; sh(c, X, G + 16, 270, 42, 0.55, '#20000f'); const n = 7, sl = (i: number) => 0.04 + i * 0.08;
  for (let i = 0; i < n; i++) { const a = sl(i), p = t - a, out = sm(0.84 + i * 0.012, 0.93 + i * 0.012, t), y1 = G - i * 40; if (p < 0.1 || out >= 1) continue; const s = p < 0.17 ? Math.sin(((p - 0.1) / 0.07) * Math.PI * 2) * 8 * (1 - (p - 0.1) / 0.07) : 0; c.save(); c.globalAlpha = 1 - out; edge(c, X + Math.sin(i * 2.1) * 8 + s, y1 - 60 * out, i % 3); c.restore(); }
  for (let i = 0; i < n; i++) { const a = sl(i), p = (t - a) / 0.1; if (p < -1.1 || p >= 1) continue; const y1 = G - i * 40; if (p < 0) { const u = p + 1.1, x = -220 + (X - 250 + 220) * (u / 1.1), r = x / 160, yy = G - 130; sh(c, x + 10, G + 12, 130, 20, 0.5, '#20000f'); at(c, x, yy, r, 1, () => c.drawImage(BN![i % 3], -190, -190, 380, 380)); } else { const q = sm(0, 1, p), x = X - 250 + 250 * q, y = G - 130 - 300 * Math.sin(Math.PI * p) * (0.6 + i * 0.06) + (y1 - 20 - (G - 130)) * q, sq = Math.cos(q * 1.42); at(c, x, y, (X - 250) / 160 * (1 - q), [1, Math.max(0.16, sq)], () => c.drawImage(BN![i % 3], -190, -190, 380, 380)); } }
  for (const [x, k, r] of [[300, 0, 0.3], [520, 2, 1.1]]) at(c, x, 960, 0, [1, 0.42], () => { sh(c, 16, 50, 190, 170, 0.5, '#20000f'); at(c, 0, 0, r + 0.0 * t, 1, () => c.drawImage(BN![k], -190, -190, 380, 380)); }); for (let i = 0; i < 18; i++) { const k = i % 9, x = i < 9 ? X + Math.cos(i * 2.4) * 160 : (i % 2 ? 300 : 520) + Math.cos(i * 2.4) * 140, y = i < 9 ? G - 20 - ((i * 53) % 250) : 960 + Math.sin(i * 2.4) * 56, on = i < 9 ? (t > sl(Math.floor((G - 20 - y) / 40)) + 0.12 && t < 0.84 ? 1 : 0) : 1; spk(c, x, y, 46, '#ffe9b0', on * pulse(fr(t * 3), k / 9, 0.05)); }
};
export const C0489BangleStack: React.FC = () => <Cv draw={draw} bg={bg} />;
