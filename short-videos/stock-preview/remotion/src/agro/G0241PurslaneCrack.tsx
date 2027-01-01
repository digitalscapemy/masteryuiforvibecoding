import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0241PurslaneCrack: React.FC = () => {
  const t = useT();
  const T = useMemo(() => { const r = mulberry32(28), arms = R(8).map((i) => { const a = (i / 8) * TAU + 0.2 + (r() - 0.5) * 0.3, L = 330 + r() * 150, c = (r() - 0.5) * 0.9; return R(12).map((j) => { const u = j / 11; return [690 + Math.cos(a + c * u) * L * u * 1.25, 540 + Math.sin(a + c * u) * L * u]; }); }); const leaves: number[][] = []; arms.forEach((p, n) => p.forEach(([x, y], j) => { if (j < 2) return; const q = p[j - 1], an = Math.atan2(y - q[1], x - q[0]); for (const s of [-1, 1]) leaves.push([x + Math.cos(an + s * 1.1) * 34, y + Math.sin(an + s * 1.1) * 34, an + s * 1.1, 34 - j * 0.9, n * 20 + j]); if (j === 11) leaves.push([x + Math.cos(an) * 24, y + Math.sin(an) * 24, an, 26, n]); }));
    const fl = arms.map((p, i) => [...p[7 - (i % 3)], i / 8]), out: {x: number; y: number; a: number; s: number; c: string; f: number; k: number}[] = [], u = 17;
    for (let j = 0; j < 65; j++) for (let i = 0; i < 114; i++) { let x = i * u + (r() - 0.5) * 3.5, y = j * u + (r() - 0.5) * 3.5, c = '', f = -1, a = (r() - 0.5) * 0.3; const k = r(); for (const q of fl) { const d = Math.hypot(x - q[0], y - q[1]); if (d < 44) { f = q[2]; c = d < 15 ? '#e0761c' : k > 0.5 ? '#ffd23c' : '#ffe477'; a = Math.atan2(y - q[1], x - q[0]); } } if (!c) for (const q of leaves) { const dx = x - q[0], dy = y - q[1], U = dx * Math.cos(q[2]) + dy * Math.sin(q[2]), V = -dx * Math.sin(q[2]) + dy * Math.cos(q[2]); if ((U / q[3]) ** 2 + (V / (q[3] * 0.62)) ** 2 < 1) { c = V < -4 ? ['#8fce6a', '#a8dc7c'][k > 0.5 ? 1 : 0] : ['#3f8f4f', '#55a558', '#2f7a46'][Math.floor(k * 3)]; a = q[2]; break; } } if (!c) for (const p of arms) for (let m = 1; m < 12 && !c; m++) { const A = p[m - 1], B = p[m], L = Math.hypot(B[0] - A[0], B[1] - A[1]), w = ((x - A[0]) * (B[0] - A[0]) + (y - A[1]) * (B[1] - A[1])) / L / L; if (w > -0.1 && w < 1.1 && Math.abs(((x - A[0]) * (B[1] - A[1]) - (y - A[1]) * (B[0] - A[0])) / L) < 9) { c = k > 0.5 ? '#b5433c' : '#cf6450'; a = Math.atan2(B[1] - A[1], B[0] - A[0]); } } if (!c) { const bx = Math.floor((x + (Math.floor(y / 204) % 2) * 153) / 306), by = Math.floor(y / 204), ex = (x + (by % 2) * 153) % 306, ey = y % 204; c = ex < 17 || ey < 17 ? ['#6b4a3c', '#5b3f35'][k > 0.5 ? 1 : 0] : [['#d98a5c', '#e29c6e', '#cf7d50'], ['#e8b48a', '#dfa67a', '#efc19a'], ['#c8744c', '#d27f55', '#bd6a44']][(bx * 5 + by * 3) % 3][Math.floor(k * 3)]; } out.push({x, y, a, s: u - 3.2, c, f, k}); } return out; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#cbb9a0'; g.fillRect(0, 0, W, H);
    for (const q of T) { const o = q.f >= 0 ? 0.5 + 0.5 * wave(t, 1, q.f) : 1, sh = pulse(t, fr((q.x + q.y) / 3000), 0.07) * 0.34 + (q.k - 0.5) * 0.08, c = q.f >= 0 ? mix('#7fae54', q.c, o) : q.c, s = q.s * (q.f >= 0 ? 0.72 + 0.3 * o : 1); g.save(); g.translate(q.x + 8, q.y + 8); g.rotate(q.a); g.fillStyle = mix(c, '#241612', 0.5); g.fillRect(-s / 2 + 1.5, -s / 2 + 1.8, s, s); g.fillStyle = mix(c, '#ffffff', Math.max(0, sh)); g.fillRect(-s / 2, -s / 2, s, s); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-s / 2, -s / 2, s, 2.4); g.restore(); }
  };
  return <Cv draw={draw} />;
};
