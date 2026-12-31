import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kertas timbul: puzzle putih dengan satu keping merah yang hilang, terangkat, berputar dan masuk. */
const S = 180, NX = 12, NY = 7, OX = -120, OY = -90;
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const TAB = (() => { const r = mulberry32(12); return {h: Array.from({length: NY + 1}, () => Array.from({length: NX}, () => (r() > 0.5 ? 1 : -1))), v: Array.from({length: NY}, () => Array.from({length: NX + 1}, () => (r() > 0.5 ? 1 : -1)))}; })();
/** Sisi bertab sepanjang x tempatan 0..S, tonjol ke -y bila s=1; dikembalikan sebagai titik kawalan. */
const EDGE = [[0, 0], [0.34, 0.03, 0.42, 0.02, 0.4, -0.06], [0.38, -0.12, 0.3, -0.14, 0.32, -0.21], [0.34, -0.31, 0.66, -0.31, 0.68, -0.21], [0.7, -0.14, 0.62, -0.12, 0.6, -0.06], [0.58, 0.02, 0.66, 0.03, 1, 0]];
const edge = (x0: number, y0: number, x1: number, y1: number, s: number, rev: boolean) => { const dx = x1 - x0, dy = y1 - y0, m = (u: number, v: number) => `${(x0 + dx * u + dy * -v * s * -1).toFixed(1)} ${(y0 + dy * u + dx * v * s).toFixed(1)}`; void rev; return EDGE.slice(1).map((e) => `C${m(e[0], e[1])} ${m(e[2], e[3])} ${m(e[4], e[5])}`).join(''); };
const piece = (i: number, j: number) => { const top = TAB.h[j][i], bot = TAB.h[j + 1][i], l = TAB.v[j][i], r = TAB.v[j][i + 1]; return `M0 0${edge(0, 0, S, 0, top, false)}${edge(S, 0, S, S, r, false)}${edge(S, S, 0, S, -bot, true)}${edge(0, S, 0, 0, -l, true)}Z`; };
const P = Array.from({length: NX * NY}, (_, k) => ({i: k % NX, j: Math.floor(k / NX)}));
const TI = 7, TJ = 3;
export const W454MissingPiece: React.FC = () => {
  const t = useT(), inn = ez((t - 0.4) / 0.14), up = ez((t - 0.84) / 0.13), h = 1 - inn + up, d = piece(TI, TJ), rot = -26 * (1 - inn) + 26 * 0 - 26 * up * 1 + 8 * wave(t, 1) * h, snap = Math.exp(-(((t - 0.54) / 0.02) ** 2)), wv = (x: number, y: number) => { const q = (t - 0.54) / 0.24, dd = Math.hypot(x - TI, y - TJ) / 8; return q > 0 && q < 1.2 ? Math.exp(-(((dd - q) / 0.12) ** 2)) * (1 - q / 1.2) : 0; };
  const fx = OX + TI * S + S / 2, fy = OY + TJ * S + S / 2, px = fx - 300 * h + 40 * wave(t, 1, 0.2) * h, py = fy - 60 * h + 26 * wave(t, 2) * h;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3e7ec" /></linearGradient><linearGradient id="rd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6a5a" /><stop offset="1" stopColor="#cf2b2b" /></linearGradient><radialGradient id="vg" cx="0.62" cy="0.5" r="0.8"><stop offset="0.4" stopColor="#8593a6" stopOpacity="0" /><stop offset="1" stopColor="#5a6a80" stopOpacity="0.36" /></radialGradient><radialGradient id="sh"><stop offset="0.2" stopColor="#26303c" stopOpacity="0.55" /><stop offset="1" stopColor="#26303c" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#7d8896" />
      {P.map(({i, j}) => { if (i === TI && j === TJ) return null; const w = wv(i, j), x = OX + i * S, y = OY + j * S - 16 * w, q = piece(i, j), sd = (i * 7 + j * 5) % 4; return <g key={`${i}${j}`} transform={`translate(${x} ${y})`}><path d={q} fill="#6d7887" transform="translate(3 5)" /><path d={q} fill="url(#pp)" stroke="#aab4c1" strokeWidth={2.2} /><path d={q} fill="#8fa0b5" opacity={sd * 0.022 + 0.0} /><path d={q} fill="none" stroke="#fff" strokeWidth={3} transform="translate(2.4 2.6)" opacity={0.8} /></g>; })}
      {/* lubang */}
      <g transform={`translate(${OX + TI * S} ${OY + TJ * S})`}><path d={d} fill="#2b3440" /><path d={d} fill="none" stroke="#141a22" strokeWidth={12} opacity={0.5} transform="translate(5 7)" /><path d={d} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.7} /></g>
      <rect width={W} height={H} fill="url(#vg)" />
      {/* keping merah */}
      <ellipse cx={px + 90 * h} cy={py + 120 * h} rx={170 + 30 * h} ry={150 + 20 * h} fill="url(#sh)" opacity={0.75 * Math.min(1, h * 3)} />
      <g transform={`translate(${px} ${py}) rotate(${rot}) scale(${1 + 0.42 * h - 0.04 * snap}) translate(${-S / 2} ${-S / 2})`}><path d={d} fill="#8f1a1e" transform={`translate(${4 + 5 * h} ${6 + 9 * h})`} /><path d={d} fill="url(#rd)" stroke="#b32225" strokeWidth={2} /><path d={d} fill="none" stroke="#ffb3a4" strokeWidth={4} transform="translate(3 3.4)" opacity={0.75} /><path d="M52 118L80 86L100 104L134 62M108 60H136V88" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      {snap > 0.02 && Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(${fx} ${fy}) rotate(${i * 30 + 10})`} d={`M0 ${-150 - 30 * (1 - snap)}v-34`} stroke="#e8433b" strokeWidth={10} strokeLinecap="round" opacity={snap} />)}
    </svg></AbsoluteFill>
  );
};
