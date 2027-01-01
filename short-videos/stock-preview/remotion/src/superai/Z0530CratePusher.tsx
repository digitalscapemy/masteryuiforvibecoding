import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT} from '../lib';

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** robot kecil menolak peti ke petak; robot bergerak berlangkah. Teknik: pixel art. */
const S = 12, TL = 7; const px = (c: any, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); };
const MP = ['################', '#......#.......#', '#......#.......#', '#..............#', '#......#.......#', '####.###...##.##', '#..............#', '#..............#', '#......#.......#', '################'];
const OX = 2, OY = 10;
// langkah: [pos robot awal], arah; kotak A, B ditolak ke sasaran; kemudian penghantar memulangkan
const MV_ = 'RRRRRRUURRRLDDDDLLLLUL'; const SIM = (() => { let r = [1, 3], b = [[4, 3], [9, 2]]; void b; const st: any[] = []; const bx = [[3, 3], [8, 6]]; r = [1, 3]; st.push({r: [...r], b: bx.map((q) => [...q]), d: 0}); const D: any = {R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1]}; for (const m of 'RRRRRRRRRRLDDDLLLLLLL'.split('')) { const [a, e] = D[m], n = [r[0] + a, r[1] + e]; if (MP[n[1]][n[0]] === '#') continue; const i = bx.findIndex((q) => q[0] === n[0] && q[1] === n[1]); if (i >= 0) { const q = [n[0] + a, n[1] + e]; if (MP[q[1]][q[0]] === '#' || bx.some((z) => z[0] === q[0] && z[1] === q[1])) continue; bx[i] = q; } r = n; st.push({r: [...r], b: bx.map((q) => [...q]), d: 'RDLU'.indexOf(m)}); } return st; })(); void MV_;
const TG = SIM[SIM.length - 1].b;
const BG = (c: any) => { px(c, 0, 0, 160, 90, '#1f2436'); for (let y = 0; y < 90; y += 6) for (let x = (y / 6) % 2 ? 3 : 0; x < 160; x += 6) px(c, x, y, 1, 1, '#2a3048'); MP.forEach((R, y) => [...R].forEach((m, x) => { const X = OX + x * TL, Y = OY + y * TL; if (m === '#') { px(c, X, Y, TL, TL, '#4a5470'); px(c, X, Y, TL, 2, '#7a88a8'); px(c, X, Y + 5, TL, 2, '#333c54'); px(c, X + 3, Y + 2, 1, 3, '#3c4660'); } else { px(c, X, Y, TL, TL, (x + y) % 2 ? '#c8ccd8' : '#bcc1d0'); px(c, X + 6, Y + 6, 1, 1, '#a4aabc'); } })); for (const [x, y] of TG) { const X = OX + x * TL, Y = OY + y * TL; px(c, X + 1, Y + 1, 5, 5, '#f4903a'); px(c, X + 2, Y + 2, 3, 3, '#ffd08a'); } px(c, 120, 14, 34, 62, '#2a3048'); px(c, 121, 15, 32, 60, '#151a28'); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  const N = SIM.length - 1, fw = clamp(fr(t) / 0.72) * N, k = Math.min(N - 1, Math.floor(fw)), e = clamp((fw - k) / 0.7), A = SIM[k], B = SIM[k + 1], ret = ss(0.84, 0.95, fr(t)), dn = fr(t) > 0.72; const wr = (q: number) => Math.floor(q * 8) / 8; const crate = (x: number, y: number, on: boolean, a: number) => { const X = OX + x * TL, Y = OY + y * TL - Math.round(Math.sin(a * Math.PI) * 5); px(c, X, OY + y * TL + 6, TL, 1, '#8a90a4'); px(c, X, Y - 1, TL, TL + 1, '#7a4a20'); px(c, X, Y - 1, TL, 2, on ? '#ffe08a' : '#e8a860'); px(c, X + 1, Y + 2, 5, 3, on ? '#f4b84a' : '#c8843c'); px(c, X + 3, Y + 1, 1, 5, '#7a4a20'); px(c, X + 1, Y + 1, 1, 1, '#fff0c8'); };
  for (let i = 0; i < 2; i++) { const a = A.b[i], b = B.b[i], s = SIM[0].b[i], x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e), g = TG[i], on = Math.abs(x - g[0]) + Math.abs(y - g[1]) < 0.05 && ret === 0; crate(lerp(x, s[0], wr(ret)), lerp(y, s[1], wr(ret)), on && (fr(t * 8) < 0.6 || !dn), ret); }
  const R0 = SIM[0].r, rx = lerp(lerp(A.r[0], B.r[0], e), R0[0], wr(ret)), ry = lerp(lerp(A.r[1], B.r[1], e), R0[1], wr(ret)), X = OX + rx * TL, Y = OY + ry * TL, bb = Math.floor(fr(t * 20) * 2), d = ret > 0 ? 2 : B.d; px(c, X + 1, Y + 6, 5, 1, '#8a90a4'); px(c, X, Y + 4, 7, 2, '#1a2a5a'); for (let i = 0; i < 4; i++) px(c, X + ((i * 2 + bb) % 7), Y + 5, 1, 1, '#5a78c8'); px(c, X + 1, Y - 2, 5, 6, '#3f7af0'); px(c, X + 1, Y - 2, 5, 1, '#8ab4ff'); px(c, X + 1 + (d === 0 ? 1 : 0), Y - 1, 4, 2, '#101828'); if (d !== 3) { px(c, X + 2 + (d === 0 ? 1 : d === 2 ? -1 : 0), Y - 1, 1, 1, '#6afff0'); px(c, X + 4 + (d === 0 ? 0 : d === 2 ? -1 : 0), Y - 1, 1, 1, '#6afff0'); } px(c, X + 3, Y - 4, 1, 2, '#8ab4ff'); px(c, X + 3, Y - 5, 1, 1, bb ? '#ff5a5a' : '#ffb0a0'); if (d === 0) px(c, X + 6, Y + 1, 1, 2, '#c8d4f0'); if (d === 2) px(c, X, Y + 1, 1, 2, '#c8d4f0');
  // panel: langkah + lampu
  const st = Math.round(fw * (1 - ret)); for (let i = 0; i < 24; i++) px(c, 124 + (i % 4) * 7, 20 + Math.floor(i / 4) * 6, 5, 4, i < st ? '#3f7af0' : '#242a40'); for (let i = 0; i < 2; i++) { const on = dn && ret < 0.3; px(c, 127 + i * 13, 60, 9, 9, on ? '#f4b84a' : '#242a40'); if (on) { px(c, 129 + i * 13, 64, 2, 2, '#151a28'); px(c, 131 + i * 13, 65, 1, 1, '#151a28'); px(c, 132 + i * 13, 62, 2, 2, '#151a28'); } } if (dn && ret === 0) for (let i = 0; i < 22; i++) { const r = mulberry32(i), u = (fr(t) - 0.72) / 0.12; px(c, OX + 56 + Math.cos(i) * 50 * u, OY + 35 + Math.sin(i * 1.7) * 30 * u - 8 * u + 20 * u * u, 1, 1, ['#ffd08a', '#6afff0', '#ff8a8a', '#ffffff'][i % 4]); void r; }
};
export const Z0530CratePusher: React.FC = () => <Scene bg={BG} draw={DR} />;
