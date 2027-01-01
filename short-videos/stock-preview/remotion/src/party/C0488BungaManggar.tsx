import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Gaya batik: batang bunga manggar berkilat berayun di halaman kampung dengan motif daun dan awan larat. */
const IN = '#5a1038', CRM = '#fdeccb'; const bg = (c: C) => {
  full(c, IN); for (let j = -1; j < 8; j++) for (let i = -1; i < 14; i++) at(c, i * 160 + (j % 2) * 80, j * 140, 0, 1, () => { for (let k = 0; k < 4; k++) at(c, 0, 0, k * 1.571 + 0.785, 1, () => { ps(c, 'M0 0C-30 -24 -28 -56 0 -72C28 -56 30 -24 0 0Z', 'rgba(255,170,190,.14)', 3.5); ln(c, [[0, -14], [0, -54]], 'rgba(255,170,190,.14)', 3); }); el(c, 0, 0, 8, 8, 'rgba(255,190,120,.2)'); });
  // rumah kampung batik
  for (const [x, s] of [[300, 1], [1600, 0.86]]) at(c, x, 880, 0, s, () => { for (const q of [-150, -50, 50, 150]) rr(c, q - 9, -90, 18, 90, 0, '#8a4a22'); rr(c, -190, -200, 380, 116, 0, '#c9742c'); for (let i = 0; i < 12; i++) ln(c, [[-184 + i * 33, -198], [-184 + i * 33, -88]], '#8a4a22', 4); for (const q of [-120, 40]) { rr(c, q, -184, 76, 78, 4, '#ffd98a'); ln(c, [[q + 38, -184], [q + 38, -106]], '#8a4a22', 5); } pf(c, 'M-230 -196L-120 -330L120 -330L230 -196Z', '#1f7a5c'); ps(c, 'M-230 -196L-120 -330L120 -330L230 -196Z', CRM, 5); for (let i = 0; i < 12; i++) pf(c, `M${-214 + i * 36} -196a18 18 0 0 0 36 0Z`, CRM); ps(c, 'M-120 -330L-140 -364M120 -330L140 -364', CRM, 7); });
  rr(c, 0, 870, W, 210, 0, '#1f7a5c'); for (let i = 0; i < 24; i++) { pf(c, `M${i * 84 - 10} 900C${i * 84 + 10} 870 ${i * 84 + 60} 870 ${i * 84 + 74} 900C${i * 84 + 60} 930 ${i * 84 + 10} 930 ${i * 84 - 10} 900Z`, i % 2 ? '#2f9a72' : '#3fb588'); el(c, i * 84 + 32, 900, 8, 6, CRM); } rr(c, 0, 866, W, 9, 0, CRM); rr(c, 0, 946, W, 9, 0, CRM); for (let i = 0; i < 40; i++) { pg(c, [[i * 50, 955], [i * 50 + 25, 1010], [i * 50 + 50, 955]], '#f2a52a'); pg(c, [[i * 50 + 13, 955], [i * 50 + 25, 982], [i * 50 + 37, 955]], IN); el(c, i * 50 + 50, 1040, 8, 8, '#ff8fb0'); } };
const draw = (c: C, t: number) => {
  const PO = [[250, 560, 0.8, 0], [520, 700, 1, 0.2], [820, 640, 0.9, 0.45], [1110, 730, 1.05, 0.65], [1400, 620, 0.9, 0.85], [1690, 690, 1, 0.1]]; const CO = [['#ff5f94', '#ffb3cc'], ['#3fc49a', '#b3f0d8'], ['#ffc12e', '#fff0a8'], ['#5fb0ff', '#c9e6ff']];
  PO.forEach(([x, h, s, ph], k) => { const a = 0.06 * wave(t, 1, ph) + 0.02 * wave(t, 3, ph), b = 9 * Math.abs(wave(t, 2, ph)); at(c, x, 1010 - b, a, 1, () => { rr(c, -12, -h, 24, h, 6, CRM); for (let i = 0; i < h / 46; i++) pg(c, [[-12, -i * 46], [12, -i * 46 - 20], [12, -i * 46 - 42], [-12, -i * 46 - 22]], CO[k % 4][0]); rs(c, -12, -h, 24, h, 6, '#3a0a24', 3.5);
    const n = 20; for (let L = 0; L < 2; L++) for (let i = 0; i < n; i++) { const q = (i + (L ? 0.5 : 0)) / (n - 1), an = -Math.PI + q * Math.PI, R = (L ? 150 : 210) * s, d = 11 * wave(t, 2, q * 0.8 + ph + L * 0.3), ex = Math.cos(an) * R, ey = -h + Math.sin(an) * R * 0.66 + Math.abs(Math.cos(an)) ** 1.5 * R * 0.62 + d, mxx = Math.cos(an) * R * 0.52, my = -h + Math.sin(an) * R * 1.05 - 20, [c0, c1] = CO[(k + (i % 3 === 0 ? 1 : 0) + L) % 4]; ps(c, `M0 ${-h}Q${mxx} ${my} ${ex} ${ey}`, '#3a0a24', 9); ps(c, `M0 ${-h}Q${mxx} ${my} ${ex} ${ey}`, c0, 5); for (let j = 2; j < 9; j++) { const u = j / 8, X0 = 2 * u * (1 - u) * mxx + u * u * ex, Y0 = (1 - u) ** 2 * -h + 2 * u * (1 - u) * my + u * u * ey, g = 0.5 + 0.5 * wave(t, 3, u + i * 0.17 + ph); for (const w of [-1, 1]) leaf(c, X0, Y0, an + w * 1.15 + 0.5, 24 * s, 5, mx(c0, '#ffffff', g * 0.75)); } el(c, ex, ey, 9, 9, c1); el(c, ex, ey, 4, 4, '#3a0a24'); } for (let i = 0; i < 9; i++) leaf(c, 0, -h, -Math.PI + ((i + 0.5) / 9) * Math.PI, 62 * s, 15, '#ffc12e', '#a8601c'); el(c, 0, -h, 22, 22, '#fff0a8'); el(c, 0, -h, 11, 11, CO[k % 4][0]); }); });
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618), x = ((i * 271) % W) + 50 * Math.sin(u * 6 + i), y = -30 + 980 * u; at(c, x, y, u * 9 + i, 1, () => { c.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(u * 9 + i))); rr(c, -11, -7, 22, 14, 3, ['#ffc12e', '#ff8fb0', CRM, '#3fc49a'][i % 4]); }); } for (let i = 0; i < 16; i++) { const q = PO[i % 6]; spk(c, q[0] + Math.cos(i * 2.4) * 180, 1010 - q[1] - 60 + Math.sin(i * 2.4) * 110, 40, '#fff3c0', pulse(fr(t * 3), i / 16, 0.05)); }
};
export const C0488BungaManggar: React.FC = () => <Cv draw={draw} bg={bg} />;
