import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepala lembu anyaman rotan di dinding: jalur keluar masuk bergerak sepanjang anyaman, cahaya petang menyapu. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
/** Muka depan haiwan, simetri x=0, dahi ~y -150, muncung ~y 150. e = gerak telinga, j = kunyah. */
const mir = (p: Pt[]): Pt[] => [...p, ...[...p].reverse().map(([x, y]): Pt => [-x, y])];
const flipP = (p: Pt[], s: number): Pt[] => p.map(([x, y]) => [x * s, y]);
const face = (k: 'ram' | 'goat' | 'cow' | 'buffalo' | 'camel', o: {e?: number; j?: number} = {}) => {
  const {e = 0, j = 0} = o, out: {n: string; d: string; s?: number}[] = [];
  const two = (n: string, f: (s: number) => string) => [-1, 1].forEach((s) => out.push({n, d: f(s), s}));
  const jx = j * 9;
  const head: Record<string, Pt[]> = {
    ram: [[24, -150], [66, -122], [80, -62], [66, 10], [50, 80], [44, 124], [22, 148]],
    goat: [[20, -146], [58, -120], [72, -66], [58, 6], [42, 80], [38, 120], [18, 142]],
    cow: [[30, -156], [84, -132], [94, -66], [72, 20], [60, 80], [74, 122], [52, 156], [20, 166]],
    buffalo: [[40, -148], [96, -120], [98, -56], [74, 24], [64, 80], [80, 122], [58, 156], [22, 166]],
    camel: [[18, -120], [52, -104], [66, -52], [54, 0], [56, 50], [64, 96], [44, 130], [14, 142]],
  };
  if (k === 'ram') two('horn', (s) => tube(flipP(Array.from({length: 15}, (_, i): Pt => { const a = -2.35 + i * 0.44, r = 92 - i * 4.4; return [118 + Math.cos(a) * r, -76 + Math.sin(a) * r]; }), s), Array.from({length: 15}, (_, i) => 54 - i * 3.4)));
  if (k === 'goat') two('horn', (s) => tube(flipP([[24, -132], [40, -200], [76, -262], [130, -300]], s), [32, 27, 18, 4]));
  if (k === 'cow') two('horn', (s) => tube(flipP([[62, -138], [116, -168], [150, -218], [146, -272]], s), [34, 30, 20, 4]));
  if (k === 'buffalo') two('horn', (s) => tube(flipP([[56, -128], [130, -124], [206, -150], [250, -216], [236, -280]], s), [48, 48, 38, 24, 4]));
  const E: Record<string, [Pt[], number[]]> = {
    ram: [[[66, -84], [112, -66 + e * 10], [160, -30 + e * 22]], [22, 40, 6]], goat: [[[60, -92], [112, -78 + e * 12], [166, -38 + e * 28]], [22, 44, 6]],
    cow: [[[80, -112], [138, -100 + e * 12], [198, -62 + e * 30]], [26, 56, 7]], buffalo: [[[84, -84], [140, -66 + e * 12], [196, -30 + e * 26]], [24, 52, 7]],
    camel: [[[40, -106], [62, -132 - e * 6], [72, -166 - e * 10]], [20, 30, 6]],
  };
  two('ear', (s) => tube(flipP(E[k][0], s), E[k][1]));
  two('inner', (s) => tube(flipP(E[k][0].map(([x, y]): Pt => [x + 6, y + 3]), s), E[k][1].map((v) => v * 0.5)));
  if (k === 'goat') out.push({n: 'beard', d: curve(mir([[2, 226 + j * 6], [18, 190 + j * 5], [30, 138]]))});
  out.push({n: 'jaw', d: curve(mir(head[k].slice(-3).map(([x, y]): Pt => [x * 0.8, y + 10 + j * 7])).map(([x, y]): Pt => [x + jx, y]))});
  out.push({n: 'head', d: curve(mir(head[k]))});
  const my = k === 'camel' ? 92 : 116, mw = k === 'cow' || k === 'buffalo' ? 68 : k === 'camel' ? 56 : 38, mh = k === 'cow' || k === 'buffalo' ? 44 : 32;
  out.push({n: 'muzzle', d: curve(mir([[mw * 0.5, my - mh], [mw, my - 4], [mw * 0.72, my + mh * 0.75], [mw * 0.2, my + mh]]))});
  two('nostril', (s) => tube(flipP([[mw * 0.34, my - 6], [mw * 0.52, my - 14]], s), [9, 12]));
  const ex = k === 'cow' ? 66 : k === 'buffalo' ? 72 : k === 'camel' ? 48 : 52, ey = k === 'camel' ? -58 : -62;
  two('eye', (s) => `M${s * ex - 13} ${ey}a13 12 0 1 0 26 0a13 12 0 1 0 -26 0Z`);
  two('glint', (s) => `M${s * ex - 1} ${ey - 4}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z`);
  return out;
};
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
/** Bahagian haiwan mana yang menutup titik (x,y): untuk mozek, piksel, jahitan, cakera. */
const hitter = (c: CanvasRenderingContext2D, parts: {n: string; d: string; m?: string}[]) => {
  const P = parts.map((p) => { const q = new Path2D(); q.addPath(new Path2D(p.d), p.m ? new DOMMatrix(p.m) : undefined); return {n: p.n, q}; }).reverse();
  return (x: number, y: number) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); let r = ''; for (const p of P) if (c.isPointInPath(p.q, x, y)) { r = p.n; break; } c.restore(); return r; };
};
const X = 650, Y = 580, S = 2.55, CS = 27;
type Cell = {i: number; j: number; k: string};
export const K080RattanCow: React.FC = () => {
  const t = useT(), CE = React.useRef<Cell[]>([]);
  const init = (c: CanvasRenderingContext2D) => { const hit = hitter(c, face('cow', {}).filter((p) => p.n !== 'horn' && p.n !== 'glint' && p.n !== 'jaw')), n = 34, o: Cell[] = []; for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { // anyaman 45 darjah
    const x = ((i - j) * CS * 0.7071), y = ((i + j) * CS * 0.7071), k = hit(x / S, y / S); if (k) o.push({i, j, k}); } CE.current = o; };
  const PAL: Record<string, [number, number, number]> = {head: [214, 158, 92], muzzle: [246, 214, 160], ear: [190, 132, 72], inner: [240, 186, 140], nostril: [92, 54, 28], eye: [60, 34, 20]};
  const rod = (c: CanvasRenderingContext2D, P: Pt[], w: number, col: [number, number, number], n = 7) => { for (let k = 0; k < n; k++) { const v = (k + 0.5) / n * 2 - 1, L = 0.5 + 0.55 * Math.sqrt(1 - v * v) - v * 0.26; c.beginPath(); P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = p[0] - ((b[1] - a[1]) / q) * w * v * 0.5, y = p[1] + ((b[0] - a[0]) / q) * w * v * 0.5; if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.strokeStyle = `rgb(${col.map((q) => Math.min(255, Math.round(q * L))).join(',')})`; c.lineWidth = w / n + 1; c.stroke(); } };
  const draw = (c: CanvasRenderingContext2D) => {
    if (!CE.current.length) init(c); c.translate(X, Y + 56); c.scale(0.82, 0.82); c.lineCap = 'round'; c.lineJoin = 'round';
    // tanduk: tiga batang rotan berpilin
    for (const s of [-1, 1]) { const base = Array.from({length: 22}, (_, i): Pt => { const u = i / 21; return [s * (150 + 210 * u ** 0.8 + 20 * Math.sin(u * 3)), -350 - 250 * u ** 1.5 - 30 * u]; }); for (let layer = 0; layer < 2; layer++) for (let q = 0; q < 3; q++) { const seg: Pt[][] = [[]]; base.forEach((p, i) => { const u = i / 21, a = u * TAU * 2.2 + (q / 3) * TAU + TAU * t, w = 30 * (1 - u * 0.86), z = Math.cos(a); if ((z > 0) === (layer === 1)) seg[seg.length - 1].push([p[0] + Math.sin(a) * w, p[1] + Math.sin(a) * w * 0.2]); else if (seg[seg.length - 1].length) seg.push([]); }); seg.filter((g) => g.length > 1).forEach((g) => rod(c, g, 24 + layer * 4, q === 0 ? [232, 190, 124] : q === 1 ? [200, 142, 78] : [168, 110, 56])); } }
    // anyaman: setiap sel ada jalur atas & bawah; giliran atas beralih mengikut gelombang
    const D = CE.current; for (const pass of [0, 1]) for (const q of D) {
      const x = (q.i - q.j) * CS * 0.7071, y = (q.i + q.j) * CS * 0.7071, over = (((q.i + 2 * q.j) % 4) + 4) % 4 < 2, dir = (pass === 1) === over; // kepar 2/2
      const C = PAL[q.k], sl = wave(t, 2, -(x * 0.7 + y) / 1500) * 3, sh = Math.max(0, wave(t, 1, -(x + y * 0.5) / 1700 + 0.1)) ** 8, sd = 0.84 + 0.16 * (-(x) / 420) - Math.max(0, y) / 2600, m = (dir ? 1 : 0.86) * sd * (pass ? 1.02 : 0.6) + sh * 0.32;
      c.save(); c.translate(x, y); c.rotate(dir ? Math.PI / 4 : -Math.PI / 4); const L = pass ? CS * 1.02 : CS * 0.72, w = CS * 0.86; if (pass) { c.fillStyle = 'rgba(40,20,8,.42)'; c.fillRect(-L + 1, -w / 2 + 3, L * 2, w); }
      for (let k = 0; k < 5; k++) { const v = (k + 0.5) / 5 * 2 - 1, l = 0.7 + 0.36 * Math.sqrt(1 - v * v) - v * 0.12; c.fillStyle = `rgb(${C.map((p) => Math.min(255, Math.round(p * l * m))).join(',')})`; c.fillRect(-L, -w / 2 + (k * w) / 5, L * 2, w / 5 + 0.6); } if (pass) { c.fillStyle = 'rgba(70,36,12,.24)'; for (let k = 0; k < 3; k++) c.fillRect(-L + (((k * L * 0.7 + sl * 5 + L * 4) % (L * 2))), -w / 2, 1.8, w); }
      c.restore(); }
    // bingkai pinggir kepala
    const HD = curve(mir([[30, -156], [84, -132], [94, -66], [72, 20], [60, 80], [74, 122], [52, 156], [20, 166]].map(([x, y]): Pt => [x * S * 1.03, y * S * 1.02]))); const pth = new Path2D(HD); for (const [w, col] of [[26, '#5a3416'], [20, '#b87c3e'], [10, '#e9bd7e'], [3, '#fff0cf']] as const) { c.lineWidth = w; c.strokeStyle = col; c.stroke(pth); } c.setLineDash([9, 26]); c.lineDashOffset = -t * 35 * 6; c.lineWidth = 27; c.strokeStyle = '#8a5526'; c.stroke(pth); c.setLineDash([]);
    for (const s of [-1, 1]) { c.fillStyle = '#24130a'; c.beginPath(); c.arc(s * 66 * S, -62 * S, 32, 0, TAU); c.fill(); c.lineWidth = 9; c.strokeStyle = '#e9bd7e'; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(s * 66 * S - 9, -62 * S - 10, 8, 0, TAU); c.fill(); }
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#e3d3bb" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#6b4a2a" stopOpacity=".5" /><stop offset=".7" stopColor="#6b4a2a" stopOpacity=".28" /><stop offset="1" stopColor="#6b4a2a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />{(() => { const r = mulberry32(3); return Array.from({length: 240}, (_, i) => <path key={i} d={`M${f1(r() * W)} ${f1(r() * H)}q${f1(r() * 20)} ${f1(r() * 10 - 5)} ${f1(20 + r() * 40)} ${f1(r() * 8 - 4)}`} stroke={i % 2 ? '#fff' : '#c4ae8e'} strokeWidth={3} fill="none" opacity={0.3} strokeLinecap="round" />); })()}
        {/* bayang daun palma bergerak */}
        <g transform={`translate(1720 -60) rotate(${wave(t, 1) * 3})`} opacity={0.17}>{[108, 124, 140, 156, 172].map((a, k) => <g key={a} transform={`rotate(${a + wave(t, 2, k * 0.12) * 2})`}><path d="M0 0H980" stroke="#5a4326" strokeWidth={11} />{Array.from({length: 17}, (_, i) => [-1, 1].map((s) => <path key={i + '-' + s} transform={`translate(${70 + i * 54} 0) rotate(${s * 44})`} d="M0 0C44 -16 130 -13 190 0C130 13 44 16 0 0Z" fill="#5a4326" />))}</g>)}</g>
        <ellipse cx={X + 54} cy={Y + 50} rx={360} ry={450} fill="url(#sh)" /><ellipse cx={X + 40} cy={Y - 100} rx={520} ry={180} fill="url(#sh)" opacity={0.6} />
      </svg>
      <Cv draw={draw} />
    </AbsoluteFill>
  );
};
