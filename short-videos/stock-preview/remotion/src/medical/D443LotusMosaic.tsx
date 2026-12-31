import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek lobi klinik: teratai jubin mekar bercahaya di atas air, riak warna bergerak antara jubin. Ruang teks kanan. */
type C = [number, number, number];
const CX = 690, CY = 640;
const PT: {a: number; l: number; w: number; o: number; ring: number}[] = [...Array.from({length: 7}, (_, i) => ({a: -90 + (i - 3) * 25, l: 440, w: 116, o: 0, ring: 0})), ...Array.from({length: 6}, (_, i) => ({a: -90 + (i - 2.5) * 34, l: 350, w: 122, o: 20, ring: 1})), ...Array.from({length: 5}, (_, i) => ({a: -90 + (i - 2) * 38, l: 250, w: 118, o: 36, ring: 2}))];
type Q = {x: number; y: number; r: number; s: number; k: number; u: number; v: number; n: number; p: number};
const inside = (x: number, y: number): [number, number, number, number] => { // [kelas, u, v, ring]
  for (let i = PT.length - 1; i >= 0; i--) { const p = PT[i], a = (p.a * Math.PI) / 180, dx = x - CX, dy = y - CY - p.o, u = (dx * Math.cos(a) + dy * Math.sin(a)) / p.l, v = -dx * Math.sin(a) + dy * Math.cos(a), hw = p.w * Math.sin(Math.PI * Math.min(1, Math.max(0, u)) ** 0.62) * 0.74; if (u > 0 && u < 1 && Math.abs(v) < hw) return [2 + p.ring, u, v / hw, p.ring]; }
  const pads: [number, number, number, number][] = [[300, 800, 230, 62], [1080, 816, 240, 60], [690, 880, 330, 76]]; for (const [px, py, a, b] of pads) { const d = Math.hypot((x - px) / a, (y - py) / b); if (d < 1) return [5, d, Math.atan2((y - py) / b, (x - px) / a), 0]; } return [y > 700 ? 1 : 0, 0, 0, 0]; };
const TL: Q[] = (() => { const r = mulberry32(6), o: Q[] = [], st = 18; for (let j = 0; j * st < H + st; j++) for (let i = 0; i * st < W + st; i++) { let x = i * st + (r() - 0.5) * 7, y = j * st + (r() - 0.5) * 7; const [k, u, v] = inside(x, y); let rot = 0; if (k >= 2 && k < 5) rot = Math.atan2(y - CY, x - CX); else if (k === 0) { const d = Math.hypot(x - CX, y - 420); rot = Math.atan2(y - 420, x - CX) + (r() - 0.5) * 0.1; void d; } else rot = (r() - 0.5) * 0.14; o.push({x, y, r: rot, s: st - 2.6 - r() * 1.2, k, u, v, n: r(), p: r()}); } return o; })();
const mx = (a: C, b: C, u: number): C => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
export const D443LotusMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => TL.map((q) => { const c = Math.cos(q.r) * q.s / 2, s = Math.sin(q.r) * q.s / 2; return [q.x - c + s, q.y - s - c, q.x + c + s, q.y + s - c, q.x + c - s, q.y + s + c, q.x - c - s, q.y - s + c]; }), []);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#d9cfbd'; g.fillRect(0, 0, W, H);
    TL.forEach((q, i) => {
      let c: C; const n = q.n;
      if (q.k === 0) { const d = Math.hypot(q.x - CX, (q.y - 420) * 1.1), w = 0.5 + 0.5 * Math.sin(d / 62 - TAU * t * 2 + n * 0.5), f = Math.max(0, 1 - d / 900); c = mx(mx([24, 110, 116], [52, 158, 156], w * 0.7 + n * 0.3), [250, 214, 128], f * f * (0.55 + 0.35 * w)); if (n > 0.965) c = mx(c, [255, 236, 170], 0.7); }
      else if (q.k === 1) { const w = 0.5 + 0.5 * Math.sin(q.y / 15 + Math.sin(q.x / 120 + TAU * t) * 1.8 - TAU * t * 3); c = mx([16, 78, 104], [66, 176, 190], w * 0.75 + n * 0.2); if (w > 0.86 && n > 0.45) c = [206, 244, 240]; const rf = Math.max(0, 1 - Math.abs(q.x - CX) / 300) * Math.max(0, 1 - (q.y - 860) / 260) * (q.y > 860 ? 1 : 0); c = mx(c, [226, 120, 150], rf * w * 0.8); }
      else if (q.k === 5) { const vein = Math.abs(Math.sin(q.v * 7)) < 0.16 || q.u > 0.9; c = vein ? [168, 206, 110] : mx([38, 118, 74], [74, 158, 92], n); c = mx(c, [220, 240, 160], 0.22 * Math.max(0, Math.sin(TAU * (t - q.x / 700)))); }
      else { const ring = q.k - 2, gl = Math.max(0, Math.sin(TAU * (t * 2 - q.u * 0.6 - ring * 0.2))) ** 3, tip: C = [[216, 62, 112], [234, 96, 138], [246, 140, 164]][ring] as C, bs: C = [[250, 190, 196], [255, 214, 212], [255, 236, 214]][ring] as C; c = mx(bs, tip, q.u ** 1.2); if (Math.abs(q.v) > 0.74) c = mx(c, [140, 16, 72], 0.8); c = mx(c, [255, 255, 255], (n - 0.5) * 0.24 + 0.05); if (q.u < 0.16) c = mx([248, 196, 60], [255, 226, 120], n); c = mx(c, [255, 246, 206], gl * 0.6); }
      const j = (n - 0.5) * 18, tw = Math.max(0, Math.sin(TAU * (t * (1 + (i % 2)) + q.p))) ** 24, b = base[i]; g.fillStyle = `rgb(${c.map((v) => Math.max(0, Math.min(255, v + j + tw * 90)) | 0).join(',')})`; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[2], b[3]); g.lineTo(b[4], b[5]); g.lineTo(b[6], b[7]); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[2], b[3]); g.lineTo(b[2] * 0.8 + b[4] * 0.2, b[3] * 0.8 + b[5] * 0.2); g.lineTo(b[0] * 0.8 + b[6] * 0.2, b[1] * 0.8 + b[7] * 0.2); g.fill();
    });
    const v = g.createLinearGradient(0, 0, W, 0); v.addColorStop(0, 'rgba(8,40,48,.12)'); v.addColorStop(0.6, 'rgba(8,40,48,.05)'); v.addColorStop(1, 'rgba(8,40,48,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t, base]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
