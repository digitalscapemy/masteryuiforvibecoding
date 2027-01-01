import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };

/** kedai topi parti; topi bertukar di rak, lampu berkelip */
const Q = 10, px = (c: C2, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); };
const KO: Record<string, string> = {p: '#ff5fa2', P: '#c23278', y: '#ffd84a', Y: '#d99a1c', b: '#4ac6ff', B: '#2272c9', w: '#fff7e6', g: '#57d68d', G: '#228a5b', r: '#f0433a', R: '#a31f33', k: '#1d1338', v: '#a06bff', V: '#6336bd'};
const HATS = [['......yy......', '......yy......', '......pp......', '.....pppp.....', '.....wwpp.....', '....ppwwpp....', '....ppppww....', '...wwpppppp...', '...ppwwpppp...', '..ppppwwpppp..', '..ppppppwwpp..', '.yyyyyyyyyyyy.'], ['..............', '..kkkkkkkkkk..', '..kVVVVVVVVk..', '..kVvVVVVVVk..', '..kVvVVVVVVk..', '..kVvVVVVVVk..', '..kVvVVVVVVk..', '..kyyyyyyyyk..', '..kyyyyyyyyk..', '..kVvVVVVVVk..', 'kkkkkkkkkkkkkk', 'kVVVVVVVVVVVVk'], ['..............', '..............', 'y.....yy.....y', 'yy...yyyy...yy', 'yyy..yyyy..yyy', 'yYyyyyyyyyyyYy', 'yyyyyyyyyyyyyy', 'yyrryybbyyrryy', 'yyrryybbyyrryy', 'yyyyyyyyyyyyyy', 'YYYYYYYYYYYYYY', '..............'], ['..............', '....ggg..ggg..', '...ggggggggg..', '..gGggwggGggg.', '..gggGggggGgg.', '.gggggggggggg.', '.gGgggwggggGg.', '..gggggggggg..', '.rrrrrrrrrrrr.', 'rrRrrRrrRrrRrr', '.rrrrrrrrrrrr.', '..............'], ['..............', 'rr..........bb', 'rrrr..yy..bbbb', 'wwrrr.yyy.bbbw', 'ww.rrryyyybb.w', '...rrrryyybbb.', '...rrrryyybbb.', '..rrrrryyybbbb', '..rrrrryyybbbb', '..yyyyyyyyyyyy', '..YYYYYYYYYYYY', '..............'], ['..............', '.....bbbb.....', '....bwbbbb....', '...bwbbbbbb...', '...bbbbbbbb...', '..bbbbbbbbbb..', '..bbbbbbbbbb..', '..BBBBBBBBBB..', 'wwwwwwwwwwwwww', '.wwwwwwwwwwww.', '..............', '..............']];
const BG = bake((c) => { for (let y = 0; y < 108; y++) for (let x = 0; x < 192; x += 2) px(c, x, y, 2, 1, mix('#1d1650', '#3c2a80', Math.round((y / 108) * 8 + ((x / 2 + y) % 2) * 0.5) / 8)); const r = mulberry32(4); for (let i = 0; i < 60; i++) px(c, r() * 192, r() * 40, 1, 1, i % 3 ? '#8f7be0' : '#fff7e6'); px(c, 16, 44, 160, 64, '#5a2a5e'); px(c, 18, 46, 156, 60, '#7a3a70'); for (let j = 0; j < 15; j++) for (let i = 0; i < 20; i++) if ((i + j) % 2) px(c, 18 + i * 8, 46 + j * 4, 8, 4, '#713468'); [68, 92].forEach((y) => { px(c, 18, y, 156, 3, '#e6a15a'); px(c, 18, y + 3, 156, 1, '#a8612f'); px(c, 18, y + 4, 156, 2, '#4d2352'); }); px(c, 0, 104, 192, 4, '#2a1a4a'); px(c, 12, 42, 4, 66, '#c9743e'); px(c, 176, 42, 4, 66, '#c9743e'); px(c, 12, 42, 1, 66, '#f0a866'); px(c, 176, 42, 1, 66, '#f0a866'); for (let i = 0; i < 22; i++) { const k = i % 2 ? '#fff7e6' : '#ff5fa2'; px(c, 8 + i * 8, 34, 8, 8, k); px(c, 9 + i * 8, 42, 6, 2, k); px(c, 8 + i * 8, 41, 8, 1, '#00000022'); } });
export const C0822PixelHatShop: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BG(c); const f = Math.floor(t * 120 + 1e-6), sp = (m: string[], x: number, y: number) => m.forEach((r, j) => [...r].forEach((q, i) => { if (q !== '.') px(c, x + i, y + j, 1, 1, KO[q]); }));
    for (let s = 0; s < 2; s++) for (let i = 0; i < 7; i++) { const id = s * 7 + i, sl = mod(f - id * 7, 60), swap = sl < 8, n = (Math.floor((f - id * 7 + 840) / 60) + id) % 2, a = (id * 2 + (sl < 4 ? 1 - n : n) * 3) % 6, hop = swap ? [0, 2, 5, 7, 7, 5, 2, 0][sl] : mod(f + id * 3, 20) < 3 ? 1 : 0; const X = 25 + i * 21, Y = (s ? 80 : 56) - hop; px(c, X + 1, s ? 91 : 67, 12, 1, '#00000055'); sp(HATS[a], X, Y); if (swap) [[-2, 2], [15, 4], [6, -4]].forEach(([dx, dy], q) => { if ((sl + q) % 3) { px(c, X + dx, Y + dy, 1, 3, '#fff7e6'); px(c, X + dx - 1, Y + dy + 1, 3, 1, '#fff7e6'); } }); }
    for (let i = 0; i < 24; i++) { const x = 4 + i * 8, y = 24 + Math.round(3 * Math.sin((i % 6) / 6 * Math.PI)), on = Math.floor(f / 5 + i) % 3; px(c, x - 4, y - 2, 8, 1, '#0f0a2c'); const k = ['#ffd84a', '#4ac6ff', '#ff5fa2'][i % 3]; px(c, x, y, 2, 3, on ? k : mix(k, '#1d1650', 0.65)); if (on === 1) { c.globalAlpha = 0.25; px(c, x - 2, y - 2, 6, 7, k); c.globalAlpha = 1; } }
    // kucing penjaga kedai
    const cx = 160, cy = 92, bl = mod(f, 30) < 2; px(c, cx, cy, 12, 9, '#f08a3c'); px(c, cx, cy - 2, 3, 2, '#f08a3c'); px(c, cx + 9, cy - 2, 3, 2, '#f08a3c'); px(c, cx + 2, cy + 3, 2, bl ? 1 : 2, KO.k); px(c, cx + 8, cy + 3, 2, bl ? 1 : 2, KO.k); px(c, cx + 5, cy + 5, 2, 1, KO.P); px(c, cx + 4, cy - 6, 4, 6, KO.b); px(c, cx + 5, cy - 8, 2, 2, KO.y); px(c, cx + 12, cy + (mod(f, 20) < 10 ? 1 : 3), 2, 6, '#c9602a'); px(c, 152, 100, 26, 4, '#e6a15a');
    c.fillStyle = '#00000014'; for (let y = 0; y < 108; y++) c.fillRect(0, y * Q + 8, W, 2);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
