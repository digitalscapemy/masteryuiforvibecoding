import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Awan titik halftone hitam di atas kuning; bahagian bawahnya menitis jadi titisan titik. */
const G = 26, BL = [[430, 545, 125], [590, 410, 160], [830, 330, 205], [1050, 450, 155], [1170, 560, 110]];
const DR = [[540, 0, 1, 1], [640, 0.42, 1, 0.8], [730, 0.2, 2, 1.1], [830, 0.7, 1, 1.25], [930, 0.55, 2, 0.8], [1020, 0.1, 1, 0.95]];
const sm = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const Y248HalftoneCloud: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, W, H);
    // jalur latar lembut
    g.fillStyle = '#ffdb4a'; g.beginPath(); g.moveTo(1250, 0); g.lineTo(1920, 0); g.lineTo(1920, 1080); g.lineTo(1560, 1080); g.fill();
    const field = (x: number, y: number) => {
      let f = x > 430 && x < 1170 && y > 470 ? 1 : 0; for (let i = 0; i < BL.length; i++) { const [a, b, r] = BL[i], q = r * (1 + 0.045 * Math.sin(TAU * (t + i * 0.19))), d = Math.hypot(x - a, y - b); f = Math.max(f, Math.min(1, (q + 14 - d) / 28)); }
      f = f * Math.min(1, Math.max(0, (672 - y) / 24)) * 0.8;
      for (const [dx0, p, k, s] of DR) { const u = (t * k + p) % 1; let dy, rx, ry, w = 1; if (u < 0.4) { const e = u / 0.4; dy = 606 + e * 74; rx = 46 * s; ry = (40 + 66 * e) * s; } else { const e = (u - 0.4) / 0.6; dy = 680 + 560 * e * e; rx = (46 - 5 * e) * s; ry = (106 - 50 * Math.min(1, e * 4) + 26 * e) * s; w = 1; } const A = (x - dx0) / rx, yy = y - dy, B = yy / (yy < 0 ? ry * 1.7 : ry), wd = yy < 0 ? A * (1 + 0.9 * Math.min(1, -yy / ry)) : A, d = wd * wd + B * B; if (d < 2.4) f = Math.max(f, Math.min(1, (1.25 - d) * 3) * 0.8 * w); }
      return Math.min(1, f * 1.25);
    };
    const c = Math.cos(0.26), s = Math.sin(0.26);
    for (const pass of [0, 1]) {
      const cc = pass ? Math.cos(0.26) : Math.cos(0.8), ss = pass ? s : Math.sin(0.8), off = pass ? 0 : 1;
      g.fillStyle = pass ? '#141210' : '#ff5a3c';
      for (let j = -26; j < 66; j++) for (let i = -30; i < 78; i++) {
        const gx = i * G, gy = j * G, x = gx * cc - gy * ss + 200, y = gx * ss + gy * cc; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
        const ox = off ? 26 : 0, oy = off ? 30 : 0; let v = field(x - ox, y - oy);
        if (pass) { const li = 0.3 + 0.86 * sm(170, 690, y + (x - 800) * 0.22) + 0.16 * Math.sin(TAU * (x / 620 + y / 900 - 2 * t)); v = sm(0.16, 0.72, v) * Math.min(1.08, li); } else v = sm(0.2, 0.7, v) * 0.8;
        // titik latar halus di penjuru
        if (pass && v < 0.05) { const q = sm(1450, 1960, x + (y - 540) * 0.35) * 0.32 * (1 + 0.25 * Math.sin(TAU * (t + y / 700))); if (q > 0.03) { g.beginPath(); g.arc(x, y, q * G * 0.72, 0, TAU); g.fill(); } }
        const r = v * G * 0.68; if (r > 0.9) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
      }
    }
    // riak di dasar
    for (const [x, p, k, z] of DR) { const u = (t * k + p + 0.06) % 1; if (u < 0.5) { const e = u / 0.5; g.strokeStyle = `rgba(20,18,16,${(1 - e) * 0.9})`; g.lineWidth = 9 * (1 - e) + 1; g.beginPath(); g.ellipse(x, 1040, 20 + 150 * e * z, 5 + 26 * e * z, 0, 0, TAU); g.stroke(); } }
    g.globalAlpha = 1; void c;
  }, [t]);
  return <AbsoluteFill style={{background: '#ffd21f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
