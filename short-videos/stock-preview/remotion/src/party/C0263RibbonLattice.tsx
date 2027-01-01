import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

/** anyaman reben grosgrain | reben bergerak atas-bawah bersilang | rata | hadapan | tekstil anyaman | hijau pain, krem, karat | corak penuh */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#1f5a46', '#f3e6cd', '#b4532a', '#2f7a5e', '#e2b46a', '#7c3320'], S = 180, WD = 148;
const draw = (g: CanvasRenderingContext2D, t: number) => { g.fillStyle = '#123428'; g.fillRect(0, 0, W, H); const sx = t * S * 2, sy = t * S * 2;
  const rib = (c: string, len: number, off: number, st: number) => { g.fillStyle = c; g.fillRect(0, -WD / 2, len, WD); for (let x = -(off % 9) - 9; x < len; x += 9) { g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x, -WD / 2, 3, WD); g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(x + 4, -WD / 2, 3, WD); } const e = st ? mix(c, '#ffffff', 0.6) : mix(c, '#000000', 0.35); g.fillStyle = e; g.fillRect(0, -WD / 2 + 12, len, 6); g.fillRect(0, WD / 2 - 18, len, 6); if (st) { g.fillStyle = e; for (let x = -(off % 45) - 45; x < len; x += 45) { g.beginPath(); g.arc(x, 0, 9, 0, TAU); g.fill(); } } };
  g.save(); g.translate(960, 540); g.rotate(-0.32); g.translate(-1260, -1080); const nx = 15, ny = 13;
  const shade = (x0: number, l: number, h: boolean) => { const q = h ? g.createLinearGradient(x0, 0, x0 + l, 0) : g.createLinearGradient(x0, 0, x0 + l, 0); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(0.16, 'rgba(0,0,0,.12)'); q.addColorStop(0.5, 'rgba(255,255,255,.17)'); q.addColorStop(0.84, 'rgba(0,0,0,.12)'); q.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = q; g.fillRect(x0, -WD / 2, l, WD); };
  const cyc = (i: number, n: number) => ((i % n) + n) % n;
  for (let pass = 0; pass < 2; pass++) { for (let j = 0; j < ny; j++) { const y = j * S + S / 2, d = j % 2 ? 1 : -1; for (let i = 0; i < nx; i++) { const over = (i + j) % 2 === 0; if (over !== (pass === 1)) continue; g.save(); g.translate(i * S, y); g.beginPath(); g.rect(-2, -WD / 2, S + 4, WD); g.clip(); rib(C[cyc(j, 3)], S + 4, d * (i * S * d - sx * 1) % 90 + 900 + (d < 0 ? 0 : 0), j % 3 === 1 ? 0 : 1); if (over) shade(-2, S + 4, true); g.restore(); } }
    for (let i = 0; i < nx; i++) { const x = i * S + S / 2; for (let j = 0; j < ny; j++) { const over = (i + j) % 2 === 1; if (over !== (pass === 1)) continue; g.save(); g.translate(x, j * S); g.rotate(Math.PI / 2); g.beginPath(); g.rect(-2, -WD / 2, S + 4, WD); g.clip(); rib(C[3 + cyc(i, 3)], S + 4, j * S + sy + 900, i % 3 === 1 ? 1 : 0); if (over) shade(-2, S + 4, false); g.restore(); } } } g.restore();
  const k = -900 + t * 3700, q = g.createLinearGradient(k - 420, 0, k + 420, 300); q.addColorStop(0, 'rgba(255,240,210,0)'); q.addColorStop(0.5, 'rgba(255,240,210,.2)'); q.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H); };

export const C0263RibbonLattice: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} s={1.5} /></AbsoluteFill>;
};
