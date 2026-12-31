import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Isometrik terpisah: jambatan bertingkat dengan tiga dinding elips, arus cahaya mengelilinginya. */
const I = (x: number, y: number, z: number) => [1190 + (x - y) * 0.82, 690 + (x + y) * 0.41 - z];
const L = 640, D = 170, PX = [-340, 0, 340];
const FL = (() => { const r = mulberry32(19); return Array.from({length: 4}, () => Array.from({length: 150}, () => ({u: r(), o: (r() * 2 - 1), s: 2.4 + r() * 3, c: r()}))); })();
const oval = (cx: number, a: number, b: number, z: number, rev = false) => Array.from({length: 41}, (_, i) => { const q = ((rev ? -i : i) / 40) * TAU; return I(cx + Math.cos(q) * a, Math.sin(q) * b, z); });
/** Pinggir geladak: segi panjang bucu bulat. */
const deck = (z: number, g = 0) => { const r = 120, p: number[][] = []; for (const [cx, cy, q0] of [[L - r, D - r + 40, 0], [-L + r, D - r + 40, 1], [-L + r, -D + r - 40, 2], [L - r, -D + r - 40, 3]] as number[][]) for (let i = 0; i <= 8; i++) { const a = (q0 + i / 8) * TAU / 4; p.push(I(cx + Math.cos(a) * (r + g), cy + Math.sin(a) * (r + g), z)); } return p; };
const line = (c: C, p: number[][]) => p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));

export const K122JamaratBridge: React.FC = () => {
  const t = useT(), gap = 158 + 34 * (0.5 - 0.5 * Math.cos(TAU * t));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#eef7f5'], [0.6, '#cfe6e4'], [1, '#9fcbcd']); c.fillRect(0, 0, W, H);
    for (let i = -14; i < 15; i++) { c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2; c.beginPath(); let a = I(i * 140, -1800, -150), b = I(i * 140, 1800, -150); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); a = I(-1800, i * 140, -150); b = I(1800, i * 140, -150); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    c.save(); c.translate(330, 214); c.scale(0.74, 0.74);
    c.fillStyle = 'rgba(30,90,96,0.2)'; c.beginPath(); line(c, deck(-150, 40)); c.fill();
    for (let l = 0; l < 4; l++) {
      const z = -120 + l * gap, th = 20;
      // tiang bulat sokongan
      if (l) for (const x of [-520, -170, 170, 520]) for (const y of [-150, 150]) { const a = I(x, y, z - gap + th), b = I(x, y, z); c.strokeStyle = '#8fb6ba'; c.lineWidth = 15; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = '#f6fbfa'; c.lineWidth = 5; c.beginPath(); c.moveTo(a[0] - 4, a[1]); c.lineTo(b[0] - 4, b[1]); c.stroke(); }
      // badan geladak
      c.fillStyle = ['#4f8f97', '#589aa1', '#61a4aa', '#6aaeb3'][l]; c.beginPath(); line(c, deck(z)); c.fill(); for (let q = 0; q < th; q += 3) { c.beginPath(); line(c, deck(z + q)); c.fill(); }
      c.fillStyle = '#fbfdfb'; c.beginPath(); line(c, deck(z + th)); c.closePath(); for (const x of PX) { const o = oval(x, 104, 58, z + th, true); line(c, o); c.closePath(); c.moveTo(o[0][0], o[0][1]); } c.fill('evenodd');
      c.strokeStyle = '#f2b84b'; c.lineWidth = 5; c.beginPath(); line(c, deck(z + th + 4, -10)); c.closePath(); c.stroke(); c.strokeStyle = '#2e8c90'; c.lineWidth = 4; for (const x of PX) { c.beginPath(); line(c, oval(x, 112, 65, z + th + 4)); c.stroke(); }
      for (let i = 0; i < 5; i++) { const y = -150 + i * 75; c.strokeStyle = 'rgba(46,140,144,0.13)'; c.lineWidth = 2; c.beginPath(); line(c, [I(-L + 30, y, z + th), I(L - 30, y, z + th)]); c.stroke(); }
      // zarah: laluan membelah mengelilingi setiap dinding
      const parts = FL[l].map((p) => { const dir = l % 2 ? -1 : 1, u = fr(p.u + dir * 2 * t * 0.5 * 2), x = -L + 20 + u * (2 * L - 40), near = PX.reduce((m, q) => Math.max(m, Math.exp(-(((x - q) / 130) ** 2))), 0), y = p.o * 150 * (1 - near * 0.42) + Math.sign(p.o || 1) * 84 * near, o = Math.min(1, u * 14, (1 - u) * 14); return {x, y, s: p.s, c: p.c, o}; });
      const drawP = (b: boolean) => { for (const p of parts) if (p.y > 0 === b) { const [x, y] = I(p.x, p.y, z + th + 4), k = p.c > 0.72 ? '242,150,54' : p.c > 0.4 ? '32,150,150' : '22,98,122'; c.fillStyle = `rgba(${k},${0.18 * p.o})`; c.beginPath(); c.ellipse(x, y, p.s * 3, p.s * 1.7, 0, 0, TAU); c.fill(); c.fillStyle = `rgba(${k},${p.o})`; c.beginPath(); c.arc(x, y - 2, p.s, 0, TAU); c.fill(); } };
      drawP(false);
      // dinding elips menembusi tingkat
      for (const x of PX) { const h = l === 3 ? 110 : gap - th; const bt = oval(x, 74, 26, z + th - 14), tp = oval(x, 74, 26, z + th + h); const s0 = I(x - 74 * 0.95, 0, 0)[0] - 8, s1 = I(x + 74 * 0.95, 0, 0)[0] + 8; c.fillStyle = lin(c, s0, 0, s1, 0, [0, '#fffaf0'], [0.45, '#dccfb8'], [1, '#9c8f86']); c.beginPath(); let lo = 0, hi = 0; bt.forEach((p, i) => { if (p[0] < bt[lo][0]) lo = i; if (p[0] > bt[hi][0]) hi = i; }); c.moveTo(tp[lo][0], tp[lo][1]); c.lineTo(bt[lo][0], bt[lo][1]); for (let i = lo; i !== hi; i = (i + 39) % 40) c.lineTo(bt[i][0], bt[i][1]); c.lineTo(bt[hi][0], bt[hi][1]); c.lineTo(tp[hi][0], tp[hi][1]); c.closePath(); c.fill(); c.fillStyle = l === 3 ? '#fffdf6' : '#cbbfaa'; c.beginPath(); line(c, tp); c.fill(); c.strokeStyle = 'rgba(120,96,80,0.25)'; c.lineWidth = 2; for (let k = 1; k < 4; k++) { const m = oval(x, 74, 26, z + th + (h * k) / 4); c.beginPath(); for (let i = lo; i !== hi; i = (i + 39) % 40) i === lo ? c.moveTo(m[i][0], m[i][1]) : c.lineTo(m[i][0], m[i][1]); c.stroke(); } }
      drawP(true);
      // tangga gerak di hujung
      if (l) for (const s of [1]) { const x0 = s * (L + 4), a = [x0 + s * 170, 60, z - gap + th], b = [x0 - s * 6, 60, z + th]; poly(c, '#2e8c90', I(a[0], a[1], a[2]), I(b[0], b[1], b[2]), I(b[0], b[1] + 44, b[2]), I(a[0], a[1] + 44, a[2])); for (let k = 0; k < 12; k++) { const u = fr(k / 12 + t * 3 / 1), x = a[0] + (b[0] - a[0]) * u, zz = a[2] + (b[2] - a[2]) * u; c.strokeStyle = 'rgba(230,250,248,0.9)'; c.lineWidth = 3; c.beginPath(); line(c, [I(x, 62, zz + 2), I(x, 102, zz + 2)]); c.stroke(); } c.strokeStyle = '#f2b84b'; c.lineWidth = 6; for (const y of [58, 106]) { c.beginPath(); line(c, [I(a[0], y, a[2] + 22), I(b[0], y, b[2] + 22)]); c.stroke(); } }
    }
    // kanopi bulat atas setiap dinding
    for (const [i, x] of PX.entries()) { const z = -120 + 3 * gap + 20 + 190 + 8 * wave(t, 1, i * 0.2); for (const [q, y] of [[-70, 0], [70, 0], [0, 48]]) { const a = I(x + q, y, -120 + 3 * gap + 24), b = I(x + q * 0.8, y * 0.8, z); c.strokeStyle = '#8fb6ba'; c.lineWidth = 6; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } const o = oval(x, 128, 84, z), top = I(x, 0, z + 70); for (let k = 0; k < 40; k++) poly(c, k % 4 < 2 ? '#ffffff' : '#dceceb', o[k], o[k + 1], top); c.fillStyle = 'rgba(46,140,144,0.16)'; c.beginPath(); c.moveTo(top[0], top[1]); line(c, o.slice(34).concat(o.slice(0, 16))); c.fill(); c.fillStyle = '#f2b84b'; c.beginPath(); c.arc(top[0], top[1], 7, 0, TAU); c.fill(); }
    c.restore();
  }} /></AbsoluteFill>;
};
