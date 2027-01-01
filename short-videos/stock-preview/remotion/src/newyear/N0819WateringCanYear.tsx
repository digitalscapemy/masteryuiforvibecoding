import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** tin penyiram menulis 2028 basah atas simen: titis air jatuh, tompok kering semula. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const len = (l: Pt[]) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(860, 480, 190, 320, 90, 2.1), Q = Y.map((g) => g.flat()), TT = Q.map(len), SUM = TT.reduce((a, b) => a + b, 0);
const PT = (() => { const r = mulberry32(61); let acc = 0; return Q.flatMap((l, j) => { const o = along(l, 7).map((p, i) => ({x: p[0] + (r() - 0.5) * 17, y: p[1] + (r() - 0.5) * 17, k: (acc + i * 7) / SUM, r: 21 + r() * 15})); acc += TT[j]; return o; }); })();
const SPL = rnd(62, 120, 5);

export const N0819WateringCanYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f2b48a'}}>
      <Cv d={(c) => {
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ffcfa2'); g.addColorStop(1, '#eda67a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(255,255,255,${0.05 + ((i * 7 + j * 3) % 5) * 0.022})`; c.fillRect(i * 340 - (j % 2) * 170 + 4, j * 290 + 4, 332, 282); } c.strokeStyle = 'rgba(190,110,70,.5)'; c.lineWidth = 6; for (let j = 0; j < 5; j++) { c.beginPath(); c.moveTo(0, j * 290); c.lineTo(W, j * 290); c.stroke(); for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(i * 340 - (j % 2) * 170, j * 290); c.lineTo(i * 340 - (j % 2) * 170, j * 290 + 290); c.stroke(); } }
const u = md(t + 0.5), p = ss(0.03, 0.52, u); for (const e of PT) { const on = ss(e.k, e.k + 0.012, p), dry = ss(0.66 + e.k * 0.2, 0.8 + e.k * 0.19, u), a = on * (1 - dry); if (a < 0.01) continue; c.fillStyle = `rgba(160,82,50,${0.2 * a})`; c.beginPath(); c.arc(e.x, e.y, e.r * (1 - dry * 0.45), 0, TAU); c.fill(); }
for (const s of SPL) { const e = PT[Math.floor(s[0] * PT.length)], on = ss(e.k, e.k + 0.02, p) * (1 - ss(0.62 + e.k * 0.2, 0.74 + e.k * 0.2, u)); if (on < 0.02) continue; c.fillStyle = `rgba(160,82,50,${0.55 * on})`; c.beginPath(); c.arc(e.x + (s[1] - 0.5) * 170, e.y + (s[2] - 0.5) * 150, 2.5 + s[3] * 6, 0, TAU); c.fill(); }
const tip = PT[Math.min(PT.length - 1, Math.floor(p * PT.length))], vis = ss(0, 0.03, u) * (1 - ss(0.52, 0.56, u));
if (vis > 0.01) { const bob = 6 * Math.sin(TAU * t * 8), X = tip.x + (1 - vis) * 700, Y0 = tip.y - (1 - vis) * 500; c.globalAlpha = vis; for (let i = 0; i < 46; i++) { const s = SPL[i], k = md(t * 22 + s[0]), ax = X + 66 + (s[1] - 0.5) * 46, ay = Y0 - 200 + bob + (s[1] - 0.5) * 20; const x = ax + (X + (s[2] - 0.5) * 60 - ax) * k, y = ay + (Y0 + (s[3] - 0.5) * 40 - ay) * k * k; c.fillStyle = i % 3 ? '#3fb0c9' : '#ffffff'; c.beginPath(); c.ellipse(x, y, 3.6, 8, 0.2, 0, TAU); c.fill(); }
  c.fillStyle = 'rgba(130,60,40,.22)'; c.beginPath(); c.ellipse(X + 330, Y0 + 110, 190, 74, 0.2, 0, TAU); c.fill(); c.translate(X + 66, Y0 - 210 + bob); c.rotate(-0.3 + 0.03 * Math.sin(TAU * t * 8)); c.lineJoin = 'round'; c.fillStyle = '#1f8a86'; c.beginPath(); c.moveTo(10, 4); c.lineTo(176, 70); c.lineTo(176, 120); c.lineTo(-4, 30); c.fill(); c.fillStyle = '#2aa39c'; c.beginPath(); c.ellipse(0, 12, 17, 44, -0.5, 0, TAU); c.fill(); c.fillStyle = '#d9fff6'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(-3 - i * 5, 12 + i * 13, 3.6, 0, TAU); c.fill(); }
  const m = c.createLinearGradient(150, 0, 390, 0); m.addColorStop(0, '#46c9bd'); m.addColorStop(0.5, '#2aa39c'); m.addColorStop(1, '#14726e'); c.fillStyle = m; c.beginPath(); c.moveTo(166, -56); c.lineTo(372, -56); c.lineTo(388, 168); c.quadraticCurveTo(270, 196, 152, 168); c.fill(); c.strokeStyle = '#fff3dc'; c.lineWidth = 9; c.beginPath(); c.moveTo(160, 20); c.lineTo(378, 20); c.stroke(); c.fillStyle = '#0f5a56'; c.beginPath(); c.ellipse(269, -56, 103, 22, 0, 0, TAU); c.fill(); c.strokeStyle = '#14726e'; c.lineWidth = 21; c.beginPath(); c.moveTo(366, -40); c.bezierCurveTo(480, -60, 490, 110, 384, 120); c.stroke(); c.beginPath(); c.moveTo(190, -58); c.bezierCurveTo(200, -150, 340, -150, 350, -58); c.stroke(); c.globalAlpha = 1; }
      }} />
    </AbsoluteFill>
  );
};
