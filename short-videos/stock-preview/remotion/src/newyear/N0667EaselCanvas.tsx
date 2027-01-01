import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
/** Titik sama jarak di sepanjang garis tengah digit (kotak 100×160). */
const dig = (d: number, n: number): number[][] => {
  const P: number[][] = [], N = 160;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (d === 0) P.push([50 + 44 * Math.sin(u * TAU), 80 - 80 * Math.cos(u * TAU)]);
    else if (d === 8) { const a = u * TAU * 2; P.push(u < 0.5 ? [50 + 37 * Math.sin(a), 37 + 37 * Math.cos(a)] : [50 - 44 * Math.sin(a), 117 - 43 * Math.cos(a)]); }
    else if (u < 0.5) { const a = -2.9 + (u / 0.5) * 3.75; P.push([50 + 42 * Math.cos(a), 44 + 44 * Math.sin(a)]); }
    else if (u < 0.78) { const v = (u - 0.5) / 0.28; P.push([77.7 - 71.7 * v, 77 + 83 * v]); }
    else P.push([6 + 90 * ((u - 0.78) / 0.22), 160]);
  }
  const L = [0]; for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const m = d === 2 ? n - 1 : n;
  return Array.from({length: n}, (_, k) => { const q = (L[N] * k) / m; let i = 1; while (i < N && L[i] < q) i++; const v = Math.min(1, (q - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * v, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * v]; });
};
const YR = [2, 0, 2, 8];
const along = (P: number[][], u: number) => { const q = Math.max(0, Math.min(0.99999, u)) * (P.length - 1), i = Math.floor(q), v = q - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v]; };
const LN = YR.map((d, n) => { const q = d === 2 ? dig(2, 70) : dig(d, 90).concat([dig(d, 1)[0]]); return q.map(([x, y]) => [650 + n * 222 + x * 1.55, 290 + y * 1.95]); });
const LEN = LN.map((l) => l.length), TOT = LEN.reduce((a, b) => a + b + 14, 0);
const PC = ['#e8553c', '#2f8fc0', '#f2a62a', '#3f9c6a'];
const r = mulberry32(667), SPL = Array.from({length: 40}, () => [r() * 1000 + 560, r() * 560 + 220, 3 + r() * 14, Math.floor(r() * 4), r()]);
/** Berus mengecat angka 2028 pada kanvas di atas kuda-kuda studio. */
export const N0667EaselCanvas: React.FC = () => {
  const t = useT();
  const T = md(t + 0.57), q = cl(T / 0.52) * TOT, fade = 1 - ss(0.84, 0.99, T); let acc = 0, bx = 1560, by = 800; const cut = LN.map((l, n) => { const s = acc; acc += LEN[n] + 14; const k = cl((q - s) / LEN[n]); if (q >= s && q < acc) { const nx = LN[n + 1]?.[0] ?? [1620, 860], g = cl((q - s - LEN[n]) / 14), e = along(l, k); bx = e[0] + (nx[0] - e[0]) * ss(0, 1, g); by = e[1] + (nx[1] - e[1]) * ss(0, 1, g) - Math.sin(Math.PI * g) * 60; } return Math.floor(k * (LEN[n] - 1)); });
  const cn = T > 0.9 ? 0 : Math.min(3, cut.filter((c, i) => c >= LEN[i] - 1).length), rest = ss(0.52, 0.6, T) * (1 - ss(0.92, 1, T)); if (q >= TOT - 1) { bx = 1620; by = 860; } if (T > 0.92) { const g = ss(0.92, 1, T); bx = 1620 + (LN[0][0][0] - 1620) * g; by = 860 + (LN[0][0][1] - 860) * g; }
  return (
    <AbsoluteFill style={{background: '#cdd6d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3efe2" /><stop offset="1" stopColor="#a9b8b4" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9a56a" /><stop offset="1" stopColor="#9c6a38" /></linearGradient><linearGradient id="li" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M60 80H380V640H60Z" fill="#dff0f4" stroke="#fff" strokeWidth={22} /><path d="M220 80V640M60 340H380" stroke="#fff" strokeWidth={13} /><path d="M380 80L1100 1080H500L60 640Z" fill="url(#li)" opacity={0.5 + 0.1 * wave(t, 1)} /><path d="M70 560Q160 480 220 540T370 520V632H70Z" fill="#9cc49a" />
<rect y={930} width={W} height={150} fill="#b98d62" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 40} 930L${i * 270 - 180} 1080`} stroke="#9a7048" strokeWidth={4} />)}
<g><path d="M1060 60L760 1040H806L1090 130L1374 1040H1420L1120 60Z" fill="url(#wd)" /><path d="M1076 40H1104V1000H1076Z" fill="#8a5a2e" /><rect x={560} y={790} width={1060} height={34} rx={8} fill="url(#wd)" /><rect x={1020} y={176} width={140} height={30} rx={8} fill="#8a5a2e" /></g>
<rect x={580} y={206} width={1030} height={590} fill="#5f4a34" opacity={0.3} transform="translate(12 14)" /><rect x={580} y={200} width={1030} height={590} fill="#fffdf6" /><path d={Array.from({length: 46}, (_, i) => `M580 ${212 + i * 12.8}H1610`).join('')} stroke="#efe8d8" strokeWidth={2} />
{SPL.map(([x, y, q2, c, p], i) => <circle key={i} cx={x + 20} cy={y} r={q2 * (0.9 + 0.1 * wave(t, 1, p))} fill={PC[c]} opacity={0.18} />)}
<g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={fade}>{LN.map((l, n) => cut[n] > 0 && <g key={n}><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke={PC[n]} strokeWidth={62} opacity={0.3} /><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke={PC[n]} strokeWidth={50} /><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke="#fff" strokeWidth={5} opacity={0.35} transform="translate(-10 -9)" /><path d={`M${pt(l.slice(0, cut[n] + 1))}`} stroke="#000" strokeWidth={4} opacity={0.12} transform="translate(12 10)" /></g>)}</g>
<g transform={`translate(${bx} ${by}) rotate(${24 + wave(t, 6) * 3 * (1 - rest) + rest * 20})`}><path d="M0 8C-30 -10 -32 -60 -22 -92H22C32 -60 26 -10 0 8Z" fill={PC[cn]} /><path d="M-22 -60C-26 -80 -22 -92 -20 -104H20C22 -92 26 -80 22 -60Q0 -46 -22 -60Z" fill="#5a3a24" /><path d="M-22 -100H22L16 -190H-16Z" fill="#cfd6da" /><path d="M-22 -120H22M-20 -140H20" stroke="#8d979c" strokeWidth={5} /><path d="M-16 -190H16L9 -560Q0 -576 -9 -560Z" fill="#c2412f" /><path d="M-9 -200L-4 -550" stroke="#fff" strokeWidth={5} opacity={0.45} /></g>
<g transform="translate(330 900) rotate(-6)"><path d="M-230 0C-240 -90 -60 -130 90 -110C240 -90 260 0 180 50C130 80 110 30 60 40C0 60 -220 90 -230 0Z" fill="#c9945c" /><path d="M-230 0C-240 -90 -60 -130 90 -110C240 -90 260 0 180 50" fill="none" stroke="#fff" strokeWidth={6} opacity={0.3} />{PC.concat(['#f4efe2', '#7a5bb0']).map((c, i) => <path key={i} transform={`translate(${-170 + i * 66} ${-30 - Math.sin(i * 0.6) * 42})`} d="M-28 0Q-26 -26 2 -24Q30 -24 28 2Q24 24 -4 22Q-30 20 -28 0Z" fill={c} />)}<ellipse cx={100} cy={4} rx={28} ry={18} fill="#a9b8b4" /></g>
      </svg>
    </AbsoluteFill>
  );
};
