import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Petak garam dari udara sebagai mozek jubin; gelombang penyejatan mengubah warna petak demi petak. */
type Pan = {x: number; y: number; w: number; h: number; ph: number; pal: number};
const PANS: Pan[] = [
  {x: 40, y: 40, w: 330, h: 300, ph: 0, pal: 0}, {x: 40, y: 368, w: 330, h: 300, ph: 0.12, pal: 1}, {x: 40, y: 696, w: 330, h: 344, ph: 0.24, pal: 2},
  {x: 398, y: 40, w: 400, h: 190, ph: 0.2, pal: 3}, {x: 398, y: 258, w: 190, h: 410, ph: 0.32, pal: 0}, {x: 616, y: 258, w: 182, h: 410, ph: 0.42, pal: 4}, {x: 398, y: 696, w: 400, h: 160, ph: 0.4, pal: 1}, {x: 398, y: 884, w: 400, h: 156, ph: 0.52, pal: 3},
  {x: 826, y: 40, w: 250, h: 400, ph: 0.5, pal: 2}, {x: 826, y: 468, w: 250, h: 260, ph: 0.62, pal: 0}, {x: 826, y: 756, w: 250, h: 284, ph: 0.7, pal: 4},
];
const PAL = [['#e98a93', '#f4b3ad', '#fbd9cb'], ['#5fb3ae', '#8fcbbd', '#d5e9d8'], ['#d9654f', '#ec9478', '#f7cfb4'], ['#3f8d97', '#74b5b0', '#c8e2d3'], ['#eec27a', '#f6dba6', '#fdf1d6']].map((p) => p.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))));
const mix = (p: number[][], u: number, j: number) => { const v = Math.max(0, Math.min(1.999, u * 2)), i = Math.floor(v), f = v - i, a = p[i], b = p[i + 1]; return `rgb(${a.map((c, k) => Math.round((c + (b[k] - c) * f) * j)).join(',')})`; };
const S = 26;
const TILES = PANS.map((p, pi) => {
  const r = mulberry32(100 + pi), nx = Math.round(p.w / S), ny = Math.round(p.h / S), sx = p.w / nx, sy = p.h / ny;
  return Array.from({length: nx * ny}, (_, i) => { const cx = (i % nx), cy = Math.floor(i / nx), q = () => (r() - 0.5) * 6; const x = p.x + cx * sx, y = p.y + cy * sy, g = 2.4;
    const inner = cx > 0 && cy > 0 && cx < nx - 1 && cy < ny - 1, k = inner ? 1 : 0.2;
    return {d: `M${x + g + q() * k} ${y + g + q() * k}L${x + sx - g + q() * k} ${y + g + q() * k}L${x + sx - g + q() * k} ${y + sy - g + q() * k}L${x + g + q() * k} ${y + sy - g + q() * k}Z`, j: 0.93 + r() * 0.12, dist: Math.hypot(cx - nx / 2, cy - ny / 2) / Math.hypot(nx / 2, ny / 2), sp: r()}; });
});
const lane = (() => { const r = mulberry32(8), o: {d: string; c: string}[] = []; for (let y = 0; y < H; y += 24) for (let x = 0; x < 1110; x += 24) { if (PANS.some((p) => x + 20 > p.x && x < p.x + p.w && y + 20 > p.y && y < p.y + p.h) && PANS.some((p) => x > p.x - 8 && x + 24 < p.x + p.w + 8 && y > p.y - 8 && y + 24 < p.y + p.h + 8)) continue; o.push({d: `M${x + 2 + r() * 3} ${y + 2 + r() * 3}h${18}v${18}h${-18}z`, c: ['#8d7d66', '#a08f74', '#7c6d58', '#b3a285'][Math.floor(r() * 4)]}); } return o; })();
const SEA = (() => { const r = mulberry32(12), o: {x: number; y: number; j: number}[] = []; for (let y = 0; y < 34; y++) for (let x = 0; x < 28; x++) o.push({x: 1090 + x * 32 + (y % 2) * 16, y: y * 33, j: r()}); return o; })();
export const F307SaltMosaic: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#efe4cd'}}>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a2a20" stopOpacity="0.22" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#d9cdb4" />
      {/* laut tenang: jubin kipas bergelombang, kontras rendah untuk teks */}
      {SEA.map((s, i) => { const b = 0.5 + 0.5 * Math.sin(TAU * (2 * t - (s.x + s.y * 0.6) / 640)); const coast = 1128 + 34 * Math.sin(s.y / 150) + 14 * Math.sin(s.y / 61); if (s.x < Math.max(coast, 1126)) return null; const f = Math.min(1, (s.x - coast) / 130); const foam = f < 0.28 + 0.25 * b; return <path key={i} d={`M${s.x - 15} ${s.y + 14}A15 15 0 0 1 ${s.x + 15} ${s.y + 14}L${s.x} ${s.y + 29}Z`} fill={foam ? '#fbf7ea' : `rgb(${Math.round(28 + 16 * b + s.j * 10)},${Math.round(98 + 26 * b + s.j * 10)},${Math.round(116 + 22 * b + s.j * 10)})`} />; })}
      {lane.map((l, i) => <path key={i} d={l.d} fill={l.c} />)}
      {PANS.map((p, pi) => {
        const fill = 0.5 - 0.5 * Math.cos(TAU * (t - p.ph));
        return <g key={pi}>
          <rect x={p.x - 3} y={p.y - 3} width={p.w + 6} height={p.h + 6} fill="#efe6d2" />
          {TILES[pi].map((q, i) => { const u = Math.max(0, Math.min(1, fill * 1.7 - (1 - q.dist) * 0.7)); const gl = Math.max(0, Math.sin(TAU * (3 * t + q.sp))) ** 12; return <path key={i} d={q.d} fill={mix(PAL[p.pal], u, q.j + gl * 0.12 * u)} />; })}
        </g>;
      })}
      {/* bukit garam kecil di lorong */}
      {[[384, 354], [812, 244], [384, 682], [812, 742], [812, 870]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-34 16L-12 -26L20 -22L38 14L6 28Z" fill="#6c5b48" opacity={0.45} transform="translate(12 12)" /><path d="M-30 12L-10 -22L6 2Z" fill="#fff" /><path d="M-10 -22L18 -18L6 2Z" fill="#fdf6ea" /><path d="M18 -18L34 10L6 2Z" fill="#d8cbbd" /><path d="M34 10L4 24L6 2Z" fill="#c4b5a8" /><path d="M4 24L-30 12L6 2Z" fill="#ece1d5" /></g>)}
      {/* burung laut mozek */}
      {[0, 0.42].map((ph, i) => { const u = (t + ph) % 1, x = 1240 + i * 260 + Math.sin(TAU * u) * 90, y = 1240 - u * 1400, f = Math.sin(TAU * (6 * t + ph)) * 16; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.cos(TAU * u) * 22})`}><g opacity={0.25} transform="translate(-30 50)"><path d={`M0 -26L-74 ${8 + f}L-12 6L0 34L12 6L74 ${8 + f}Z`} fill="#062a34" /></g><path d={`M-4 -14L-74 ${8 + f}L-8 8Z`} fill="#fdf8ec" /><path d={`M4 -14L74 ${8 + f}L8 8Z`} fill="#f0e6d4" /><path d={`M-74 ${8 + f}L-46 ${f * 0.6 - 2}L-50 ${8 + f * 0.6}Z`} fill="#39444a" /><path d={`M74 ${8 + f}L46 ${f * 0.6 - 2}L50 ${8 + f * 0.6}Z`} fill="#39444a" /><path d="M0 -30L9 -6L6 22L0 36L-6 22L-9 -6Z" fill="#fff" /><path d="M0 -40L5 -28H-5Z" fill="#ee9a3a" /></g>; })}
      <rect width={W} height={H} fill="url(#lg)" />
    </svg>
  );
};
void wave;
