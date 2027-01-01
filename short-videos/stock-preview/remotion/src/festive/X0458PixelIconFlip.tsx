import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const IC = [['..rrr...', '.rrrrr..', '.wwwwwr.', '..www..w', '.wkwkw..', '.wwoww..', '..www...', '.wwwww..'], ['.y....y.', '..yyyy..', 'rrryyrrr', 'rrryyrrr', 'yyyyyyyy', 'rrryyrrr', 'rrryyrrr', 'rrryyrrr'], ['...y....', '...g....', '..ggg...', '..grg...', '.ggggg..', '.gyggg..', 'ggggrgg.', '...b....'], ['..www...', '.bbbbb..', '.bbbbb..', '.bbwbb.b', '.bwwwbbb', '.bbwbbb.', '.bbbbb..', '.wwwww..'], ['..yy....', '..yy....', '..rw....', '..rw.r..', '..wr.w..', '..rw.rw.', 'gggggggg', '.gggggg.'], ['w..w..w.', '.w.w.w..', '..www...', 'wwwwwww.', '..www...', '.w.w.w..', 'w..w..w.', '........'], ['...yy...', '..yyyy..', '.yyyyyy.', '.yywyyy.', '.yyyyyy.', 'yyyyyyyy', '...rr...', '........'], ['..rr....', '.wrrw...', 'r....r..', 'w....w..', 'r.......', 'w.......', 'r.......', 'w.......']], PC: Record<string, string> = {r: '#e2394e', w: '#ffffff', k: '#22263c', o: '#ff9a3c', y: '#ffd34d', g: '#2f9a6a', b: '#3f78d6'}, BG = [['#173f5f', '#20639b'], ['#9fe0cf', '#3caea3'], ['#f6d5c2', '#ed8a6b'], ['#f7f1e3', '#e9c46a'], ['#7a1f3d', '#c0392b']];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#0e2236'; c.fillRect(0, 0, W, H); const S = 120, N = 16, M = 9;
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const h = (i * 7 + j * 13 + ((i * j) % 5)) % 40, p = mod(t * 2 - (i + j * 0.8) / 24 - ((h % 5) * 0.012)), k = p < 0.16 ? ss(0, 0.16, p) : p < 0.6 ? 1 : p < 0.76 ? 1 - ss(0.6, 0.76, p) : 0, a = Math.cos(Math.PI * k), front = a < 0, sx = Math.max(0.02, Math.abs(a)), x = i * S + S / 2, y = j * S + S / 2, B = BG[(i + j * 2) % 5], lift = 1 - sx; c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x - 54 * sx + 5 + lift * 10, y - 54 + 7 + lift * 10, 108 * sx, 108); c.save(); c.translate(x, y); c.scale(sx, 1); c.fillStyle = front ? B[0] : B[1]; c.fillRect(-55, -55, 110, 110); c.fillStyle = `rgba(255,255,255,${0.2 * lift + 0.08})`; c.fillRect(-55, -55, 110, 7); c.fillStyle = `rgba(0,0,0,${0.14 + 0.26 * lift})`; c.fillRect(-55, 48, 110, 7);
    if (front) { const I = IC[(i * 3 + j * 5) % IC.length]; I.forEach((l, v) => [...l].forEach((ch, u) => { if (PC[ch]) { c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(-38 + u * 10 + 3, -40 + v * 10 + 4, 10.4, 10.4); } })); I.forEach((l, v) => [...l].forEach((ch, u) => { if (PC[ch]) { c.fillStyle = PC[ch]; c.fillRect(-38 + u * 10, -40 + v * 10, 10.4, 10.4); } })); } else { c.fillStyle = B[0]; const q = (i + j) % 3; if (q === 0) { c.fillRect(-10, -30, 20, 60); c.fillRect(-30, -10, 60, 20); } else if (q === 1) { [[-20, -20], [20, -20], [-20, 20], [20, 20]].forEach(([u, v]) => c.fillRect(u - 10, v - 10, 20, 20)); } else { c.beginPath(); c.moveTo(0, -30); c.lineTo(30, 0); c.lineTo(0, 30); c.lineTo(-30, 0); c.fill(); } } c.restore(); }
};
export const X0458PixelIconFlip: React.FC = () => <Cv d={draw} />;
