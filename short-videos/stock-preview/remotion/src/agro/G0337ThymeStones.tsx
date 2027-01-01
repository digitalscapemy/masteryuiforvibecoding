import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0337ThymeStones: React.FC = () => {
  const t = useT(), u = 24, v = 21, NX = 82, NY = 54;
  const M = useMemo(() => { const r = mulberry32(44), st = [[140, 190, 190, 130], [520, 420, 220, 160], [960, 250, 200, 140], [1010, 740, 230, 165], [1440, 500, 215, 160], [1760, 180, 190, 130], [1730, 880, 220, 150], [480, 900, 220, 140], [60, 640, 150, 120], [1370, 60, 150, 90], [1330, 1010, 150, 90]]; return R(NX * NY).map((k) => { const i = k % NX, j = Math.floor(k / NX), x = i * u - 10, y = j * v - 10; let d = 9; st.forEach(([a, b, c, e]) => { const q = Math.pow(Math.pow(Math.abs((x - a) / c), 2.6) + Math.pow(Math.abs((y - b) / e), 2.6), 1 / 2.6); d = Math.min(d, q); }); return {x, y, d, k: r(), q: r(), n: ns(x / 130, y / 130)}; }); }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#26402f'; g.fillRect(0, 0, W, H);
    for (const m of M) { const stn = m.d < 1, bl = 0.5 + 0.5 * Math.sin(TAU * (t - m.x / 2400 - m.y / 2600 + m.n * 0.5)), on = m.q < 0.15 + bl * 0.62; let c: string; if (stn) c = mix(['#a9a8b0', '#b9b7bd', '#9a9aa6', '#c5c2c4'][Math.floor(m.k * 4)], m.d > 0.86 ? '#6b6c7c' : '#dcd8d4', m.d > 0.86 ? 0.6 : Math.max(0, 0.35 - m.d * 0.4)); else { const e = ss(1, 1.14, m.d); c = mix('#2c4a36', on ? ['#a06ad6', '#c08aee', '#8a50c0', '#d9a9f5'][Math.floor(m.k * 4)] : ['#4f8a54', '#67a062', '#3c7248', '#82b56c'][Math.floor(m.k * 4)], 0.25 + 0.75 * e); } const dk = mix(c, '#1a1426', 0.38), lt = mix(c, '#ffffff', 0.3), lift = !stn && on ? 1.12 : 1; g.lineCap = 'round'; for (const s of [-1, 1]) { const X0 = m.x + s * 10.5, Y0 = m.y - 8, X1 = m.x + s * 1.5, Y1 = m.y + 13; g.strokeStyle = dk; g.lineWidth = 12.5 * lift; g.beginPath(); g.moveTo(X0 + 1, Y0 + 2); g.lineTo(X1 + 1, Y1 + 2); g.stroke(); g.strokeStyle = c; g.lineWidth = 9.6 * lift; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X1, Y1); g.stroke(); g.strokeStyle = lt; g.lineWidth = 1.8; g.beginPath(); g.moveTo(X0 - 2, Y0 + 1); g.lineTo(X1 - 2, Y1 - 3); g.moveTo(X0 + 2, Y0 + 2); g.lineTo(X1 + 1.5, Y1 - 4); g.stroke(); } }
    for (let i = 0; i < 3; i++) { const q = TAU * (t + i / 3), x = 960 + Math.cos(q) * 720, y = 560 + Math.sin(q * 2) * 300, a = Math.atan2(Math.cos(q * 2) * 600, -Math.sin(q) * 720), w = Math.abs(wave(t, 30)) * 0.5 + 0.5; g.fillStyle = 'rgba(20,16,30,.35)'; g.beginPath(); g.ellipse(x + 26, y + 40, 40, 24, a, 0, TAU); g.fill(); g.save(); g.translate(x, y); g.rotate(a); for (const s of [-1, 1]) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-2, s * 30 * w, 19, 27 * w, s * 0.35, 0, TAU); g.fill(); g.strokeStyle = '#cfc6e0'; g.lineWidth = 2.4; g.stroke(); } for (let k = -3; k <= 3; k++) { g.strokeStyle = k % 2 ? '#3a2a24' : '#f5bb3c'; g.lineWidth = 12; const h = 21 * Math.sqrt(1 - (k / 4.3) ** 2); g.beginPath(); g.moveTo(k * 10, -h); g.lineTo(k * 10, h); g.stroke(); } g.fillStyle = '#3a2a24'; g.beginPath(); g.arc(40, 0, 13, 0, TAU); g.fill(); g.restore(); }
  };
  return <Cv draw={draw} />;
};
