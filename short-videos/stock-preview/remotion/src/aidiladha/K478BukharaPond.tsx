import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, G2, H, lit, mix, mod, mulberry32, TAU, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Mozek smalti: madrasah berpishtaq dan kubah turquoise di tepi kolam bertangga; petak pantulan bergoyang, daun mulberi gugur. */
const S = 13, NX = Math.ceil(W / S), NY = Math.ceil(H / S), HZ = 47;
/** warna gambar pada petak (i,j) di atas garis air */
const pic = (i: number, j: number): string => {
  const x = i, y = j, cx = 98, bx = Math.abs(x - cx);
  // pokok mulberi kiri
  for (const [tx, ty, R] of [[20, 24, 13], [31, 29, 9], [10, 31, 9], [138, 27, 9], [145, 31, 7]]) { const d = Math.hypot((x - tx) * 0.94, y - ty) / R; if (d < 1 + 0.12 * Math.sin(x * 1.3 + y * 2.1)) return ['#5f8f3a', '#7fae48', '#4a7a34', '#97bf58'][(x * 7 + y * 5 + (d > 0.6 ? 1 : 0)) % 4]; }
  if ((Math.abs(x - 21 - (HZ - y) * 0.05) < 1.6 || Math.abs(x - 139) < 1.3) && y > 32 && y < HZ) return '#6b4630';
  // pishtaq
  if (bx < 17 && y > 11 && y < HZ) { const ax = bx, ay = y - 20; const arch = ax < 9.6 && ay > 9.4 * (1 - Math.sqrt(Math.max(0, 1 - (ax / 9.8) ** 1.6))) - 2; if (arch) { if (ax < 3.4 && y > 37 - (3.4 - ax) * 0.8) return '#4a2f22'; return ax < 6.6 && ay > 5 ? '#d9b27a' : ['#1f7f94', '#2f9fae'][(x + y) % 2]; } if (bx > 14.4) return (y % 4 < 2) ? '#1f6f9a' : '#efe2c0'; if (y < 14) return (x + y) % 3 ? '#1f6f9a' : '#f2c14e'; return Math.hypot(((x - cx + 60) % 6) - 3, (y % 6) - 3) < 1.7 ? '#f2c14e' : (x * 3 + y) % 5 ? '#2f8fae' : '#efe2c0'; }
  // kubah kiri kanan
  for (const dx of [-30, 30]) { const d = Math.abs(x - cx - dx); if (y > 23 && y <= 29 && d < 8.4) return y % 3 ? '#efe2c0' : '#1f6f9a'; const r = Math.hypot(d, (y - 23) * 0.8); if (y <= 23 && r < 9) return (Math.round(x - cx - dx) + 90) % 3 === 0 ? '#167a8c' : r > 7.6 ? '#8fdcd8' : '#2fb0b8'; if (d < 0.8 && y > 8 && y < 16) return '#f2c14e'; }
  if (bx < 46 && y > 29 && y < HZ) { const k = (bx - 17) % 7.2; if (k > 1.6 && k < 6 && y > 33 - Math.sin(((k - 1.6) / 4.4) * Math.PI) * 1.6 + 1) return k > 2.4 && k < 5.2 && y > 36 ? '#5a3826' : '#2f8fae'; return (x * 5 + y * 3) % 7 ? '#d9a868' : '#c48f52'; }
  if (y > 40 && y < HZ && (x < 52 || x > 144)) return (x + y * 2) % 5 ? '#cfa06a' : '#b9854e';
  return '';
};
export const K478BukharaPond: React.FC = () => {
  const t = useT();
  const P = useMemo(() => { const r = mulberry32(51); return Array.from({length: NX * NY}, (_, n) => { const i = n % NX, j = Math.floor(n / NX); return {c: j < HZ ? pic(i, j) : '', a: (r() - 0.5) * 0.22, k: r(), q: r()}; }); }, []);
  const leaves = useMemo(() => { const r = mulberry32(6); return Array.from({length: 16}, () => ({x: 10 + r() * 60 + (r() > 0.7 ? 70 : 0), p: r(), s: r()})); }, []);
  return (
    <AbsoluteFill style={{background: '#4a4038'}}>
      <Cv draw={(g: G2) => {
        g.fillStyle = '#57493c'; g.fillRect(0, 0, W, H);
        const sun = [58, 12];
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          const p = P[j * NX + i]; let c = p.c;
          if (j < HZ) { if (!c) { const d = Math.hypot(i - sun[0], j - sun[1]), w = 0.5 + 0.5 * wave(t, 1, -d / 46 + p.k * 0.05); c = d < 5.4 ? '#fff2b8' : mix(mix('#7fc0dc', '#f7e0b0', clamp(j / HZ + 0.1)), d < 26 ? '#ffd98a' : '#ffffff', d < 26 ? (1 - d / 26) * 0.7 * (0.6 + 0.4 * w) : 0.16 * w); } }
          else if (j < HZ + 3) c = (i + j) % 4 ? '#d9c49c' : '#c2a878';
          else {
            const dy = j - HZ - 3, wx = Math.round(1.7 * Math.sin(dy * 0.7 + TAU * t * 2) * (0.5 + dy / 26) + 0.6 * Math.sin(i * 0.3 + TAU * t)), mj = HZ - 1 - Math.round(dy * 1.18), src = mj >= 0 ? P[mj * NX + clamp(i + wx, 0, NX - 1)].c : '';
            const base = mix('#2f8f9a', '#176074', clamp(dy / 34)), gl = 0.5 + 0.5 * Math.sin(dy * 1.1 + i * 0.16 - TAU * t * 3 + p.k * 1.4);
            c = src ? mix(base, src, 0.56) : mix(base, '#bfe6de', 0.3 * (1 - dy / 40)); if (gl > 0.93) c = '#e9faf4';
          }
          const L = (p.k - 0.5) * 0.22 + 0.14 * Math.max(0, wave(t, 1, -(i + j) / 90 + p.q * 0.1)) ** 4, col = lit(c, L);
          g.save(); g.translate(i * S + S / 2, j * S + S / 2); g.rotate(p.a); g.fillStyle = col; g.fillRect(-S * 0.43, -S * 0.43, S * 0.86, S * 0.86); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(-S * 0.43, -S * 0.43, S * 0.86, 1.6); g.restore();
        }
        for (const l of leaves) { const u = mod(l.p + t), x = (l.x + 5 * wave(t, 2, l.s) + u * 6) * S, y = u < 0.72 ? (22 + (u / 0.72) * 42) * S : 64 * S + 8 * wave(t, 2, l.s), o = Math.min(1, u * 10, (1 - u) * 6); g.save(); g.globalAlpha = o; g.translate(x, y); g.rotate(u < 0.72 ? u * 9 + l.s * 6 : 6.48 + l.s * 6); g.fillStyle = l.s > 0.5 ? '#f2c14e' : '#e08a3a'; g.beginPath(); g.moveTo(0, -13); g.quadraticCurveTo(13, -2, 0, 14); g.quadraticCurveTo(-13, -2, 0, -13); g.fill(); g.restore(); }
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#1c1208" o={0.4} /></svg>
    </AbsoluteFill>
  );
};
