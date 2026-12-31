import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan tanah: penitis hitam melepaskan titisan, zon lembap mengembang ke akar anak pokok. */
const EX = 1130, GY = 560;
const r = mulberry32(44);
const PEB = Array.from({length: 190}, () => { const y = GY + 24 + Math.pow(r(), 0.8) * 520; return {x: r() * W, y, s: 5 + r() * 17 * (0.5 + (y - GY) / 500), a: r() * 180, c: Math.floor(r() * 4), e: 0.55 + r() * 0.4}; });
const ROOT = (() => { const out: {d: string; w: number}[] = []; const go = (x: number, y: number, a: number, l: number, w: number, dep: number) => { let d = `M${x.toFixed(1)} ${y.toFixed(1)}`; const n = 5; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.5; const nx = x + Math.cos(a) * l / n, ny = y + Math.sin(a) * l / n; d += `Q${(x + Math.cos(a) * l / n / 2 + (r() - 0.5) * 9).toFixed(1)} ${(y + Math.sin(a) * l / n / 2).toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`; x = nx; y = ny; if (dep > 0 && i > 0) go(x, y, a + (r() > 0.5 ? 0.8 : -0.8), l * 0.55, w * 0.55, dep - 1); } out.push({d, w}); }; [-0.95, -0.5, 0, 0.45, 0.9].forEach((o, i) => go(EX - 14 + i * 7, GY + 6, Math.PI / 2 - o, i === 2 ? 330 : 240, i === 2 ? 13 : 9, 2)); return out; })();
export const F314DripEmitter: React.FC = () => {
  const t = useT();
  const K = 4, u = (t * K) % 1; // 4 titisan setiap loop
  const hang = Math.min(1, u / 0.62), fall = Math.max(0, (u - 0.62) / 0.16), y0 = 360, y = y0 + 22 + Math.min(1, fall) ** 2 * (GY - y0 - 26);
  const hit = u > 0.78 ? (u - 0.78) / 0.22 : -1, since = ((u - 0.78 + 1) % 1);
  const dx = EX - 190;
  const wet = (k: number, a: number) => { const p = 40, pts = Array.from({length: p + 1}, (_, i) => { const q = (i / p) * Math.PI, R = k * (1 + 0.09 * Math.sin(q * 5 + a) + 0.03 * Math.sin(q * 3 + TAU * t + a)); return `${(dx + 90 + Math.cos(q) * R * 1.05).toFixed(1)} ${(GY + Math.sin(q) * R * 1.12).toFixed(1)}`; }); return `M${pts.join('L')}Z`; };
  const puls = 1 + 0.03 * Math.sin(TAU * (since * 1) + 0.6) + 0.02 * wave(t, 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#dff0e6'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe9ea" /><stop offset="1" stopColor="#f7f6df" /></linearGradient>
        <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a4704a" /><stop offset="0.25" stopColor="#8a5a3a" /><stop offset="1" stopColor="#54331f" /></linearGradient>
        <radialGradient id="wt" gradientUnits="userSpaceOnUse" cx={dx + 90} cy={GY} r="440"><stop offset="0" stopColor="#2c4a55" stopOpacity="0.75" /><stop offset="0.6" stopColor="#2f2a24" stopOpacity="0.55" /><stop offset="1" stopColor="#2f2018" stopOpacity="0.25" /></radialGradient>
        <linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e7a80" /><stop offset="0.22" stopColor="#c6d0d3" /><stop offset="0.36" stopColor="#4a5459" /><stop offset="1" stopColor="#171c1f" /></linearGradient>
        <radialGradient id="dr" cx="0.36" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.25" stopColor="#c8f0fb" /><stop offset="0.75" stopColor="#4fb4dc" /><stop offset="1" stopColor="#1d6fa6" /></radialGradient>
        <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b4e06a" /><stop offset="1" stopColor="#3f9a3f" /></linearGradient>
        <radialGradient id="bl"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.95" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></radialGradient>
        <radialGradient id="bk"><stop offset="0" stopColor="#9fce8b" stopOpacity="0.55" /><stop offset="0.8" stopColor="#9fce8b" stopOpacity="0.4" /><stop offset="1" stopColor="#9fce8b" stopOpacity="0" /></radialGradient>
        <linearGradient id="rt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3d8" /><stop offset="1" stopColor="#d8b98c" /></linearGradient>
      </defs>
      <rect width={W} height={GY + 10} fill="url(#sk)" /><circle cx={360} cy={110} r={560} fill="url(#bl)" />
      {Array.from({length: 17}, (_, i) => <circle key={i} cx={(i * 263) % 1950 + wave(t, 1, i * 0.21) * 18} cy={330 + ((i * 71) % 210)} r={50 + ((i * 37) % 70)} fill="url(#bk)" opacity={0.75} />)}
      <path d={`M0 ${GY}C200 ${GY - 14} 420 ${GY + 10} 640 ${GY}C860 ${GY - 10} 1100 ${GY + 8} 1340 ${GY - 4}C1560 ${GY - 12} 1740 ${GY + 8} 1920 ${GY - 4}V1080H0Z`} fill="url(#so)" />
      <path d={`M0 800C300 770 600 830 960 800C1320 772 1600 830 1920 792V1080H0Z`} fill="#3d2415" opacity={0.42} /><path d={`M0 940C320 910 700 970 1060 935C1400 905 1660 960 1920 930V1080H0Z`} fill="#2b180d" opacity={0.5} />
      {PEB.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><ellipse rx={p.s} ry={p.s * p.e} fill={['#b98a60', '#6e462c', '#c9a27a', '#4c2e1b'][p.c]} opacity={0.75} /><ellipse cx={-p.s * 0.2} cy={-p.s * 0.2} rx={p.s * 0.5} ry={p.s * 0.24} fill="#fff" opacity={0.12} /></g>)}
      {/* zon lembap */}
      {[400, 320, 235, 150].map((k, i) => <path key={k} d={wet(k * puls, i)} fill="url(#wt)" opacity={0.6} />)}
      {[0, 1, 2].map((i) => { const v = (since * 1 + i) / 3; const q = ((t * K + 0.22 + i) % 3) / 3; void v; return null; })}
      {Array.from({length: 4}, (_, i) => { const q = (((t * K - 0.78) + i) % 4 + 4) % 4 / 4; return <path key={i} d={wet(60 + q * 340, i * 0 + 1)} fill="none" stroke="#8fdcf2" strokeWidth={7 * (1 - q) + 1} opacity={(1 - q) * 0.6 * Math.min(1, q * 10)} />; })}
      {Array.from({length: 26}, (_, i) => { const a = 0.25 + ((i * 0.618) % 1) * 2.65, q = (t * 2 + i * 0.271) % 1, R = 40 + q * (250 + (i % 4) * 30); return <circle key={i} cx={dx + 90 + Math.cos(a) * R} cy={GY + 14 + Math.sin(a) * R} r={(3 + (i % 3) * 2) * Math.sin(Math.PI * q)} fill="#bdeefb" opacity={0.85} />; })}
      {ROOT.map((q, i) => <path key={i} d={q.d} stroke="url(#rt)" strokeWidth={q.w} fill="none" strokeLinecap="round" />)}
      {ROOT.filter((_, i) => i % 7 === 0).map((q, i) => <path key={i} d={q.d} stroke="#7fe0f7" strokeWidth={q.w * 0.5} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray="8 92" strokeDashoffset={((t * 2 + i * 0.21) % 1) * 100 - 100} opacity={0.95} />)}
      {/* anak pokok */}
      <g transform={`translate(${EX} ${GY})`}>
        {(() => { const s = wave(t, 1) * 12; const lf = (x: number, y: number, a: number, k: number, ph: number) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, ph) * 4}) scale(${k})`}><path d="M0 0C40 -56 120 -70 190 -20C140 24 50 34 0 0Z" fill="url(#lf)" /><path d="M0 0C60 -22 120 -28 184 -20M50 -16l22 -26M84 -23l24 -20M60 -16l30 16M100 -23l26 14" stroke="#e6ffb8" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" /></g>;
          return <g><path d={`M-10 8C-8 -80 ${-6 + s * 0.4} -170 ${s} -270L${8 + s} -268C${10 + s * 0.4} -170 10 -80 12 8Z`} fill="#6fb24a" />{lf(s * 0.3 - 2, -110, -8, 0.95, 0.1)}{lf(s * 0.45, -160, 196, 0.85, 0.3)}{lf(s * 0.8, -226, -34, 0.8, 0.5)}{lf(s * 0.9, -240, 222, 0.7, 0.7)}{lf(s, -266, -84, 0.55, 0.2)}</g>; })()}
      </g>
      <ellipse cx={EX} cy={GY + 6} rx={60} ry={12} fill="#6b4229" />
      {/* paip + penitis */}
      <path d={`M-20 286C400 270 700 282 ${dx + 90} 290S1600 290 1940 268V322C1600 344 1300 342 ${dx + 90} 342S400 324 -20 340Z`} fill="url(#pp)" /><path d={`M-20 298C400 282 700 294 ${dx + 90} 302`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} />
      <g transform={`translate(${dx + 90} 316)`}><rect x={-52} y={-34} width={104} height={64} rx={16} fill="#20272b" /><rect x={-42} y={-28} width={84} height={14} rx={7} fill="#7f8d93" /><path d="M-28 28H28L18 44H-18Z" fill="#e0483a" /><rect x={-14} y={40} width={28} height={8} rx={4} fill="#8f241c" /></g>
      {/* titisan */}
      {u < 0.62 ? <path d={`M${dx + 90 - 7} ${y0 + 2}C${dx + 90 - 7} ${y0 + 8} ${dx + 90 - 24 * hang} ${y0 + 14 * hang} ${dx + 90 - 24 * hang} ${y0 + 4 + 28 * hang}A${24 * hang + 0.1} ${26 * hang + 0.1} 0 0 0 ${dx + 90 + 24 * hang} ${y0 + 4 + 28 * hang}C${dx + 90 + 24 * hang} ${y0 + 14 * hang} ${dx + 90 + 7} ${y0 + 8} ${dx + 90 + 7} ${y0 + 2}Z`} fill="url(#dr)" /> : fall < 1 ? <path transform={`translate(${dx + 90} ${y})`} d="M0 -40C7 -20 24 -8 24 14A24 25 0 0 1 -24 14C-24 -8 -7 -20 0 -40Z" fill="url(#dr)" /> : null}
      {hit >= 0 && Array.from({length: 9}, (_, i) => { const d = (i - 4) / 4; return <circle key={i} cx={dx + 90 + d * 130 * hit} cy={GY - (90 + (i % 3) * 34) * 4 * hit * (1 - hit) * 0.7} r={9 * (1 - hit) + 1} fill="url(#dr)" />; })}
      <ellipse cx={dx + 90} cy={GY + 2} rx={70} ry={11} fill="#2f5a6e" opacity={0.75} /><ellipse cx={dx + 90} cy={GY} rx={24 + since * 60} ry={4 + since * 8} fill="none" stroke="#dff7ff" strokeWidth={4 * (1 - since)} />
    </svg>
  );
};
