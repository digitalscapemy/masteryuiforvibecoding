import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek lapis lazuli dan emas: tesera disusun mengikut lengkung perisai; gelombang kilau menyapu dari pusat. */
const X = 1230, Y = 530, R = mulberry32(282);
// jarak bertanda kasar ke perisai: skala k supaya titik di atas garis luar
const prof = (a: number) => { const pts: [number, number][] = [[-90, 330], [-79, 316], [-68, 313], [-57, 332], [-50, 357], [-45, 380], [-40, 360], [-32, 328], [-20, 297], [-8, 281], [5, 276], [20, 277], [40, 281], [60, 298], [75, 318], [90, 350]]; let d = (a * 180) / Math.PI; if (d > 90) d = 180 - d; if (d < -90) d = -180 - d; for (let i = 0; i < pts.length - 1; i++) if (d <= pts[i + 1][0]) { const k = (d - pts[i][0]) / (pts[i + 1][0] - pts[i][0]), e = k; return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * e; } return 350; };
type Q = {x: number; y: number; a: number; w: number; h: number; c: string; r: number; g: number; o: number};
const T: Q[] = [];
const LAP = ['#1b3f94', '#2350ad', '#163278', '#2c62c4', '#1a4a9c'], GOLD = ['#f0b83c', '#d99a26', '#ffd66e', '#c98718'], IV = ['#f6ecd4', '#ffffff', '#e8d9b8'], TQ = ['#2aa6a4', '#1f8a8f', '#48c0b8'];
const chk = (x: number, y: number) => { const seg = (ax: number, ay: number, bx: number, by: number) => { const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)); }; return Math.min(seg(-104, 10, -30, 88), seg(-30, 88, 124, -92)); };
for (let ring = 0; ring < 15; ring++) { const k = 1 - ring * 0.068; if (k < 0.05) break; const n = Math.max(5, Math.round((TAU * 315 * k) / 25)); for (let i = 0; i < n; i++) { const a = ((i + (ring % 2) * 0.5) / n) * TAU, r = prof(a) * k, x = Math.cos(a) * r, y = Math.sin(a) * r, a2 = a + 0.02, r2 = prof(a2) * k, an = Math.atan2(Math.sin(a2) * r2 - y, Math.cos(a2) * r2 - x); const ck = chk(x, y) < 29, pal = ck ? IV : ring < 2 ? GOLD : ring === 2 ? IV : ring === 3 ? GOLD : ring < 8 ? LAP : ring < 9 ? GOLD : TQ; T.push({x, y, a: (an * 180) / Math.PI + (R() - 0.5) * 8, w: 22 + R() * 3, h: 20 + R() * 2, c: pal[Math.floor(R() * pal.length)], r: Math.hypot(x, y), g: pal === GOLD ? 1 : ck ? 0.8 : 0.45, o: R()}); } }
T.push({x: 0, y: 0, a: 45, w: 40, h: 40, c: TQ[0], r: 0, g: 0.5, o: 0.3});
// latar: lengkung konsentrik longgar di luar perisai
const B: Q[] = []; for (let j = 0; j < 31; j++) for (let i = 0; i < 53; i++) { const x = i * 37.5 - 14 + (j % 2) * 18 + (R() - 0.5) * 6 - X, y = j * 36.5 - 8 + 15 * Math.sin((x + X) / 190) + (R() - 0.5) * 5 - Y, a = Math.atan2(y, x), r = Math.hypot(x, y); if (r < prof(a) * 1.06 + 8) continue; const near = r / prof(a); const c = near < 1.17 ? ['#7a4a2c', '#8f5a34', '#6b3f26'] : near < 1.32 ? ['#c97b4a', '#b8683c', '#d99060'] : ['#ead9b8', '#e0caa2', '#f3e6cb', '#d8bf94', '#efdcb4']; B.push({x, y, a: (15 * Math.cos((x + X) / 190)) * 0.3 + (R() - 0.5) * 9, w: 32, h: 31, c: c[Math.floor(R() * c.length)], r, g: 0.12, o: R()}); }

export const Y282MosaicShield: React.FC = () => {
  const t = useT();
  const tile = (q: Q, i: number) => {
    const u = ((q.r / 1500 - t * 2) % 1 + 1) % 1, s = Math.exp(-(((u - 0.5) / 0.075) ** 2)) * q.g + 0.35 * q.g * Math.max(0, Math.sin(TAU * (t * 2 + q.o))) ** 8, lift = 1 + 0.13 * s;
    return <g key={i} transform={`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${q.a.toFixed(1)}) scale(${lift.toFixed(3)})`}><rect x={-q.w / 2} y={-q.h / 2} width={q.w} height={q.h} rx={2.5} fill={q.c} />{s > 0.05 ? <rect x={-q.w / 2} y={-q.h / 2} width={q.w} height={q.h} rx={2.5} fill="#fff8dc" opacity={Math.min(0.85, s * 0.85)} /> : null}</g>;
  };
  return (
    <AbsoluteFill style={{background: '#8f7c5e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="vg" cx="0.64" cy="0.48" r="0.85"><stop offset="0.4" stopColor="#3a2412" stopOpacity="0" /><stop offset="1" stopColor="#3a2412" stopOpacity="0.55" /></radialGradient><linearGradient id="li" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.34" /><stop offset="0.5" stopColor="#fff6dc" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="#a08a68" />
        <g transform={`translate(${X} ${Y})`}>{B.map(tile)}<path d={'M' + Array.from({length: 120}, (_, i) => { const a = (i / 120) * TAU, r = prof(a) * 1.045; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z'} fill="#3a2a1a" />{T.map(tile)}</g>
        <rect width={W} height={H} fill="url(#li)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
