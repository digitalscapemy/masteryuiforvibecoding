import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0352RanunculusLayers: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#fde3cf'); b.addColorStop(1, '#f7c8ab'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const strip = (P: number[][], c: string, w: number) => { g.lineJoin = 'round'; g.lineCap = 'round'; const ln = (dx: number, dy: number, col: string, lw: number) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0] + dx, p[1] + dy) : g.moveTo(p[0] + dx, p[1] + dy))); g.stroke(); }; ln(6, 9, 'rgba(120,50,30,.22)', w + 3); ln(2, 3, mix(c, '#5a1f14', 0.34), w); ln(0, 0, c, w); ln(-0.8, -1.2, mix(c, '#ffffff', 0.6), w * 0.32); };
    const fl = (cx: number, cy: number, s: number, C: string[], dir: number) => { for (let l = 11; l >= 0; l--) { const rd = (40 + l * 34) * s, n = 5 + Math.floor(l / 2), a0 = dir * (l % 2 ? 1 : -1) * wave(t, 1, l * 0.04) * (l < 4 ? 0.7 : 0.42) + l * 0.7, c = C[l % C.length]; g.fillStyle = mix(c, '#ffffff', 0.55 - l * 0.02); g.globalAlpha = 0.5; g.beginPath(); g.arc(cx, cy, rd * 1.04, 0, TAU); g.fill(); g.globalAlpha = 1; for (let i = 0; i < n; i++) { const P: number[][] = [], sp = (TAU / n) * 1.34; for (let k = 0; k <= 22; k++) { const u = k / 22, a = a0 + (i / n) * TAU + u * sp, q = rd * (1 + 0.11 * Math.sin(u * Math.PI) - 0.13 * (1 - u)); P.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } const e = P[22], ae = a0 + (i / n) * TAU + sp; for (let k = 1; k <= 22; k++) { const u = k / 22, q = 15 * s * (1 - u * 0.86), a = ae - Math.PI / 2 * 0 + Math.PI + u * 9; P.push([e[0] - Math.cos(ae) * 15 * s + Math.cos(a + Math.PI) * q, e[1] - Math.sin(ae) * 15 * s + Math.sin(a + Math.PI) * q]); } strip(P, c, (7.5 - l * 0.12) * Math.max(0.7, s)); } } const S: number[][] = []; for (let k = 0; k < 90; k++) { const u = k / 90; S.push([cx + Math.cos(u * 26 - dir * TAU * t * 2) * u * 36 * s, cy + Math.sin(u * 26 - dir * TAU * t * 2) * u * 36 * s]); } strip(S, '#8fae54', 5 * s); };
    const lf = (x: number, y: number, a: number, s: number, c: string) => { for (let k = 0; k < 6; k++) { const q = 1 - k * 0.17, P: number[][] = []; for (let i = 0; i <= 30; i++) { const u = (i / 30) * TAU, X = Math.sin(u) * 46 * q, Y = -120 + Math.cos(u) * 118 * q; const pX = X * (1 - Math.abs(Math.cos(u)) * 0.55), ca = Math.cos(a + wave(t, 1, x / 500) * 0.03), sa = Math.sin(a + wave(t, 1, x / 500) * 0.03); P.push([x + (pX * ca - Y * sa) * s, y + (pX * sa + Y * ca) * s]); } strip(P, k % 2 ? mix(c, '#ffffff', 0.25) : c, 6); } };
    lf(1020, 740, 2.0, 1.25, '#7f9f58'); lf(980, 860, 2.5, 1.05, '#95b36a'); lf(300, 870, 3.9, 1.1, '#7f9f58'); lf(230, 250, 5.3, 1.1, '#95b36a'); lf(980, 250, 0.9, 1.0, '#7f9f58');
    fl(1110, 190, 0.34, ['#f7a98f', '#fbd0b0', '#ee8a6c'], -1); fl(150, 900, 0.38, ['#fbe3bd', '#f7c98a', '#fff3dc'], 1); fl(640, 530, 1.04, ['#f58a5c', '#fbb07c', '#fdd3a5', '#ef6f4c', '#fce6cb'], 1);
    for (let i = 0; i < 9; i++) { const x = 1180 + (i * 97) % 340, y = 500 + (i * 173) % 460, P: number[][] = []; for (let k = 0; k < 44; k++) { const u = k / 44, a = u * 15 + TAU * t * (i % 2 ? 1 : -1) + i; P.push([x + Math.cos(a) * u * (17 + (i % 3) * 7), y + Math.sin(a) * u * (17 + (i % 3) * 7)]); } strip(P, ['#f58a5c', '#95b36a', '#fbb07c'][i % 3], 4.5); }
  };
  return <Cv draw={draw} />;
};
