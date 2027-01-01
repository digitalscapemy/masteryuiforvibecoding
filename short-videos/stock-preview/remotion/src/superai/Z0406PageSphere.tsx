import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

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
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const V3 = (p: any, d: number, f: number, cx: number, cy: number) => { const k = f / Math.max(0.05, d + p[2]); return [cx + p[0] * k, cy - p[1] * k, k, p[2]]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** halaman terbang dari buku terbuka membentuk sfera; halaman berputar naik dan kembali. Teknik: 3D canvas. */
const N = 190;
const BG = (c: any) => { fill(c, rad(c, 1180, 420, 1200, '#2c4c7c', [0.5, '#14264a'], '#070d1f')); c.fillStyle = lin(c, 0, 830, 0, H, '#3a2a24', '#150e12'); c.fillRect(0, 860, W, 220); c.fillStyle = al('#f8dca8', 0.25); c.fillRect(0, 858, W, 3); sh(c, 1180, 960, 620, 90, 0.6); };
const DR = (c: any, t: number) => {
  const cx = 1180, cy = 380; glow(c, cx, cy, 620, '#ffdf9e', 0.35);
  // buku terbuka
  path(c, `M${cx} 930 Q${cx - 210} 850 ${cx - 440} 905 L${cx - 470} 985 Q${cx - 220} 930 ${cx} 1000 Q${cx + 220} 930 ${cx + 470} 985 L${cx + 440} 905 Q${cx + 210} 850 ${cx} 930Z`, '#7c2d24');
  for (let k = 5; k >= 0; k--) path(c, `M${cx} ${918 + k * 6} Q${cx - 210} ${832 + k * 6} ${cx - 428} ${888 + k * 6} L${cx - 440} ${900 + k * 6} Q${cx - 210} ${850 + k * 6} ${cx} ${940 + k * 6} Q${cx + 210} ${850 + k * 6} ${cx + 440} ${900 + k * 6} L${cx + 428} ${888 + k * 6} Q${cx + 210} ${832 + k * 6} ${cx} ${918 + k * 6}Z`, k % 2 ? '#d9c7a2' : '#fbf3df');
  glow(c, cx, 890, 330, '#ffe9b8', 0.7);
  const F: any[] = [];
  for (let i = 0; i < N; i++) {
    const r = mulberry32(i * 7 + 1), ph = r(), y = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y * y), a = i * 2.39996 + TAU * t;
    const out = 1 - Math.max(pulse(t, 0.02, 0.09), 0) * (i % 3 === 0 ? 0.25 : 0); const S = [Math.cos(a) * q * 2.15 * out, y * 2.15 * out, Math.sin(a) * q * 2.15 * out];
    // sepertiga halaman naik dari buku, hinggap, kemudian pulang
    const u = i % 3 === 0 ? ss(0, 0.3, fr(t + ph)) * (1 - ss(0.68, 0.98, fr(t + ph))) : 1, B = [Math.sin(ph * 40 + u * 7) * 1.5 * (1 - u) * u * 3, -3.5 + u * 1.3, 0.2], p = S.map((v, j) => lerp(B[j], v, u));
    const n = [Math.cos(a) * q, y, Math.sin(a) * q], fl = (1 - u) * 6 + 0.35 * Math.sin(TAU * (t * 2 + ph)), T = R3([-Math.sin(a), 0, Math.cos(a)], 0, fl), Bt = [n[1] * T[2] - n[2] * T[1], n[2] * T[0] - n[0] * T[2], n[0] * T[1] - n[1] * T[0]], w = 0.17 * (0.3 + 0.7 * u) * (i % 3 === 0 ? ss(0, 0.06, u) : 1), h = w * 1.35;
    const C = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([e, g]) => V3(R3(p.map((v, j) => v + T[j] * e + Bt[j] * g), 0, -0.2), 9, 1250, cx, cy));
    F.push([p[2], () => { const L = clamp(0.35 + 0.5 * (-n[2]) + 0.35 * n[1]); poly(c, C, mix(n[2] > 0 ? '#8a6a48' : '#8ea0c0', '#fff6e0', L)); if (w > 0.12) for (let k = 1; k < 5; k++) { const m = (e: number, v: number) => [lerp(lerp(C[0][0], C[1][0], e), lerp(C[3][0], C[2][0], e), v), lerp(lerp(C[0][1], C[1][1], e), lerp(C[3][1], C[2][1], e), v)]; line(c, [m(0.16, k / 5), m(0.84 - (k % 2) * 0.2, k / 5)], al('#41587e', 0.45), 2); } }]);
  }
  F.sort((a, b) => b[0] - a[0]).forEach((f) => f[1]());
};
export const Z0406PageSphere: React.FC = () => <Scene bg={BG} draw={DR} />;
