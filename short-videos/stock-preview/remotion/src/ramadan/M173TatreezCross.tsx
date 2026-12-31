import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Sulaman silang (tatreez) dalam gelang kayu: petak silang terisi baris demi baris, kemudian kain bersih semula. */
const CX = 640, CY = 545, R = 420, Q = 20, N = 37, M = 18;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const RED = '#e0263c', DR = '#a3142b', WH = '#fdf3df', GR = '#3f9b5f', YE = '#f3b73a';
/** Warna petak (u,v) dari pusat; simetri empat penjuru. */
const col = (i: number, j: number): string | null => {
  const u = Math.abs(i - M), v = Math.abs(j - M), d = u + v, m = Math.max(u, v), n = Math.min(u, v);
  if (Math.hypot(u, v) > 19) return null;
  const s = Math.min(m / 6, d / 8.5); if (s <= 0.2) return YE; if (s <= 0.42) return WH; if (s <= 0.72) return RED; if (s <= 0.86) return GR; if (s <= 1) return DR;
  if (d === 12) return n % 2 ? null : YE;
  if (d === 14) return WH; if (d === 15 || d === 16) return (u + 40) % 4 < 2 ? RED : DR; if (d === 17) return WH;
  const a = Math.abs(u - 13), b = Math.abs(v - 13); if (d > 18 && a + b <= 1) return a + b ? RED : YE; if (d > 18 && a + b === 2) return a && b ? null : GR;
  if (d === 20 && n < 5) return n % 2 ? GR : RED; return null;
};
const CELL = Array.from({length: N * N}, (_, k) => ({i: k % N, j: Math.floor(k / N), c: col(k % N, Math.floor(k / N))})).filter((c) => c.c) as {i: number; j: number; c: string}[];

export const M173TatreezCross: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.62) % 1;
  const head = ((t - 0.04) / 0.56) * N, row = Math.floor(head), fr = head - row, wx = row % 2 ? N - fr * N : fr * N, act = sm((t - 0.03) / 0.03) * (1 - sm((t - 0.6) / 0.04));
  const nx = (wx - M) * Q, ny = (row - M) * Q + Q / 2, bob = Math.sin(TAU * t * 40) * 8;
  return (
    <AbsoluteFill style={{background: '#c8452f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2d9b8" /><stop offset="1" stopColor="#dba878" /></linearGradient>
          <pattern id="aida" width={Q} height={Q} patternUnits="userSpaceOnUse"><rect width={Q} height={Q} fill="#17141c" /><path d={`M3 3H${Q - 3}V${Q - 3}H3Z`} fill="#25212c" /><circle r={2.4} fill="#050407" /><circle cx={Q} r={2.4} fill="#050407" /><circle cy={Q} r={2.4} fill="#050407" /><circle cx={Q} cy={Q} r={2.4} fill="#050407" /></pattern>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe0a8" /><stop offset="0.4" stopColor="#d79c58" /><stop offset="1" stopColor="#8a5426" /></linearGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#7b8790" /></linearGradient>
          <radialGradient id="lt" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.14" /><stop offset="1" stopColor="#000" stopOpacity="0.35" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.84" stopColor="#5a2c10" stopOpacity="0.6" /><stop offset="1" stopColor="#5a2c10" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 + 40} 0V${H}`} stroke="#b97f4c" strokeOpacity={0.14} strokeWidth={50} />)}
        <circle cx={CX + 24} cy={CY + 34} r={R + 110} fill="url(#sh)" />
        <g transform={`translate(${CX} ${CY}) rotate(${wave(t0, 1) * 1.2})`}>
          <path d="M-26 -480H26V-430H-26Z" fill="url(#wd)" /><rect x={-60} y={-474} width={120} height={16} rx={8} fill="#c9a04a" /><circle cx={70} cy={-466} r={18} fill="#e8c56a" stroke="#8a6420" strokeWidth={3} /><path d="M70 -480V-452" stroke="#8a6420" strokeWidth={4} />
          <circle r={R + 26} fill="url(#wd)" /><circle r={R + 25} fill="none" stroke="#fff1cf" strokeWidth={3} opacity={0.7} /><circle r={R + 6} fill="#6a3c18" />
          <g><circle r={R} fill="#17141c" /><clipPath id="hc"><circle r={R} /></clipPath><g clipPath="url(#hc)"><rect x={-430} y={-430} width={860} height={860} fill="url(#aida)" transform="translate(-10 0)" /></g></g>
          {CELL.map((c) => { const ord = c.j + (c.j % 2 ? N - 1 - c.i : c.i) / N, on = Math.max(0, Math.min(1, (head - ord) * N * 0.16)), off = sm((t - 0.8 - (Math.hypot(c.i - M, c.j - M) / 20) * 0.11) / 0.08), k = on * (1 - off); if (k <= 0.01) return null; const h = Q / 2 - 1.5; return (
            <g key={`${c.i}_${c.j}`} transform={`translate(${(c.i - M) * Q} ${(c.j - M) * Q}) scale(${0.4 + 0.6 * k})`} opacity={Math.min(1, k * 2)} strokeLinecap="round"><path d={`M${-h} ${h}L${h} ${-h}`} stroke="#000" strokeOpacity={0.5} strokeWidth={8.4} transform="translate(1.5 2)" /><path d={`M${-h} ${h}L${h} ${-h}`} stroke={c.c} strokeWidth={7} style={{filter: 'brightness(.78)'}} /><path d={`M${-h} ${-h}L${h * Math.min(1, on * 2 - 0.4)} ${h * Math.min(1, on * 2 - 0.4)}`} stroke={c.c} strokeWidth={7} /><path d={`M${-h + 2} ${-h}L${h - 1} ${h - 3}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.8} /></g>); })}
          <circle r={R} fill="url(#lt)" />
          <g opacity={act}><path d={`M${nx - 12} ${ny}C${nx - 60} ${ny - 190} ${nx + 60} ${ny - 220} ${nx + 196} ${ny - 150 + bob}`} stroke={RED} strokeWidth={6} fill="none" /><g transform={`translate(${nx} ${ny}) rotate(-37)`}><path d="M10 12L230 6V20L30 20Z" fill="#000" opacity={0.4} transform="translate(6 24)" /><path d={`M${-4 + bob} 0L30 -7H226C246 -7 246 7 226 7H30Z`} fill="url(#nd)" /><ellipse cx={222} cy={0} rx={12} ry={2.8} fill="#3a2a30" /></g></g>
        </g>
        {/* gelung benang */}
        {[[1500, 860, RED, '#8d1024'], [1660, 900, GR, '#1f5a35'], [1810, 850, YE, '#a8741a']].map(([x, y, c, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-14 + i * 13})`}><path d="M-46 -110C-70 -40 -70 60 -46 130H46C70 60 70 -40 46 -110Z" fill="#5a2c10" opacity={0.25} transform="translate(12 16)" />{Array.from({length: 11}, (_, k) => <path key={k} d={`M${-44 + k * 8.8} -110C${(-44 + k * 8.8) * 1.45} -40 ${(-44 + k * 8.8) * 1.45} 60 ${-44 + k * 8.8} 130`} stroke={(k % 2 ? c : d) as string} strokeWidth={10} fill="none" strokeLinecap="round" />)}<rect x={-54} y={-46} width={108} height={34} rx={6} fill="#fbf3e2" /><rect x={-54} y={48} width={108} height={34} rx={6} fill="#fbf3e2" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
