import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** gajah kayu susun seni rakyat; membuka satu demi satu */
const BT = 'M-150 0C-150 96 -130 150 -96 160H96C130 150 150 96 150 0Z', TP = 'M-150 0C-150 -140 -110 -230 0 -234C110 -230 150 -140 150 0Z', KE = [['#d8323c', '#1f9aa0', '#f5bb38'], ['#1f9aa0', '#f5bb38', '#d8323c'], ['#f5bb38', '#d8323c', '#1f9aa0'], ['#e8688a', '#2f6fb0', '#fff0d4'], ['#2f6fb0', '#f5bb38', '#e8688a']];
const flo = (c: C2, x: number, y: number, s: number, k: string, k2: string) => at(c, x, y, 0, s, s, () => { for (let i = 0; i < 8; i++) at(c, 0, 0, (i * TAU) / 8, 1, 1, () => { P(c, 'M0 -8C-13 -20 -11 -40 0 -46C11 -40 13 -20 0 -8Z', k); P(c, 'M0 -14V-34', null, '#ffffff99', 2.5); }); E(c, 0, 0, 11, 11, k2); });
const half = (c: C2, i: number, top: boolean) => { const [a, b, d] = KE[i], p = top ? TP : BT; P(c, p, lg(c, -150, 0, 150, 0, `0 ${mix(a, '#1a0a1a', 0.35)},0.3 ${mix(a, '#ffffff', 0.25)},0.6 ${a},1 ${mix(a, '#1a0a1a', 0.45)}`)); c.save(); c.clip(new Path2D(p)); if (top) { E(c, 0, -106, 108, 92, '#fff0d8'); for (const s of [-1, 1]) { P(c, `M${s * 64} -160C${s * 150} -200 ${s * 168} -100 ${s * 128} -50C${s * 104} -30 ${s * 74} -60 ${s * 62} -90Z`, b, '#ffffff88', 3); P(c, `M${s * 78} -146C${s * 126} -166 ${s * 136} -104 ${s * 112} -76C${s * 98} -66 ${s * 82} -86 ${s * 76} -104Z`, d); } P(c, 'M-60 -170C-40 -204 40 -204 60 -170C76 -130 64 -80 30 -66C26 -20 30 10 8 26C-18 30 -22 0 -30 -66C-64 -80 -76 -130 -60 -170Z', '#c9d4de'); for (let j = 0; j < 4; j++) P(c, `M${-24 + j} ${-50 + j * 16}Q0 ${-42 + j * 16} ${26 - j * 2} ${-50 + j * 16}`, null, '#8fa0b0', 2.5); for (const s of [-1, 1]) { E(c, s * 32, -122, 8, 10, '#2a1a2a'); E(c, s * 32 + 3, -126, 3, 3, '#fff'); E(c, s * 46, -98, 11, 7, '#f29ab099'); } flo(c, 0, -186, 0.56, d, '#ffffff'); for (let j = 0; j < 15; j++) E(c, -140 + j * 20, -9, 5, 5, d); } else { flo(c, 0, 80, 1.15, b, d); for (const s of [-1, 1]) { flo(c, s * 94, 66, 0.7, d, b); P(c, `M${s * 46} 128Q${s * 70} 104 ${s * 104} 122Q${s * 76} 142 ${s * 46} 128Z`, '#57b070'); P(c, `M${s * 40} 30Q${s * 62} 10 ${s * 92} 24Q${s * 66} 44 ${s * 40} 30Z`, '#57b070'); } for (let j = 0; j < 15; j++) E(c, -140 + j * 20, 10, 5, 5, '#fff0d8'); } P(c, top ? 'M-104 -160C-124 -120 -130 -70 -130 -10' : 'M-130 10C-128 70 -118 120 -100 140', null, '#ffffff77', 11); c.restore(); };
export const C0875NestingElephants: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #fdeccb,0.72 #f7d79a,0.725 #c98a4e,1 #8f5a2c')); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { c.globalAlpha = 0.2; flo(c, i * 230 + (j % 2) * 115, 70 + j * 200, 1.1, '#e8a04a', '#d8703c'); c.globalAlpha = 1; } c.fillStyle = '#ffe2ae'; c.fillRect(0, 782, W, 6); const r = mulberry32(4); for (let i = 0; i < 24; i++) P(c, `M0 ${796 + r() * 284}Q900 ${796 + r() * 284} 1920 ${796 + r() * 284}`, null, '#5a321433', 2.5);
    const SC = [1.55, 1.2, 0.92, 0.68, 0.48], GY = 900, PX = [960, 420, 1440, 760, 1180], gz = [0, 8, 26, 66, 84]; const op = (i: number) => sm(0.05 + i * 0.1, 0.13 + i * 0.1, t) * (1 - sm(0.9 - i * 0.1 - 0.06, 0.94 - i * 0.1, t)), mvu = (i: number) => i === 0 ? 0 : sm(0.1 + (i - 1) * 0.1, 0.19 + (i - 1) * 0.1, t) * (1 - sm(0.94 - i * 0.1, 1.0 - i * 0.1 + 0.02, t)); const P2 = SC.map((s, i) => { const u = mvu(i), px = i ? PX[i - 1] : 960; const from = i < 2 ? 960 : PX[i - 1]; void px; return {x: lerp(from, PX[i], u), y: GY - 160 * s + gz[i] * u - Math.sin(u * Math.PI) * 300 * (i ? 1 : 0), u, s}; });
    const vis = (i: number) => i === 0 || mvu(i) > 0.001 || op(i - 1) > 0.02; [0, 1, 2, 3, 4].forEach((i) => { if (!vis(i)) return; const q = P2[i]; shadow(c, q.x + 24 * q.s, GY + gz[i] * q.u + 2, 210 * q.s, 34 * q.s, 0.45 * (1 - 0.5 * Math.sin(q.u * Math.PI)), '#3a1a08'); }); const body = (i: number) => { const q = P2[i], o = i < 4 ? op(i) : 0, hop = 10 * Math.abs(wave(t, 4, i * 0.13)) * (q.u > 0.98 || i === 0 ? 1 : 0) * (1 - o); at(c, q.x, q.y - hop, 0.03 * wave(t, 4, i * 0.13) * (1 - o), q.s, q.s, () => { half(c, i, false); if (o > 0.01) { E(c, 0, 0, 150, 26, '#5a2f14'); E(c, 0, 3, 136, 20, '#2a1208'); } }); }; const topOf = (i: number) => { const q = P2[i], o = i < 4 ? op(i) : 0, hop = 10 * Math.abs(wave(t, 4, i * 0.13)) * (q.u > 0.98 || i === 0 ? 1 : 0) * (1 - o); at(c, q.x + 120 * o * q.s, q.y - hop - 250 * o * q.s, 0.32 * o + 0.03 * wave(t, 4, i * 0.13) * (1 - o), q.s, q.s, () => half(c, i, true)); };
    [0, 1, 2, 3, 4].forEach((i) => { if (!vis(i)) return; body(i); if (i < 4 && vis(i + 1) && mvu(i + 1) < 0.5 && op(i) > 0.02) { const q = P2[i]; c.save(); c.beginPath(); c.rect(0, -400, W, q.y + 400 + 6 * q.s); c.clip(); body(i + 1); topOf(i + 1); c.restore(); } topOf(i); }); [1, 2, 3, 4].forEach((i) => { if (vis(i) && mvu(i) >= 0.5) { body(i); topOf(i); } }); grain(c, 0.06); vig(c, 0.2, '#5a2f14');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
