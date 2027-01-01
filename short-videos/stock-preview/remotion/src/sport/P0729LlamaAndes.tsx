import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, fr, mix} from './P0601StartCorral';

const S = 10, NX = 192, NY = 108;
/** Tenunan Andes: kawanan llama berlari antara gunung zigzag; setiap petak = satu tenunan. */
const LL = ['...11......', '...11......', '...111.....', '...111.....', '....11.....', '....11.....', '....11.....', '....11....1', '....1111111', '....1111111', '....222222.', '....2222221', '....1111111'];
const LG = [['....1.1.1.1', '....1.1.1.1', '....1.1.1.1', '....3.3.3.3'], ['...1..1.1..', '...1.1...1.', '..1..1...1.', '..3.3....3.'], ['....11..11.', '....11..11.', '.....1..1..', '.....3..3..'], ['.....1.1..1', '....1...1.1', '....1...1..', '....3...3..']];
export const P0729LlamaAndes: React.FC = () => <Cv draw={(c, t) => {
  const q = Math.floor(t * 192), q2 = Math.floor(t * 96), put = new Uint8Array(NX * NY).fill(0), set = (x: number, y: number, v: number) => { const X = ((x % NX) + NX) % NX; if (y >= 0 && y < NY) put[y * NX + X] = v; };
  const P = ['#b3232f', '#fbeacb', '#f2b32c', '#3b1438', '#7a2f86', '#e2572b', '#1f8a7d', '#e85a8c', '#2f4fa0'];
  // jalur sempadan atas/bawah + zigzag bergerak
  const band = (y0: number, h: number, bg: number, f: (x: number, y: number) => number) => { for (let y = 0; y < h; y++) for (let x = 0; x < NX; x++) set(x, y0 + y, f(x, y) || bg); };
  const zig = (x: number, p: number, a: number) => Math.abs((((x % p) + p) % p) - p / 2) / (p / 2) * a;
  band(0, 2, 3, () => 0); band(2, 2, 2, () => 0); band(4, 10, 4, (x, y) => { const d = Math.abs(y - 4.5) + Math.abs(((x + q2) % 16) - 7.5); return d < 2.5 ? 2 : d < 4.6 ? 7 : d < 6.2 ? 1 : 0; }); band(14, 1, 2, () => 0); band(15, 2, 6, () => 0);
  // langit merah dengan matahari bertingkat dan gunung
  band(17, 57, 9, (x, y) => { const sx = x - 138, sy = y - 20, d = Math.max(Math.abs(sx), Math.abs(sy), (Math.abs(sx) + Math.abs(sy)) * 0.72); const ray = d > 15 && d < 19 && (Math.abs(sx) < 1.5 || Math.abs(sy) < 1.5 || Math.abs(Math.abs(sx) - Math.abs(sy)) < 1.5) && Math.floor(t * 16 + d) % 2; if (d < 8) return 2; if (d < 11) return 5; if (d < 13) return 1; if (ray) return 2; const m1 = 24 + zig(x + Math.floor(q / 4) * 1, 48, 28), m2 = 36 + zig(x + Math.floor(q / 2) * 1 + 20, 32, 16); if (y > m2) { const k = Math.floor((y - m2) / 3); return y - m2 < 2 ? 1 : k % 3 === 0 ? 6 : k % 3 === 1 ? 2 : 6; } if (y > m1) { const k = Math.floor((y - m1) / 4); return y - m1 < 3 ? 1 : k % 2 ? 4 : 8; } return (x * 7 + y * 13) % 61 === 0 && y < 24 ? 1 : 0; });
  band(74, 3, 6, (x, y) => (y === 0 ? 2 : (x + q) % 8 < 4 ? 1 : 0)); band(77, 9, 5, (x) => ((x + q) % 64 < 1 ? 2 : 0));
  // bendera dan llama
  for (let i = 0; i < 3; i++) { const x = i * 64 - (q % 64); for (let y = 58; y < 84; y++) set(x, y, 3); for (let y = 0; y < 7; y++) for (let k = 0; k < 9 - Math.abs(y - 3) * 2.2; k++) set(x + 1 + k, 58 + y, 7); }
  for (let i = 0; i < 4; i++) { const ox = 12 + i * 48, fr4 = (Math.floor(t * 64) + i) % 4, hop = fr4 % 2, oy = 51 - hop, col = [1, 2, 1, 2][i], bl = [7, 4, 6, 8][i];
    const cell: [number, number, number][] = [], put2 = (x: number, y: number, v: number) => { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) cell.push([ox + x * 2 + a, oy + y * 2 + b, v]); };
    const draw = (rows: string[], y0: number) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') put2(11 - x, y0 + y, ch === '1' ? col : ch === '2' ? ((x + y) % 2 ? bl : 5) : 3); }));
    draw(LL, 0); draw(LG[fr4], 13); put2(9, 1, 3); put2(7, -1, col); put2(8, -1, col); put2(10, 1, col); put2(10, 2, col); for (let k = 3; k < 6; k++) put2(6, k, bl);
    for (const [x, y] of cell) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) set(x + a, y + b, 3); for (const [x, y, v] of cell) set(x, y, v); }
  band(86, 2, 3, () => 0); band(88, 1, 2, () => 0); band(89, 13, 8, (x, y) => { const z = Math.abs(y - 6) , m = (((x - q2) % 24) + 24) % 24, d = Math.abs(m - 11.5); return d + z < 3 ? 5 : d + z < 6 ? 1 : d + z < 8 ? 7 : d + z < 10 ? 2 : 0; }); band(102, 1, 2, () => 0); band(103, 5, 3, (x, y) => (y === 2 && (x + q2) % 4 < 2 ? 7 : 0));
  // lukis tenunan
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const v = put[y * NX + x], b = P[v === 9 ? 0 : v] ?? P[0], al = (x + y) % 2; c.fillStyle = mix(b, al ? '#000000' : '#ffffff', al ? 0.12 : 0.07); c.fillRect(x * S, y * S, S, S); c.fillStyle = al ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.16)'; if (al) { c.fillRect(x * S, y * S + 8, S, 2); } else { c.fillRect(x * S + 1, y * S + 1, 2, S - 2); } }
  const g = c.createLinearGradient(0, 0, 1920, 1080); g.addColorStop(0, 'rgba(255,240,200,.1)'); g.addColorStop(0.5 + 0.1 * Math.sin(TAU * t), 'rgba(255,240,200,0)'); g.addColorStop(1, 'rgba(40,0,30,.2)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); void fr;
}} />;
