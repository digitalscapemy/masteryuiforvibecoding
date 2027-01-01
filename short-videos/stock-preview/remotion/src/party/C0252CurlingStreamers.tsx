import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** jalur kertas hadiah bergulung spring | spiral memanjang memendek | latar rata | sisi | 3D spiral canvas | pelangi metalik | tengah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const R = [[120, '#ff3d71', 0, 9], [275, '#ff9a2e', 0.18, 11], [820, '#21c7a8', 0.55, 10], [970, '#3b7bff', 0.75, 12]] as [number, string, number, number][];
const draw = (g: CanvasRenderingContext2D, t: number) => { lin(g, [[0, '#fff7f0'], [1, '#ffe6ee']], [0, 0, W, H]); for (const [y, c, p, n] of R) { const st = 0.5 + 0.5 * wave(t, 1, p), K = 620, pts = Array.from({length: K + 1}, (_, i) => { const u = i / K, ph = TAU * (u * n * (1.0 + 0 * st) + t * 2 + p), den = u + (0.045 + 0.03 * st) * Math.sin(TAU * (u * 2 - t + p)); return [-160 + den * 2240, y + 30 * Math.sin(TAU * (u * 1.0 + t + p)), Math.sin(ph), Math.cos(ph)]; }); const A = 62 + 14 * wave(t, 2, p), bw = 30; for (const fr of [false, true]) for (let i = 0; i < K; i++) { const a = pts[i], b = pts[i + 1]; if (a[3] > 0 !== fr) continue; const ya = a[1] + a[2] * A, yb = b[1] + b[2] * A, l = 0.5 + 0.5 * a[2], sh = fr ? mix(c, '#ffffff', Math.max(0, Math.pow(1 - Math.abs(a[2] + 0.35), 3)) * 0.85) : mix(c, '#2a0a3a', 0.42 + l * 0.12); g.fillStyle = fr ? mix(sh, '#2a0a3a', Math.pow(Math.abs(a[2]), 4) * 0.28) : sh; g.beginPath(); g.moveTo(a[0] - bw, ya); g.lineTo(b[0] - bw + 0.8, yb); g.lineTo(b[0] + bw + 0.8, yb); g.lineTo(a[0] + bw, ya); g.fill(); } g.globalAlpha = 1; } };

export const C0252CurlingStreamers: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
