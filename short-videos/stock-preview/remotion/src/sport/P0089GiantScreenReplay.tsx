import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Skrin LED gergasi (piksel bulat kanvas, perspektif) memainkan semula putt masuk; lampu sorak berdenyut selepas masuk. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const NX = 104, NY = 58;

export const P0089GiantScreenReplay: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.25), fl = pulse(u, 0.8, 0.09);
  return (
    <AbsoluteFill style={{background: '#14204a'}}>
      <Cv d={(c) => {
        const sk = c.createLinearGradient(0, 0, 0, 800); sk.addColorStop(0, '#101a44'); sk.addColorStop(0.6, '#4a3f7c'); sk.addColorStop(1, '#e58f7a'); c.fillStyle = sk; c.fillRect(0, 0, W, H); const r = mulberry32(2); for (let i = 0; i < 80; i++) { c.globalAlpha = 0.4 + 0.4 * Math.sin(TAU * ((1 + (i % 2)) * t + r())); c.fillStyle = '#fff'; c.fillRect(r() * W, r() * 420, 2, 2); } c.globalAlpha = 1;
        c.fillStyle = '#241f4a'; c.beginPath(); c.moveTo(0, 800); for (let x = 0; x <= W; x += 30) c.lineTo(x, 740 - 26 * Math.sin(x / 170) - 16 * Math.sin(x / 61)); c.lineTo(W, 800); c.fill(); const gg = c.createLinearGradient(0, 780, 0, H); gg.addColorStop(0, '#2f7a5c'); gg.addColorStop(1, '#0f3a38'); c.fillStyle = gg; c.fillRect(0, 780, W, 300);
        const u = fr(t + 0.25), C = cam(-3.2, 2.6, -12.5, 0.28, -0.12, 1300, W / 2, 620), X = (i: number) => -2.6 + (i / NX) * 10.4, Y = (j: number) => 7.9 - (j / NY) * 5.8, q4 = (x0: number, y0: number, x1: number, y1: number, z: number, f: string) => { c.fillStyle = f; c.beginPath(); [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(([x, y], i) => { const v = C(x, y, z); if (i) c.lineTo(v[0], v[1]); else c.moveTo(v[0], v[1]); }); c.fill(); };
        q4(-1.6, 2, -1.1, -0.2, 0.5, '#1a1838'); q4(6.3, 2, 6.8, -0.2, 0.5, '#1a1838'); q4(-2.95, 8.25, 8.15, 1.75, 0.35, '#2c2a58'); q4(-2.8, 8.1, 8, 1.9, 0.02, '#07091a');
        const k = ss(0.05, 0.6, u), bx = lp(6, 63, k), by = 38 - 2 * k, fall = ss(0.58, 0.7, u), fl = pulse(u, 0.8, 0.09);
        const px = (i: number, j: number): [number, number, number] => { const rg = Math.hypot((i - bx), (j - by - fall * 9)); if (rg < 6.4 && j < 41.5 + (Math.abs(i - 64) > 8 ? 99 : 0) + 0 && fall < 0.95) { const l = 1 - Math.hypot(i - bx + 2, j - by + 2) / 11, d = Math.sin(i * 1.7 + u * 60) * Math.sin(j * 1.7) > 0.5 ? -36 : 0; return [235 * l + 50 + d, 238 * l + 50 + d, 240 * l + 60 + d]; } const e = Math.hypot((i - 64) / 9.5, (j - 42) / 3.4); if (e < 1) return e > 0.84 ? [235, 245, 238] : [6, 24, 16]; if (Math.abs(i - 72) < 0.9 && j < 41 && j > 4) return [255, 255, 255]; if (i > 72 && i < 90 && j > 4 + Math.sin(TAU * (2 * t - i / 14)) * 1.3 && j < 15 + Math.sin(TAU * (2 * t - i / 14)) * 1.3) return [255, 84, 72]; if (j > 32) { const s = Math.floor((i + j * 0.6) / 9) % 2; return s ? [64, 190, 92] : [48, 166, 80]; } return [70 + j * 2.4, 150 + j * 2, 226]; };
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { let [R, G, B] = px(i, j); if (fl > 0.03) { const a = Math.atan2(j - 30, i - 64), w = Math.sin(a * 10 + TAU * 3 * t) > 0 ? fl * 0.65 : 0; R = lp(R, 255, w); G = lp(G, 220, w); B = lp(B, 90, w); } if (j > NY - 4) { const on = i / NX < u; R = on ? 255 : 50; G = on ? 210 : 60; B = on ? 70 : 90; } const v = C(X(i + 0.5), Y(j + 0.5), 0), m = (1300 / v[2]) * 0.05 * 0.92; c.fillStyle = `rgb(${R | 0},${G | 0},${B | 0})`; c.beginPath(); c.arc(v[0], v[1], m, 0, TAU); c.fill(); }
        for (const [x, z] of [[-9, 4], [14.5, 6]]) { const b = C(x, 0, z), p = C(x, 9.6, z); c.strokeStyle = '#1a1838'; c.lineWidth = 13; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(p[0], p[1]); c.stroke(); for (let i = 0; i < 6; i++) { const q = [p[0] + (i % 3 - 1) * 34, p[1] + Math.floor(i / 3) * 32], g = c.createRadialGradient(q[0], q[1], 2, q[0], q[1], 76); g.addColorStop(0, `rgba(255,246,210,${0.6 + 0.4 * fl})`); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(q[0] - 76, q[1] - 76, 152, 152); c.fillStyle = '#fffbe6'; c.beginPath(); c.arc(q[0], q[1], 11, 0, TAU); c.fill(); } }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <ellipse cx={440} cy={940} rx={520} ry={96} fill="#2c7f58" /><ellipse cx={440} cy={930} rx={450} ry={74} fill="#58b878" /><ellipse cx={600} cy={920} rx={230} ry={34} fill="#a9c8ff" opacity={0.2 + 0.2 * fl} /><ellipse cx={400} cy={920} rx={21} ry={8} fill="#0c2a2a" /><rect x={396} y={600} width={8} height={320} fill="#fff" /><path d={flagD(-150, 88, t, 2, 13)} transform="translate(396 603)" fill="#ff5448" />{A(24, (i) => { const k = (u - 0.72 - (i % 5) * 0.012) / 0.26; return k > 0 && k < 1 && <rect key={i} x={-7} y={-10} width={14} height={20} transform={`translate(${400 + ((i * 83) % 700) - 300} ${960 - 800 * k + 560 * k * k}) rotate(${i * 50 + k * 700})`} fill={['#ffd23f', '#ff7a6b', '#7fe0ff', '#fff'][i % 4]} opacity={1 - k} />; })}<path d={blades(5, 210, -10, 1930, 1095, 80, t, 8, 5)} fill="#0c2f33" />
      </svg>
    </AbsoluteFill>
  );
};
