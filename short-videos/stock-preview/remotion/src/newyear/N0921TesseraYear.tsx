import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

/** mozek Rom 2028 dengan bingkai meander: jubin berkilau bergilir. */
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
/** Jarak ke garis terdekat. */
const near = (ls: Pt[][], x: number, y: number) => {
  let m = 1e9;
  for (const l of ls) for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], dx = l[i][0] - ax, dy = l[i][1] - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const q = (x - ax - k * dx) ** 2 + (y - ay - k * dy) ** 2; if (q < m) m = q;
  }
  return Math.sqrt(m);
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
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const L = yr(960, 320, 240, 440, 120, 2.2).flat();
const C = [['#9c3b2a', '#b4492f', '#7f2c22'], ['#d8c7a2', '#e6d8b8', '#cbb78e'], ['#2f4f66', '#3f6680', '#24404f'], ['#c8963e', '#d9ac55', '#b17f2f']];
const S = 26, TL: {x: number; y: number; w: number; h: number; a: number; c: string; q: number}[] = [];
(() => { const r = mulberry32(6); const put = (x: number, y: number, k: number, w = S, h = S, a = 0) => TL.push({x, y, w: w - 4 - r() * 3, h: h - 4 - r() * 3, a: a + (r() - 0.5) * 0.16, c: lit(C[k][Math.floor(r() * 3)], (r() - 0.5) * 0.16), q: r()});
  for (let j = 0; j < 42; j++) for (let i = 0; i < 74; i++) { const x = i * S + 11, y = j * S + 10, e = Math.min(i, 73 - i, j, 41 - j); let k = 1;
    if (e < 1) k = 2; else if (e < 2) k = 1; else if (e < 7) { const u = i < 7 && i <= j && i <= 41 - j ? j : i > 66 && 73 - i <= j && 73 - i <= 41 - j ? j + 3 : i, v = e - 2, p = ((u % 8) + 8) % 8; const m = ['11111110', '10000010', '10111010', '10001010', '11111011'][v]; k = m[p] === '1' ? 0 : 1; } else if (e === 7) k = 2; else { const n = near(L, x, y); if (n < 47) continue; }
    put(x, y, k); }
  for (const l of L) { [0, 1, 2].forEach((b) => along(l, 24, 6).forEach((p) => { const o = (b - 1) * 27; put(p[0] - Math.sin(p[2]) * o, p[1] + Math.cos(p[2]) * o, b === 1 ? 3 : 0, 26, 27, p[2]); })); } })();

export const N0921TesseraYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#d9c8a8'}}>
      <Cv d={(c) => {
c.fillStyle = '#8f7f63'; c.fillRect(0, 0, W, H);
for (const e of TL) { const s = pulse(t, (e.x + e.y * 0.6) / 2700 + 0.05, 0.05), g = pulse(t * 2, e.q, 0.03); c.save(); c.translate(e.x, e.y); c.rotate(e.a); c.fillStyle = 'rgba(40,28,16,.35)'; c.fillRect(-e.w / 2 + 2, -e.h / 2 + 2.5, e.w, e.h); c.fillStyle = lit(e.c, cl(s * 0.35 + g * 0.3)); c.fillRect(-e.w / 2, -e.h / 2, e.w, e.h); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-e.w / 2, -e.h / 2, e.w, 2.4); c.restore(); }
      }} />
    </AbsoluteFill>
  );
};
