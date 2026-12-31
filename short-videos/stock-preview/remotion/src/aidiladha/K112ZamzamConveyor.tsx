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

/** Isometrik: botol air bergerak pada tali sawat, lengan mesin memasang penutup kuning. */
const I = (x: number, y: number, z = 0) => [1010 + (x - y) * 0.866, 560 + (x + y) * 0.5 - z];
const box = (c: C, x: number, y: number, z: number, w: number, d: number, h: number, a: string, l: string, r: string) => { poly(c, l, I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)); poly(c, r, I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)); poly(c, a, I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)); };
const ell = (c: C, p: number[], r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.ellipse(p[0], p[1], r * 1.22, r * 0.7, 0, 0, TAU); c.fill(); };
const cyl = (c: C, x: number, y: number, z: number, r: number, h: number, s: [string, string, string], top: string) => { const p = I(x, y, z), w = r * 1.22; ell(c, p, r, lin(c, p[0] - w, 0, p[0] + w, 0, [0, s[0]], [0.3, s[1]], [1, s[2]])); c.fillRect(p[0] - w, p[1] - h, w * 2, h); ell(c, [p[0], p[1] - h], r, top); };
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const SP = 150;

const bottle = (c: C, x: number, y: number, z: number, cap: boolean, shine: number) => {
  const p = I(x, y, z); c.fillStyle = 'rgba(16,60,90,0.25)'; c.beginPath(); c.ellipse(p[0] + 22, p[1] + 8, 52, 24, 0, 0, TAU); c.fill();
  cyl(c, x, y, z, 32, 84, ['rgba(120,205,232,0.95)', 'rgba(214,246,252,0.95)', 'rgba(52,142,190,0.95)'], '#a6e2f0'); cyl(c, x, y, z + 26, 32.6, 34, ['#e9f3f4', '#ffffff', '#b9cdd6'], '#a6e2f0');
  c.fillStyle = '#1f9d8a'; const q = I(x, y, z + 42); c.beginPath(); c.moveTo(q[0] - 6, q[1] + 2); c.bezierCurveTo(q[0] + 14, q[1] + 24, q[0] + 6, q[1] + 37, q[0] - 6, q[1] + 37); c.bezierCurveTo(q[0] - 18, q[1] + 37, q[0] - 26, q[1] + 24, q[0] - 6, q[1] + 2); c.fill();
  const s = I(x, y, z + 84); c.fillStyle = lin(c, s[0] - 39, 0, s[0] + 39, 0, [0, '#8fd6ea'], [0.35, '#e6fafc'], [1, '#4796bd']); c.beginPath(); c.moveTo(s[0] - 39, s[1]); c.bezierCurveTo(s[0] - 38, s[1] - 26, s[0] - 17, s[1] - 26, s[0] - 15, s[1] - 42); c.lineTo(s[0] + 15, s[1] - 42); c.bezierCurveTo(s[0] + 17, s[1] - 26, s[0] + 38, s[1] - 26, s[0] + 39, s[1]); c.bezierCurveTo(s[0] + 30, s[1] + 25, s[0] - 30, s[1] + 25, s[0] - 39, s[1]); c.fill();
  c.fillStyle = `rgba(255,255,255,${0.45 + 0.4 * shine})`; c.fillRect(s[0] - 27, s[1] + 8, 7, 70);
  if (cap) capAt(c, s[0], s[1] - 40); else { ell(c, [s[0], s[1] - 42], 12.4, '#d9f5fa'); ell(c, [s[0], s[1] - 42], 8, '#3f93bb'); }
};
const capAt = (c: C, x: number, y: number) => { c.fillStyle = lin(c, x - 20, 0, x + 20, 0, [0, '#ffd35c'], [0.4, '#ffe9a0'], [1, '#d99a1e']); c.beginPath(); c.ellipse(x, y + 4, 20, 11, 0, 0, Math.PI); c.lineTo(x - 20, y - 14); c.ellipse(x, y - 14, 20, 11, 0, Math.PI, 0); c.closePath(); c.fill(); c.fillStyle = '#ffe08a'; c.beginPath(); c.ellipse(x, y - 14, 20, 11, 0, 0, TAU); c.fill(); };

export const K112ZamzamConveyor: React.FC = () => {
  const t = useT(), f = fr(t * 4), mv = ease(f / 0.45), dn = ease((f - 0.5) / 0.14) * (1 - ease((f - 0.74) / 0.18));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, W, H, [0, '#dff4f6'], [0.6, '#b4e1ea'], [1, '#86c6d8']); c.fillRect(0, 0, W, H);
    for (let i = -9; i < 12; i++) { c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2.5; c.beginPath(); let a = I(i * 180, -1900), b = I(i * 180, 1900); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); a = I(-1900, i * 180); b = I(1900, i * 180); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    // bayang mesin
    poly(c, 'rgba(18,84,112,0.2)', I(-1500, 60), I(1500, 60), I(1500, 260), I(-1500, 260));
    // peti botol siap di belakang
    for (const [x, y] of [[250, -560], [520, -560], [250, -820]]) { box(c, x, y, 0, 210, 210, 66, '#2f8f9c', '#23717f', '#1a5866'); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const q = I(x + 40 + a * 64, y + 40 + b * 64, 66); capAt(c, q[0], q[1] - 18); } }
    // tangki air belakang
    { const lv = 0.5 + 0.12 * wave(t, 1); cyl(c, -330, -330, 0, 150, 320, ['#e9f6f7', '#ffffff', '#93b9c6'], '#dff2f4'); const p = I(-330, -330, 0); c.fillStyle = '#17566d'; c.beginPath(); c.roundRect(p[0] - 26, p[1] - 216, 52, 236, 26); c.fill(); c.save(); c.beginPath(); c.roundRect(p[0] - 19, p[1] - 209, 38, 222, 19); c.clip(); c.fillStyle = '#4fc5e0'; c.beginPath(); c.moveTo(p[0] - 30, p[1] + 20); for (let x = -30; x <= 30; x += 6) c.lineTo(p[0] + x, p[1] - 209 + 222 * (1 - lv) + 5 * wave(t, 3, x / 60)); c.lineTo(p[0] + 30, p[1] + 20); c.fill(); for (let i = 0; i < 5; i++) { const u = fr(2 * t + i / 5); c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.arc(p[0] + (i - 2) * 6, p[1] + 10 - u * 222 * lv, 4 * Math.sin(Math.PI * u), 0, TAU); c.fill(); } c.restore(); ell(c, I(-330, -330, 330), 60, '#1f9d8a'); }
    // tali sawat
    for (let x = -1400; x < 1400; x += 280) { box(c, x, -70, 0, 26, 26, 118, '#6f8791', '#587079', '#445b64'); box(c, x, 74, 0, 26, 26, 118, '#6f8791', '#587079', '#445b64'); }
    box(c, -1500, -90, 112, 3000, 200, 44, '#33434d', '#f2c14e', '#d9a02f');
    for (let i = -22; i < 23; i++) { const x = i * 75 + mv * SP; poly(c, '#40535f', I(x, -76, 157), I(x + 9, -76, 157), I(x + 9, 96, 157), I(x, 96, 157)); }
    for (let i = -20; i < 20; i++) { const p = I(i * 75, 110, 134); c.save(); c.translate(p[0], p[1]); c.fillStyle = '#8a5d12'; c.beginPath(); c.arc(0, 0, 10, 0, TAU); c.fill(); c.rotate(TAU * (t * 4)); c.strokeStyle = '#ffe9a8'; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.stroke(); c.restore(); }
    // tiang belakang mesin penutup
    box(c, -60, -190, 0, 120, 80, 470, '#d8eef0', '#a9ced6', '#7fb0be');
    // laluan botol
    for (let i = -9; i < 9; i++) { const x = i * SP + mv * SP; bottle(c, x, 10, 156, i >= 1 || (i === 0 && (f > 0.64 || false)), Math.max(0, wave(t, 2, x / 900))); if (i === -1 && f < 0.45) void 0; }
    // kepala mesin
    { const z = 356 - dn * 62, h = I(0, 10, z); if (f <= 0.64) capAt(c, h[0], h[1] + 26); c.fillStyle = '#5d7681'; c.fillRect(h[0] - 9, I(0, 10, 470)[1], 18, h[1] - I(0, 10, 470)[1]); cyl(c, 0, 10, z, 27, 46, ['#ff9d86', '#ffd0c0', '#d3543f'], '#ff8c73'); }
    box(c, -76, -200, 460, 152, 270, 74, '#fdfdfb', '#cfe4e8', '#9cc3cd'); { const p = I(-20, 70, 500); for (let i = 0; i < 3; i++) { c.fillStyle = ['#2fbf8f', '#ffc64a', '#ff7d66'][i]; c.globalAlpha = 0.5 + 0.5 * Math.max(0, wave(t, 4, i / 3)); c.beginPath(); c.arc(p[0] - 30 + i * 28, p[1] - 14 + i * 16, 8, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    c.fillStyle = lin(c, 0, 0, 900, 520, [0, 'rgba(240,252,252,0.75)'], [1, 'rgba(240,252,252,0)']); c.fillRect(0, 0, 900, 520);
  }} /></AbsoluteFill>;
};
