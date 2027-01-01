import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

/** permukaan belon bercorak pualam | corak cat berpusar atas sfera | makro | dekat | cecair canvas | biru, putih, emas | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const md = (v: number) => ((v % 1) + 1) % 1;
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const S = 470, N = 400;
const buf = {c: null as HTMLCanvasElement | null, d: null as ImageData | null};
const PAL = [[10, 32, 92], [24, 78, 170], [120, 178, 232], [250, 250, 252], [214, 168, 72], [250, 250, 252], [60, 118, 200], [10, 32, 92]];
const pal = (v: number) => { const u = md(v) * 7, i = Math.floor(u), f = ez(u - i), a = PAL[i], b = PAL[i + 1]; return [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * f); };
const draw = (g: CanvasRenderingContext2D, t: number) => { if (!buf.c) { buf.c = document.createElement('canvas'); buf.c.width = buf.c.height = N * 2; buf.d = new ImageData(N * 2, N * 2); } const D = buf.d!.data, M = N * 2, ct = Math.cos(TAU * t), st = Math.sin(TAU * t);
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = (i - N + 0.5) / N, y = (j - N + 0.5) / N, r2 = x * x + y * y, o = (j * M + i) * 4; if (r2 > 1) { D[o + 3] = 0; continue; } const z = Math.sqrt(1 - r2); let u = Math.asin(x * 0.96) * 1.1 + 0.25 * ct, v = Math.asin(y * 0.96) * 1.2 + 0.25 * st; for (let k = 1; k < 5; k++) { const a = u + (0.62 / k) * Math.sin(k * 1.7 * v + 1.3 * k + 0.5 * st + k), b = v + (0.62 / k) * Math.cos(k * 1.6 * u + 0.7 * k + 0.5 * ct); u = a; v = b; } const c = pal(0.5 + 0.42 * Math.sin(u * 2.1 + v * 1.3) + 0.12 * Math.sin(v * 5)); const l = Math.max(0, -x * 0.45 - y * 0.55 + z * 0.72), sp = Math.pow(Math.max(0, -x * 0.36 - y * 0.46 + z * 0.81), 60), sh = 0.34 + 0.8 * l, rim = Math.pow(1 - z, 3) * 0.35, e = Math.min(1, (1 - Math.sqrt(r2)) * N * 0.9); for (let k = 0; k < 3; k++) D[o + k] = Math.min(255, c[k] * sh + 255 * sp * 0.85 + [120, 160, 230][k] * rim); D[o + 3] = 255 * e; }
  buf.c.getContext('2d')!.putImageData(buf.d!, 0, 0); g.imageSmoothingQuality = 'high'; const y = 500 + 12 * Math.sin(TAU * 2 * t); g.strokeStyle = '#c9973c'; g.lineWidth = 7; g.beginPath(); g.moveTo(660, y + S); g.bezierCurveTo(690 + 30 * ct, y + S + 60, 640, y + S + 100, 670, 1120); g.stroke(); g.fillStyle = '#0c2460'; g.beginPath(); g.moveTo(640, y + S - 12); g.lineTo(680, y + S - 12); g.lineTo(698, y + S + 34); g.lineTo(622, y + S + 34); g.fill(); g.drawImage(buf.c, 660 - S, y - S, S * 2, S * 2); };
const bg = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#dfe7f1'], [1, '#aebfd6']], [0, 0, W, H]); blob(g, 1560, 300, 900, '#ffffff', 0.9); blob(g, 1360, 900, 500, '#d6a848', 0.18); };

export const C0241MarbledLatex: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={bg} /><Cv d={draw} t={t} s={1} /></AbsoluteFill>;
};
