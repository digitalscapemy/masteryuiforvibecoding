import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C2, fr, Px, ring, rnd} from './k13';
const R = (c: C2, x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), w, h); };
/** sprit monyet dari belakang-sisi: kod warna */
const P: Record<string, string> = {k: '#2a1410', b: '#9a5224', d: '#6e3416', l: '#c47a3a', f: '#f6cf9a', p: '#e88a7a', w: '#fff', r: '#d8242c', y: '#f6c23c'};
const HEAD = ['.....kkkkkk.....', '...kkbbbbbbkk...', '..kbbblbblbbbk..', '.kkbbbbbbbbbbkk.', 'kffbfffbbfffbffk', 'kffffwkffwkfffFk'.replace('F', 'f'), 'kpffffkkffkkfffk'.slice(0, 16), '.kkfffffffffffk.'.slice(0, 16), '..kfppfkkfppfk..', '..kffffrrffffk..', '...kkffffffkk...', '.....kkkkkk.....'];
const BODY = ['...kkkkkkkk...', '..krrrrrrrrk..', '..kyrrrrrryk..', '.kbbfffffbbbk.', '.kbbffffffbbk.', '.kbbffffffbbk.', '.kbbbffffbbbk.', '..kbbbbbbbbk..', '..kdbbbbbbdk..', '...kkkkkkkk...'];
const spr = (c: C2, s: string[], x: number, y: number) => s.forEach((l, j) => [...l].forEach((q, i) => { if (P[q]) R(c, x + i, y + j, 1, 1, P[q]); }));
const limb = (c: C2, x0: number, y0: number, x1: number, y1: number, col = 'b') => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (const [w, f] of [[5, P.k], [3, P[col]]] as [number, string][]) for (let i = 0; i <= n; i++) R(c, x0 + (x1 - x0) * i / n - Math.floor(w / 2), y0 + (y1 - y0) * i / n - Math.floor(w / 2), w, w, f); R(c, x1 - 2, y1 - 2, 5, 4, P.k); R(c, x1 - 1, y1 - 1, 3, 2, P.f); };
const r = rnd(6), BG = ring(22).map(() => ({x: Math.floor(r(320)), w: 3 + Math.floor(r(4)), o: r(60), l: r() > 0.5 ? 1 : 0})), LF = ring(26).map(() => ({x: r(320), p: r(), k: r() > 0.5 ? 2 : 3, s: r() > 0.5 ? 1 : -1}));
const stalk = (c: C2, x: number, w: number, off: number, seg: number, col: [string, string, string, string]) => { R(c, x - 1, 0, w + 2, 180, col[3]); R(c, x, 0, w, 180, col[1]); R(c, x + 1, 0, Math.max(1, Math.floor(w / 4)), 180, col[0]); R(c, x + w - Math.ceil(w / 4), 0, Math.ceil(w / 4), 180, col[2]); for (let j = -1; j < 180 / seg + 1; j++) { const y = Math.round(j * seg + off); R(c, x - 2, y, w + 4, 3, col[3]); R(c, x - 1, y, w + 2, 1, col[0]); } };
export const X0656MonkeyClimbPixel: React.FC = () => (
  <AbsoluteFill style={{background: '#12402f'}}><Px draw={(c, t) => {
    const B = ['#0f3a2e', '#15503a', '#1f6a46', '#2f8a52', '#57a85a', '#9ccc6a', '#e0e88a']; for (let i = 0; i < 7; i++) { const y = 180 - (i + 1) * 26; void y; R(c, 0, i * 26, 320, 27, B[6 - i]); for (let x = (i % 2); x < 320; x += 2) R(c, x, i * 26 + 25, 1, 1, B[Math.max(0, 5 - i)]); }
    for (let k = 0; k < 4; k++) { const x = 40 + k * 46; for (let y = 0; y < 180; y++) if ((y + k) % 2 === 0) R(c, x - y * 0.45 + 60, y, 12, 1, 'rgba(255,255,200,.22)'); }
    for (const b of BG) stalk(c, b.x, b.w, fr(t * 2 + b.o / 60) * 30, 30, b.l ? ['#8cc46a', '#4f9a54', '#2f7a4a', '#1f6a46'] : ['#5fa85a', '#2f8a52', '#1f6a46', '#15503a']);
    const SC = 48, off = fr(t * 8) * SC; stalk(c, 214, 15, off, SC, ['#c8e87a', '#7fbf4a', '#4a8f34', '#1a4a24']); stalk(c, 282, 11, fr(t * 8 + 0.4) * SC, SC, ['#a8d46a', '#64a844', '#3a7a30', '#1a4a24']);
    for (let j = -1; j < 5; j++) { const y = j * SC * 2 + fr(t * 4) * SC * 2, s = j % 2 ? 1 : 1; for (let i = 0; i < 16; i++) { const w = Math.round(3 * Math.sin((i / 15) * Math.PI)) + 1; R(c, 231 + i * s, y - i * 0.5 - w, 1, w * 2, '#1a4a24'); R(c, 231 + i * s, y - i * 0.5 - w + 1, 1, Math.max(1, w * 2 - 2), '#8cd05a'); } for (let i = 0; i < 13; i++) { const w = Math.round(2.4 * Math.sin((i / 12) * Math.PI)) + 1; R(c, 212 - i, y + 40 - i * 0.6 - w, 1, w * 2, '#1a4a24'); R(c, 212 - i, y + 40 - i * 0.6 - w + 1, 1, Math.max(1, w * 2 - 2), '#5fb04a'); } }
    // monyet: dua fasa tangan/kaki bergilir; genggaman ikut batang turun
    const q = fr(t * 4), yb = 84 + Math.round(2 * Math.sin(q * Math.PI * 4)), g = (o: number) => { const z = fr(q + o); return z < 0.62 ? -20 + (z / 0.62) * 48 * 1.24 : 39.5 - ((z - 0.62) / 0.38) * 59.5; }, ha = g(0), hb = g(0.5);
    const tx = 190, tail = ring(26).map((i) => [tx + 4 - i * 0.9 - 6 * Math.sin(i * 0.22), yb + 28 + i * 0.3 + 5 * Math.sin(i * 0.3 + t * Math.PI * 8)]); tail.forEach(([x, y]) => R(c, x - 2, y - 2, 5, 5, P.k)); tail.forEach(([x, y]) => R(c, x - 1, y - 1, 3, 3, P.b));
    const bx = tx + 5; limb(c, bx + 11, yb + 15, 221, yb + 4 + hb * 0.5, 'd'); limb(c, bx + 9, yb + 26, 219, yb + 32 + ha * 0.35, 'd'); spr(c, BODY, bx - 1, yb + 10); for (let i = 9; i < 20; i++) { const w = i < 17 ? 12 : 12 - (i - 16) * 2; R(c, bx - 1 + (12 - w) / 2, yb + 10 + i, w + 2, 1, P.k); if (i < 19) { R(c, bx + (12 - w) / 2, yb + 10 + i, w, 1, P.b); if (i < 16) R(c, bx + 4, yb + 10 + i, 5, 1, P.f); } }
    limb(c, bx + 3, yb + 17, 218, yb + 8 + ha * 0.5); limb(c, bx + 4, yb + 27, 216, yb + 36 + hb * 0.35); spr(c, HEAD, bx - 2, yb - 1 + Math.round(Math.sin(q * 6.28))); 
    for (const l of LF) { const z = fr(t * l.k + l.p), x = l.x + Math.round(8 * Math.sin(z * 12)), y = -6 + z * 192; R(c, x, y, 3, 1, '#d8e86a'); R(c, x + l.s, y + 1, 3, 1, '#9ccc4a'); }
    for (let i = 0; i < 5; i++) { const y = fr(t * 2 + i / 5) * 200 - 10; spr(c, ['.kkkk.', 'kffppk', 'kfpprk', 'kpprrk', '.kprk.', '..kk..'], 262 - (i % 2) * 8, y); R(c, 265 - (i % 2) * 8, y - 2, 3, 2, '#57a85a'); }
  }} /></AbsoluteFill>
);
