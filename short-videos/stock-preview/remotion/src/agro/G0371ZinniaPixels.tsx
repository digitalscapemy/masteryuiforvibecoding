import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0371ZinniaPixels: React.FC = () => {
  const t = useT(), P = 10, NX = 192, NY = 108;
  const draw = (g: CanvasRenderingContext2D) => {
    const px0 = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x) * P, Math.round(y) * P, w * P, h * P); }; ['#5fc0f0', '#74ccf4', '#8cd8f7', '#a8e3f8', '#c4eef8'].forEach((c, i) => px0(0, i * 12, NX, 14, c)); const disc = (x: number, y: number, r: number, c: string) => { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j + 0.6 * r)); px0(x - w, y + j, w * 2 + 1, 1, c); } }; disc(166, 16, 9, '#fff6b0'); disc(166, 16, 7, '#ffe45c');
    for (let i = 0; i < 4; i++) { const x = Math.floor(fr(i / 4 + t) * 232) - 30, y = 9 + (i * 11) % 27; for (const [a, b, r] of [[0, 2, 4], [7, 0, 6], [15, 2, 4]]) disc(x + a, y + b, r, '#fff'); px0(x - 4, y + 4, 25, 3, '#fff'); px0(x - 3, y + 6, 23, 1, '#cfe8f5'); }
    for (let x = 0; x < NX; x++) { const h = Math.round(8 + 5 * Math.sin(x / 19) + 3 * Math.sin(x / 7 + 1)); px0(x, 62 - h, 1, h + 4, '#7fcf7a'); if ((x * 7) % 5 === 0) px0(x, 62 - h + 2, 1, 2, '#68ba6a'); } for (let i = 0; i < 20; i++) { const x = i * 10 - 2; px0(x + 1, 50, 5, 1, '#fff'); px0(x, 51, 7, 19, '#fffaf0'); px0(x + 6, 51, 1, 19, '#dccfc0'); } px0(0, 55, NX, 2, '#f5ead8'); px0(0, 64, NX, 2, '#f5ead8'); px0(0, 57, NX, 1, '#cbbca8'); px0(0, 66, NX, 1, '#cbbca8');
    px0(0, 69, NX, 39, '#5fb54c'); for (let i = 0; i < 260; i++) px0((i * 53) % NX, 70 + (i * 29) % 38, 1, 2, i % 2 ? '#4a9e42' : '#7ccb5c'); px0(0, 103, NX, 5, '#8a5a34'); for (let i = 0; i < 80; i++) px0((i * 37) % NX, 103 + (i * 7) % 5, 2, 1, i % 2 ? '#a8703f' : '#6b4226');
    const C = [['#ff4f5e', '#c92a44', '#ff9a9a'], ['#ff9a2c', '#dc6c12', '#ffc97a'], ['#ff6fb4', '#d43f8c', '#ffb0d6'], ['#ffd93c', '#e0a81c', '#fff0a0'], ['#b06af0', '#7f3fc4', '#d9b0ff'], ['#fff6ee', '#e0cfd0', '#fff']], F: number[][] = []; for (let l = 0; l < 3; l++) for (let i = 0; i < 11 - l; i++) F.push([6 + i * (18 + l * 1.6) + l * 5, 78 + l * 8 - ((i * 5 + l * 3) % 7), 4 + l, (i * 5 + l * 2) % 6, 92 + l * 6, i * 0.13 + l * 0.3]);
    for (const [x, y, r, c, b, p] of F) { const s = Math.round(wave(t, 2, p) * 1.4), X = Math.round(x) + s; for (let j = y; j < b; j++) px0(x + s * (1 - (j - y) / (b - y)), j, 1, 1, '#2f8a3c'); px0(x - 4, b - 7, 4, 2, '#3fa04a'); px0(x + 1, b - 10, 4, 2, '#3fa04a'); px0(x - 5, b - 8, 2, 1, '#2f8a3c'); px0(x + 4, b - 11, 2, 1, '#2f8a3c'); disc(X, y, r, C[c][1]); for (let k = 0; k < 8; k++) { const a = k * 0.785 + 0.39; px0(X + Math.round(Math.cos(a) * r), y + Math.round(Math.sin(a) * r), 1, 1, '#5fb54c'); } disc(X, y, r - 1, C[c][0]); for (let k = 0; k < 8; k++) { const a = k * 0.785; px0(X + Math.round(Math.cos(a) * (r - 2)), y + Math.round(Math.sin(a) * (r - 2)), 1, 1, C[c][2]); } disc(X, y, Math.max(1, r - 4), '#8a4a1c'); px0(X - 1, y - 1, 3, 2, '#ffd93c'); px0(X, y, 1, 1, '#8a4a1c'); }
    const bf = (pt: number[], n0: number, c: string[]) => { const n = pt.length, s = fr(t + n0) * n, i = Math.floor(s), f = fr(s), m = ss(0.45, 1, f), A = F[pt[i]], B = F[pt[(i + 1) % n]], x = lerp(A[0], B[0], m), y = lerp(A[1] - A[2] - 2, B[1] - B[2] - 2, m) - Math.sin(m * Math.PI) * 24, fl = m > 0 ? Math.floor(t * 120) % 2 : Math.floor(t * 20) % 4 === 0 ? 1 : 0, X = Math.round(x), Y = Math.round(y); if (fl) { px0(X - 2, Y - 5, 2, 5, c[0]); px0(X + 1, Y - 5, 2, 5, c[0]); px0(X - 1, Y - 2, 1, 2, c[1]); px0(X + 1, Y - 2, 1, 2, c[1]); } else { px0(X - 6, Y - 5, 5, 4, c[0]); px0(X + 2, Y - 5, 5, 4, c[0]); px0(X - 5, Y - 1, 4, 3, c[1]); px0(X + 2, Y - 1, 4, 3, c[1]); px0(X - 7, Y - 6, 2, 2, '#2c1c30'); px0(X + 6, Y - 6, 2, 2, '#2c1c30'); px0(X - 4, Y - 4, 1, 1, '#fff'); px0(X + 4, Y - 4, 1, 1, '#fff'); } px0(X, Y - 4, 1, 6, '#2c1c30'); px0(X - 1, Y - 6, 1, 2, '#2c1c30'); px0(X + 1, Y - 6, 1, 2, '#2c1c30'); }; bf([22, 15, 26, 18], 0, ['#ff8a1f', '#ffc24a']); bf([3, 12, 6, 24], 0.3, ['#4f6aff', '#9ab4ff']); bf([28, 20, 9], 0.6, ['#fff6ee', '#ffd0e0']);
  };
  return <Cv draw={draw} />;
};
