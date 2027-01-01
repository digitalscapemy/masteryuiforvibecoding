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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** pondok tiket karnival; bendera berkibar, lampu berkelip */
const IN = '#201611', RD = '#b8342a', CR = '#f1e3c6', GC = (() => { const r = mulberry32(71); return arr(260, () => [r(), r(), r(), r()]); })();
export const C0866TicketBoothLino: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, CR); const X = 1290; for (let i = -4; i < 38; i++) { const a = -Math.PI + (i * Math.PI) / 36 + (Math.PI / 36) * 2 * t; P(c, `M${X + 420 * Math.cos(a)} ${900 + 420 * Math.sin(a)}L${X + 1900 * Math.cos(a)} ${900 + 1900 * Math.sin(a)}L${X + 1900 * Math.cos(a + 0.042)} ${900 + 1900 * Math.sin(a + 0.042)}Z`, i % 2 ? '#e3b878' : '#d99a58'); } P(c, 'M0 930Q500 890 960 930T1920 920V1080H0Z', IN); for (let i = 0; i < 70; i++) { const [a, b, q] = GC[i]; L(c, [[a * W, 955 + b * 120], [a * W + 30 + q * 90, 955 + b * 120]], CR, 2 + q * 3); }
    const fl = (x: number, y: number, h: number, ph: number, k: string) => { L(c, [[x, y], [x, y - h]], IN, 9); const pts = (o: number) => arr(12, (i) => { const u = i / 11; return [x + u * 118, y - h + o * (1 - u * 0.86) + 30 * u + Math.sin(TAU * (u * 1.1 - t * 4 + ph)) * 13 * u]; }); L(c, [...pts(0), ...pts(62).reverse()], IN, 7, true, k); E(c, x, y - h, 9, 9, IN); }; fl(X, 190, 130, 0, RD); fl(X - 250, 330, 120, 0.3, '#d99a58'); fl(X + 250, 330, 120, 0.6, '#d99a58');
    P(c, `M${X} 168L${X + 320} 372H${X - 320}Z`, IN); for (let i = 0; i < 8; i++) { const a = X - 300 + i * 75, b = a + 75; P(c, `M${X} 190L${a + 4} 362H${b - 4}Z`, i % 2 ? RD : CR); } for (let i = 0; i < 8; i++) { const a = X - 320 + i * 80; P(c, `M${a} 368H${a + 80}V420A40 40 0 0 1 ${a} 420Z`, i % 2 ? CR : RD, IN, 9); }
    B(c, X - 272, 440, 544, 490, 0, IN); B(c, X - 254, 460, 508, 460, 0, CR); B(c, X - 236, 478, 472, 108, 0, IN); B(c, X - 222, 492, 444, 80, 0, CR); for (let i = 0; i < 5; i++) P(c, star(X - 160 + i * 80, 532, i === 2 ? 34 : 22, i === 2 ? 15 : 10, 5), i % 2 ? IN : RD); B(c, X - 166, 612, 332, 168, 0, IN); P(c, `M${X - 150} 766V690A150 76 0 0 1 ${X + 150} 690V766Z`, '#e3b878'); c.save(); c.clip(new Path2D(`M${X - 150} 766V690A150 76 0 0 1 ${X + 150} 690V766Z`)); for (let i = 0; i < 7; i++) { const sw = 8 * wave(t, 1, i * 0.1); P(c, `M${X - 150 + i * 14} 600Q${X - 150 + i * 16 + sw} 690 ${X - 170 + i * 6} 780`, null, RD, 9); P(c, `M${X + 150 - i * 14} 600Q${X + 150 - i * 16 - sw} 690 ${X + 170 - i * 6} 780`, null, RD, 9); } c.restore(); B(c, X - 200, 780, 400, 30, 0, IN); B(c, X - 190, 786, 380, 10, 0, RD); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? RD : IN; c.fillRect(X - 236 + i * 52.4, 830, 52.4, 90); } for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) L(c, [[X - 230 + i * 52.4, 842 + j * 17], [X - 200 + i * 52.4 + (j % 2) * 10, 842 + j * 17]], CR, 3);
    for (const s of [-1, 1]) { B(c, X + s * 263 - 17, 428, 34, 502, 0, IN); for (let i = 0; i < 12; i++) P(c, `M${X + s * 263 - 12} ${450 + i * 40}l24 -16v14l-24 16Z`, CR); } const tk = mod(t * 2), ty = 786 + sm(0.1, 0.7, tk) * 70; c.save(); c.beginPath(); c.rect(X - 200, 786, 400, 170); c.clip(); for (let i = -2; i < 3; i++) { const y = ty - i * 70; B(c, X - 46, y, 92, 62, 6, CR, IN, 6); P(c, star(X, y + 31, 17, 7), RD); } c.restore();
    for (let i = 0; i < 38; i++) { const s = i < 19 ? 0 : 1, j = i % 19, x = s ? X - 222 + j * 24.7 : X - 222 + j * 24.7, y = s ? 578 : 486, on = mod(Math.floor(t * 20 + 1e-9) + i, 4) < 2; E(c, x, y, 10, 10, on ? '#ffcf5a' : CR, IN, 4); if (on) for (let q = 0; q < 6; q++) { const a = (q * TAU) / 6; L(c, [[x + 14 * Math.cos(a), y + 14 * Math.sin(a)], [x + 20 * Math.cos(a), y + 20 * Math.sin(a)]], RD, 3); } } GC.forEach(([a, b, q, w], i) => { c.fillStyle = i % 2 ? CR : IN; c.globalAlpha = 0.55; c.save(); c.translate(a * W, b * H); c.rotate(w * 6); c.fillRect(0, 0, 4 + q * 22, 1.5 + w * 2); c.restore(); }); c.globalAlpha = 1; c.strokeStyle = IN; c.lineWidth = 34; c.strokeRect(17, 17, W - 34, H - 34); c.lineWidth = 6; c.strokeStyle = CR; c.strokeRect(31, 31, W - 62, H - 62); grain(c, 0.13);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
