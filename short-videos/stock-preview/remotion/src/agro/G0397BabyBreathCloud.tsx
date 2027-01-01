import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0397BabyBreathCloud: React.FC = () => {
  const t = useT();
  const F = useMemo(() => { const r = mulberry32(97), c = [[1230, 560, 290], [1500, 360, 300], [1760, 560, 280], [1480, 700, 300], [1060, 760, 200], [1800, 860, 240], [1300, 930, 250], [1720, 170, 210]]; return R(1150).map((i) => { const q = c[i % 8], a = r() * TAU, d = Math.pow(r(), 0.6) * q[2]; return [q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d * 0.8, r(), r(), r(), i % 8]; }).sort((a, b) => a[2] - b[2]); }, []);
  const sp = useMemo(() => R(4).map((v) => { const k = document.createElement('canvas'); k.width = k.height = 120; const g = k.getContext('2d', {willReadFrequently: true})!; g.translate(60, 60); for (let l = 0; l < 3; l++) for (let i = 0; i < 7 - l; i++) { g.save(); g.rotate((i / (7 - l)) * TAU + l * 0.5 + v); const q = g.createLinearGradient(0, 0, 0, -50); q.addColorStop(0, ['#cfe0ee', '#dfe9f3', '#e6e0f0', '#d6ecec'][v]); q.addColorStop(1, '#ffffff'); g.fillStyle = q; g.strokeStyle = 'rgba(150,180,206,.5)'; g.lineWidth = 1.5; g.beginPath(); const L = 52 - l * 14; g.moveTo(0, 0); g.bezierCurveTo(-L * 0.5, -L * 0.4, -L * 0.4, -L, 0, -L * 0.9); g.bezierCurveTo(L * 0.4, -L, L * 0.5, -L * 0.4, 0, 0); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#e6efc4'; g.beginPath(); g.arc(0, 0, 6, 0, TAU); g.fill(); return k; }), []);
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#b5d6ec'); b.addColorStop(0.6, '#86b4d9'); b.addColorStop(1, '#5f92c0'); g.fillStyle = b; g.fillRect(0, 0, W, H); const gl = (x: number, y: number, r: number, c: string, o: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${o})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }; gl(1480, 560, 700, '214,232,246', 0.35); for (let i = 0; i < 26; i++) { const x = (i * 331) % 1900, y = (i * 211) % 1060, r = 30 + (i * 17) % 60; g.fillStyle = `rgba(255,255,255,${0.13 + 0.1 * wave(t, 1, i * 0.17)})`; g.beginPath(); g.arc(x + wave(t, 1, i * 0.1) * 20, y + wave(t, 1, i * 0.1 + 0.25) * 20, r, 0, TAU); g.fill(); }
    const mv = (x: number, y: number) => [x + wave(t, 1, x / 1500) * 13, y + wave(t, 1, y / 1200 + 0.3) * 11]; g.lineCap = 'round'; for (let i = 0; i < 1150; i += 3) { const [x, y, z] = F[i], [X, Y] = mv(x, y); g.strokeStyle = `rgba(126,166,140,${0.25 + z * 0.35})`; g.lineWidth = 1.6 + z; g.beginPath(); g.moveTo(X, Y); const bx = 1480 + (x - 1480) * 0.5, by = y + 110 + (i % 5) * 16; g.quadraticCurveTo(X + (bx - x) * 0.1, Y + 60, lerp(x, bx, 0.4), by); g.stroke(); } F.forEach(([x, y, z, a, c], i) => { if (i % 90 === 0) gl(x, y, 200, '120,164,204', 0.3); const [X, Y] = mv(x, y), k = 0.86 + 0.14 * wave(t, 1 + Math.floor(c * 3), a), s = (0.2 + z * 0.34) * k; g.save(); g.globalAlpha = 0.6 + z * 0.4; g.translate(X, Y); g.rotate(a * 6 + wave(t, 1, c) * 0.25); g.drawImage(sp[Math.floor(c * 4)], -60 * s, -60 * s, 120 * s, 120 * s); g.restore(); const w = pulse(t * 2, a, 0.05); if (w > 0.2 && i % 7 === 0) gl(X, Y, 46 * w, '255,255,255', 0.95); });
    for (let i = 0; i < 34; i++) { const u = fr(t + i / 34), x = 1160 - (i * 83) % 900 + Math.sin(u * 7 + i) * 40, y = 1040 - u * 960, s = 0.14 + (i % 4) * 0.05; g.save(); g.globalAlpha = Math.sin(u * Math.PI) * 0.9; g.translate(x, y); g.rotate(u * 5 + i); g.drawImage(sp[i % 4], -60 * s, -60 * s, 120 * s, 120 * s); g.restore(); }
  };
  return <Cv draw={draw} />;
};
