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
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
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

/** kuda karusel berhias pada tiang; naik turun, lampu belakang berputar */
const HB = 'M-250 -40C-170 -96 -60 -74 40 -86C90 -96 130 -150 160 -220C176 -268 214 -300 262 -312L276 -352L296 -310C330 -290 352 -250 384 -214C404 -192 392 -164 366 -164C340 -164 318 -184 290 -186C268 -160 262 -110 246 -50C232 10 206 54 150 70C60 84 -40 74 -120 84C-190 96 -262 60 -276 10C-280 -12 -270 -28 -250 -40Z';
const LG = ['M150 40C190 70 250 66 300 40C322 36 330 52 318 66C300 92 286 120 262 138L300 150L294 176L232 168C222 150 240 118 250 96C210 110 160 110 120 84Z', 'M110 50C130 100 150 140 200 160C216 168 214 184 200 190C176 196 150 190 130 204L146 236L118 246L84 200C96 176 120 168 138 168C100 150 70 110 60 66Z', 'M-150 60C-180 110 -214 130 -262 132C-284 136 -290 156 -274 166C-250 184 -236 200 -240 226L-276 240L-270 264L-208 244C-200 210 -210 186 -224 168C-180 164 -120 130 -90 76Z', 'M-220 40C-250 80 -300 96 -340 84C-358 82 -366 98 -354 112C-336 130 -330 148 -336 170L-370 176L-368 200L-306 194C-298 164 -302 140 -314 122C-262 128 -200 110 -170 70Z'];
export const C0852CarouselHorse: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #5a1526,0.5 #8f2a33,1 #3f0f20')); const sp = t * 640; for (let i = -1; i < 8; i++) { const x = i * 320 - mod(sp, 320); P(c, `M${x} 0H${x + 320}V120Q${x + 160} 210 ${x} 120Z`, mod(i - Math.floor(sp / 320 + 1e-9), 2) ? '#f6e7c6' : '#c8323c'); P(c, `M${x} 120Q${x + 160} 210 ${x + 320} 120`, null, '#e8b84a', 9); B(c, x + 48, 290, 224, 480, 112, '#f6e7c620', '#e8b84a88', 6); E(c, x + 160, 540, 70, 120, '#7fc2c444', '#e8b84a66', 4); } for (let i = 0; i < 28; i++) { const x = mod(i * 80 - sp, 2240) - 80, u = (mod(x, 320)) / 320, y = 120 + 90 * 4 * u * (1 - u) * 0.5 + 24, on = 0.5 + 0.5 * wave(t, 8, i / 4); E(c, x, y, 40, 40, rg(c, x, y, 40, `0 #ffd98a ${0.3 + 0.5 * on},1 #ffb84a 0`)); E(c, x, y, 10, 10, mix('#c98a3a', '#fff6d8', on)); }
    soft(c, (o) => { full(o, lg(o, 0, 0, W, 0, '0 #2a0814 0.5,0.4 #2a0814 0,1 #2a0814 0.35')); }, 0, 8); const X = 680, y0 = 600, bob = 74 * wave(t, 2), Y = y0 + bob, S = 1.42; B(c, 0, 1010, W, 90, 0, lg(c, 0, 1010, 0, 1080, '0 #e8b84a,0.2 #7a4a12,1 #3f2208')); shadow(c, X, 1012, 420 - bob, 30, 0.5, '#1a0408');
    const pole = (y1: number, y2: number) => { const g = lg(c, X + 30, 0, X + 62, 0, '0 #8a5a14,0.35 #fff2b8,0.7 #d99a2e,1 #7a4a10'); B(c, X + 30, y1, 32, y2 - y1, 0, g); c.save(); c.beginPath(); c.rect(X + 30, y1, 32, y2 - y1); c.clip(); for (let y = -60; y < 1120; y += 46) P(c, `M${X + 26} ${y + bob * 1 + 26}L${X + 66} ${y + bob + 0}`, null, '#8a5a14aa', 7); c.restore(); }; pole(-10, 1014);
    at(c, X, Y, 0.035 * wave(t, 2, 0.25), S, S, () => { const ivory = lg(c, 0, -340, 0, 250, '0 #fffaf0,0.5 #f3e3cb,1 #b99a86'); for (const i of [1, 3]) { P(c, LG[i], lg(c, 0, 30, 0, 260, '0 #cbb39c,1 #9a7f72'), '#4a2a2a', 3); } at(c, -262, -6, 0.06 * wave(t, 2, 0.3), 1, 1, () => { ['M0 0C-70 -50 -140 -30 -150 50C-156 110 -130 150 -160 190C-90 180 -70 120 -60 70C-52 40 -30 30 6 34Z', 'M0 6C-54 -24 -110 -6 -114 60C-118 104 -96 128 -116 158C-66 146 -52 100 -44 66C-38 44 -22 36 4 32Z', 'M0 12C-36 0 -76 16 -80 66C-82 90 -72 104 -80 124C-48 110 -38 84 -32 62C-28 48 -16 40 2 32Z'].forEach((d, i) => P(c, d, ['#d98a2e', '#f2b84a', '#ffe09a'][i], '#7a3f14', 2.5)); });
      P(c, HB, ivory, '#4a2a2a', 3.5); P(c, 'M-240 20C-160 70 20 50 150 60C60 84 -40 74 -120 84C-190 96 -250 66 -240 20Z', '#a8857a44'); for (const i of [0, 2]) { P(c, LG[i], ivory, '#4a2a2a', 3.5); } [['M262 138L300 150L294 176L232 168Z'], ['M-240 226L-276 240L-270 264L-208 244Z'], ['M130 204L146 236L118 246L96 216Z'], ['M-336 170L-370 176L-368 200L-306 194Z']].forEach(([d]) => P(c, d, '#e8b84a', '#4a2a2a', 3));
      P(c, 'M-96 -84C-60 -60 60 -60 92 -96C110 -40 96 30 60 66C10 82 -60 78 -96 70C-124 20 -120 -40 -96 -84Z', '#c8323c', '#4a2a2a', 3.5); P(c, 'M-96 70C-60 78 10 82 60 66L66 84C10 104 -60 100 -104 88Z', '#e8b84a', '#7a4a12', 2.5); arr(9, (i) => E(c, -86 + i * 18.5, 84 + Math.sin(i / 2.6) * 5, 5, 5, '#fff6d8')); P(c, 'M-80 -88C-90 -130 -50 -132 -40 -104C0 -92 40 -98 60 -120C86 -140 100 -110 86 -92C50 -60 -50 -60 -80 -88Z', '#1f7f86', '#4a2a2a', 3.5); P(c, star(-6, 8, 36, 16, 6), '#e8b84a', '#7a4a12', 2.5); E(c, -6, 8, 9, 9, '#c8323c'); P(c, 'M92 -60C140 -40 190 -40 244 -46M90 -30C140 -4 190 -2 236 -10', null, '#1f7f86', 11); [[130, -46], [176, -38], [220, -42]].forEach(([x, y]) => E(c, x, y, 9, 9, '#e8b84a', '#7a4a12', 2));
      ['M252 -306C200 -300 150 -250 136 -190C120 -150 96 -120 60 -96C110 -92 150 -110 170 -140C150 -100 150 -80 130 -60C190 -76 220 -130 224 -190C236 -230 250 -260 272 -290Z', 'M250 -302C214 -290 176 -246 164 -196C154 -160 130 -130 100 -110C140 -112 172 -136 188 -170C196 -220 224 -262 262 -292Z'].forEach((d, i) => P(c, d, i ? '#ffd57a' : '#e0942e', '#7a3f14', 2.5)); P(c, 'M276 -350C290 -330 300 -300 318 -262C300 -272 284 -290 268 -300Z', '#ffd57a', '#7a3f14', 2.5); E(c, 314, -246, 9, 11, '#3a1a1a'); E(c, 317, -250, 3, 3, '#ffffff'); E(c, 374, -188, 5, 4, '#7a4a44'); P(c, 'M352 -170Q362 -178 378 -174', null, '#7a4a44', 3); P(c, 'M282 -300C300 -260 306 -220 292 -188M346 -226C330 -210 320 -196 312 -182', null, '#c8323c', 8); E(c, 306, -214, 11, 11, '#e8b84a', '#7a4a12', 2.5); P(c, 'M300 -206C250 -150 180 -120 80 -112', null, '#c8323c', 7); at(c, 262, -330, 0.1 * wave(t, 2, 0.1), 1, 1, () => { for (let i = 0; i < 3; i++) P(c, `M0 0C${-20 - i * 14} -40 ${-10 - i * 24} -80 ${-60 - i * 12} -${96 - i * 24}C${-20 - i * 10} ${-70 + i * 10} 8 -40 10 0Z`, ['#1f7f86', '#4fb3b5', '#a8e0dc'][i], '#14565c', 2); }); });
    c.save(); c.beginPath(); c.rect(X + 20, 0, 52, Y - 120); c.clip(); pole(-10, Y - 118); c.restore(); c.globalCompositeOperation = 'lighter'; full(c, rg(c, 500, 150, 900, '0 #ffb35a 0.25,1 #ffb35a 0')); c.globalCompositeOperation = 'source-over'; grain(c, 0.1); vig(c, 0.45, '#1a0408', 760, 560);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
