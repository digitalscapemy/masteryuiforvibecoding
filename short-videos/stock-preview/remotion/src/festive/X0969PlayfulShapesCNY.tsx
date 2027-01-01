// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const fr = (x) => ((x % 1) + 1) % 1;
const fs = (c, f, s, w) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w ?? 2; c.stroke(); } };
const ci = (c, x, y, r, f, s, w) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); fs(c, f, s, w); };
const pl = (c, p, f, s, w, open) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (!open) c.closePath(); fs(c, f, s, w); };
const re = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const tr = (c, x, y, rot, sx, sy, fn) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); fn(); c.restore(); };
const hs = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const spi = (c, x, y, r, turns, dir, s, w, a0 = 0) => { c.beginPath(); const n = Math.ceil(turns * 22); for (let i = 0; i <= n; i++) { const k = i / n, a = a0 + dir * k * turns * TAU, q = r * (1 - k * 0.92); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
/** Awan keberuntungan: tiga cuping berlingkar atas ekor mendatar. */
const ruyi = (c, x, y, s, f, line, w = 3, flip = 1) => tr(c, x, y, 0, s * flip, s, () => { c.beginPath(); c.arc(-62, -12, 34, 0, TAU); c.arc(0, -36, 48, 0, TAU); c.arc(66, -14, 38, 0, TAU); c.roundRect(-150, 0, 330, 24, 12); fs(c, f); if (line) { c.lineCap = 'round'; spi(c, -62, -12, 24, 1.5, 1, line, w / s, 2.6); spi(c, 0, -36, 36, 1.8, -1, line, w / s, 0.9); spi(c, 66, -14, 27, 1.6, -1, line, w / s, 0.6); } });



const draw = (c, t) => {
re(c, 0, 0, W, H, '#ffe1dc'); for (let i = 0; i < 70; i++) { const x = fr(hs(i, 1)) * W, y = hs(i, 2) * H; tr(c, x, y, hs(i, 3) * TAU + TAU * t * (i % 2 ? 1 : -1), 1, 1, () => (i % 3 ? re(c, -13, -3, 26, 6, ['#f9b93a', '#3c7bd6', '#e5383c'][i % 3]) : ci(c, 0, 0, 7, null, '#e5383c', 4))); }
const SH = [[190, 190, 0], [520, 110, 1], [890, 95, 2], [1290, 120, 3], [1700, 190, 4], [1800, 520, 5], [1660, 860, 0], [1290, 965, 1], [900, 975, 6], [520, 955, 3], [180, 850, 2], [110, 520, 4]]; SH.forEach(([x, y, k], i) => { const p = i / 12, b = Math.abs(Math.sin(TAU * (t + p))), yy = y - 46 * b + 20, sq = 1 - 0.14 * Math.max(0, 1 - b * 4), a = TAU * (t * (i % 2 ? 1 : -1)) ; const d = (f) => { tr(c, x + 14, yy + 16, 0, 1 / sq, sq, () => f(1)); tr(c, x, yy, 0, 1 / sq, sq, () => f(0)); }, S = 'rgba(160,40,60,.22)'; if (k === 0) d((s) => { ci(c, 0, 0, 92, s ? S : '#e5383c'); if (!s) { c.save(); c.rotate(a); for (let q = 0; q < 6; q++) { c.rotate(TAU / 6); ci(c, 0, -50, 17, '#ffd9d4'); } ci(c, 0, 0, 20, '#f9b93a'); c.restore(); } }); if (k === 1) d((s) => { c.rotate(a); for (const e of [0, 1]) { c.rotate(Math.PI); c.beginPath(); c.arc(e ? 26 : 26, -6, 76, Math.PI, TAU); c.closePath(); c.fillStyle = s ? S : e ? '#3c7bd6' : '#f9b93a'; c.fill(); } }); if (k === 2) d((s) => { c.rotate(0.24 * wave(t, 1, p)); const P = []; for (let q = 0; q < 9; q++) P.push([-150 + q * 37, q % 2 ? 32 : -32]); pl(c, P, null, s ? S : '#f0568a', 25, true); if (!s) pl(c, P.map(([u, v]) => [u, v - 5]), null, '#ffb8cc', 5, true); }); if (k === 3) d((s) => { c.rotate(0.35 * wave(t, 1, p)); const n = 9, o = 2.5 + 0.3 * wave(t, 1, p + 0.3); for (let q = 0; q < n; q++) { const u = -Math.PI / 2 - o / 2 + (q / n) * o, v = u + o / n; pl(c, [[0, 62], [132 * Math.cos(u), 62 + 132 * Math.sin(u)], [132 * Math.cos(v), 62 + 132 * Math.sin(v)]], s ? S : q % 2 ? '#e5383c' : '#f9b93a'); } ci(c, 0, 62, 13, s ? S : '#274b94'); }); if (k === 4) d((s) => { c.rotate(a); for (let q = 0; q < 4; q++) { c.rotate(TAU / 4); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 92, 0, TAU / 8); c.closePath(); c.fillStyle = s ? S : q % 2 ? '#f0568a' : '#3c7bd6'; c.fill(); } ci(c, 0, 0, 24, s ? S : '#fff3e0'); }); if (k >= 5) d((s) => ruyi(c, 0, 10, 1.05, s ? 'rgba(160,40,60,.22)' : k === 5 ? '#f9b93a' : '#3c7bd6', s ? 'rgba(160,40,60,0)' : '#fff3e0', 8)); });
};

/** Bentuk ceria bulat, separuh bulat, zigzag dan kipas melantun dan berpusing. */
export const X0969PlayfulShapesCNY: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round';
    draw(c, t);
  }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />;
};
