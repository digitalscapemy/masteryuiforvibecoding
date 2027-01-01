import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;
/** Kepala naga pandang sisi (hadap kanan), asal di tengkuk; ~300 x 260. */
const DH = {
  skull: 'M-84 44C-112 -30 -70 -84 -6 -88C26 -104 62 -96 82 -66C112 -72 158 -74 180 -48C196 -26 184 0 152 4C118 10 86 6 60 18C20 34 -40 56 -84 44Z',
  jaw: 'M-34 30C10 34 60 24 96 30C118 34 140 30 152 26C158 52 118 72 76 72C30 78 -30 74 -56 42Z',
  mouth: 'M-20 34C20 14 90 6 156 4L150 30C100 36 40 30 -20 34Z',
  horn: 'M-40 -78C-60 -120 -110 -140 -150 -136C-130 -150 -104 -152 -84 -146C-96 -172 -124 -186 -140 -188C-100 -192 -66 -168 -52 -130C-40 -116 -24 -100 -14 -88Z',
  ear: 'M-58 -40C-100 -66 -140 -58 -158 -36C-130 -34 -96 -16 -66 -10Z',
  brow: 'M14 -62C34 -88 76 -84 92 -58C66 -66 40 -60 22 -44Z',
  teeth: 'M150 4l-8 22l-12 -20ZM112 8l-7 15l-11 -14ZM78 12l-7 13l-9 -11ZM128 32l-8 -18l-10 19Z',
  beard: 'M60 70C56 100 30 124 4 130C14 112 8 96 2 76C-20 110 -50 118 -76 112C-56 98 -50 72 -56 44Z',
  nose: 'M150 -58C164 -80 188 -74 186 -52C182 -40 166 -42 160 -50Z',
};

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#04060f'], [0.7, '#0a1020'], [1, '#050810']]); c.fillRect(0, 0, W, H); c.lineCap = 'round'; c.lineJoin = 'round'; const G = '#3cff9a', P = '#ff4ac8', Y = '#ffe85c', N = 90;
  const Q = (u: number) => [1500 - u * 1240 + Math.sin(u * 9 - TAU * t) * 40, 560 + Math.sin(u * TAU * 1.6 - TAU * 2 * t) * (70 + u * 90) - u * 40]; const B = ar(N + 1, (i) => Q(i / N)), nor = (i: number) => { const a = B[Math.max(0, i - 1)], b = B[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const neon = (pts: number[][] | Path2D, col: string, w: number, o = 1) => { const S = (q: number, k: string) => { c.lineWidth = q; c.strokeStyle = k; if (pts instanceof Path2D) c.stroke(pts); else { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); } }; S(w * 7, rgba(col, 0.07 * o)); S(w * 3.6, rgba(col, 0.15 * o)); S(w * 1.9, rgba(col, 0.4 * o)); S(w, rgba(mix(col, '#ffffff', 0.6), 0.95 * o)); };
  const body = (fy: number, k: number) => { const m = (p: number[]) => [p[0], fy > 0 ? 1780 - p[1] : p[1]], wd = (i: number) => (i > 62 ? lerp(54, 8, (i - 62) / 28) : 54) * (fy > 0 ? 0.9 : 1); neon(ar(N + 1, (i) => { const n = nor(i); return m([B[i][0] + n[0] * wd(i), B[i][1] + n[1] * wd(i)]); }), G, 6, k); neon(ar(N + 1, (i) => { const n = nor(i); return m([B[i][0] - n[0] * wd(i), B[i][1] - n[1] * wd(i)]); }), G, 6, k); for (let i = 3; i < N - 2; i += 3) { const n = nor(i), w = wd(i), d = [B[i - 1][0] - B[i][0], B[i - 1][1] - B[i][1]], fl = 0.45 + 0.55 * (0.5 + 0.5 * wave(t, 3, i / 30)); neon([m([B[i][0] + n[0] * w * 0.8, B[i][1] + n[1] * w * 0.8]), m([B[i][0] - d[0] * 1.5, B[i][1] - d[1] * 1.5]), m([B[i][0] - n[0] * w * 0.8, B[i][1] - n[1] * w * 0.8])], i % 2 ? Y : P, 4, fl * k); const e = [B[i][0] + n[0] * w, B[i][1] + n[1] * w]; neon([m(e), m([e[0] + n[0] * 30 - d[0] * 1.6, e[1] + n[1] * 30 - d[1] * 1.6]), m([B[Math.min(N, i + 2)][0] + n[0] * w, B[Math.min(N, i + 2)][1] + n[1] * w])], P, 4.5, k); } };
  for (let i = 0; i < N; i++) { const p = B[i]; if (i % 8 === 0) dot(c, p[0], p[1], 190, rad(c, p[0], p[1], 190, [[0, 'rgba(50,255,150,0.1)'], [1, 'rgba(50,255,150,0)']])); }
  c.save(); c.beginPath(); c.rect(0, 890, W, 190); c.clip(); body(1, 0.24); c.restore(); body(-1, 1);
  const tl = B[N]; [-1, 0, 1].forEach((s) => neon([tl, [tl[0] - 40, tl[1] + s * 26], [tl[0] - 96 + wave(t, 2, 0.1 * s) * 10, tl[1] + s * 62 + wave(t, 2, 0.2) * 14]], P, 5)); const h = B[0], an = Math.atan2(h[1] - B[2][1], h[0] - B[2][0]); c.save(); c.translate(h[0] + 30, h[1] - 6); c.rotate(an * 0.6 + wave(t, 2) * 0.06); c.scale(1.24, 1.24); c.fillStyle = '#061018'; [DH.skull, DH.jaw].forEach((d) => c.fill(new Path2D(d))); const jp = new Path2D(DH.jaw); c.save(); c.rotate(0.08 + 0.07 * wave(t, 4)); neon(jp, G, 4.5); neon(new Path2D(DH.beard), P, 3.5); c.restore(); neon(new Path2D(DH.skull), G, 5); neon(new Path2D(DH.horn), Y, 4); neon(new Path2D(DH.ear), P, 4); neon(new Path2D(DH.teeth), '#ffffff', 2.4); neon(new Path2D(DH.brow), Y, 3.5); const ey = new Path2D(); ey.arc(52, -40, 20, 0, TAU); neon(ey, '#5ce8ff', 4); dot(c, 58, -38, 8, '#e8ffff'); for (let i = 0; i < 6; i++) { const b = 2 + i * 0.42, x = -30 + Math.cos(b) * 86, y = -8 + Math.sin(b) * 86; neon(new Path2D(`M${x} ${y}q${Math.cos(b) * 40} ${Math.sin(b) * 40 + wave(t, 2, i * 0.1) * 10} ${Math.cos(b) * 86 - 20} ${Math.sin(b) * 70 + wave(t, 2, i * 0.1 + 0.1) * 16}`), P, 4); } neon(new Path2D(`M168 -30C230 ${-60 + wave(t, 2) * 16} 250 30 220 ${70 + wave(t, 2, 0.2) * 16}S200 130 240 ${160 + wave(t, 2, 0.3) * 20}`), Y, 3.5); c.restore();
  c.strokeStyle = 'rgba(60,255,160,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 890); c.lineTo(W, 890); c.stroke(); for (let i = 0; i < 9; i++) { const y = 890 + (i + 1) ** 1.7 * 5; c.fillStyle = 'rgba(4,6,15,0.4)'; c.fillRect(0, y, W, 4 + i); } rng(8, 60, (r, i) => { const x = r() * W, y = mod(r() - t * (1 + (i % 2))) * 1000 - 40, k = [G, P, Y][i % 3]; dot(c, x + wave(t, 1, r()) * 20, y, 5, rad(c, x + wave(t, 1, r()) * 20, y, 5, [[0, rgba(k, 0.7)], [1, rgba(k, 0)]])); });
};
export const X0565DragonGlow: React.FC = () => <Cv d={draw} />;
