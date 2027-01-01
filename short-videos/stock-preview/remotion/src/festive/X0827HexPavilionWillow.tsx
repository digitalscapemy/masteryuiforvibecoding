// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const el = (c, x, y, a, b, rot, f, s, w) => { c.beginPath(); c.ellipse(x, y, Math.abs(a), Math.abs(b), rot, 0, TAU); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const ln = (c, x0, y0, x1, y1, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
const op = (c, a, fn) => { if (a <= 0.003) return; c.save(); c.globalAlpha *= Math.min(1, a); fn(); c.restore(); };
const memo = {};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const st = (c, key, fn) => { if (!memo[key]) { const o = document.createElement('canvas'); o.width = W * 2; o.height = H * 2; const g = o.getContext('2d', {willReadFrequently: true}); g.scale(2, 2); g.lineJoin = 'round'; g.lineCap = 'round'; fn(g); memo[key] = o; } c.drawImage(memo[key], 0, 0, W, H); };
const spk = (c, n, seed, col, a = 0.06, r = 1.6) => { const q = mulberry32(seed); c.save(); c.fillStyle = col; for (let i = 0; i < n; i++) { c.globalAlpha = a * q(); const s = r * (0.4 + q()); c.fillRect(q() * W, q() * H, s, s); } c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
/** Garis yang melukis dirinya: potong polyline pada pecahan k. */
const dr = (c, p, k, s, w) => { if (k <= 0.002) return; let L = 0; const d = p.map((q, i) => (i ? (L += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])) : 0)), m = L * Math.min(1, k); c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) { if (d[i] <= m) c.lineTo(p[i][0], p[i][1]); else { const u = (m - d[i - 1]) / (d[i] - d[i - 1] || 1); c.lineTo(mx(p[i - 1][0], p[i][0], u), mx(p[i - 1][1], p[i][1], u)); break; } } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Titik contoh pada lengkung Bezier. */
const bz = (a, b, d, e, n = 24) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((q) => v * v * v * a[q] + 3 * v * v * u * b[q] + 3 * v * u * u * d[q] + u * u * u * e[q]); });
const arcP = (x, y, a, b, t0, t1, n = 30) => Array.from({length: n + 1}, (_, i) => { const q = mx(t0, t1, i / n); return [x + Math.cos(q) * a, y + Math.sin(q) * b]; });

const PATHS = (() => { const P = [], a = (...p) => P.push(p); const X = 700, sym = (f) => { f(1); f(-1); };
  a([250, 830], ...bz([250, 830], [420, 800], [500, 836], [X - 190, 822]), [X - 190, 800], [X + 190, 800], [X + 190, 822], ...bz([X + 190, 822], [1000, 842], [1080, 800], [1180, 830]));
  a([X - 170, 800], [X - 170, 776], [X + 170, 776], [X + 170, 800]); for (const d of [-140, -64, 64, 140]) a([X + d - 7, 776], [X + d - 7, 548], [X + d + 7, 548], [X + d + 7, 776]);
  a([X - 133, 716], [X - 71, 716], [X - 71, 776]); a([X - 133, 736], [X - 71, 736]); a([X + 71, 716], [X + 133, 716], [X + 133, 776]); a([X + 71, 736], [X + 133, 736]); for (const d of [-118, -102, -86, 86, 102, 118]) a([X + d, 736], [X + d, 776]);
  a([X - 150, 548], [X + 150, 548]); a([X - 150, 566], [X + 150, 566]); for (const d of [-102, 0, 102]) a(...bz([X + d - 30, 566], [X + d - 26, 590], [X + d + 26, 590], [X + d + 30, 566]));
  a(...bz([X, 372], [X - 60, 470], [X - 150, 500], [X - 250, 482]), ...bz([X - 250, 482], [X - 200, 530], [X - 110, 540], [X, 540]), ...bz([X, 540], [X + 110, 540], [X + 200, 530], [X + 250, 482]), ...bz([X + 250, 482], [X + 150, 500], [X + 60, 470], [X, 372]));
  sym((s) => { a(...bz([X, 380], [X + s * 22, 460], [X + s * 50, 510], [X + s * 92, 535])); for (let i = 0; i < 4; i++) a(...bz([X + s * (12 + i * 22), 404 + i * 26], [X + s * (40 + i * 24), 470 + i * 9], [X + s * (80 + i * 26), 510], [X + s * (118 + i * 30), 530 - i * 7])); });
  a(...arcP(X, 352, 15, 15, Math.PI / 2, Math.PI * 2.5), [X, 366]); a([X - 7, 338], [X, 306], [X + 7, 338]);
  a(...bz([330, 822], [350, 700], [290, 560], [360, 430]), ...bz([360, 430], [400, 360], [330, 300], [380, 240])); a(...bz([366, 822], [384, 690], [330, 560], [386, 450])); a(...bz([352, 440], [300, 380], [250, 360], [190, 380])); a(...bz([380, 400], [440, 330], [520, 320], [560, 350]));
  for (let i = 0; i < 15; i++) { const x = 150 + i * 31, y = 300 + 60 * Math.abs(i - 7) / 7 * (i % 2 ? 1 : 0.6); P.push({w: 1, p: bz([x + (380 - x) * 0.3, y - 40], [x - 10, y - 30], [x - 14, y + 80], [x, y + 200 + 130 * hs(i, 2)], 26), i}); }
  a(...bz([870, 800], [880, 760], [920, 750], [940, 800])); a(...bz([930, 800], [950, 770], [990, 776], [1000, 806]));
  return P; })();

const draw = (c, t) => {
st(c, 'bg', (g) => { re(g, 0, 0, W, H, '#f6f0df'); ci(g, 890, 420, 215, '#f0c9a4'); spk(g, 9000, 4, '#907a4a', 0.12, 2); });
t = fr(t + 0.42); const n = PATHS.length, INK = '#1f5a52';
PATHS.forEach((q, i) => { const a = (i / n) * 0.3, k = sm(0.02 + a, 0.1 + a, t) * (1 - sm(0.62 + a, 0.7 + a, t)); if (q.w) { const p = q.p.map(([x, y], j) => { const u = j / 26; return [x + (26 * wave(t, 2, q.i * 0.045 - u * 0.2) + 10) * u * u, y]; }); dr(c, p, k, INK, 3); const m = Math.floor(k * 26); for (let j = 5; j <= m; j += 1) for (const s of [-1, 1]) { const [x, y] = p[j]; ln(c, x, y, x + s * 9, y + 13, INK, 2.6); } } else dr(c, q, k, INK, 4.4); });
for (let i = 0; i < 4; i++) { const q = fr(i / 4 + t * 2); op(c, Math.sin(q * Math.PI) * 0.75, () => el(c, 720, 880, 120 + 520 * q, 12 + 74 * q, 0, null, INK, 3)); }
for (let i = 0; i < 12; i++) { const y = 870 + 15 * i, w = 60 + 180 * hs(i, 2), x = 300 + 900 * hs(i, 1) + 30 * wave(t, 1, hs(i, 4)); ln(c, x, y, x + w, y, 'rgba(31,90,82,.45)', 2.6); }
};

/** Wakaf enam segi dan dedalu melukis diri dengan satu garis. */
export const X0827HexPavilionWillow: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
