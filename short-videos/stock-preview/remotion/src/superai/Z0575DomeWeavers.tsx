import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const V3 = (p: any, d: number, f: number, cx: number, cy: number) => { const k = f / Math.max(0.05, d + p[2]); return [cx + p[0] * k, cy - p[1] * k, k, p[2]]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** pengulung menenun kubah benang; pengulung mengelilingi kubah. Teknik: wireframe 3D canvas. */
const BG = (c: any) => { fill(c, rad(c, 960, 760, 1200, '#1a1614', [0.5, '#0c0b0c'], '#040405')); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .4);
  const R = 420, N = 24, M = 10, yw = (TAU / 4) * t, prj = (x: number, y: number, z: number) => { const p = R3([x, y, z], yw, 0), q = R3(p, 0, -0.32); return V3(q, 1500, 1500, 960, 760); }, dome = (a: number, v: number, r = R) => prj(Math.cos(a) * Math.cos(v) * r, Math.sin(v) * r, Math.sin(a) * Math.cos(v) * r), gr = clamp(t < 0.5 ? t / 0.46 : (1 - t) / 0.46), top = (Math.PI / 2) * 0.96 * ss(0, 1, gr); for (let i = 1; i < 7; i++) { const p: any[] = []; for (let k = 0; k <= 60; k++) { const a = (k / 60) * TAU; p.push(prj(Math.cos(a) * R * i * 0.33, 0, Math.sin(a) * R * i * 0.33)); } line(c, p, al('#ff9a4a', 0.13), 2); } for (let i = 0; i < 24; i++) line(c, [prj(0, 0, 0), prj(Math.cos((i / 24) * TAU) * R * 2, 0, Math.sin((i / 24) * TAU) * R * 2)], al('#ff9a4a', 0.09), 2);
  for (const ps of [0, 1]) for (let i = 0; i < N; i++) for (const s of [-1, 1]) { const pts: any[] = []; for (let k = 0; k <= 26; k++) { const v = (k / 26) * top; pts.push(dome((i / N) * TAU + s * v * 1.33, v)); } for (let k = 0; k < 26; k += 2) { const z = pts[k + 1][3], fz = z > 0 ? 1 : 0; if (fz !== (ps ? 0 : 1)) continue; line(c, [pts[k], pts[k + 1], pts[Math.min(26, k + 2)]], al(s > 0 ? '#ffffff' : '#ffc08a', ps ? 0.85 : 0.22), ps ? 3 : 2); } } for (let m = 0; m <= M; m++) { const v = (m / M) * (Math.PI / 2) * 0.96; if (v > top + 0.001) break; const p: any[] = []; for (let k = 0; k <= 72; k++) p.push(dome((k / 72) * TAU, v)); for (let k = 0; k < 72; k++) line(c, [p[k], p[k + 1]], al('#ff9a4a', p[k][3] > 0 ? 0.18 : 0.7), 2.5); }
  const rim: any[] = []; for (let k = 0; k <= 72; k++) rim.push(dome((k / 72) * TAU, top)); line(c, rim, al('#ffb06a', 0.9), 5); const W_ = Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + (i % 2 ? -1 : 1) * TAU * t * 3, v = Math.min(top + 0.02, 1.5); return {p: dome(a, v, R * 1.03), q: dome(a, v, R * 1.3), g: prj(Math.cos(a) * R * 1.45, 0, Math.sin(a) * R * 1.45), i}; }).sort((m, n) => n.p[3] - m.p[3]); W_.forEach(({p, q, g, i}) => { const k = p[2], K = i % 2 ? '#ff8a2a' : '#ffffff'; path(c, `M${q[0]} ${q[1]} Q${(q[0] + g[0]) / 2 + 10} ${(q[1] + g[1]) / 2 + 60} ${g[0]} ${g[1]}`, null, al(K, 0.35), 2.5); glow(c, q[0], q[1], 80 * k, K, 0.6); line(c, [p, q], K, 4); at(c, q[0], q[1], 0, k, () => { rr(c, -22, -27, 44, 54, 6, '#0c0b0c', K, 4); for (let m = 0; m < 5; m++) line(c, [[-22, -17 + m * 9], [22, -21 + m * 9]], al(K, 0.8), 2.5); rr(c, -29, -35, 58, 10, 4, K); rr(c, -29, 25, 58, 10, 4, K); }); circ(c, p[0], p[1], 7 * k, '#fff0d8'); const gg = g; ell(c, gg[0], gg[1], 24 * k, 9 * k, 0, '#0c0b0c', al(K, 0.7), 3); });
};
export const Z0575DomeWeavers: React.FC = () => <Scene bg={BG} draw={DR} />;
