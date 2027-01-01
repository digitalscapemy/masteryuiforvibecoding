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
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** llama berkaca mata dengan topi kon; mengunyah, kepala bergoyang */
const sh = (k: string, v: number) => mix(k, v > 0 ? '#ffffff' : '#3a1a5a', Math.abs(v)); type Tri = [number[], string];
const mk = (sd: number, o: number[][], n: number, k: string, lx: number, ly: number, R: number, inn?: number[][]): Tri[] => { const r = mulberry32(sd), cx = o.reduce((a, b) => a + b[0], 0) / o.length, cy = o.reduce((a, b) => a + b[1], 0) / o.length, mid = o.map((p) => [lerp(p[0], cx, 0.45) + (r() - 0.5) * n, lerp(p[1], cy, 0.45) + (r() - 0.5) * n]), T: Tri[] = []; const add = (a: number[], b: number[], d: number[]) => { const x = (a[0] + b[0] + d[0]) / 3, y = (a[1] + b[1] + d[1]) / 3; T.push([[...a, ...b, ...d], sh(k, clamp(((lx - x) + (ly - y) * 0.9) / R, -1, 1) * 0.42 + (r() - 0.5) * 0.13)]); }; for (let i = 0; i < o.length; i++) { const j = (i + 1) % o.length; add(o[i], o[j], mid[i]); add(o[j], mid[j], mid[i]); add(mid[i], mid[j], [cx, cy]); } void inn; return T; };
const NECK = mk(3, [[-150, 620], [-170, 430], [-150, 250], [-120, 80], [-40, 30], [70, 40], [130, 130], [150, 300], [180, 470], [210, 620]], 40, '#f3e2c8', -160, 120, 520), HEADT = mk(5, [[-110, 20], [-128, -80], [-104, -180], [-50, -236], [30, -246], [100, -200], [128, -110], [120, -10], [70, 50], [-40, 60]], 26, '#f9ecd6', -130, -170, 330), SN = mk(7, [[-20, -70], [70, -96], [170, -74], [236, -36], [250, 10], [222, 44], [120, 56], [20, 42], [-26, -10]], 20, '#fff4e2', 20, -90, 300), JAW = mk(9, [[10, 20], [120, 34], [214, 24], [200, 66], [130, 92], [40, 76]], 12, '#e6cfae', 40, 30, 260), TUFT = mk(11, [[-90, -190], [-110, -250], [-60, -310], [-20, -290], [20, -330], [60, -290], [104, -300], [110, -230], [60, -200], [-20, -196]], 18, '#fffaf0', -60, -300, 240), EAR = mk(13, [[-34, 20], [-44, -60], [-20, -150], [6, -170], [30, -110], [34, 10]], 8, '#f3e2c8', -40, -120, 240), EARI = mk(15, [[-14, 0], [-20, -60], [0, -126], [16, -80], [14, 0]], 5, '#f0a8b8', -20, -90, 200), HATT = mk(17, [[-76, 20], [-38, -90], [0, -200], [38, -92], [76, 20], [0, 36]], 14, '#ffc93a', -60, -120, 260);
export const C0906LlamaShades: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const BGT = 'x'; void BGT; full(c, '#6a45b8'); const r = mulberry32(21), gx = 12, gy = 7, pt = arr(gy + 1, (j) => arr(gx + 1, (i) => [(i / gx) * W + (i % gx ? (r() - 0.5) * 90 : 0) + (i % gx ? 16 * wave(t, 1, r()) : 0), (j / gy) * H + (j % gy ? (r() - 0.5) * 84 : 0) + (j % gy ? 14 * wave(t, 1, r()) : 0)])); for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const a = pt[j][i], b = pt[j][i + 1], d = pt[j + 1][i + 1], e = pt[j + 1][i]; for (const [p, q, s, v] of [[a, b, e, 0], [b, d, e, 1]] as [number[], number[], number[], number][]) { const y = (p[1] + q[1] + s[1]) / 3, x = (p[0] + q[0] + s[0]) / 3, k = mix(mix('#9a6ff0', '#4a2a9a', clamp(y / H * 0.8 + 0.1)), '#ff8ac0', clamp(0.55 - Math.hypot(x - 500, y - 300) / 1100)); L(c, [p, q, s], '', 0, true, mix(k, v ? '#ffffff' : '#1a0a4a', 0.07)); L(c, [p, q, s], mix(k, v ? '#ffffff' : '#1a0a4a', 0.07), 1.5, true); } }
    const draw = (T: Tri[]) => T.forEach(([p, k]) => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.closePath(); c.fillStyle = k; c.strokeStyle = k; c.lineWidth = 1.6; c.fill(); c.stroke(); }); const X = 1270, hb = wave(t, 2), ch = wave(t, 6), cy = wave(t, 6, 0.25); soft(c, (o) => E(o, X + 120, 980, 330, 330, '#1a0a4a'), 9, 8, 'source-over', 0.5); at(c, X, 590, 0.02 * hb, 0.92, 0.92, () => { draw(NECK); at(c, 20, 330, 0, 1.1, 1.1, () => { draw(mk(23, [[-4, 0], [-70, -40], [-130, -50], [-130, 50], [-70, 40]], 10, '#ff5f9a', -130, -50, 260)); draw(mk(25, [[4, 0], [70, -40], [130, -50], [130, 50], [70, 40]], 10, '#ff5f9a', -60, -50, 260)); draw(mk(27, [[-26, -24], [26, -24], [30, 24], [-26, 26]], 4, '#ffd24a', -30, -30, 90)); });
      at(c, 0, 60, 0.07 * hb + 0.02, 1.06, 1.06, () => { c.translate(0, -40); for (const s of [0, 1]) at(c, s ? 96 : -74, -214, (s ? 0.34 : -0.3) + 0.14 * Math.max(0, wave(t, 2, 0.3 + s * 0.2)) * (s ? 1 : -1), 1, 1, () => { draw(EAR); draw(EARI); }); draw(HEADT); at(c, 6 * cy, 10 + 15 * Math.max(0, ch), 0.05 * ch, 1, 1, () => draw(JAW)); draw(SN); E(c, 214, -26, 13, 8, '#6a4a4a', undefined, 0, 0.5); P(c, `M90 46Q170 ${62 + 5 * ch} 232 34`, null, '#7a5a50', 7); draw(TUFT); at(c, 8, -290, 0.08 + 0.05 * wave(t, 2, 0.2), 1, 1, () => { draw(HATT); for (const [a, b, d] of [[-52, -36, '#ff5f9a'], [8, -30, '#3fc8d8'], [-18, -96, '#3fc8d8'], [22, -84, '#ff5f9a'], [2, -146, '#ff5f9a']] as [number, number, string][]) draw(mk(a + 99, [[a - 13, b + 4], [a, b - 15], [a + 14, b + 2], [a + 2, b + 15]], 3, d, a - 15, b - 15, 60)); draw(mk(31, [[-30, -200], [-14, -236], [18, -238], [34, -204], [14, -176], [-16, -176]], 6, '#ffffff', -20, -230, 110)); }); const gl = mod(t * 2) * 420 - 160; for (const [x, w] of [[-34, 1], [104, 0.94]]) { c.save(); const q = `M${x - 62 * w} -142L${x + 62 * w} -146L${x + 56 * w} -84L${x + 20 * w} -58L${x - 34 * w} -62L${x - 58 * w} -96Z`; P(c, q, lg(c, x, -146, x, -58, '0 #1f1640,0.55 #5a2f9a,1 #ff7ab0'), '#14102a', 9); c.clip(new Path2D(q)); P(c, `M${gl - 60} -40l60 -120h36l-60 120Z`, '#ffffff77'); P(c, `M${x - 56 * w} -142l60 0l-50 60Z`, '#ffffff33'); c.restore(); } L(c, [[26, -128], [46, -128]], '#14102a', 12); L(c, [[-94, -134], [-126, -150]], '#14102a', 10); }); }); vig(c, 0.25, '#14083a', 760, 480); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
