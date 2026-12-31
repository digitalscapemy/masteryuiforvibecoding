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

/** Cat air basah: tiang penyembur kabus dan pokok semambu di sepanjang jalan. */
type Dab = {x: number; y: number; r: number; c: string; o: number; ph: number; sh: number[]};
const tree = (seed: number, R: number) => { const r = mulberry32(seed), out: Dab[] = [], cs = ['72,120,74', '108,152,82', '52,96,72', '150,178,92', '88,138,96']; for (let i = 0; i < 74; i++) { const a = r() * TAU, d = Math.sqrt(r()); out.push({x: Math.cos(a) * d * R * 1.15, y: -Math.sin(a) * d * R * 0.72, r: R * (0.12 + r() * 0.2), c: cs[Math.floor(r() * 5)], o: 0.16 + r() * 0.26, ph: r(), sh: Array.from({length: 9}, () => 0.68 + r() * 0.6)}); } return out; };
const TR = [tree(11, 210), tree(12, 178), tree(13, 236), tree(14, 150)];
const dab = (c: C, d: Dab, dx: number) => { c.beginPath(); for (let i = 0; i <= 9; i++) { const a = (i / 9) * TAU, b = ((i + 1) / 9) * TAU, k = d.r * d.sh[i % 9], m = d.r * d.sh[(i + 1) % 9], x0 = d.x + dx + Math.cos(a) * k, y0 = d.y + Math.sin(a) * k, x1 = d.x + dx + Math.cos(b) * m, y1 = d.y + Math.sin(b) * m; i ? c.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2) : c.moveTo((x0 + x1) / 2, (y0 + y1) / 2); } c.fillStyle = `rgba(${d.c},${d.o})`; c.fill(); c.strokeStyle = `rgba(${d.c},${d.o * 0.7})`; c.lineWidth = 1.6; c.stroke(); };
const PAP = (() => { const r = mulberry32(2); return Array.from({length: 1500}, () => [r() * W, r() * H, 1 + r() * 3, r()]); })();
const PUFF = (() => { const r = mulberry32(61); return Array.from({length: 30}, () => ({p: r(), a: -0.5 + r() * 1.3, k: 1 + Math.floor(r() * 2), s: r()})); })();

export const K117MistTrees: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#fbf7ec'; c.fillRect(0, 0, W, H);
    c.fillStyle = lin(c, 0, 0, 0, 640, [0, 'rgba(120,184,208,0.75)'], [0.6, 'rgba(190,222,222,0.55)'], [1, 'rgba(250,226,184,0.6)']); c.fillRect(0, 0, W, 650);
    const w = mulberry32(8); for (let i = 0; i < 16; i++) { const d: Dab = {x: w() * W, y: 80 + w() * 330, r: 90 + w() * 130, c: i % 3 ? '255,255,252' : '140,190,212', o: 0.16, ph: 0, sh: Array.from({length: 9}, () => 0.7 + w() * 0.6)}; c.save(); c.scale(1, 0.55); dab(c, d, 26 * wave(t, 1, w())); c.restore(); }
    // bukit jauh
    for (const [y, k, s] of [[620, '196,164,140', 3], [650, '170,140,132', 5]] as [number, string, number][]) { c.fillStyle = `rgba(${k},0.5)`; c.beginPath(); c.moveTo(0, 720); for (let x = 0; x <= W; x += 40) c.lineTo(x, y - 62 * Math.abs(Math.sin(x / 210 + s)) - 24 * Math.sin(x / 83 + s)); c.lineTo(W, 720); c.fill(); }
    // jalan dan tanah
    c.fillStyle = lin(c, 0, 690, 0, H, [0, 'rgba(226,190,140,0.9)'], [1, 'rgba(204,154,106,0.95)']); c.fillRect(0, 690, W, H); poly(c, 'rgba(214,210,204,0.95)', [900, 690], [1010, 690], [1700, H], [180, H]); poly(c, 'rgba(160,170,182,0.35)', [900, 690], [940, 690], [700, H], [180, H]);
    for (let i = 0; i < 8; i++) { const u = (i + 0.3) / 8, z = u * u; poly(c, 'rgba(255,255,255,0.75)', [952 - 3 - z * 16, 694 + z * 386], [952 + 3 + z * 16, 694 + z * 386], [952 + 4 + z * 24, 694 + z * 386 + 12 + z * 60], [952 - 4 - z * 24, 694 + z * 386 + 12 + z * 60]); }
    // pokok: jauh ke dekat
    const T: [number, number, number, number][] = [[690, 712, 0.42, 1], [1210, 712, 0.42, 3], [500, 760, 0.7, 0], [1420, 760, 0.7, 2], [190, 880, 1.25, 2], [1740, 890, 1.28, 0]];
    T.forEach(([x, y, s, k], n) => {
      c.save(); c.translate(x, y); c.scale(s, s);
      c.save(); c.translate(70, 12); c.scale(1, 0.14); TR[k].slice(0, 34).forEach((d) => dab(c, {...d, c: '96,92,112', o: 0.1}, 5 * wave(t, 1, d.ph * 0.2))); c.restore();
      c.fillStyle = 'rgba(104,72,58,0.92)'; c.beginPath(); c.moveTo(-17, 8); c.bezierCurveTo(-9, -80, -16, -150, -62, -230); c.lineTo(-48, -236); c.bezierCurveTo(-18, -190, -6, -170, 0, -150); c.bezierCurveTo(10, -190, 32, -220, 66, -250); c.lineTo(74, -240); c.bezierCurveTo(36, -196, 16, -120, 20, 8); c.fill(); c.fillStyle = 'rgba(190,140,104,0.5)'; c.fillRect(-9, -110, 7, 116);
      c.translate(0, -300); for (const d of TR[k]) dab(c, d, (7 * wave(t, 2, d.ph * 0.12 + n * 0.1) + 5 * wave(t, 3, d.ph)) * (1 - d.y / 300)); c.restore();
      // tiang kabus di sebelah
      const px = x + (x < 950 ? 1 : -1) * 150 * s, dir = x < 950 ? 1 : -1, top = y - 330 * s; c.strokeStyle = 'rgba(70,96,112,0.95)'; c.lineWidth = 9 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, y + 12 * s); c.lineTo(px, top + 14 * s); c.quadraticCurveTo(px, top, px + dir * 22 * s, top); c.stroke(); c.lineWidth = 3 * s; c.strokeStyle = 'rgba(220,236,240,0.7)'; c.beginPath(); c.moveTo(px - 2 * s, y); c.lineTo(px - 2 * s, top + 20 * s); c.stroke(); c.fillStyle = 'rgba(60,84,100,1)'; c.beginPath(); c.arc(px + dir * 26 * s, top, 11 * s, 0, TAU); c.fill();
      for (const p of PUFF) { const u = fr(p.p + p.k * t * 2 + n * 0.13), R = (18 + 112 * u) * s, a = p.a + 0.12 * wave(t, 1, p.s), q = 330 * u * s, xx = px + dir * (30 * s + Math.cos(a) * q), yy = top + Math.sin(a) * q * 0.7 + 80 * u * u * s, o = 0.34 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 1.2; if (o <= 0) continue; c.fillStyle = rad(c, xx, yy, R, [0, `rgba(255,255,255,${o})`], [0.55, `rgba(240,250,252,${o * 0.6})`], [1, 'rgba(230,246,250,0)']); c.beginPath(); c.arc(xx, yy, R, 0, TAU); c.fill(); }
    });
    // pelangi halus dalam kabus
    c.lineWidth = 9; ['255,150,130', '255,206,120', '150,214,150', '130,190,232'].forEach((k, i) => { c.strokeStyle = `rgba(${k},${0.13 + 0.06 * wave(t, 1)})`; c.beginPath(); c.arc(960, 900, 440 - i * 9, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); });
    for (const [x, y, s, o] of PAP) { c.fillStyle = o > 0.45 ? 'rgba(255,255,255,0.2)' : 'rgba(90,80,70,0.05)'; c.fillRect(x, y, s, s); }
  }} /></AbsoluteFill>;
};
