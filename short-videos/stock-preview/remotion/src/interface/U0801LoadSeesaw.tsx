import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/* Alat lukis asas (matematik + primitif canvas) untuk scene U0801–U1000. Tiada susun atur di sini. */
type Pt = [number, number];
const cache: Record<string, number[]> = {};
const rgb = (c: string) => cache[c] ?? (cache[c] = c[0] === '#' ? (c.length === 4 ? [1, 2, 3].map((i) => parseInt(c[i] + c[i], 16)) : [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))) : c.match(/[\d.]+/g)!.slice(0, 3).map(Number));
export const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), u = Math.min(1, Math.max(0, k)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * u)).join(',')})`; };
export const al = (c: string, a: number) => `rgba(${rgb(c).join(',')},${Math.max(0, a)})`;
/** Cerah (+) atau gelap (-). */
export const sh = (c: string, k: number) => (k >= 0 ? mix(c, '#ffffff', k) : mix(c, '#05060f', -k));
export const fr = (x: number) => ((x % 1) + 1) % 1;
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ss = (a: number, b: number, x: number) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Naik pada a..b, turun pada c..d (fasa t 0..1). */
export const gate = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) * (1 - ss(c, d, t));
export const rng = mulberry32;
const SEEN: Record<string, HTMLCanvasElement> = {};
export class P {
  t = 0; iso = [W / 2, H / 2, 60];
  constructor(public c: CanvasRenderingContext2D) {}
  lin(x0: number, y0: number, x1: number, y1: number, ...s: string[]) { const g = this.c.createLinearGradient(x0, y0, x1, y1); s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); return g; }
  rad(x: number, y: number, r: number, ...s: string[]) { const g = this.c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); return g; }
  pen(f?: any, s?: any, lw = 2) { const c = this.c; if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } }
  bg(...s: string[]) { this.c.fillStyle = s.length > 1 ? this.lin(0, 0, 0, H, ...s) : s[0]; this.c.fillRect(0, 0, W, H); }
  rect(x: number, y: number, w: number, h: number, r: number | number[], f?: any, s?: any, lw?: number) { const c = this.c; c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r as any); this.pen(f, s, lw); }
  circ(x: number, y: number, r: number, f?: any, s?: any, lw?: number) { const c = this.c; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); this.pen(f, s, lw); }
  ell(x: number, y: number, a: number, b: number, rot: number, f?: any, s?: any, lw?: number) { const c = this.c; c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); this.pen(f, s, lw); }
  arc(x: number, y: number, r: number, a: number, b: number, s: any, lw: number, cap: CanvasLineCap = 'round') { const c = this.c; c.lineCap = cap; c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); this.pen(null, s, lw); }
  poly(p: Pt[], f?: any, s?: any, lw?: number, open = false) { const c = this.c; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); this.pen(f, s, lw); }
  line(p: Pt[], s: any, lw = 2) { this.poly(p, null, s, lw, true); }
  /** Lengkung licin melalui titik. */
  curve(p: Pt[], f?: any, s?: any, lw?: number, closed = false) { const c = this.c, n = p.length; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const m = (i: number): Pt => { const a = p[(i + n) % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; if (closed) { c.moveTo(...m(-1)); for (let i = 0; i < n; i++) c.quadraticCurveTo(p[i][0], p[i][1], ...m(i)); c.closePath(); } else { c.moveTo(...p[0]); for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], ...m(i)); c.lineTo(...p[n - 1]); } this.pen(f, s, lw); }
  path(d: string, f?: any, s?: any, lw = 2) { const q = new Path2D(d), c = this.c; c.lineJoin = 'round'; c.lineCap = 'round'; if (f) { c.fillStyle = f; c.fill(q); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(q); } }
  at(x: number, y: number, rot: number, sc: number | Pt, fn: () => void) { const c = this.c; c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (typeof sc === 'number') { if (sc !== 1) c.scale(sc, sc); } else c.scale(sc[0], sc[1]); fn(); c.restore(); }
  clip(shape: () => void, fn: () => void) { const c = this.c; c.save(); shape(); c.clip(); fn(); c.restore(); }
  a(k: number, fn: () => void) { if (k <= 0.003) return; const c = this.c, o = c.globalAlpha; c.globalAlpha = o * Math.min(1, k); fn(); c.globalAlpha = o; }
  glow(x: number, y: number, r: number, col: string, k = 1) { this.c.fillStyle = this.rad(x, y, r, al(col, k), al(col, k * 0.32), al(col, k * 0.08), al(col, 0)); this.c.fillRect(x - r, y - r, r * 2, r * 2); }
  /** Bayang sentuh elips lembut. */
  shade(x: number, y: number, a: number, b: number, k = 0.3, col = '#0a0a1e') { this.at(x, y, 0, [a, b], () => { this.c.fillStyle = this.rad(0, 0, 1, al(col, k), al(col, k * 0.55), al(col, 0)); this.c.fillRect(-1, -1, 2, 2); }); }
  ball(x: number, y: number, r: number, col: string) { this.circ(x, y, r, this.c2(x, y, r, col)); }
  c2(x: number, y: number, r: number, col: string) { const g = this.c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r * 1.05); g.addColorStop(0, sh(col, 0.55)); g.addColorStop(0.4, col); g.addColorStop(1, sh(col, -0.42)); return g; }
  /** Tekstur butiran pegun. */
  grain(k = 0.06, size = 256, seed = 7) { const key = `${size}-${seed}`; let n = SEEN[key]; if (!n) { n = SEEN[key] = document.createElement('canvas'); n.width = n.height = size; const q = n.getContext('2d')!, d = q.createImageData(size, size), r = mulberry32(seed); for (let i = 0; i < size * size; i++) { const v = r() > 0.5 ? 255 : 0; d.data.set([v, v, v, r() * 255], i * 4); } q.putImageData(d, 0, 0); } this.a(k, () => { this.c.fillStyle = this.c.createPattern(n, 'repeat')!; this.c.fillRect(0, 0, W, H); }); }
  vig(k = 0.4, col = '#000010') { const g = this.c.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1150); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, k)); this.c.fillStyle = g; this.c.fillRect(0, 0, W, H); }
  i(x: number, y: number, z = 0): Pt { const [a, b, s] = this.iso; return [a + (x - y) * s * 0.866, b + (x + y) * s * 0.5 - z * s]; }
  /** Kotak isometrik: atas, kiri (muka +y), kanan (muka +x). */
  box(x: number, y: number, z: number, w: number, d: number, h: number, col: string, e?: string, lw = 1.5) { const A = (i: number, j: number, k: number) => this.i(x + i * w, y + j * d, z + k * h); this.poly([A(0, 1, 0), A(1, 1, 0), A(1, 1, 1), A(0, 1, 1)], sh(col, -0.14), e ?? sh(col, -0.14), lw); this.poly([A(1, 0, 0), A(1, 1, 0), A(1, 1, 1), A(1, 0, 1)], sh(col, -0.34), e ?? sh(col, -0.34), lw); this.poly([A(0, 0, 1), A(1, 0, 1), A(1, 1, 1), A(0, 1, 1)], sh(col, 0.14), e ?? sh(col, 0.14), lw); }
  /** Lukis di atas satah isometrik: 'T' atas, 'L' muka +y, 'R' muka +x. Unit = unit iso. */
  face(k: 'T' | 'L' | 'R', x: number, y: number, z: number, fn: () => void) { const c = this.c, [a, b] = this.i(x, y, z), s = this.iso[2]; c.save(); c.translate(a, b); if (k === 'T') c.transform(0.866 * s, 0.5 * s, -0.866 * s, 0.5 * s, 0, 0); else if (k === 'L') c.transform(0.866 * s, 0.5 * s, 0, -s, 0, 0); else c.transform(-0.866 * s, 0.5 * s, 0, -s, 0, 0); fn(); c.restore(); }
}
export const Cv = ({draw}: {draw: (p: P, t: number) => void}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; const p = new P(c); p.t = t; draw(p, t); }, [t, draw]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};

/* ---- Scene: jungkat-jungkit beban ---- */
const SRV = ['#1f3a5f', '#2b4f7e', '#386398'];
const draw = (p: P, t: number) => {
  p.bg('#fbf1df', '#f6dfbd');
  p.circ(960, 470, 430, '#fbe3b4');
  p.circ(960, 470, 300, '#fdeecb');
  p.rect(0, 880, W, 200, 0, '#ee8a4a'); p.rect(0, 880, W, 16, 0, '#d97434');
  for (let i = 0; i < 14; i++) p.rect(60 + i * 140, 950 + (i % 2) * 50, 74, 8, 4, al('#b9561f', 0.35));
  const s = wave(t, 1), a = s * 0.13, px = 960, py = 690;
  p.shade(960, 890, 620, 26, 0.3, '#7a2c08');
  p.poly([[px - 130, 884], [px + 130, 884], [px + 26, py + 14], [px - 26, py + 14]], p.lin(px - 130, 0, px + 130, 0, '#2a4b74', '#1a2f4d'));
  p.rect(px - 170, 862, 340, 26, 8, '#14263f');
  p.at(px, py, a, 1, () => {
    p.rect(-700, -22, 1400, 30, 15, p.lin(0, -22, 0, 10, '#ffc15e', '#e5902b'));
    for (let i = -6; i <= 6; i++) p.rect(i * 105 - 2, -14, 4, 14, 2, '#b9691a');
    const sl = s * 46;
    [[-470, 3], [-250, 2]].forEach(([x, n], j) => { for (let k = 0; k < n; k++) { const y = -22 - (k + 1) * 88; p.rect(x + sl * 0.6 - 88, y, 176, 84, 10, SRV[(k + j) % 3]); p.rect(x + sl * 0.6 - 72, y + 18, 90, 8, 4, al('#ffffff', 0.35)); p.rect(x + sl * 0.6 - 72, y + 36, 60, 8, 4, al('#ffffff', 0.22)); p.rect(x + sl * 0.6 - 72, y + 54, 76, 8, 4, al('#ffffff', 0.22)); [0, 1, 2].forEach((q) => p.circ(x + sl * 0.6 + 36 + q * 18, y + 42, 6, wave(t, 4, q * 0.3 + k * 0.17 + j * 0.4) > -0.2 ? '#7fe0b2' : '#f5a24a')); } });
    [[300, 92, '#e4572e'], [505, 72, '#f3a32f'], [622, 36, '#2f9c95']].forEach(([x, r, c]: any, k) => { const X = x + sl; p.circ(X, -22 - r, r, c); p.clip(() => { p.c.beginPath(); p.c.arc(X, -22 - r, r, 0, TAU); }, () => p.at(X, -22 - r, sl / r, 1, () => { p.rect(-r, -r * 0.22, r * 2, r * 0.44, 0, al('#ffffff', 0.28)); p.circ(0, 0, r * 0.3, al('#ffffff', 0.5)); })); });
  });
  p.circ(px, py, 30, '#fbf1df', '#14263f', 10); p.circ(px, py, 8, '#14263f');
  for (let i = -5; i <= 5; i++) { const on = Math.abs(i / 5 - s) < 0.16; p.circ(px + i * 46, 800 - 0, on ? 11 : 7, on ? '#7fe0b2' : al('#fbf1df', 0.0)); }
};
export const U0801LoadSeesaw = () => <Cv draw={draw} />;
/** Denyut gauss berkala (fasa c, lebar w). */
export const pulse0 = (t: number, c: number, w: number) => { const d = ((((t - c) % 1) + 1.5) % 1) - 0.5; return Math.exp(-((d / w) ** 2)); };
