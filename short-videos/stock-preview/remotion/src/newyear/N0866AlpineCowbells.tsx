import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** tiga loceng besar Swiss berukir 2028: loceng berayun bergilir, salji. */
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const Y = yr(0, -36, 40, 68, 17, 2.1);
const DT = rnd(37, 3600, 5);

export const N0866AlpineCowbells: React.FC = () => {
  const t = useT();
const sw = (p: number) => 13 * wave(t, 2, p);
  return (
    <AbsoluteFill style={{background: '#2c2018'}}>
      <Cv d={(c) => {
bg(c, ['#3a2a1e', '#241810', '#1a110b']);
const P = ['#5b4230', '#6b4e36', '#4a3424', '#7a5a3c', '#3c2a1c', '#8a6a48'];
for (const s of DT) { const x = s[0] * W, y = s[1] * H, b = Math.floor(y / 180) % 2; c.fillStyle = P[Math.floor((s[2] * 3 + b * 3) % 6)]; c.globalAlpha = 0.75; c.beginPath(); c.arc(x, y, 5 + s[3] * 6, 0, TAU); c.fill(); } c.globalAlpha = 1;
for (let i = 0; i < 1500; i++) { const s = DT[i], x = s[0] * W, y = s[1] * 92 + 44; c.fillStyle = ['#8a5f38', '#a87746', '#6b4828', '#c08f58'][Math.floor(s[4] * 4)]; c.beginPath(); c.arc(x, y, 5 + s[3] * 6, 0, TAU); c.fill(); }
const B = [[440, 250, 0.92, 0], [960, 250, 1.22, 0.14], [1480, 250, 0.92, 0.28]] as const;
B.forEach(([bx, , sc, p], j) => {
  c.save(); c.translate(bx, 130); c.rotate((sw(p) * Math.PI) / 180); c.scale(sc, sc); const r = mulberry32(90 + j);
  for (let i = 0; i < 170; i++) { const u = r(), e = (r() - 0.5) * 54; c.fillStyle = ['#8f2f24', '#b9432f', '#6b1f1a', '#d9694a'][Math.floor(r() * 4)]; c.beginPath(); c.arc(e, 10 + u * 120, 4 + r() * 4, 0, TAU); c.fill(); }
  for (let i = 0; i < 2300; i++) { const v = r(), u = r() * 2 - 1, y = 130 + v * 380, w = (70 + 150 * Math.sin(Math.min(1, v * 1.15) * 1.45) ** 0.8) * (v > 0.93 ? 1 - (v - 0.93) * 2 : 1), x = u * w, l = cl(0.62 - u * 0.75 + (r() - 0.5) * 0.45 - v * 0.1); c.fillStyle = [mix('#5b3a10', '#b9822a', l), mix('#8a5a1a', '#ffd978', l), mix('#4a3320', '#e9b04a', l), mix('#6b4a2a', '#fff0b8', l)][Math.floor(r() * 4)]; c.beginPath(); c.arc(x, y, 4.5 + r() * 5, 0, TAU); c.fill(); }
  for (let i = 0; i < 260; i++) { const u = r() * 2 - 1; c.fillStyle = ['#ffe9a8', '#c98f30', '#8a5a1a'][Math.floor(r() * 3)]; c.beginPath(); c.arc(u * 226, 505 + Math.sqrt(1 - u * u) * 26 * (r() * 2 - 1), 5 + r() * 4, 0, TAU); c.fill(); }
  c.save(); c.translate(0, 560); c.rotate((-sw(p - 0.06) * Math.PI) / 90); for (let i = 0; i < 120; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 38; c.fillStyle = ['#8a5a1a', '#d9a441', '#5b3a10', '#ffe0a0'][Math.floor(r() * 4)]; c.beginPath(); c.arc(Math.cos(a) * d, -14 + Math.sin(a) * d, 5, 0, TAU); c.fill(); } c.restore();
  if (j === 1) { const L = Y.flat().map((l) => l.map(([x, y]) => [x * 1.35, y * 1.35 + 330] as Pt)); for (const l of L) along(l, 7).forEach((q) => { for (const o of [-8, 0, 8]) { c.fillStyle = ['#5b1a10', '#8a2a1a', '#3a1008'][Math.floor(r() * 3)]; c.beginPath(); c.arc(q[0] - Math.sin(q[2]) * o + (r() - 0.5) * 4, q[1] + Math.cos(q[2]) * o + (r() - 0.5) * 4, 5.5, 0, TAU); c.fill(); } }); }
  else for (let q = 0; q < 6; q++) for (let i = 0; i < 26; i++) { const a = (q * TAU) / 6, d = 12 + i * 1.9, e = Math.sin((i / 26) * Math.PI) * 15 * (r() * 2 - 1); c.fillStyle = ['#6b2a14', '#8a3a1a'][i % 2]; c.beginPath(); c.arc(Math.cos(a) * d - Math.sin(a) * e, 330 + Math.sin(a) * d + Math.cos(a) * e, 5, 0, TAU); c.fill(); }
  c.restore();
});
for (const s of rnd(9, 130, 5)) { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); c.fillStyle = s[4] > 0.5 ? '#ffffff' : '#d6e6f2'; c.globalAlpha = 0.9; c.beginPath(); c.arc(s[0] * W + 30 * Math.sin(TAU * (t + s[3])), -20 + q * 1120, 3 + s[2] * 5, 0, TAU); c.fill(); } c.globalAlpha = 1;
      }} />
    </AbsoluteFill>
  );
};
