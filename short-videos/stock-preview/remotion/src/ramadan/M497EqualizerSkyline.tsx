import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bar equalizer LED membentuk langit kubah dan menara, naik turun mengikut rentak, dengan penanda puncak dan pantulan. */
const N = 80, BW = W / N, SEG = 17, GY = 830;
/** Profil langit (0..1) mengikut lajur. */
const domeP = (x: number, c: number, w: number, b: number, h: number) => { const q = Math.abs(x - c) / w; return q > 1.12 ? 0 : b + (h - b) * (q < 1 ? Math.max(0, Math.sqrt(1 - q * q) * 0.62 + 0.38 * Math.max(0, 1 - q * 2.6) ** 0.8) : 0); };
const towP = (x: number, c: number, w: number, h: number) => { const d = Math.abs(x - c); return d <= w ? h - (d > w - 1 ? 0.1 : 0) : 0; };
const ENV = Array.from({length: N}, (_, i) => { const x = i; return Math.max(0.1 + 0.05 * Math.sin(i * 0.7) + 0.03 * Math.sin(i * 1.9), domeP(x, 39.5, 11, 0.42, 0.98), domeP(x, 21, 4.6, 0.3, 0.56), domeP(x, 58, 4.6, 0.3, 0.56), towP(x, 13, 1.5, 0.84), towP(x, 66, 1.5, 0.84), towP(x, 27.5, 0.6, 0.72), towP(x, 51.5, 0.6, 0.72), domeP(x, 5, 3.2, 0.16, 0.34), domeP(x, 74, 3.2, 0.16, 0.34)); });
const RN = (() => { const r = mulberry32(73); return Array.from({length: N}, () => [r(), r(), r()]); })();
/** Rentak: 20 pukulan setiap gelung, pukulan kuat setiap empat. */
const beat = (t: number) => { const u = ((t % 1) + 1) % 1 * 20, k = Math.floor(u), f = u - k; return (k % 4 === 0 ? 1 : k % 2 === 0 ? 0.72 : 0.45) * Math.exp(-f * 2.8) * Math.min(1, f * 14); };
const lev = (i: number, t: number) => { const [a, b, c] = RN[i], mid = 1 - Math.abs(i - 39.5) / 40, bt = beat(t - Math.abs(i - 39.5) * 0.0007); return ENV[i] * (0.7 + 0.04 * wave(t, 7, a) + 0.03 * wave(t, 13, b) + 0.02 * wave(t, 21, c) + bt * (0.14 + 0.16 * mid)); };

export const M497EqualizerSkyline: React.FC = () => {
  const t = (useT() + 0.012) % 1, FH = 720, rows = Math.floor(FH / SEG), g = ['', '', '', ''], dim: string[] = [], pk: string[] = [], bt = beat(t);
  const cap = (k: number) => (k < rows * 0.36 ? 0 : k < rows * 0.58 ? 1 : k < rows * 0.78 ? 2 : 3);
  for (let i = 0; i < N; i++) {
    const n = Math.max(1, Math.round(lev(i, t) * rows)), x = (i * BW + 3).toFixed(1), w = (BW - 6).toFixed(1);
    for (let k = 0; k < rows; k++) { const s = `M${x} ${GY - (k + 1) * SEG + 3}h${w}v${SEG - 5}h-${w}Z`; if (k < n) g[cap(k)] += s; else if (k < rows) dim.push(s); }
    let m = 0; for (let q = 0; q < 26; q++) m = Math.max(m, lev(i, t - q * 0.0016) - Math.max(0, q - 9) ** 2 * 0.00065); const p = Math.max(n + 1, m * rows + 1.4); pk.push(`M${x} ${(GY - p * SEG - 7).toFixed(1)}h${w}v6h-${w}Z`);
  }
  const C = ['#22e6a0', '#b7ee3e', '#ffc42e', '#ff4d6a'];
  const bars = (o: number) => <g>{g.map((d, i) => <path key={i} d={d} fill={C[i]} opacity={o} />)}<path d={pk.join('')} fill="#f2fff8" opacity={o} /></g>;
  return (
    <AbsoluteFill style={{background: '#070b14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".72" r=".75"><stop offset="0" stopColor="#123a46" /><stop offset=".5" stopColor="#0b1a2c" /><stop offset="1" stopColor="#05070e" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#3dffb0" stopOpacity=".4" /><stop offset=".6" stopColor="#ffc42e" stopOpacity=".1" /><stop offset="1" stopColor="#ffc42e" stopOpacity="0" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b14" stopOpacity=".5" /><stop offset="1" stopColor="#070b14" /></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#05070e" stopOpacity=".7" /><stop offset=".2" stopColor="#05070e" stopOpacity="0" /><stop offset=".8" stopColor="#05070e" stopOpacity="0" /><stop offset="1" stopColor="#05070e" stopOpacity=".7" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={GY - 60} rx={1000} ry={620} fill="url(#gl)" opacity={0.45 + 0.5 * bt} />
        {/* cincin piring hitam di belakang */}
        <g fill="none" stroke="#7fffd0" opacity={0.13}>{[0, 1, 2, 3, 4].map((i) => { const q = (i + t * 5) % 5; return <circle key={i} cx={960} cy={GY} r={300 + q * 190} strokeWidth={5} opacity={Math.sin((q / 5) * Math.PI)} />; })}</g>
        <path d={dim.join('')} fill="#8fd6d0" opacity={0.045} />
        {bars(1)}
        <g transform={`translate(0 ${GY * 1.5 + 8}) scale(1 -.5)`}>{bars(0.42)}</g><rect y={GY + 4} width={W} height={H - GY} fill="url(#fd)" /><rect y={GY + 1} width={W} height={4} fill="#c8ffe9" opacity={0.65} />
        {/* sabit di puncak kubah mengikut rentak */}
        <g transform={`translate(960 ${GY - Math.max(lev(39, t), lev(40, t)) * rows * SEG - 84}) scale(${1 + 0.12 * bt})`}><circle r={92} fill="url(#gl)" /><path d="M12 -38A40 40 0 1 0 38 21A32 32 0 1 1 12 -38Z" fill="#fff3b8" /></g>
        <rect width={W} height={H} fill="url(#sh)" />
      </svg>
    </AbsoluteFill>
  );
};
