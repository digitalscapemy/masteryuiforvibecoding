import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kuda berlari dengan titik sendi dan rangka; kaki berlari, titik berkesan. Teknik: line art. */
const BG = (c: any) => { fill(c, '#f3f4f6'); for (let i = 0; i < 40; i++) for (let j = 0; j < 12; j++) circ(c, 24 + i * 48, 60 + j * 48, 2, '#d5d8de'); };
const DR = (c: any, t: number) => {
  const mv = (t * 1920) % 320; c.fillStyle = '#e4e6ea'; c.fillRect(0, 850, W, 230); line(c, [[0, 850], [W, 850]], '#14161b', 5); for (let i = -1; i < 8; i++) { line(c, [[i * 320 - mv + 320, 850], [i * 320 - mv + 230, H]], '#cfd2d9', 3); for (let k = 0; k < 4; k++) line(c, [[i * 320 - mv + 400 + k * 14, 850], [i * 320 - mv + 394 + k * 18, 826 - (k % 2) * 10]], '#14161b', 3); }
  const pose = (T: number) => { const ph = T * 4, b = 26 * Math.sin(TAU * ph), pt = 0.07 * Math.sin(TAU * ph + 1), X = 900, Y = 480 - b, R = (x: number, y: number) => [X + x * Math.cos(pt) - y * Math.sin(pt), Y + x * Math.sin(pt) + y * Math.cos(pt)];
    const leg = (o: any, p: number, front: boolean) => { const q = TAU * (ph + p), a = (front ? 0.1 : -0.1) - 0.85 * Math.cos(q), lift = Math.max(0, Math.sin(q)), L1 = 150, L2 = 130, L3 = 60; const k = [o[0] + Math.sin(a) * L1, o[1] + Math.cos(a) * L1], b2 = a + (front ? -1 : 1) * 0.15 - lift * (front ? 1.5 : 1.1) * 1, h = [k[0] + Math.sin(b2) * L2, k[1] + Math.cos(b2) * L2], f = [h[0] + Math.sin(b2 + 0.5) * L3, h[1] + Math.cos(b2 + 0.5) * L3]; const over = Math.max(0, f[1] - 846); return [o, k, [h[0], h[1] - over * 0.6], [f[0], f[1] - over]]; };
    const wi = R(150, -70), hip = R(-190, -60), nb = R(190, -110), hd = R(330 + 12 * Math.sin(TAU * ph + 0.6), -300), mz = R(450 + 12 * Math.sin(TAU * ph + 0.6), -200), er = R(330, -352), sh = R(170, 30), hp = R(-170, 20), tl = [hip, R(-270, -60 + 10 * Math.sin(TAU * ph)), R(-360, -20 + 26 * Math.sin(TAU * ph - 0.8)), R(-440, 50 + 40 * Math.sin(TAU * ph - 1.6))];
    return {wi, hip, nb, hd, mz, er, sh, hp, tl, L: [leg(sh, 0.0, true), leg(sh, 0.14, true), leg(hp, 0.52, false), leg(hp, 0.66, false)]}; };
  for (let g = 3; g > 0; g--) { const p = pose(t - g * 0.018), o = -g * 76; for (const l of p.L) line(c, l.map((q: any) => [q[0] + o, q[1]]), al('#1fc86a', 0.2 * (1 - g / 4.4)), 5); line(c, [p.hip, p.wi, p.hd, p.mz].map((q) => [q[0] + o, q[1]]), al('#1fc86a', 0.2 * (1 - g / 4.4)), 5); }
  const P = pose(t), K = '#14161b'; const lg = (l: any, w: number, k: string) => { line(c, [l[0], l[1]], k, w); line(c, [l[1], l[2]], k, w * 0.56); line(c, [l[2], l[3]], k, w * 0.5); }; lg(P.L[1], 50, '#9aa0ac'); lg(P.L[3], 54, '#9aa0ac'); line(c, P.tl, '#9aa0ac', 26);
  smooth(c, [[P.hip[0] - 50, P.hip[1] + 10], [P.hip[0], P.hip[1] - 44], [P.hip[0] + 150, P.hip[1] - 20], [P.wi[0], P.wi[1] - 26], [P.nb[0], P.nb[1] - 40], [P.hd[0] - 60, P.hd[1] - 20], [P.er[0] - 6, P.er[1] + 10], [P.er[0] + 14, P.er[1] - 20], [P.er[0] + 24, P.er[1] + 30], [P.mz[0] - 10, P.mz[1] - 30], [P.mz[0] + 24, P.mz[1] + 6], [P.mz[0] - 14, P.mz[1] + 30], [P.hd[0] + 30, P.hd[1] + 64], [P.nb[0] + 60, P.nb[1] + 60], [P.sh[0] + 40, P.sh[1] + 20], [P.sh[0] - 40, P.sh[1] + 70], [P.hp[0] + 90, P.hp[1] + 64], [P.hp[0] - 20, P.hp[1] + 60], [P.hp[0] - 76, P.hp[1] + 10]], '#ffffff', K, 6); lg(P.L[0], 52, K); lg(P.L[2], 58, K); for (const l of [P.L[0], P.L[2]]) { line(c, [l[0], l[1]], '#ffffff', 40); line(c, [l[1], l[2]], '#ffffff', 18); }
  // rangka + titik
  const E = [[P.hip, P.wi], [P.wi, P.nb], [P.nb, P.hd], [P.hd, P.mz], [P.hd, P.er], [P.wi, P.sh], [P.hip, P.hp]]; E.forEach((e) => line(c, e, '#1fc86a', 7)); for (const l of P.L) line(c, l, '#1fc86a', 7); line(c, P.tl, '#1fc86a', 7); [P.hip, P.wi, P.nb, P.hd, P.mz, P.er, P.sh, P.hp, ...P.L.flat(), ...P.tl].forEach((q: any, i) => { circ(c, q[0], q[1], 15, '#ffffff', '#1fc86a', 6); circ(c, q[0], q[1], 5, '#ff4a5a'); if (i % 5 === 0) circ(c, q[0], q[1], 24 + 10 * wave(t, 4, i / 9), null, al('#1fc86a', 0.5), 3); }); line(c, Array.from({length: 40}, (_, i) => { const p = pose(t - i * 0.012).L[0][3]; return [p[0] - i * 38, p[1]]; }), al('#ff4a5a', 0.55), 4);
};
export const Z0471PoseHorse: React.FC = () => <Scene bg={BG} draw={DR} />;
