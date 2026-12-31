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

/** Claymation: tujuh batu kecil melompat masuk ke uncang, uncang menggembung, kemudian melontarkannya keluar. */
const N = 7, HOME = [[150, 905], [262, 968], [372, 890], [488, 952], [596, 884], [700, 958], [800, 900]];
const SH = (() => { const r = mulberry32(5); return Array.from({length: N}, () => ({p: Array.from({length: 11}, () => 0.86 + r() * 0.26), s: 40 + r() * 15, c: [['#8d9aa3', '#c2ccd2', '#5d6972'], ['#a58d79', '#d6bfa8', '#6f5b4b'], ['#7f8a7c', '#b7c2b1', '#525d50'], ['#b09a8c', '#e0cdbf', '#7a665a']][Math.floor(r() * 4)]})); })();
const PRINT = (() => { const r = mulberry32(77); return Array.from({length: 60}, () => [r() - 0.5, r() - 0.5, r() * TAU, r()]); })();
const ease = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const print = (c: C, x: number, y: number, w: number, h: number, seed: number) => { for (let i = 0; i < 9; i++) { const p = PRINT[(i * 5 + seed) % 60]; c.save(); c.translate(x + p[0] * w, y + p[1] * h); c.rotate(p[2]); c.strokeStyle = `rgba(255,255,255,${0.10 + p[3] * 0.08})`; c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(0, 0, 7 + k * 6, 0.3, 2.3); c.stroke(); } c.restore(); } };
const stone = (c: C, i: number, x: number, y: number, rot: number, sq: number) => { const o = SH[i]; c.save(); c.translate(x, y); c.scale(1 / sq, sq); c.rotate(rot); c.beginPath(); for (let k = 0; k <= 11; k++) { const a = (k / 11) * TAU, b = ((k + 1) / 11) * TAU, r0 = o.s * o.p[k % 11], r1 = o.s * o.p[(k + 1) % 11], x0 = Math.cos(a) * r0, y0 = Math.sin(a) * r0 * 0.84, x1 = Math.cos(b) * r1, y1 = Math.sin(b) * r1 * 0.84; k ? c.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2) : c.moveTo((x0 + x1) / 2, (y0 + y1) / 2); } c.rotate(-rot); c.fillStyle = rad(c, -o.s * 0.35, -o.s * 0.42, o.s * 1.7, [0, o.c[1]], [0.45, o.c[0]], [1, o.c[2]]); c.fill(); c.save(); c.clip(); print(c, 0, 0, o.s * 1.5, o.s * 1.3, i * 7); c.restore(); c.restore(); };

export const K120PebblePouch: React.FC = () => {
  const t = Math.floor(useT() * 120 + 1e-6) / 120, BX = 1390, BY = 930; // 12 gambar sesaat, gaya stop motion
  const S0 = 0.05, ST = 0.075, OUT = 0.74;
  let full = 0; for (let i = 0; i < N; i++) full += ease((t - S0 - i * ST - 0.085) / 0.03); full *= 1 - ease((t - OUT) / 0.05);
  const last = [...Array(N).keys()].reduce((m, i) => m + pulse(t, S0 + i * ST + 0.1, 0.016), 0), shake = pulse(t, OUT - 0.03, 0.03), pop = pulse(t, OUT + 0.02, 0.022);
  const g = full / N, wd = 190 + 52 * g + 14 * last + 20 * shake, ht = 330 - 24 * last - 44 * shake + 40 * pop + 14 * g, tilt = 0.05 * Math.sin(t * TAU * 14) * shake;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 760, [0, '#f3c79c'], [1, '#f9e3bf']); c.fillRect(0, 0, W, H);
    // bukit tanah liat
    for (const [y, a, k] of [[560, 90, '#d99a78'], [650, 60, '#c98364']] as [number, number, string][]) { c.fillStyle = k; c.beginPath(); c.moveTo(-10, 800); for (let x = -10; x <= W + 20; x += 30) c.lineTo(x, y - a * Math.sin(x / (y * 0.42) + y) - 14 * Math.sin(x / 90)); c.lineTo(W + 10, 800); c.fill(); c.strokeStyle = 'rgba(255,240,214,0.35)'; c.lineWidth = 8; c.stroke(); }
    c.fillStyle = lin(c, 0, 740, 0, H, [0, '#e7bd87'], [1, '#c89058']); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 40) c.lineTo(x, 748 + 10 * Math.sin(x / 130)); c.lineTo(W, H); c.fill();
    for (let i = 0; i < 26; i++) print(c, 40 + ((i * 197) % W), 800 + ((i * 83) % 260), 120, 60, i * 3);
    c.fillStyle = rad(c, 620, 300, 900, [0, 'rgba(255,250,226,0.6)'], [1, 'rgba(255,250,226,0)']); c.fillRect(0, 0, W, H);
    // matahari tanah liat
    c.fillStyle = rad(c, 420, 210, 130, [0, '#fff2c0'], [0.8, '#ffd071'], [1, '#eeb04e']); c.beginPath(); c.arc(440, 230, 92 + 3 * (Math.floor(t * 40) % 2), 0, TAU); c.fill(); print(c, 440, 230, 120, 120, 4);
    // bayang uncang
    c.fillStyle = 'rgba(110,60,34,0.32)'; c.beginPath(); c.ellipse(BX + 60, BY + 34, wd * 1.35, 44, 0, 0, TAU); c.fill();
    const bag = (front: boolean) => { c.save(); c.translate(BX, BY + 30); c.rotate(tilt); const top = -ht, nk = 104 + 12 * pop;
      if (!front) { c.fillStyle = '#4b5226'; c.beginPath(); c.ellipse(0, top - 52, nk + 30, 32, 0, 0, TAU); c.fill(); c.fillStyle = '#2f3416'; c.beginPath(); c.ellipse(0, top - 48, nk + 14, 22, 0, 0, TAU); c.fill(); }
      else { c.beginPath(); c.moveTo(-nk - 32, top - 54); c.bezierCurveTo(-nk - 20, top - 20, -nk + 6, top - 4, -nk + 4, top + 16); c.bezierCurveTo(-wd - 50, top + 110, -wd - 64, -20, -wd * 0.72, 0); c.bezierCurveTo(-60, 16, 60, 16, wd * 0.72, 0); c.bezierCurveTo(wd + 64, -20, wd + 50, top + 110, nk - 4, top + 16); c.bezierCurveTo(nk - 6, top - 4, nk + 20, top - 20, nk + 32, top - 54); c.bezierCurveTo(60, top - 14, -60, top - 14, -nk - 32, top - 54); c.fillStyle = rad(c, -80, top + 60, 420, [0, '#aeb766'], [0.5, '#838d40'], [1, '#4d5524']); c.fill(); c.save(); c.clip(); c.strokeStyle = 'rgba(52,58,22,0.5)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(i * 28, top + 18); c.quadraticCurveTo(i * 44, top + 80, i * (52 + g * 12), top + 130 + Math.abs(i) * 14); c.stroke(); } for (let i = 0; i < 5; i++) print(c, (i - 2) * 80, -ht * 0.4 + (i % 2) * 60, 90, 90, i * 11); c.restore(); c.fillStyle = '#d8a24e'; c.beginPath(); c.roundRect(-nk - 8, top - 2, nk * 2 + 16, 24, 12); c.fill(); c.fillStyle = 'rgba(120,70,20,0.45)'; for (let i = 0; i < 15; i++) { c.save(); c.translate(-nk + 4 + i * (nk * 2 / 14.5), top + 10); c.rotate(0.6); c.fillRect(-2, -11, 4, 22); c.restore(); }
        for (const s of [-1, 1]) { const sw = 14 * last * s + 12 * shake; c.strokeStyle = '#d8a24e'; c.lineWidth = 12; c.beginPath(); c.moveTo(s * 20, top + 14); c.bezierCurveTo(s * 60, top + 60, s * (40 + sw), top + 90, s * 70 + sw, top + 132); c.stroke(); c.fillStyle = rad(c, s * 70 + sw - 6, top + 134, 30, [0, '#f3907a'], [1, '#b44b3a']); c.beginPath(); c.arc(s * 70 + sw, top + 140, 19, 0, TAU); c.fill(); }
        c.fillStyle = '#f2dfae'; c.save(); c.translate(0, -ht * 0.4); for (let k = 0; k < 2; k++) { c.rotate(TAU / 8); c.beginPath(); c.roundRect(-38, -38, 76, 76, 9); c.fill(); } c.fillStyle = '#c4553f'; c.beginPath(); c.arc(0, 0, 21, 0, TAU); c.fill(); c.restore(); }
      c.restore(); };
    bag(false);
    const mouth = [BX, BY - ht - 40], front: (() => void)[] = [];
    for (let i = 0; i < N; i++) {
      const j = N - 1 - i, a = (t - S0 - i * ST) / 0.1, b = (t - OUT - i * 0.012) / 0.13, [hx, hy] = HOME[j]; let x = hx, y = hy, rot = 0, sq = 1, vis = true, fly = false;
      if (a > 0 && a < 1) { fly = true; x = hx + (mouth[0] - hx) * a; y = hy + (mouth[1] + 60 - hy) * a - 420 * 4 * a * (1 - a) * (0.75 + 0.25 * (1 - hx / 900)); rot = a * 5; sq = 1 + 0.12 * Math.sin(Math.PI * a); vis = a < 0.99; }
      else if (a >= 1 && b <= 0) vis = false;
      else if (b > 0 && b < 1) { fly = true; x = mouth[0] + (hx - mouth[0]) * b; y = mouth[1] + (hy - mouth[1]) * b - 330 * 4 * b * (1 - b); rot = -b * 6 * 1.0472; sq = 1 + 0.1 * Math.sin(Math.PI * b); }
      if (b >= 1) sq = 1 - 0.2 * Math.max(0, 1 - (b - 1) * 4); if (a <= 0 && a > -0.35) sq = 1 - 0.18 * Math.sin(Math.PI * (a + 0.35) / 0.35);
      if (!vis) continue; const gy = hy + 34, hh = Math.max(0, (gy - y) / 700); c.fillStyle = `rgba(110,60,34,${0.34 * (1 - Math.min(0.85, hh * 1.4))})`; c.beginPath(); c.ellipse(x + 14, gy, 52 * (1 - hh * 0.3), 13, 0, 0, TAU); c.fill();
      const d = () => stone(c, j, x, y, rot, sq); void fly; if (a > 0 && a < 1 && a > 0.8) d(); else front.push(d);
    }
    bag(true); front.forEach((d) => d());
    c.fillStyle = rad(c, 960, 520, 1200, [0.6, 'rgba(90,40,20,0)'], [1, 'rgba(90,40,20,0.32)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
