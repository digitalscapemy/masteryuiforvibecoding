import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** pokok zaitun purba | daun bergerak, cahaya emas melalui dahan | bukit Judea | depan | impasto titik | hijau perak, emas | kanan */
export const X0378AncientOliveGrove: React.FC = () => {
  const t = useT();
  const dots = React.useMemo(() => { const r = mulberry32(17), o: number[][] = []; const cl2 = [[560, 330, 250, 150], [360, 420, 190, 130], [780, 420, 220, 130], [470, 250, 180, 110], [690, 270, 190, 120], [250, 520, 130, 90], [930, 520, 130, 80]]; for (let i = 0; i < 2600; i++) { const c = cl2[Math.floor(r() * 7)], a = r() * TAU, q = Math.sqrt(r()); o.push([c[0] + c[2] * q * Math.cos(a), c[1] + c[3] * q * Math.sin(a), r(), r(), r()]); } return o; }, []);
  const draw = (c: CanvasRenderingContext2D) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f6c95a'); g.addColorStop(0.5, '#fbe3a0'); g.addColorStop(1, '#e9a84a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.lineCap = 'round'; const st = (x: number, y: number, a: number, l: number, w: number, col: string, o = 1) => { c.globalAlpha = o; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); };
    rnd(3, 1500, 4).forEach((q) => { const x = q[0] * W, y = q[1] * 700, dx = x - 1180, dy = y - 330, a = Math.atan2(dy, dx) + Math.PI / 2, d = Math.hypot(dx, dy); st(x, y, a, 16, 11, mix(['#fff3c4', '#ffe08a', '#f6b94a'][Math.floor(q[2] * 3)], '#f09a4a', cl(d / 1500)), 0.42 + 0.3 * Math.sin(TAU * (t - d / 320))); });
    c.globalAlpha = 1; c.fillStyle = '#fffbe6'; c.beginPath(); c.arc(1180, 330, 66, 0, TAU); c.fill();
    const hl = (y0: number, a: number, f: number, p: number, cols: string[], sd: number, n: number, h: number) => { const yy = (x: number) => y0 + a * Math.sin(x * f + p); c.globalAlpha = 1; c.fillStyle = cols[0]; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, yy(x)); c.lineTo(W, H); c.fill(); rnd(sd, n, 4).forEach((q) => { const x = q[0] * W; st(x, yy(x) + 8 + q[1] * h, Math.atan(a * f * Math.cos(x * f + p)) + (q[3] - 0.5) * 0.3, 14 + q[2] * 10, 9, cols[1 + Math.floor(q[2] * (cols.length - 1))], 0.85); }); };
    hl(660, 46, 0.0045, 1, ['#c9a05a', '#e0b86a', '#b98a5a', '#d9a87a'], 5, 520, 170); rnd(6, 40, 3).forEach((q) => { const x = q[0] * W, y = 690 + q[1] * 70 + 30 * Math.sin(x * 0.0045 + 1); for (let k = 0; k < 9; k++) st(x + ((k * 13) % 30) - 15, y - ((k * 7) % 22), k, 5, 9, ['#7f9468', '#a8b88a', '#5f7850'][k % 3]); }); hl(800, 40, 0.0036, 3.4, ['#a8844a', '#c9a05a', '#8f7a48', '#e0bf74', '#7f8a50'], 7, 760, 260);
    for (let i = 0; i < 90; i++) { const u = i / 89; st(330 + 560 * ((i * 0.618) % 1), 920 + 50 * (((i * 7) % 10) / 10), 0.05, 26, 10, '#6b5a3a', 0.4 * (1 - Math.abs(((i * 0.618) % 1) - 0.5))); void u; }
    const limb = (p: number[][], w0: number, w1: number, sd: number) => { const r = rnd(sd, 400, 4); c.globalAlpha = 1; for (let i = 0; i < 60; i++) { const u = i / 59, n = p.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k, x = lp(p[k][0], p[k + 1][0], f), y = lp(p[k][1], p[k + 1][1], f), w = lp(w0, w1, u), an = Math.atan2(p[k + 1][1] - p[k][1], p[k + 1][0] - p[k][0]); for (let j = 0; j < 6; j++) { const q = r[i * 6 + j], v = (q[0] - 0.5) * w; st(x - Math.sin(an) * v, y + Math.cos(an) * v, an + 0.5 * Math.sin(u * 7 + j), 15, 9, v * Math.sin(an) < 0 ? ['#d9a86a', '#b98a5a', '#f0c884'][j % 3] : ['#6b4f3a', '#5a3f34', '#8a6a4c'][j % 3], 0.95); } } };
    limb([[600, 940], [560, 820], [600, 700], [560, 600]], 210, 110, 41); limb([[570, 640], [470, 530], [380, 460]], 92, 30, 42); limb([[590, 660], [680, 540], [780, 440]], 96, 30, 43); limb([[570, 620], [560, 480], [590, 340]], 80, 26, 44); limb([[470, 950], [540, 880], [570, 800]], 60, 80, 45); limb([[760, 950], [670, 890], [630, 800]], 56, 80, 46);
    dots.forEach((q, i) => { const w = Math.sin(TAU * (t * 2 + q[0] * 0.0022 + q[1] * 0.001)) * 7, a = q[2] * 3.1 + 0.3 * Math.sin(TAU * (t * 2 + q[3])), li = cl(0.5 + 0.4 * Math.sin(TAU * (t * 2 + q[0] * 0.0022 + q[3] * 0.4)) + (q[0] - 560) / 1400 - (q[1] - 380) / 700); st(q[0] + w, q[1] + w * 0.3, a, 9 + q[4] * 5, 7, mix(['#4f6a48', '#6f8a5c', '#3f5a48'][i % 3], ['#e6ecc4', '#f6e08a', '#c9d8b0'][i % 3], li), 0.95); });
    rnd(12, 16, 4).forEach((q) => { const k = fr(q[0] + t); st(420 + q[1] * 500 + 260 * k, 480 + 460 * k + 30 * Math.sin(k * 9 + q[2] * 6), k * 12 + q[3] * 6, 9, 6, '#a8b88a', Math.min(1, k * 8, (1 - k) * 8)); }); c.globalAlpha = 1; };
  return <AbsoluteFill style={{background: '#f6c95a'}}><Cv draw={draw} /></AbsoluteFill>;
};
