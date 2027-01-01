import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tali laso berputar sendiri belajar menjerat sasaran; gelung berputar dan membesar. Teknik: tali gradient. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#1f2a5a', [0.4, '#8a4a7a'], [0.62, '#f08a5a'], '#f8c88a')); const r = mulberry32(3); for (let i = 0; i < 70; i++) circ(c, r() * W, r() * 360, 1 + r() * 2, al('#ffffff', 0.7)); circ(c, 960, 720, 170, rad(c, 960, 720, 170, '#fff4c8', '#ffc86a')); glow(c, 960, 720, 560, '#ffd88a', 0.5); for (const [y, k, a] of [[690, '#7a3a5a', 1], [740, '#4f2a50', 2]] as any[]) { const q = mulberry32(a + 2); c.beginPath(); c.moveTo(-10, H); let x = -10; while (x < W + 200) { const w = 120 + q() * 220, h = 50 + q() * 150; c.lineTo(x, y); c.lineTo(x + 24, y - h); c.lineTo(x + w, y - h + q() * 12); c.lineTo(x + w + 30, y); x += w + 60 + q() * 120; } c.lineTo(x, H); c.fillStyle = k; c.fill(); } c.fillStyle = lin(c, 0, 800, 0, H, '#3a1f40', '#160c20'); c.beginPath(); c.moveTo(0, 820); c.quadraticCurveTo(960, 780, W, 826); c.lineTo(W, H); c.lineTo(0, H); c.fill(); for (let i = 0; i < 80; i++) { const x = r() * W, y = 850 + r() * 220; path(c, `M${x} ${y} l-6 -20 M${x} ${y} l2 -26 M${x} ${y} l10 -18`, null, '#0c0614', 3); } for (const [x, y, s] of [[170, 890, 1.2], [1790, 860, 0.9]] as any[]) at(c, x, y, 0, s, () => { rr(c, -26, -300, 52, 310, 26, '#1f1430'); path(c, 'M-20 -90 Q-96 -90 -96 -190', null, '#1f1430', 40); path(c, 'M20 -130 Q90 -130 90 -230', null, '#1f1430', 36); }); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .34);
  const PX = 560, PY = 860, TX = 1330, TY = 800, cy = fr(t), th = ss(0.5, 0.6, cy), ca = ss(0.6, 0.66, cy), re = ss(0.84, 0.97, cy); const sp = TAU * t * 6, R = lerp(lerp(90, 260, ss(0.02, 0.42, cy)), 84, ca) * (1 - re) + 90 * re, ex = lerp(lerp(620, TX, th), 620, re), ey = lerp(lerp(330, TY - 210, th) - 130 * Math.sin(th * Math.PI), 330, re) + ca * (1 - re) * 130, tl = lerp(0.3, 0.34, th);
  // sasaran: tiang dengan cincin cahaya
  const sh_ = ca * (1 - re) * Math.sin((cy - 0.62) * 130) * Math.exp(-(cy - 0.62) * 22) * 0.14; sh(c, TX, 912, 110, 18, 0.6); at(c, TX, 910, cy > 0.6 ? sh_ : 0, 1, () => { rr(c, -26, -250, 52, 255, 10, lin(c, -26, 0, 26, 0, '#3a1f18', '#a8704a', '#4a2a1c')); ell(c, 0, -250, 26, 9, 0, '#d8a070'); for (let i = 0; i < 4; i++) line(c, [[-20, -210 + i * 54], [18, -204 + i * 54]], al('#2a140c', 0.5), 4); for (let i = 0; i < 2; i++) { const u = fr(t * 4 + i / 2); ell(c, 0, -270 - u * 40, 40 + u * 30, 12 + u * 9, 0, null, al(ca * (1 - re) > 0.5 ? '#8affb0' : '#ffe08a', 1 - u), 5); } });
  // tiang kawalan robot pemutar
  sh(c, PX, 926, 140, 20, 0.6); poly(c, [[PX - 90, 930], [PX + 90, 930], [PX + 56, PY], [PX - 56, PY]], '#2a3a6a'); rr(c, PX - 62, PY - 34, 124, 50, 14, '#3f5aa0'); circ(c, PX, PY - 10, 10, mix('#ffb04a', '#8affb0', ca * (1 - re))); const aw = Math.atan2(ey - PY, ex - PX) + 0.2 * Math.sin(sp) * (1 - th), hx = PX + Math.cos(-1.25 + 0.5 * th) * 250 + 20 * Math.cos(sp), hy = PY - 30 + Math.sin(-1.25 + 0.5 * th) * 250 + 8 * Math.sin(sp); void aw; line(c, [[PX, PY - 34], [PX - 60 + 110 * th, PY - 170], [hx, hy]], '#5a78c0', 24); line(c, [[PX, PY - 34], [PX - 60 + 110 * th, PY - 170], [hx, hy]], '#8ab0f0', 9); circ(c, PX - 60 + 110 * th, PY - 170, 19, '#ffb04a'); circ(c, hx, hy, 17, '#ffb04a');
  const rope = (p: any[]) => { line(c, p, '#3a1f10', 17); line(c, p, '#e8c088', 12); let L = 0; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]); const s0 = Math.ceil(L / 13) * 13; for (let s = s0; s < L + d; s += 13) { const u = (s - L) / d, x = lerp(p[i - 1][0], p[i][0], u), y = lerp(p[i - 1][1], p[i][1], u); line(c, [[x + Math.cos(a + 2.2) * 6, y + Math.sin(a + 2.2) * 6], [x - Math.cos(a + 2.2) * 6, y - Math.sin(a + 2.2) * 6]], '#9a6a38', 2.6); } L += d; } }; const LP = Array.from({length: 65}, (_, i) => { const a = (i / 64) * TAU + sp, w = 1 + 0.06 * Math.sin(a * 2 + sp * 0.5 * 2) * (1 - ca); return [ex + Math.cos(a) * R * w, ey + Math.sin(a) * R * tl * w + 14 * Math.sin(a * 3 - sp) * (1 - ca)]; }); const kn = LP[0], m = [(kn[0] + hx) / 2, (kn[1] + hy) / 2 + 60 + 50 * ca], con = Array.from({length: 25}, (_, i) => { const u = i / 24, v = 1 - u; return [v * v * hx + 2 * u * v * m[0] + u * u * kn[0], v * v * hy + 2 * u * v * m[1] + u * u * kn[1]]; }); const bk = LP.slice(0, 65).filter((p) => p[1] < ey), ft = LP; if (ca > 0.3 && re < 0.5) { ell(c, ex, ey, R, R * tl, 0, null, '#3a1f10', 17); ell(c, ex, ey, R, R * tl, 0, null, '#e8c088', 12); rr(c, TX - 26, ey - 60, 52, 62, 3, lin(c, TX - 26, 0, TX + 26, 0, '#3a1f18', '#a8704a', '#4a2a1c')); c.save(); c.beginPath(); c.rect(0, ey, W, 200); c.clip(); rope(ft); c.restore(); } else rope(ft); void bk; rope(con); circ(c, kn[0], kn[1], 15, '#9a6a38', '#3a1f10', 4); for (let i = 0; i < 20; i++) { const r = mulberry32(i), u = clamp((cy - 0.62) / 0.16); if (u > 0 && u < 1) circ(c, TX + (r() - 0.5) * 320 * u, 900 - r() * 90 * u, 20 * (1 - u) * r() + 4, al('#f0b88a', 0.5 * (1 - u))); }
};
export const Z0549LassoLoop: React.FC = () => <Scene bg={BG} draw={DR} />;
