import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** acuan waffle hati lima Norway | acuan terbuka tutup, wap, waffle hati | dapur pondok | tiga suku | pixel art | coklat, ungu | atas */
export const X0250WafflePress: React.FC = () => {
  const t = useT();
  const tf = Math.floor(t * 100) / 100, px = 12, o = win(tf, 0.06, 0.16, 0.42, 0.52), bk = tf > 0.52 || tf < 0.06;
  const draw = (c: CanvasRenderingContext2D) => { const R1 = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * px, Math.round(y) * px, Math.round(w) * px, Math.round(h) * px); };
    R1(0, 0, 160, 90, '#3b2a5a'); for (let j = 0; j < 7; j++) { R1(0, j * 10, 160, 9, j % 2 ? '#4a3670' : '#453268'); for (let i = 0; i < 8; i++) R1((i * 23 + j * 11) % 160, j * 10 + 4, 9, 1, '#5b4585'); }
    R1(12, 14, 34, 30, '#241a3c'); R1(14, 16, 30, 26, '#1b2f5f'); for (let i = 0; i < 16; i++) { const y = (i * 7 + Math.floor(tf * 26 * (1 + (i % 2)))) % 26; R1(14 + ((i * 11) % 30), 16 + y, 1, 1, '#ffffff'); } R1(14, 36, 30, 6, '#dfe9ff'); R1(20, 30, 1, 6, '#2c5a4a'); [[17, 34, 7], [18, 32, 5], [19, 30, 3]].forEach(([x, y, w]) => R1(x, y, w, 2, '#2f7a5a')); R1(28, 16, 2, 26, '#7a5230'); R1(14, 28, 30, 2, '#7a5230'); R1(11, 44, 36, 2, '#9a6a3c');
    R1(112, 30, 40, 2, '#9a6a3c'); [[116, '#e8564a'], [126, '#f2b632'], [136, '#57b894'], [145, '#e8564a']].forEach(([x, f]) => { R1(+x, 22, 6, 8, String(f)); R1(+x, 21, 6, 1, '#fff3df'); R1(+x + 1, 23, 1, 5, '#ffffff'); });
    R1(0, 66, 160, 24, '#8a5230'); R1(0, 66, 160, 2, '#b9753f'); for (let i = 0; i < 9; i++) R1(i * 19 + 4, 74 + (i % 3) * 4, 11, 1, '#6b3d20');
    const cx = 80, cy = 58; R1(cx - 26, 69, 52, 2, '#4a2a16'); R1(cx - 24, 62, 48, 6, '#2a2733'); R1(cx - 26, 60, 52, 3, '#4b4759'); R1(cx - 26, 60, 52, 1, '#77728a'); R1(cx + 26, 61, 12, 2, '#1b1922'); R1(cx + 36, 60, 5, 4, '#e8564a'); R1(cx - 20, 64, 2, 2, Math.floor(tf * 20) % 2 ? '#ff5a4a' : '#7a2020');
    const ht = Math.round(o * 24);
    if (o > 0.3) { const g = ['..xx...xx..', '.xxxx.xxxx.', 'xxxxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxx.', '..xxxxxxx..', '...xxxxx...', '....xxx....', '.....x.....']; const up = Math.round(win(tf, 0.18, 0.3, 9, 10) * 14 * (tf < 0.4 ? 1 : 1 - seg(tf, 0.36, 0.42))); R1(cx - 24, 58, 48, 2, '#1b1922'); for (let k = 0; k < 3; k++) { const ox = cx - 22 + k * 16 - 1, oy = 50 - up - (k === 1 ? 2 : 0); g.forEach((r, j) => r.split('').forEach((q, i) => { if (q === 'x') R1(ox + i, oy + j, 1, 1, (i % 3 === 0 || j % 3 === 0) ? '#f5b94f' : '#c97a26'); })); } }
    const lh = Math.max(4, ht); if (o > 0.05) { R1(cx - 25, 58 - ht, 50, lh, '#3b3747'); R1(cx - 23, 60 - ht, 46, Math.max(1, lh - 4), '#55506a'); for (let i = 0; i < 11; i++) R1(cx - 22 + i * 4, 60 - ht, 1, Math.max(1, lh - 4), '#2a2733'); for (let j = 0; j < lh - 4; j += 4) R1(cx - 23, 60 - ht + j, 46, 1, '#2a2733'); R1(cx - 27, 56 - ht, 54, 3, '#77728a'); R1(cx - 4, 53 - ht, 8, 3, '#e8564a'); } else { R1(cx - 26, 53, 52, 7, '#4b4759'); R1(cx - 23, 51, 46, 2, '#4b4759'); R1(cx - 23, 51, 46, 1, '#8f8aa5'); R1(cx - 5, 48, 10, 3, '#e8564a'); R1(cx - 20, 54, 12, 1, '#8f8aa5'); if (bk) { R1(cx - 27, 59, 1, 2, '#f5b94f'); R1(cx + 26, 59, 1, 2, '#f5b94f'); } }
    for (let i = 0; i < 9; i++) { const k = (i / 9 + tf * 2) % 1, s = 1 + Math.floor(k * 5); c.globalAlpha = (1 - k) * 0.6; R1(cx - 20 + i * 5 + Math.round(2 * Math.sin(k * 9 + i)), 50 - ht * 0.8 - k * 40, s, s, '#f1e9ff'); } c.globalAlpha = 1;
    R1(112, 62, 30, 2, '#fff3df'); R1(115, 64, 24, 2, '#cdbfe0'); R1(118, 58, 18, 4, '#c97a26'); R1(118, 57, 18, 1, '#f5b94f'); R1(122, 54, 10, 3, '#d8304a'); R1(124, 53, 4, 1, '#ff8a95'); R1(24, 54, 12, 12, '#e9eef8'); R1(36, 56, 3, 7, '#e9eef8'); R1(36, 58, 2, 3, '#8a5230'); R1(26, 52, 3, 2, '#e9eef8'); R1(25, 55, 2, 9, '#ffffff'); };
  return <AbsoluteFill style={{background: '#3b2a5a'}}><Cv draw={draw} style={{imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
