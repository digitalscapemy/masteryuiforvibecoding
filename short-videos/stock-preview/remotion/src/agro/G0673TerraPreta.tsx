import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas mozek: tessera hitam tanah, serpih tembikar berpola, arang berkelip, akar jubin merayap turun. */
const r = mulberry32(23), SZ = 21, CX = Math.ceil(W / SZ) + 1, CYN = Math.ceil(H / SZ) + 1;
const J = R(CX * CYN, () => [r() - 0.5, r() - 0.5, r(), r()]);
const PT = [[260, 560, 88, 0.4], [640, 760, 100, 2], [1120, 590, 84, 3.4], [1480, 820, 108, 5], [1790, 560, 80, 1.2], [930, 950, 92, 4.1], [330, 930, 90, 2.9]];
const RTS = [[420, 1, 0], [780, -1, 0.3], [1290, 1, 0.55], [1640, -1, 0.8]].map(([x, s, p]) => ({x, s, p, f: (y: number) => x + s * 46 * Math.sin(y / 120 + p * 6) + s * 20 * Math.sin(y / 47)}));
export const G0673TerraPreta: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#d8c7a2'; c.fillRect(0, 0, W, H);
    for (let j = 0; j < CYN; j++) for (let i = 0; i < CX; i++) {
      const [a, b, q, e] = J[j * CX + i], x = i * SZ + (j % 2) * 9 - 8, y = j * SZ - 4; let h = 0, s = 0, l = 0, gl = 0; const top = 340 + 16 * Math.sin(x / 120);
      if (y < top - 76) { h = 44 + a * 8; s = 46; l = 84 + b * 8 - (y / top) * 4; }
      else if (y < top) { const g = Math.sin(x / 26 + 0.5 * Math.sin(TAU * (t * 2 - x / 700))) * 0.5 + 0.5; if ((top - y) / 76 < 0.35 + g * 0.65) { h = 96 + a * 26; s = 46; l = 34 + q * 20; } else { h = 44 + a * 8; s = 46; l = 84 + b * 8; } }
      else {
        const d = (y - top) / 740; h = 22 + a * 16; s = 18 + q * 12; l = 9 + q * 9 + d * d * 20; if (d > 0.84) { h = 28; s = 46; l = 42 + q * 14; }
        // arang
        if (e > 0.86) { h = 14; s = 92; gl = Math.max(0, Math.sin(TAU * (t * (1 + Math.floor(q * 3)) + a * 3))) ** 2; l = 12 + 48 * gl; }
        // tembikar
        for (const [px, py, pr, pa2] of PT) { const dx = x - px, dy = y - py, rr = Math.hypot(dx, dy), th = Math.atan2(dy, dx) - pa2; const edge = pr * (0.72 + 0.28 * Math.cos(2 * th)) * (1 + 0.1 * Math.sin(5 * th)); if (rr < edge) { const u = dx * Math.cos(pa2) + dy * Math.sin(pa2), v = -dx * Math.sin(pa2) + dy * Math.cos(pa2), z = Math.floor((v + 400) / 21) % 4; h = 14 + a * 6; s = 62; l = 46 + q * 9; if (z === 1) { h = 40; s = 60; l = 84; } if (z === 3 && Math.floor((u + 400) / 21) % 2) { h = 8; s = 40; l = 15; } gl = 0; } }
        // akar
        for (const k of RTS) { const reach = top + 690 * (0.5 - 0.5 * Math.cos(TAU * (t - k.p))), w = 17 * (1 - (y - top) / 820) + 4, dx = x - k.f(y); let on = y < reach && Math.abs(dx) < w; if (!on && y < reach - 40) { const br = Math.floor((y - top) / 95), yy = (y - top) % 95, sd = br % 2 ? 1 : -1; if (br > 0 && dx * sd > 0 && dx * sd < 150 && Math.abs(yy - dx * sd * 0.5 - 10) < 11) on = true; } if (on) { h = 42 + a * 10; s = 56; l = 76 + q * 12; gl = 0; } }
      }
      const sz = SZ - 3.4 + a * 1.6; c.save(); c.translate(x + a * 2.4, y + b * 2.4); c.rotate(a * 0.26); c.fillStyle = 'rgba(60,40,20,.5)'; c.fillRect(-sz / 2 + 2, -sz / 2 + 2.5, sz, sz); c.fillStyle = `hsl(${h},${s}%,${l}%)`; c.fillRect(-sz / 2, -sz / 2, sz, sz); c.fillStyle = `rgba(255,255,255,${0.1 + 0.12 * q})`; c.fillRect(-sz / 2, -sz / 2, sz, 3.4); if (gl > 0.35) { c.fillStyle = `rgba(255,190,90,${(gl - 0.35) * 0.9})`; c.fillRect(-sz / 4, -sz / 4, sz / 2, sz / 2); } c.restore();
    }
    // pokok mozek di permukaan
    for (const k of RTS) { const x = k.f(330), sw = 7 * wave(t, 1, k.p), y0 = 330 + 16 * Math.sin(x / 120); for (let n = 0; n < 9; n++) { c.fillStyle = '#7a5226'; c.save(); c.translate(x + (sw * n) / 9, y0 - 8 - n * 20); c.rotate(0.06 * ((n % 3) - 1)); c.fillRect(-9, -9, 18, 17); c.restore(); } for (const [a, L] of [[-2.7, 130], [-2.1, 150], [-1.57, 140], [-1.0, 150], [-0.45, 130]]) for (let n = 1; n < 8; n++) { const u = n / 7, X = x + sw + Math.cos(a) * L * u, Y = y0 - 190 + Math.sin(a) * L * u * 0.8 + 60 * u * u; for (const o of [-1, 0, 1]) { if (Math.abs(o) && (n < 2 || n > 6)) continue; c.fillStyle = ['#4f8f3c', '#7fb84a', '#2f6b34'][(n + o + 3) % 3]; c.save(); c.translate(X - Math.sin(a) * o * 15, Y + Math.cos(a) * o * 15); c.rotate(a + 0.3); c.fillRect(-9, -8, 17, 16); c.restore(); } } }
  }} />;
};
