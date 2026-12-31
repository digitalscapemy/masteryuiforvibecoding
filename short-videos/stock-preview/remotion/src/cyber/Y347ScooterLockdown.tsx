import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Pixel art: skuter elektrik kongsi meluncur di bandar subuh, dikunci dari jauh oleh palang digital merah, kemudian bebas. */
const PX = 6, GW = 320, GH = 180;
const h2 = (a: number) => { const x = Math.sin(a * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export const Y347ScooterLockdown: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2 * PX, 0, 0, 2 * PX, 0, 0);
    const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    // kedudukan: laju, berhenti (0.42..0.66), laju. Jumlah = 2 period 640
    const v = (x: number) => (x < 0.36 ? x : x < 0.44 ? 0.36 + (x - 0.36) * 0.5 : x < 0.66 ? 0.4 : x < 0.74 ? 0.4 + ((x - 0.66) ** 2 / 0.16) : 0.44 + (x - 0.74)), tot = v(1), D = (v(t) / tot) * 1280, lock = ss(0.4, 0.46, t) * (1 - ss(0.62, 0.68, t));
    ['#2a1a5e', '#3c2278', '#5a2f8f', '#8a3f9c', '#c45a9b', '#f2838b', '#ffb37e'].forEach((k, i) => R(0, i * 16, GW, 17, k)); for (let i = 0; i < 6; i++) for (let x = (i % 2) * 2; x < GW; x += 4) { R(x, i * 16 + 14, 2, 1, ['#3c2278', '#5a2f8f', '#8a3f9c', '#c45a9b', '#f2838b', '#ffb37e'][i]); }
    for (let i = 0; i < 40; i++) if (Math.sin(TAU * (t * 2 + h2(i))) > -0.3) R(h2(i + 50) * GW, h2(i + 90) * 46, 1, 1, '#ffe9ff');
    R(232, 70, 26, 26, '#fff0b3'); R(228, 74, 34, 18, '#fff0b3'); R(236, 66, 18, 34, '#fff0b3');
    const layer = (spd: number, base: number, cols: string[], win: string, n: number, mh: number, sd: number) => { const off = (D * spd) % GW; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const w = GW / n, x = Math.round(i * w - off + k * GW), h = Math.round(18 + h2(i + sd) * mh); if (x > GW || x < -w - 2) continue; R(x, base - h, w + 1, h, cols[i % cols.length]); if (h2(i + sd + 7) > 0.6) R(x + w / 2 - 1, base - h - 6, 2, 6, cols[i % cols.length]); for (let y = 4; y < h - 3; y += 6) for (let q = 3; q < w - 3; q += 5) if (h2(i * 31 + y * 7 + q + sd) > 0.52) R(x + q, base - h + y, 2, 3, win); } };
    layer(0.125, 128, ['#7a3a92', '#6b3288'], '#ff9fb0', 16, 40, 3); layer(0.25, 132, ['#4a2378', '#54298a', '#421e6c'], '#ffd07a', 10, 58, 40); layer(0.5, 140, ['#2c1458', '#351a68'], '#8ff0c0', 8, 46, 80);
    // kaki lima + pokok
    R(0, 136, GW, 10, '#5d4a94'); R(0, 136, GW, 1, '#8f79c9'); { const o = D % 80; for (let i = 0; i < 6; i++) R(i * 80 - o + 20, 138, 1, 8, '#4a3a7c'); }
    { const o = D % 160; for (let i = -1; i < 3; i++) { const x = i * 160 - o + 60, s = Math.round(Math.sin(TAU * (t * 2 + i * 0))); R(x + 9, 108, 3, 30, '#4a2a4c'); R(x + s, 84, 22, 20, '#2f9a6a'); R(x - 4 + s, 90, 30, 12, '#2f9a6a'); R(x + 3 + s, 86, 9, 6, '#6fd68a'); R(x + 4, 104, 14, 5, '#237a58'); R(x + 90, 92, 2, 46, '#241046'); R(x + 90, 90, 12, 2, '#241046'); R(x + 98, 92, 6, 3, '#fff2b0'); c.fillStyle = 'rgba(255,240,170,0.16)'; for (let k = 0; k < 9; k++) c.fillRect(Math.round(x + 97 - k), 95 + k * 4, 8 + k * 2, 4); } }
    R(0, 146, GW, 34, '#2b1d4e'); R(0, 146, GW, 2, '#a493d9'); { const o = D % 40; for (let i = 0; i < 10; i++) R(i * 40 - o, 164, 20, 2, '#ffd86b'); } for (let i = 0; i < 40; i++) R(((h2(i) * 640 - D) % 640 + 640) % 640, 149 + h2(i + 9) * 29, 2, 1, '#3f2d6c');
    // skuter
    const X = 118, Y = 158 + (lock < 0.5 ? Math.round(Math.sin(TAU * t * 12) * 0.6) : 0), wa = (D / 9); R(X - 10, 160, 78, 3, '#190d33');
    const wheel = (x: number) => { for (let a = 0; a < 40; a++) { const q = (a / 40) * TAU; R(x + Math.cos(q) * 8, Y - 7 + Math.sin(q) * 8, 2, 2, '#120a24'); } R(x - 5, Y - 12, 12, 12, '#d5cdf2'); R(x - 6, Y - 9, 14, 6, '#d5cdf2'); for (let k = 0; k < 3; k++) for (let d = -6; d <= 6; d++) R(x + 0.5 + Math.cos(wa + (k * TAU) / 6) * d, Y - 6.5 + Math.sin(wa + (k * TAU) / 6) * d, 1, 1, '#5a4a86'); R(x - 1, Y - 8, 4, 4, '#ff6f5e'); };
    wheel(X); wheel(X + 54); R(X + 4, Y - 13, 44, 5, '#9be33b'); R(X + 4, Y - 13, 44, 1, '#dcff94'); R(X + 6, Y - 8, 38, 3, '#3f7a1c'); R(X - 8, Y - 18, 14, 3, '#9be33b'); R(X - 12, Y - 16, 4, 2, '#ff5470');
    for (let i = 0; i < 48; i++) R(X + 53 - i * 0.2, Y - 14 - i, 4, 1, i % 12 < 6 ? '#9be33b' : '#86cc2e'); R(X + 38, Y - 64, 12, 3, '#241046'); R(X + 33, Y - 64, 6, 3, '#ff6f5e'); R(X + 45, Y - 70, 7, 7, '#241046'); R(X + 46, Y - 69, 5, 5, lock > 0.5 ? '#ff3b5c' : '#7dffb0'); R(X + 49, Y - 54, 5, 4, '#fff2b0'); if (lock < 0.5) { c.fillStyle = 'rgba(255,242,176,0.2)'; for (let k = 0; k < 14; k++) c.fillRect(X + 54 + k * 5, Y - 54 - Math.floor(k / 3), 5, 4 + Math.floor(k * 1.1)); }
    for (let i = 0; i < 6; i++) { const k = (t * 12 + i / 6) % 1; if (lock < 0.4) R(X - 16 - k * 34, Y - 6 - i * 2, 8 * (1 - k) + 1, 1, '#ffd0ef'); }
    // palang digital + mangga
    if (lock > 0.01) { const hh = Math.round(76 * lock); for (let k = 0; k < 2; k++) { const x = k ? X + 74 : X - 28; for (let i = 0; i < 4; i++) { const fl = Math.sin(TAU * (t * 24 + i * 0.27 + k * 0.4)) > -0.7; if (fl) { R(x + i * 5, 162 - hh, 3, hh, i % 2 ? '#ff3b5c' : '#ff7a90'); } } R(x - 2, 160, 22, 3, '#ff3b5c'); R(x - 2, 162 - hh, 22, 2, '#ffd3da'); } const by = Math.round(62 - 10 * lock + Math.sin(TAU * t * 6)), bx = X + 18; if (lock > 0.6) { R(bx - 2, by - 14, 30, 32, '#ff3b5c'); R(bx - 4, by - 12, 34, 28, '#ff3b5c'); R(bx + 6, by - 9, 14, 2, '#fff'); R(bx + 5, by - 8, 3, 9, '#fff'); R(bx + 18, by - 8, 3, 9, '#fff'); R(bx + 3, by, 20, 13, '#fff'); R(bx + 12, by + 4, 2, 5, '#ff3b5c'); } }
  }, [t]);
  return <AbsoluteFill style={{background: '#2a1a5e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
