import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {mulberry32, TAU, W, H} from '../lib';

/** Burung unta berlari tanpa henti, pixel art 240×135 pada 12 fps. Semua dilukis ke grid integer lalu digabung ikut baris. */
const GW = 240, GH = 135, PX = 8, STEPS = 120;
type G = Map<number, string>;
const put = (g: G, x: number, y: number, c: string) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < GW && y >= 0 && y < GH) g.set(y * GW + x, c); };
const box = (g: G, x: number, y: number, w: number, h: number, c: string) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(g, x + i, y + j, c); };
const ell = (g: G, cx: number, cy: number, rx: number, ry: number, c: string | ((dx: number, dy: number) => string)) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / (rx + 0.4)) ** 2 + (y / (ry + 0.4)) ** 2 <= 1) put(g, cx + x, cy + y, typeof c === 'string' ? c : c(x / rx, y / ry)); };
const line = (g: G, x0: number, y0: number, x1: number, y1: number, w: number, c: string) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) + 1; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n; for (let a = 0; a < w; a++) for (let b = 0; b < Math.min(w, 2); b++) put(g, x + a - (w >> 1), y + b, c); } };
const paths = (g: G) => {
  const by = new Map<string, string>();
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; ) { const c = g.get(y * GW + x); let n = 1; while (x + n < GW && g.get(y * GW + x + n) === c) n++; if (c) by.set(c, (by.get(c) ?? '') + `M${x * PX} ${y * PX}h${n * PX}v${PX}h${-n * PX}z`); x += n; }
  return [...by];
};
const r = mulberry32(59);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SKYC = ['#2d1b4e', '#54276b', '#8c2f77', '#c8456b', '#ee6c55', '#f99b51', '#fdc75e'];
const SKY = (() => { const g: G = new Map(); for (let y = 0; y < 100; y++) for (let x = 0; x < GW; x++) { const v = Math.pow(y / 96, 1.15) * (SKYC.length - 1), i = Math.floor(v), f = v - i; put(g, x, y, SKYC[Math.min(SKYC.length - 1, i + (f > (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 ? 1 : 0))]); } return paths(g); })();
const STARS = Array.from({length: 46}, () => ({x: Math.floor(r() * GW), y: Math.floor(r() * 40), k: 1 + Math.floor(r() * 3), p: r()}));
const CLOUD = [[20, 34, 26], [96, 22, 18], [150, 46, 30], [210, 30, 16]];
const MESA = [[4, 34, 24], [52, 22, 34], [98, 44, 20], [160, 30, 30], [204, 26, 18]];
const TREE = [[26, 1], [92, 0.8], [148, 1.1], [214, 0.9]];
const CACT = [14, 70, 122, 186];
const PEB = Array.from({length: 40}, () => ({x: Math.floor(r() * GW), y: Math.floor(r() * 26), w: 1 + Math.floor(r() * 5), c: r() > 0.5}));

const ostrich = (g: G, ox: number, oy: number, f: number) => {
  const bob = Math.round(Math.abs(Math.sin(TAU * f)) * 3), y = oy - bob;
  const leg = (ph: number, c: string, c2: string) => {
    const a = Math.sin(TAU * (f + ph)) * 0.95, s = Math.pow((1 + Math.cos(TAU * (f + ph))) / 2, 1.5);
    const kx = ox + Math.sin(a + 0.35) * 12, ky = y + 12 + Math.cos(a + 0.35) * 12, b = a - 0.35 - 1.3 * s, fx = kx + Math.sin(b) * 20, fy = Math.min(oy + 41, ky + Math.cos(b) * 20);
    line(g, ox, y + 10, kx, ky, 6, c); line(g, kx, ky, fx, fy, 3, c); box(g, kx - 1, ky, 3, 2, c2); box(g, fx - 1, fy, 6, 2, c2); put(g, fx + 5, fy + 1, '#5b2a3b');
  };
  leg(0.5, '#a8566a', '#c98a94');
  const fl = Math.round(Math.sin(TAU * f * 2) * 2);
  for (let i = 0; i < 6; i++) line(g, ox - 17, y - 2 + i, ox - 27 - (i % 3) * 2, y - 8 + i * 2 + fl, 3, i % 2 ? '#f6ead9' : '#cdb9c6');
  ell(g, ox, y, 20, 13, (dx, dy) => (dy < -0.62 && dx > -0.7 ? '#6b5a83' : dy < -0.25 ? '#41345c' : dy > 0.55 ? '#1a1230' : '#2b2145'));
  for (let i = 0; i < 9; i++) line(g, ox - 12 + i * 3, y - 6 + (i % 3) * 5, ox - 15 + i * 3, y - 2 + (i % 3) * 5, 1, '#5b4b78');
  for (let i = 0; i < 5; i++) line(g, ox - 4 - i * 2, y + 1 + i, ox - 17 - i, y + 4 + i * 2 - fl, 2, i % 2 ? '#f6ead9' : '#ffffff');
  leg(0, '#e2838c', '#f7b7a8');
  const hx = ox + 27 + Math.round(Math.sin(TAU * f * 2 + 1)), hy = y - 45 + Math.round(Math.sin(TAU * f * 2 + 0.4) * 1.5);
  let px = ox + 14, py = y - 5; for (let i = 1; i <= 12; i++) { const u = i / 12, x = ox + 14 + (hx - ox - 14) * (0.15 * u + 0.85 * u * u) + Math.sin(u * 3.1) * 7, q = y - 5 + (hy + 3 - y + 5) * u; line(g, px, py, x, q, u < 0.3 ? 7 : 4, '#e2838c'); line(g, px - 1, py, x - 1, q, 1, '#b8616f'); px = x; py = q; }
  ell(g, hx, hy, 5, 4, '#e9959a'); box(g, hx + 4, hy, 7, 2, '#f7b75c'); box(g, hx + 4, hy + 2, 5, 1, '#c9743f'); box(g, hx, hy - 2, 3, 3, '#fff'); box(g, hx + 1, hy - 2, 2, 2, '#1a1230'); put(g, hx - 3, hy - 5, '#5b2a3b'); put(g, hx - 1, hy - 6, '#5b2a3b'); put(g, hx + 1, hy - 5, '#5b2a3b');
};

export const F059OstrichRunner: React.FC = () => {
  const q = Math.ceil((useCurrentFrame() % 600) / 5) % STEPS, t = q / STEPS, g: G = new Map();
  const off = (n: number) => Math.floor(t * n * GW) % GW;
  const each = (x: number, n: number, w: number, fn: (x: number) => void) => { const a = (((x - off(n)) % GW) + GW) % GW; fn(a); if (a > GW - w) fn(a - GW); };
  STARS.forEach((s) => { const v = Math.sin(TAU * (t * s.k * 2 + s.p)); if (v > -0.3) put(g, s.x, s.y, v > 0.6 ? '#fff3d6' : '#c79bd0'); });
  CLOUD.forEach(([x, y, w]) => each(x, 1, 60, (a) => { box(g, a, y, w, 3, '#d9577a'); box(g, a + 4, y - 2, w - 11, 2, '#f08a7a'); box(g, a - 5, y + 2, w + 8, 2, '#b13f78'); }));
  MESA.forEach(([x, w, h]) => each(x, 1, 70, (a) => { for (let j = 0; j < h; j++) { const e = Math.floor(j / 5) + (j > h * 0.6 ? Math.floor((j - h * 0.6) * 1.2) : 0); box(g, a - e, 92 - h + j, w + e * 2, 1, j % 7 === 3 ? '#6b2a66' : '#7d3270'); box(g, a + w * 0.62, 92 - h + j, w * 0.38 + e, 1, '#5a2460'); if (j < 2) box(g, a - e, 92 - h + j, w, 1, '#e0676a'); } }));
  box(g, 0, 90, GW, 6, '#a63d5e'); box(g, 0, 95, GW, 40, '#d9703f'); box(g, 0, 95, GW, 1, '#f6a457');
  TREE.forEach(([x, s]) => each(x, 2, 60, (a) => { const h = Math.round(26 * s); line(g, a + 14, 97, a + 13, 97 - h, 3, '#3a1b43'); line(g, a + 14, 97 - h * 0.5, a + 5, 97 - h - 2, 2, '#3a1b43'); line(g, a + 14, 97 - h * 0.6, a + 23, 97 - h - 3, 2, '#3a1b43'); ell(g, a + 5, 95 - h, 12, 3, '#4b2752'); ell(g, a + 19, 92 - h, 14, 4, '#4b2752'); box(g, a + 8, 88 - h, 20, 1, '#a63d6e'); }));
  for (let i = 0; i < 16; i++) each(i * 15, 3, 20, (a) => { box(g, a, 92, 2, 14, '#5b2a3b'); put(g, a, 92, '#f6a457'); });
  box(g, 0, 95, GW, 1, '#7a3545'); box(g, 0, 100, GW, 1, '#7a3545');
  box(g, 0, 106, GW, 30, '#e98a48'); box(g, 0, 106, GW, 1, '#fdc070'); box(g, 0, 124, GW, 11, '#c65b3d');
  PEB.forEach((p) => each(p.x, 4, 10, (a) => box(g, a, 108 + p.y, p.w, 1, p.c ? '#fdc070' : '#a8463b')));
  for (let i = 0; i < 26; i++) { const x = 58 + ((i * 11) % 90); if (i % 2) put(g, x, 113 + (i % 3), '#a8463b'); else box(g, x, 114, 3, 1, '#a8463b'); }
  const f = t * 15;
  for (let i = 0; i < 9; i++) { const p = (f + i / 9) % 1, s = Math.round((1 - p) * 3); if (s > 0) box(g, 84 - p * 34 - (i % 3) * 6, 111 - Math.sin(p * 3.14) * (6 + (i % 3) * 5), s, s, i % 2 ? '#fdc070' : '#f6d9a8'); }
  ostrich(g, 104, 71, f);
  CACT.forEach((x, i) => each(x, 6, 30, (a) => { const h = 12 + (i % 2) * 5; box(g, a, 133 - h, 4, h + 2, '#2f5b4f'); box(g, a, 133 - h, 1, h + 2, '#6aa36b'); box(g, a - 5, 128 - h / 2, 3, 6, '#2f5b4f'); box(g, a - 5, 133 - h / 2, 6, 2, '#2f5b4f'); box(g, a + 6, 124 - h / 2, 3, 7, '#2f5b4f'); box(g, a + 3, 130 - h / 2, 5, 2, '#2f5b4f'); if (i % 2) box(g, a + 1, 131 - h, 2, 2, '#ff7a8a'); }));
  return (
    <AbsoluteFill style={{background: '#2d1b4e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} shapeRendering="crispEdges">
        {SKY.map(([c, d]) => <path key={c} d={d} fill={c} />)}{paths(g).map(([c, d]) => <path key={c} d={d} fill={c} />)}
      </svg>
    </AbsoluteFill>
  );
};
