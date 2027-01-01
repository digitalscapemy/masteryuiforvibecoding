// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Q = 15, TL = (() => { const L = []; for (let j = 0; j < 72; j++) for (let i = 0; i < 128; i++) { const x = i * Q + 7.5, y = j * Q + 7.5; L.push([x, y, Math.hypot(x - 960, y - 540), Math.atan2(y - 540, x - 960), hs(i, j), hs(j + 200, i), (hs(i + 90, j) - 0.5) * 0.3]); } return L; })(), TLJ = TL.map(([x, y, , , h]) => [pl([[x - 6.4, y - 6.2 + h * 1.4], [x + 6.2 - h, y - 6.5], [x + 6.5, y + 6.3 - h], [x - 6.3 + h, y + 6.4]])]);
const RG0 = rg(7, (k) => 158 + k * 15);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#b8a88a'; c.fillRect(0, 0, W, H); const RO = TAU * t / 5;
  const dol = (x, y) => { const d = Math.hypot(x - 960, y - 540); if (d < 190 || d > 440) return 0; let a = Math.atan2(y - 540, x - 960) - RO; a = fr(a / (TAU / 5)) * (TAU / 5) - TAU / 10; const u = -a * 320 / 168, v = (d - 318 - 9 * Math.sin(TAU * 4 * t - u * 3)) / 168; /* u: hidung + */ const w = u > -0.72 && u < 0.78 ? 0.25 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow((0.78 - u) / 1.5, 0.72))), 0.85) : 0, cy = 0.2 * u * u; const vv = v + cy; if (u >= 0.6 && u < 1.0 && Math.abs(vv - 0.05) < 0.055) return 2; if (Math.hypot(u - 0.5, vv - 0.02) < 0.045) return 4; if (w > 0 && Math.abs(vv) < w) return vv < -0.25 * w ? 3 : vv > 0.55 * w ? 5 : 1; if (u > -0.18 && u < 0.16 && vv > 0 && vv < 0.25 + 0.19 * (0.16 - u) / 0.34 && vv < 0.25 + 0.2) return vv < 0.42 - 0.9 * Math.abs(u + 0.06) + 0.05 ? 5 : 0; if (u > 0.05 && u < 0.36 && vv < 0 && vv > -0.44 + 1.0 * Math.abs(u - 0.14)) return 2; if (u < -0.62 && u > -1.02) { const q = (-0.62 - u) / 0.4; if (Math.abs(Math.abs(vv) - 0.2 * q) < 0.06 + 0.05 * (1 - q)) return 2; } return 0; };
  for (let i = 0; i < TL.length; i++) { const [x, y, d, a, h, h2, r0] = TL[i], sp = Math.pow(0.5 + 0.5 * Math.sin(TAU * ((1 + i % 2) * t + h2)), 8); let C; const ex = Math.min(x, W - x, y, H - y);
    if (ex < 30) C = h < 0.5 ? '#1f3a5c' : '#274a72'; else if (ex < 45) C = '#e8dcc0'; else if (ex < 105) { const s = (y < 105 || y > H - 105) ? x : y; const wv = ex - 75 - 17 * Math.sin(s / 90 * TAU / 1.0667 * 1); C = Math.abs(wv) < 11 ? '#c9952f' : wv > 0 ? '#3f7fa8' : '#1f4a78'; } else if (ex < 120) C = '#e8dcc0';
    else if (d < 92) { C = d < 42 ? '#fff3b8' : d < 70 ? '#ffd95a' : '#e0a52f'; C = mix(C, '#ffffff', 0.35 * (0.5 + 0.5 * Math.sin(TAU * 2 * t - d * 0.06))); } else if (d < 107) C = '#8a5a1c'; else if (d < 165) { const ry = Math.cos(a * 16 - TAU * t * 2 * 1), m = d < 107 + 29 * (1 + ry); C = m ? '#f2c452' : '#1f5f8f'; } else if (d < 180) C = '#e8dcc0';
    else if (d < 455) { const q = dol(x, y); C = ['', '#5f8fb0', '#2f5f86', '#9cc4d8', '#14283f', '#274f76'][q]; if (q === 5) C = '#e8e6da'; if (!q) { const wv = Math.sin(d * 0.075 + 1.2 * Math.sin(a * 5) - TAU * 2 * t); C = wv > 0.45 ? '#5fc0c8' : wv > -0.3 ? '#2f95ac' : '#1f7896'; } } else if (d < 470) C = '#e8dcc0'; else if (d < 485) C = '#c9952f'; else { const v = Math.sin(x * 0.012) + Math.sin(y * 0.014); C = v > 0.2 ? '#efe4ca' : '#e4d6b6'; }
    C = h > 0.5 ? mix(C, '#ffffff', (h - 0.5) * 0.3) : mix(C, '#000000', (0.5 - h) * 0.34); if (sp > 0.02) C = mix(C, '#ffffff', sp * (d < 180 ? 0.7 : 0.38)); c.fillStyle = C; c.save(); c.translate(x, y); c.rotate(r0); c.fillRect(-6.5, -6.5, 13, 13); c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(-6.5, -6.5, 13, 2.5); c.restore(); } void TLJ; void RG0;
};

/** lumba-lumba mozek mengelilingi orb: berenang membulat, jubin berkilau. */
export const Z0991MosaicDolphins: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
