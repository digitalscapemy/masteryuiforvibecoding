import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** jambatan kekuda bertambah baik setiap generasi; batang muncul, beban melintas. Teknik: blueprint. */
const B0 = '#124a82', L = '#e4f2ff', OR = '#ffb05a';
const BG = (c: any) => { fill(c, B0); for (let i = 0; i <= 96; i++) line(c, [[i * 20, 0], [i * 20, H]], al(L, i % 5 ? 0.05 : 0.14), 1); for (let i = 0; i <= 54; i++) line(c, [[0, i * 20], [W, i * 20]], al(L, i % 5 ? 0.05 : 0.14), 1); rr(c, 30, 30, W - 60, H - 60, 0, null, al(L, 0.6), 3); const cf = [[30, 640], [330, 640], [360, 720], [330, 800], [400, 900], [380, 1050], [30, 1050]], cg = cf.map(([x, y]) => [W - x, y]); for (const q of [cf, cg]) { clip(c, () => { c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); }, () => hatch(c, 0, 600, W, 480, 0.8, 18, al(L, 0.35), 2)); poly(c, q, null, L, 5); } for (let i = 0; i < 5; i++) { const p: any[] = []; for (let x = 400; x <= 1520; x += 20) p.push([x, 960 + i * 18 + 5 * Math.sin(x * 0.03 + i)]); line(c, p, al(L, 0.3), 2); } };
// 4 generasi: [nod, batang]; nod 0..8 dek bawah
const dk = Array.from({length: 9}, (_, i) => [330 + i * 157.5, 640]), GE = [{n: dk, e: []}, {n: [...dk, [960, 470]], e: [[0, 9], [8, 9], [4, 9]]}, {n: [...dk, ...[1, 2, 3, 4, 5, 6, 7].map((i) => [330 + i * 157.5, 470])], e: [[0, 9], [8, 15], ...[9, 10, 11, 12, 13, 14].map((i) => [i, i + 1]), ...[1, 2, 3, 4, 5, 6, 7].map((i) => [i, i + 8]), ...[1, 2, 3].map((i) => [i + 1, i + 8]), ...[5, 6, 7].map((i) => [i - 1, i + 8])]}, {n: [...dk, ...[1, 2, 3, 4, 5, 6, 7].map((i) => [330 + i * 157.5, 560 - 200 * Math.sin((i / 8) * Math.PI)])], e: [[0, 9], [8, 15], ...[9, 10, 11, 12, 13, 14].map((i) => [i, i + 1]), ...[1, 2, 3, 4, 5, 6, 7].map((i) => [i, i + 8]), ...[1, 2, 3].map((i) => [i, i + 9]), ...[5, 6, 7].map((i) => [i, i + 7]), ...[1, 2, 3].map((i) => [i + 1, i + 8]), ...[5, 6, 7].map((i) => [i - 1, i + 8])]}] as any[];
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .9);
  const g = Math.floor(fr(t) * 4), u = fr(t * 4), G = GE[g], app = ss(0, 0.2, u), off = ss(0.9, 1, u), cx = lerp(60, W - 60, clamp((u - 0.24) / 0.62)), st = [210, 96, 30, 9][g], on = cx > 330 && cx < 1590 ? 1 : 0, load = on * Math.sin(((cx - 330) / 1260) * Math.PI), sag = (x: number) => { const q = clamp((x - 330) / 1260), m = clamp((cx - 330) / 1260); return st * load * Math.min(q / Math.max(0.05, m), (1 - q) / Math.max(0.05, 1 - m)) * 0.8; }; c.globalAlpha = 1 - off; const N = G.n.map(([x, y]: any) => [x, y + sag(x)]);
  for (let i = 0; i < 8; i++) line(c, [N[i], N[i + 1]], L, 11); for (let i = 0; i < 8; i++) line(c, [N[i], N[i + 1]], B0, 4); G.e.forEach(([a, b]: any, i: number) => { const q = ss((i / G.e.length) * 0.7, (i / G.e.length) * 0.7 + 0.3, app), A = N[a], B = N[b], ten = load * (0.4 + 0.6 * Math.sin(i * 2.1)); if (q > 0) { const e = [lerp(A[0], B[0], q), lerp(A[1], B[1], q)]; line(c, [A, e], mix(L, OR, clamp(Math.abs(ten) * 0.9)), 7); } }); N.forEach((p: any, i: number) => { const q = i < 9 ? 1 : app; circ(c, p[0], p[1], 11 * q, B0, L, 4); });
  const by = 640 + sag(cx), an = Math.atan2(sag(cx + 50) - sag(cx - 50), 100); if (u > 0.22 && u < 0.9) at(c, cx, by - 8, an, 1, () => { rr(c, -96, -92, 120, 64, 5, al(OR, 0.25), OR, 5); path(c, 'M28 -28 L28 -84 L66 -84 L96 -52 L96 -28Z', al(OR, 0.15), OR, 5); line(c, [[-100, -28], [100, -28]], OR, 6); for (const x of [-64, -18, 66]) { circ(c, x, -17, 17, B0, OR, 5); at(c, x, -17, (cx / 17) * 1, 1, () => line(c, [[-11, 0], [11, 0]], OR, 4)); } }); c.globalAlpha = 1;
  // pengukur lenturan dan skor generasi
  if (load > 0.05) { const m = by; line(c, [[cx, m + 24], [cx, 830]], al(OR, 0.7), 2.5); line(c, [[cx - 20, 830], [cx + 20, 830]], al(OR, 0.7), 2.5); } for (let i = 0; i < 4; i++) { const h = [30, 74, 118, 164][i], q = i < g ? 1 : i === g ? ss(0.5, 0.85, u) : 0; rr(c, 130 + i * 62, 330 - 170, 42, 170, 0, null, al(L, 0.5), 2.5); rr(c, 130 + i * 62, 330 - h * q * (g === 3 && i < 4 ? 1 - off : 1), 42, h * q * (g === 3 ? 1 - off : 1), 0, al(i === g ? OR : L, 0.8)); } for (const [x, y] of [[330, 640], [1590, 640]]) poly(c, [[x, y + 12], [x - 22, y + 48], [x + 22, y + 48]], B0, L, 4);
};
export const Z0509TrussTrials: React.FC = () => <Scene bg={BG} draw={DR} />;
