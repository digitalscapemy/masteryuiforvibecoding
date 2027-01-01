import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Haiwan peliharaan piksel dalam telefon lama: melompat, makan, tidur. Teknik: pixel art. */
type Ctx = CanvasRenderingContext2D;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const S = 12, px = (c: Ctx, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); }, rb = (c: Ctx, x: number, y: number, w: number, h: number, k: string, q = 2) => { for (let i = 0; i < q; i++) { px(c, x + q - i, y + i, w - 2 * (q - i), 1, k); px(c, x + q - i, y + h - 1 - i, w - 2 * (q - i), 1, k); } px(c, x, y + q, w, h - q * 2, k); };
const DN = ['......XXXXXX...', '.....XooooooX..', '.....XooooooX..', '....bXooooooX..', '.....XooooooX..', '...bXXooooooX..', '....XooooooX...', '.b.XXoobbbX....', 'X.XXoobbbbXX...', 'XXXoobbbbboX...', 'XooobbbbbbX....', '.XoobbbbbbX....', '..XoobbbbX.....', '...XXXXXX......'];
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 120 + 1e-6) / 120; px(c, 0, 0, 160, 90, '#8f6ff0'); for (let j = 0; j < 12; j++) for (let i = 0; i < 20; i++) if ((i + j) % 2) px(c, i * 8, j * 8, 8, 8, '#8766e8'); A(16, (i) => { const x = (i * 47 + Math.floor(t * 120)) % 170 - 5, y = (i * 29) % 88; if (i % 2) { px(c, x + 1, y, 1, 3, '#b9a3ff'); px(c, x, y + 1, 3, 1, '#b9a3ff'); } else px(c, x, y, 2, 2, '#ffd970'); });
  const X = 20, Y = 3, w = 62; rb(c, X + 3, Y + 4, w, 84, '#5a3fb8', 5); rb(c, X, Y, w, 84, '#1f1640', 5); rb(c, X + 1, Y + 1, w - 2, 82, '#ffce3f', 4); px(c, X + 3, Y + 4, 2, 70, '#ffe68a'); px(c, X + w - 5, Y + 8, 2, 68, '#e0a020'); rb(c, X + 6, Y + 7, 50, 48, '#1f1640', 3); rb(c, X + 8, Y + 9, 46, 44, '#c8f06a', 1); const u = fr(t), ph = u < 0.4 ? 0 : u < 0.68 ? 1 : 2, ng = u > 0.68 && u < 0.98; if (ng) px(c, X + 9, Y + 9, 44, 44, '#5f8a4a'); const g = ng ? '#3f6636' : '#8cc43f', dk = '#26401f'; A(11, (i) => px(c, X + 9 + i * 4, Y + 46 + (i % 2), 3, 1, g)); px(c, X + 9, Y + 48, 44, 5, g); if (!ng) { const cx = Math.floor(u * 60) % 54; [[0, 1, 9, 2], [2, 0, 5, 1]].forEach((q) => { const x = X + 8 + ((cx + q[0]) % 50); if (x + q[2] < X + 53) px(c, x, Y + 13 + q[1], q[2], q[3], '#e9ffb8'); }); } else { rb(c, X + 43, Y + 12, 7, 7, '#e9ffb8', 2); px(c, X + 42, Y + 12, 4, 4, '#5f8a4a'); A(4, (i) => { if ((Math.floor(t * 12) + i) % 3) px(c, X + 14 + i * 7, Y + 13 + (i % 2) * 5, 1, 1, '#e9ffb8'); }); }
  const jp = ph === 0 ? Math.round(Math.abs(Math.sin(u / 0.4 * Math.PI * 3)) * 12) : 0, sq = ph === 0 && jp < 2 ? 1 : 0, dx = X + 20 + (ph === 0 ? Math.round(Math.sin(u / 0.4 * TAU) * 7) : 0), dy = Y + 33 - jp + sq, fl = ph === 0 && Math.cos(u / 0.4 * TAU) < 0; DN.forEach((r, j) => r.split('').forEach((q, i) => { if (q === '.') return; const xx = fl ? 14 - i : i; px(c, dx + xx, dy + j, 1, 1, q === 'X' ? dk : q === 'b' ? (ng ? '#a8c47a' : '#f4ffd0') : ng ? '#6f9a3f' : '#a8d83f'); })); const ex = fl ? dx + 4 : dx + 9, cl0 = ph === 2 || Math.floor(u * 40) % 13 === 0; if (cl0) px(c, ex, dy + 4, 2, 1, dk); else { px(c, ex, dy + 2, 2, 3, dk); px(c, ex + 1, dy + 2, 1, 1, '#ffffff'); } const lg = ph === 0 && jp > 2 ? 0 : 1; px(c, dx + 4, dy + 14, 2, lg, dk); px(c, dx + 8, dy + 14, 2, lg, dk);
  if (ph === 1) { const v = (u - 0.4) / 0.28, bt = Math.floor(v * 5), op = Math.floor(v * 20) % 2; px(c, dx + 10, dy + 6, 2, op ? 2 : 1, dk); const cx = dx + 14; if (bt < 4) { const wd = 8 - bt * 2; px(c, cx + bt * 2, dy + 4, wd, 7, '#c9803a'); px(c, cx + bt * 2, dy + 3, Math.max(1, wd - 1), 1, '#c9803a'); px(c, cx + bt * 2, dy + 11, Math.max(1, wd - 1), 1, '#8a4f1c'); if (bt < 3) px(c, cx + 5, dy + 6, 1, 1, '#4a2410'); if (bt < 2) px(c, cx + 3, dy + 8, 1, 1, '#4a2410'); px(c, cx + 6, dy + 9, 1, 1, '#4a2410'); } if (op) A(3, (i) => px(c, cx - 1 + i, dy + 9 + ((i + bt) % 3), 1, 1, '#c9803a')); if (bt >= 4) { A(1, () => { [[0, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]].forEach((q) => px(c, dx + 12 + q[0], dy - 5 - Math.floor((v - 0.8) * 12) + q[1], 1, 1, '#ff5f7f')); }); } } if (ph === 2 && ng) A(3, (i) => { const v = fr((u - 0.68) * 7 + i / 3), x = dx + 14 + Math.round(v * 8) + i, y = dy - Math.round(v * 12), s = 1 + Math.floor(v * 3); if (v > 0.05) { rb(c, x, y, s + 2, s + 2, '#e9ffb8', 1); if (s > 1) px(c, x + 1, y + 1, s, s, '#5f8a4a'); } });
  const bb = Math.floor(u * 12) % 3, B = [[X + 12, '#ff6f8f'], [X + 26, '#4fc9ff'], [X + 40, '#ff6f8f']] as [number, string][]; B.forEach(([x, k], i) => { const d = (ph === i && Math.floor(u * 30) % 4 === 0) ? 1 : 0; rb(c, x, Y + 64, 10, 10, '#1f1640', 2); rb(c, x + 1, Y + 65 + d, 8, 8, mx(k, '#000000', 0.25), 2); rb(c, x + 1, Y + 65 + d, 8, 7, k, 2); px(c, x + 3, Y + 66 + d, 3, 1, al('#ffffff', 0.7)); }); void bb; A(5, (i) => px(c, X + 21 + i * 4, Y + 58, 2, 1, '#c98a14')); A(3, (i) => { const f = i === 0 ? 0.5 + 0.5 * os(t) : i === 1 ? (ph === 1 ? 1 : 0.55) : ph === 2 ? 0.9 : 0.5; rb(c, 98, 30 + i * 11, 42, 6, '#1f1640', 1); px(c, 99, 31 + i * 11, 40, 4, '#6a4fd0'); px(c, 99, 31 + i * 11, Math.round(40 * f), 4, ['#ff6f8f', '#ffce3f', '#4fc9ff'][i]); px(c, 99, 31 + i * 11, Math.round(40 * f), 1, al('#ffffff', 0.45)); });
};

export const U0190PixelPetPhone: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
