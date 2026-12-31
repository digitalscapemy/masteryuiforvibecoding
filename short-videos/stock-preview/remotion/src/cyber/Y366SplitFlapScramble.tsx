import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Papan kepak mekanikal berpetak warna: gelombang kepak berubah jadi amaran merah, kemudian kembali kepada corak pesawat. */
const NX = 24, NY = 11, CW = W / NX, CH = 1008 / NY, OY = 36;
const PLANE = ['........................', '............1...........', '............11..........', '.............11.........', '....11.......111........', '.....1111111111111111...', '....11.......111........', '.............11.........', '............11..........', '............1...........', '........................'];
const WARN = ['............1...........', '...........111..........', '...........111..........', '..........11.11.........', '..........11.11.........', '.........111.111........', '.........111.111........', '........1111.1111.......', '........111111111.......', '.......11111.11111......', '.......11111111111......'];
const R = (() => { const r = mulberry32(3); return Array.from({length: NX * NY}, () => [r(), r(), r()]); })();
const C = {bg: '#23262b', yl: '#ffc628', wh: '#f3efe4', rd: '#e8322c', dk: '#5a1512', gy: '#3a3e46', bl: '#3d7fd0'};
const cell = (m: number, i: number, j: number) => { const n = j * NX + i, r = R[n][2]; if (m === 0) return PLANE[j][i] === '1' ? C.yl : r > 0.95 ? C.bl : r > 0.9 ? C.gy : C.bg; if (m === 1) return WARN[j][i] === '1' ? C.wh : r > 0.86 ? C.dk : C.rd; return r > 0.7 ? C.gy : r > 0.62 ? C.yl : r > 0.55 ? C.bl : C.bg; };
const mul = (h: string, k: number) => `rgb(${[1, 3, 5].map((i) => Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).join(',')})`;

export const Y366SplitFlapScramble: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#0d0e10'; c.fillRect(0, 0, W, H);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const n = j * NX + i, d = Math.hypot(i - 3, (j - 5) * 1.4) / 23 * 0.16 + R[n][0] * 0.03;
      // urutan: 0 -> kepak rawak x6 -> 1 (0.2..0.44), 1 -> rawak -> 0 (0.62..0.88)
      const seq: string[] = [cell(0, i, j)], F = 6, t1 = 0.14 + d, t2 = 0.6 + d, st = 0.016; let a: string = seq[0], b: string = a, k = 0; const rnd = (q: number) => [C.bg, C.yl, C.gy, C.rd, C.wh, C.bl][Math.floor(((R[n][1] * 97 + q * 3.7) % 1) * 6)];
      const phase = (t0: number, from: string, to: string) => { const x = (t - t0) / st; if (x < 0) return false; const m = Math.floor(x); if (m >= F) { a = b = to; k = 0; return true; } a = m === 0 ? from : rnd(m + t0); b = m === F - 1 ? to : rnd(m + 1 + t0); k = x - m; return true; };
      if (!phase(t2, cell(1, i, j), cell(0, i, j))) phase(t1, cell(0, i, j), cell(1, i, j));
      const x = i * CW + 3, y = OY + j * CH + 3, w = CW - 6, h = CH - 6, m = y + h / 2, lit = 1 - Math.hypot(i - 9, j - 3) * 0.018;
      const half = (col: string, up: boolean, s: number) => { c.fillStyle = mul(col, s * lit); c.beginPath(); if (up) c.roundRect(x, y, w, h / 2 - 1, [7, 7, 0, 0]); else c.roundRect(x, m + 1, w, h / 2 - 1, [0, 0, 7, 7]); c.fill(); };
      c.fillStyle = '#050506'; c.beginPath(); c.roundRect(x - 2, y - 2, w + 4, h + 5, 8); c.fill();
      half(b, true, 1.06); half(a, false, 0.9);
      if (k > 0) { const f = Math.cos(k * Math.PI), hh = (h / 2 - 1) * Math.abs(f); c.fillStyle = 'rgba(0,0,0,0.32)'; c.fillRect(x, m + 1, w, (h / 2 - 1) * Math.min(1, k * 1.2)); c.fillStyle = mul(f > 0 ? a : b, (f > 0 ? 1.06 - (1 - f) * 0.5 : 0.6 + 0.3 * -f) * lit); if (f > 0) c.fillRect(x, m - 1 - hh, w, hh); else c.fillRect(x, m + 1, w, hh); c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(x, f > 0 ? m - 1 - hh : m + hh - 1, w, 2.5); }
      c.fillStyle = '#050506'; c.fillRect(x - 2, m - 1.6, w + 4, 3.2); c.fillStyle = '#8d939d'; c.fillRect(x - 1, m - 8, 5, 16); c.fillRect(x + w - 4, m - 8, 5, 16);
      c.fillStyle = 'rgba(255,255,255,0.1)'; c.fillRect(x + 6, y + 2, w - 12, 2.5);
    }
    const gl = c.createLinearGradient(0, 0, W, H); gl.addColorStop(0, 'rgba(255,255,255,0.1)'); gl.addColorStop(0.35, 'rgba(255,255,255,0.02)'); gl.addColorStop(1, 'rgba(0,0,0,0.35)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    c.fillStyle = '#17191d'; c.fillRect(0, 0, W, OY - 4); c.fillRect(0, H - OY + 4, W, OY); c.fillStyle = '#565c66'; c.fillRect(0, OY - 7, W, 3); c.fillRect(0, H - OY + 4, W, 3);
  }, [t]);
  return <AbsoluteFill style={{background: '#0d0e10'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
