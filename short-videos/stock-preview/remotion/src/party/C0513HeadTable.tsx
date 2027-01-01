import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Vektor rata: meja utama VIP dengan gubahan bunga, mikrofon dan gelas air, langsir belakang beralun. */
const bg = (c: C) => { full(c, '#0f4a3c'); rr(c, 0, 900, W, 180, 0, '#8a5a34'); for (let i = 0; i < 5; i++) rr(c, 0, 900 + i * 38, W, 3, 0, '#74482a'); rr(c, 0, 892, W, 14, 0, '#e0b455'); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 49; i++) { const u = i / 48, sw = 9 * wave(t, 1, u * 2), x = u * 2000 - 40, l = 0.5 + 0.5 * Math.sin(i * 1.571 + 0.6 * wave(t, 1, u * 2)); c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 42, 0); c.lineTo(x + 42 + sw, 896); c.lineTo(x + sw, 896); c.closePath(); c.fillStyle = mx('#0c3d32', '#1f7a62', l); c.fill(); } for (let i = 0; i < 8; i++) { const x = i * 250 - 20, d = 9 * wave(t, 1, i * 0.14); pf(c, `M${x} 0L${x + 250} 0L${x + 250} 50Q${x + 125} ${190 + d} ${x} 50Z`, '#17614e'); pf(c, `M${x + 24} 0L${x + 226} 0L${x + 226} 30Q${x + 125} ${130 + d} ${x + 24} 30Z`, '#238a70'); ps(c, `M${x} 50Q${x + 125} ${190 + d} ${x + 250} 50`, '#f2cf7a', 9); }
  for (let i = 0; i < 7; i++) { const x = 264 + i * 232, k = i === 3 ? 1.16 : 1; at(c, x, 640, 0, k, () => { pf(c, 'M-66 60L-66 -110C-66 -150 -36 -166 0 -166C36 -166 66 -150 66 -110L66 60Z', '#c98a34'); pf(c, 'M-54 60L-54 -106C-54 -140 -30 -153 0 -153C30 -153 54 -140 54 -106L54 60Z', i === 3 ? '#b8323c' : '#f4e6c8'); for (const y of [-104, -60, -16]) for (const q of [-22, 22]) el(c, q, y, 4.5, 4.5, i === 3 ? '#8a1f2a' : '#d2bd92'); el(c, 0, -166, 11, 11, '#f2cf7a'); }); }
  rr(c, 130, 640, 1660, 250, 0, '#fffaf0'); for (let i = 0; i < 34; i++) { const x = 130 + i * 49, s = 3 * wave(t, 1, i * 0.1); pg(c, [[x, 640], [x + 24, 640], [x + 24 + s, 890], [x + s, 890]], '#efe4cf'); } for (let i = 0; i < 9; i++) { const x = 130 + i * 184.4; pf(c, `M${x} 640L${x + 184.4} 640Q${x + 92} ${796 + 4 * wave(t, 1, i * 0.13)} ${x} 640Z`, '#1f7a62'); ps(c, `M${x} 642Q${x + 92} ${796 + 4 * wave(t, 1, i * 0.13)} ${x + 184.4} 642`, '#f2cf7a', 7); el(c, x, 656, 13, 13, '#f2cf7a'); } rr(c, 112, 622, 1696, 30, 8, '#ffffff'); rr(c, 112, 644, 1696, 9, 4, '#e0d4ba');
  const fw = (x: number, y: number, r: number, h: string, h2: string) => { for (let k = 0; k < 6; k++) el(c, x + Math.cos(k * 1.047) * r * 0.62, y + Math.sin(k * 1.047) * r * 0.62, r * 0.48, r * 0.48, h); el(c, x, y, r * 0.5, r * 0.5, h2); el(c, x, y, r * 0.2, r * 0.2, '#f2cf7a'); }; for (const [x, s] of [[380, 0.82], [960, 1.2], [1540, 0.82]]) at(c, x, 626, 0.014 * wave(t, 1, x * 0.001), s, () => { for (let i = 0; i < 15; i++) leaf(c, 0, -14, -Math.PI + (i / 14) * Math.PI + 0.05 * wave(t, 2, i * 0.12), 116 + (i % 3) * 20, 20, i % 2 ? '#3f9a6a' : '#6cbf7a'); for (const [a, b, r, k] of [[0, -56, 36, 0], [-50, -40, 30, 1], [50, -40, 30, 1], [-88, -16, 25, 0], [88, -16, 25, 0], [-26, -92, 26, 2], [28, -92, 26, 2], [-20, -14, 26, 1], [24, -12, 24, 0]]) fw(a, b + 2 * wave(t, 2, a * 0.01), r, ['#ffffff', '#ff9fb0', '#ffcf7a'][k], ['#f4e6d8', '#f5708a', '#f0a030'][k]); rr(c, -58, -6, 116, 14, 6, '#c98a34'); });
  for (let i = 0; i < 7; i++) { const x = 264 + i * 232; if (i === 3) continue; const o = i < 3 ? 40 : -40; ps(c, `M${x + o} 624C${x + o} 590 ${x + o * 0.6} 570 ${x + o * 0.2} 556`, '#2a3038', 6); el(c, x + o * 0.14, 550, 10, 14, '#2a3038', 0.5); rr(c, x + o - 20, 616, 40, 10, 4, '#2a3038'); el(c, x + o - 8, 619, 3.5, 3.5, fr(t * 2 + i / 7) < 0.3 ? '#ff5f5f' : '#5fd08a'); const g = x - o * 0.7; pg(c, [[g - 15, 572], [g + 15, 572], [g + 12, 622], [g - 12, 622]], 'rgba(255,255,255,.35)'); pg(c, [[g - 13.6, 592 + 1.4 * wave(t, 2, i * 0.2)], [g + 13.6, 592 - 1.4 * wave(t, 2, i * 0.2)], [g + 12, 621], [g - 12, 621]], 'rgba(150,214,240,.75)'); rr(c, x - 34 + o * 0.1, 600, 62, 24, 3, '#ffffff'); rr(c, x - 24 + o * 0.1, 608, 42, 5, 2, '#c9b184'); }
  for (let i = 0; i < 2; i++) { const u = fr(t + i * 0.5); c.fillStyle = `rgba(255,255,255,${0.07 * Math.sin(Math.PI * u)})`; c.beginPath(); c.moveTo(-300 + 2400 * u, 0); c.lineTo(-60 + 2400 * u, 0); c.lineTo(-360 + 2400 * u, 896); c.lineTo(-700 + 2400 * u, 896); c.fill(); }
};
export const C0513HeadTable: React.FC = () => <Cv draw={draw} bg={bg} />;
