import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bordir: petak ladang berbukit disulam benang satin; warna indeks kesihatan mengalir merentasi jahitan. */
const RAMP = [[196, 62, 58], [232, 128, 62], [244, 200, 88], [150, 188, 88], [58, 140, 84], [24, 96, 84]];
const col = (v: number, l: number) => { const u = Math.min(4.999, Math.max(0, v * 5)), i = Math.floor(u), f = u - i; return `rgb(${RAMP[i].map((a, k) => Math.round(Math.min(255, (a + (RAMP[i + 1][k] - a) * f) * l))).join(',')})`; };
const yb = (x: number, k: number) => { const u = k / 6; return 430 + 700 * u ** 1.35 + (1 - u * 0.55) * (52 * Math.sin(x / 300 + k * 1.3 + 0.8) + 18 * Math.sin(x / 130 + k * 2.2)); };
const r0 = mulberry32(362);
type Pt = {x0: number; x1: number; k: number; vert: boolean; v: number; st: string; hl: string; cx: number; cy: number; ed: string};
const PATCH: Pt[] = (() => {
  const o: Pt[] = [];
  for (let k = 0; k < 6; k++) {
    let x = -60 - r0() * 80;
    while (x < W + 40) {
      const w = (110 + r0() * 150) * (0.75 + k * 0.14), x0 = x + 7, x1 = x + w - 7, sk = (k - 2.5) * 4, vert = r0() > 0.5; let st = '', hl = '';
      if (vert) { for (let a = x0; a < x1; a += 6.4) { const j = r0() * 5 - 2.5, p = [a, yb(a, k) + 8 + j], q = [a + sk, yb(a + sk, k + 1) - 8 + j]; st += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; hl += `M${(p[0] - 1.4).toFixed(1)} ${(p[1] + 5).toFixed(1)}L${(q[0] - 1.4).toFixed(1)} ${(q[1] - 5).toFixed(1)}`; } }
      else { const h = yb((x0 + x1) / 2, k + 1) - yb((x0 + x1) / 2, k); for (let v = 10; v < h - 8; v += 6.4) { const u = v / h, f = (xx: number) => yb(xx, k) + (yb(xx, k + 1) - yb(xx, k)) * u, j = r0() * 8 - 4, m = (x0 + x1) / 2; const c = 2 * f(m) - (f(x0) + f(x1)) / 2; st += `M${(x0 + j).toFixed(1)} ${f(x0).toFixed(1)}Q${m.toFixed(1)} ${c.toFixed(1)} ${(x1 + j).toFixed(1)} ${f(x1).toFixed(1)}`; hl += `M${(x0 + j + 5).toFixed(1)} ${(f(x0) - 1.4).toFixed(1)}Q${m.toFixed(1)} ${(c - 1.4).toFixed(1)} ${(x1 + j - 5).toFixed(1)} ${(f(x1) - 1.4).toFixed(1)}`; } }
      o.push({x0, x1, k, vert, v: r0(), st, hl, cx: (x0 + x1) / 2, cy: (yb(x, k) + yb(x, k + 1)) / 2, ed: `M${x} ${yb(x, k)}L${x} ${yb(x, k + 1)}`}); x += w;
    }
  }
  return o;
})();
const LINEN = Array.from({length: 240}, () => ({x: r0() * W, y: r0() * H, l: 30 + r0() * 130, h: r0() > 0.5, o: 0.06 + r0() * 0.12}));
const cloud = (seed: number) => { const r = mulberry32(seed); let a = ''; for (let i = 0; i < 74; i++) { const u = i / 73, x = -170 + u * 340, h = 26 + 42 * Math.sin(Math.PI * u) + 20 * Math.abs(Math.sin(u * 9)); a += `M${x.toFixed(1)} ${(-h + r() * 6).toFixed(1)}L${(x + 5).toFixed(1)} ${(22 + r() * 6).toFixed(1)}`; } return a; };
const CL = [cloud(1), cloud(2), cloud(3)];

export const F362NdviQuilt: React.FC = () => {
  const t = useT();
  // jarum menjahit sepanjang tepi ufuk: satu lintasan setiap loop
  const nx = -40 + ((t * 1) % 1) * (W + 1160), hop = Math.abs(Math.sin(TAU * t * 14)) * 34, ny = yb(Math.min(W + 60, Math.max(-60, nx)), 0) - 26;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <pattern id="wv" width={8} height={8} patternUnits="userSpaceOnUse"><rect width={8} height={8} fill="#efe3cf" /><rect width={4} height={4} fill="#e2d2b8" /><rect x={4} y={4} width={4} height={4} fill="#e2d2b8" /><path d="M0 0H8M0 4H8" stroke="#fbf3e4" strokeWidth={1} /></pattern>
        <radialGradient id="li" cx="0.3" cy="0.1" r="1.1"><stop offset="0" stopColor="#fffaf0" stopOpacity="0.55" /><stop offset="0.5" stopColor="#fffaf0" stopOpacity="0" /><stop offset="1" stopColor="#3b2413" stopOpacity="0.5" /></radialGradient>
        <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#c7ccd2" /><stop offset="1" stopColor="#6d757e" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wv)" />
      {LINEN.map((l, i) => <path key={i} d={l.h ? `M${l.x} ${l.y}h${l.l}` : `M${l.x} ${l.y}v${l.l}`} stroke={i % 3 ? '#b69d78' : '#fffaf0'} strokeWidth={2.4} opacity={l.o * 1.6} />)}
      {[[330, 190, 1, 0], [1010, 120, 0.72, 0.3], [1560, 230, 1.05, 0.6]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 34} ${y}) scale(${s})`}><path d={CL[i]} stroke="#8f7d68" strokeWidth={5} opacity={0.3} transform="translate(5 8)" /><path d={CL[i]} stroke="#d5e3e2" strokeWidth={5.4} strokeLinecap="round" /><path d={CL[i]} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" transform="translate(-1.4 3)" /></g>)}
      <path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${yb(i * 40, 0) - 6}`).join('L') + `L${W} ${H}L0 ${H}Z`} fill="#4b3524" />
      {PATCH.map((p, i) => {
        // dua gelombang indeks bergerak merentas ladang
        const v = 0.5 + 0.27 * wave(t, 1, -(p.cx / 1500 + p.cy / 1700)) + 0.17 * wave(t, 2, -(p.cx / 900 - p.cy / 1100) + 0.3) + (p.v - 0.5) * 0.32;
        return <g key={i}><path d={p.st} stroke={col(v, 0.74)} strokeWidth={6.6} fill="none" strokeLinecap="round" /><path d={p.hl} stroke={col(v, p.vert ? 1.16 : 1.04)} strokeWidth={2.9} fill="none" strokeLinecap="round" /></g>;
      })}
      {/* jahitan sempadan */}
      {[0, 1, 2, 3, 4, 5].map((k) => { const d = 'M' + Array.from({length: 97}, (_, i) => `${i * 20} ${yb(i * 20, k)}`).join('L'); return <g key={k}><path d={d} stroke="#3a2415" strokeWidth={7} fill="none" opacity={0.5} transform="translate(0 4)" /><path d={d} stroke="#fff1d6" strokeWidth={6.5} fill="none" strokeDasharray="22 13" strokeLinecap="round" /></g>; })}
      {PATCH.map((p, i) => <path key={i} d={p.ed} stroke="#fff1d6" strokeWidth={5} strokeDasharray="15 12" strokeLinecap="round" opacity={0.9} />)}
      {/* pokok bersulam */}
      {[[210, 1], [420, 1], [1290, 0], [1420, 0], [1740, 1]].map(([x, k], i) => <g key={i} transform={`translate(${x} ${yb(x, k) + 4}) scale(${1 + k * 0.35}) rotate(${wave(t, 1, i * 0.2) * 2})`}><path d="M0 0V-34" stroke="#5a3a22" strokeWidth={8} strokeLinecap="round" />{Array.from({length: 17}, (_, j) => { const a = -Math.PI / 2 + ((j - 8) / 8) * 2.1; return <g key={j}><path d={`M0 -46L${Math.cos(a) * 38} ${-56 + Math.sin(a) * 46}`} stroke="#174a3c" strokeWidth={8} strokeLinecap="round" /><path d={`M0 -48L${Math.cos(a) * 34} ${-58 + Math.sin(a) * 42}`} stroke={j % 2 ? '#5aa66a' : '#8cc47a'} strokeWidth={3} strokeLinecap="round" /></g>; })}</g>)}
      {/* jarum dan benang */}
      <path d={`M${nx - 152} ${ny - 72 - hop}C${nx - 260} ${ny - 170 + wave(t, 3) * 20} ${nx - 360} ${ny - 20 + wave(t, 2) * 26} ${nx - 520} ${ny - 90}S${nx - 760} ${ny + 6} ${nx - 860} ${ny + 14}`} stroke="#c43e3a" strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <g transform={`translate(${nx} ${ny - hop}) rotate(24)`}><path d="M-190 -7C-196 -7 -196 7 -190 7L-40 6L16 0L-40 -6Z" fill="#3a2415" opacity={0.3} transform="translate(8 20)" /><path d="M-190 -7C-196 -7 -196 7 -190 7L-40 6L16 0L-40 -6Z" fill="url(#nd)" /><rect x={-180} y={-2.6} width={30} height={5.2} rx={2.6} fill="#5a4636" /></g>
      <rect width={W} height={H} fill="url(#li)" />
    </svg>
  );
};
