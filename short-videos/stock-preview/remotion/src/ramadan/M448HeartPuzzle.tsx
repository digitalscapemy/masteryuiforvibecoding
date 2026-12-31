import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kepingan jigsaw dari atas: terapung berpusing lalu bercantum menjadi hati; konsep amal bersama. */
const R = mulberry32(73), NX = 7, NY = 6, S = 132, CX = 1250, CY = 540;
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (c * 6 - 15) + 10); };
const VX = Array.from({length: NX + 1}, () => Array.from({length: NY}, () => (R() > 0.5 ? 1 : -1))), HY = Array.from({length: NX}, () => Array.from({length: NY + 1}, () => (R() > 0.5 ? 1 : -1)));
/** tepi dari a ke b dengan cuping; s = arah cuping (kiri/kanan), 0 = lurus */
const edge = (x0: number, y0: number, x1: number, y1: number, s: number) => { if (!s) return `L${x1} ${y1}`; const dx = x1 - x0, dy = y1 - y0, P = (u: number, v: number) => `${(x0 + dx * u - dy * v * s).toFixed(1)} ${(y0 + dy * u + dx * v * s).toFixed(1)}`; return `C${P(0.2, 0)} ${P(0.42, -0.04)} ${P(0.4, 0.05)}C${P(0.38, 0.11)} ${P(0.3, 0.12)} ${P(0.33, 0.2)}C${P(0.37, 0.28)} ${P(0.63, 0.28)} ${P(0.67, 0.2)}C${P(0.7, 0.12)} ${P(0.62, 0.11)} ${P(0.6, 0.05)}C${P(0.58, -0.04)} ${P(0.8, 0)} ${x1} ${y1}`; };
const PC = Array.from({length: NX * NY}, (_, k) => { const i = k % NX, j = Math.floor(k / NX), h = S / 2, d = `M${-h} ${-h}` + edge(-h, -h, h, -h, j === 0 ? 0 : HY[i][j]) + edge(h, -h, h, h, i === NX - 1 ? 0 : VX[i + 1][j]) + edge(h, h, -h, h, j === NY - 1 ? 0 : -HY[i][j + 1]) + edge(-h, h, -h, -h, i === 0 ? 0 : -VX[i][j]) + 'Z', x = (i - (NX - 1) / 2) * S, y = (j - (NY - 1) / 2) * S, a = Math.atan2(y, x) + (R() - 0.5) * 0.9, r = Math.hypot(x, y); return {k, d, x, y, dx: Math.cos(a) * (150 + R() * 230) - 60, dy: Math.sin(a) * (110 + R() * 130), rot: (R() - 0.5) * 210, o: r / 560, z: R(), p: R()}; });
const HRT = 'M0 330C-150 220 -400 60 -400 -120C-400 -260 -300 -340 -190 -340C-100 -340 -34 -290 0 -220C34 -290 100 -340 190 -340C300 -340 400 -260 400 -120C400 60 150 220 0 330Z';
export const M448HeartPuzzle: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const am = (o: number) => ss((t - 0.03 - o * 0.09) / 0.3) * (1 - ss((t - 0.66 - (1 - o) * 0.05) / 0.28));
  const all = am(1), beat = all > 0.98 ? 0.018 * Math.max(0, Math.sin(TAU * ((t - 0.42) / 0.12))) : 0;
  const art = <g><rect x={-S * NX * 0.5 - 60} y={-S * NY * 0.5 - 60} width={S * NX + 120} height={S * NY + 120} fill="#fbeeda" />{Array.from({length: 11}, (_, i) => Array.from({length: 9}, (_, j) => <path key={`${i}${j}`} d={`M${(i - 5) * 92} ${(j - 4) * 92 - 17}l17 17l-17 17l-17 -17Z`} fill="#f0d5ae" />))}<path d={HRT} fill="#e4485a" /><path d="M-190 -340C-300 -340 -400 -260 -400 -120C-400 60 -150 220 0 330C-90 200 -240 60 -250 -100C-256 -220 -220 -300 -190 -340Z" fill="#c2324a" /><path d="M120 -270C210 -290 300 -240 320 -150" stroke="#ff9aa2" strokeWidth={30} strokeLinecap="round" fill="none" /><g transform="translate(0 -30)">{[118, 74].map((r, q) => <path key={r} d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16 - TAU / 4, w = i % 2 ? r * 0.72 : r; return `${i ? 'L' : 'M'}${Math.cos(a) * w} ${Math.sin(a) * w}`; }).join('') + 'Z'} fill={q ? '#e4485a' : '#ffd98a'} />)}<circle r={26} fill="#ffd98a" /></g></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.45" r="0.85"><stop offset="0" stopColor="#4fb3a6" /><stop offset="1" stopColor="#1f7a78" /></radialGradient>
          {PC.map((p) => <clipPath key={p.k} id={`p${p.k}`}><path d={p.d} /></clipPath>)}<g id="art">{art}</g>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={Array.from({length: 13}, (_, i) => Array.from({length: 8}, (_, j) => `M${i * 160 + (j % 2) * 80} ${j * 150 + 20}l24 24l-24 24l-24 -24Z`).join('')).join('')} fill="#fff" opacity={0.05} />
        <path d={HRT} transform={`translate(${CX} ${CY + 6}) scale(1.02)`} fill="none" stroke="#d6f3ec" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" opacity={0.5 * (1 - all)} />
        <g transform={`translate(${CX} ${CY}) scale(${1 + beat})`}>
          {[...PC].sort((a, b) => (1 - am(a.o)) * a.z - (1 - am(b.o)) * b.z).map((p) => {
            const m = am(p.o), u = 1 - m, lf = u * (30 + 26 * p.z), x = p.x + p.dx * u + 12 * u * wave(t, 2, p.p), y = p.y + p.dy * u + 12 * u * wave(t, 2, p.p + 0.25), r = p.rot * u;
            return (
              <g key={p.k}>
                <path d={p.d} transform={`translate(${x + 5 + lf * 0.7} ${y + 8 + lf}) rotate(${r})`} fill="#0b3f42" opacity={0.3 - 0.12 * u} />
                <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1 + 0.06 * u})`}><path d={p.d} fill="#c9a878" transform="translate(2 5)" /><g clipPath={`url(#p${p.k})`}><use href="#art" transform={`translate(${-p.x} ${-p.y})`} /><path d={p.d} fill="none" stroke="#fff" strokeWidth={7} opacity={0.38} transform="translate(2 3)" /></g><path d={p.d} fill="none" stroke="#7a3a30" strokeWidth={2.2} opacity={0.5} /></g>
              </g>
            );
          })}
        </g>
        {Array.from({length: 12}, (_, i) => { const q = Math.max(0, Math.min(1, (t - 0.44) / 0.16)), a = (i * TAU) / 12, r0 = 480 + q * 90; return q > 0 && q < 1 && <path key={i} d={`M${CX + Math.cos(a) * r0} ${CY + Math.sin(a) * r0 * 0.86}l${Math.cos(a) * 44 * (1 - q)} ${Math.sin(a) * 38 * (1 - q)}`} stroke="#ffe7ad" strokeWidth={11} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
