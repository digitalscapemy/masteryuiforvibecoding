import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lukisan krayon atas buku nota: kapal terbang kertas buat satu gelung lalu menjunam mengikut garis carta. */
const P: [number, number][] = (() => { const o: [number, number][] = []; const add = (x: number, y: number) => o.push([x, y]);
  for (let i = 0; i <= 60; i++) { const u = i / 60; add(-260 + u * 1000, 470 - 190 * Math.sin(u * 1.57)); }
  for (let i = 1; i <= 70; i++) { const a = Math.PI / 2 - (i / 70) * Math.PI * 2; add(740 + 160 * Math.cos(a) + i * 2.6, 120 + 160 * Math.sin(a) + 0.2 * i); }
  const K = [[922, 294], [1010, 330], [1110, 520], [1190, 470], [1320, 740], [1410, 680], [1560, 1000], [1700, 1330]];
  for (let k = 0; k < K.length - 1; k++) for (let i = 1; i <= 16; i++) { const u = i / 16, v = u * u * (3 - 2 * u); add(K[k][0] + (K[k + 1][0] - K[k][0]) * u, K[k][1] + (K[k + 1][1] - K[k][1]) * v); }
  return o.map((p) => [p[0], p[1] + 90]); })();
const S = (() => { const a = [0]; for (let i = 1; i < P.length; i++) a.push(a[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return a; })(), TL = S[S.length - 1];
const at = (s: number) => { let i = 1; while (i < S.length - 1 && S[i] < s) i++; const u = Math.max(0, Math.min(1, (s - S[i - 1]) / (S[i] - S[i - 1] || 1))); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; };
const cr = (pts: number[][], seed: number, j: number) => { const r = mulberry32(seed); return pts.map((p, i) => `${i ? 'L' : 'M'}${(p[0] + (r() - 0.5) * j).toFixed(1)} ${(p[1] + (r() - 0.5) * j).toFixed(1)}`).join(''); };
const sub = (a: number[], b: number[], n = 8) => Array.from({length: n + 1}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
const Cr: React.FC<{p: number[][]; c: string; w: number; s: number; j?: number}> = ({p, c, w, s, j = 5}) => <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">{[0, 1, 2].map((k) => <path key={k} d={cr(p, s * 31 + k * 7, j)} strokeWidth={w * (k ? 0.45 : 0.8)} opacity={k ? 0.75 : 0.6} strokeDasharray={k === 2 ? '9 5 16 4' : undefined} />)}</g>;
const scrib = (x: number, y: number, w: number, h: number) => { const o: number[][] = []; const n = Math.ceil(h / 13); for (let i = 0; i <= n; i++) o.push([i % 2 ? x + w : x, y + (i / n) * h]); return o; };
export const W019PlaneNosedive: React.FC = () => {
  const t = useT(), b = Math.floor(t * 60 + 1e-6) % 3, s = t * TL, [x, y] = at(s), [x2, y2] = at(s + 8), an = Math.atan2(y2 - y, x2 - x) * 57.3;
  const BAR = [250, 300, 215, 240, 160, 110, 70];
  return (
    <AbsoluteFill style={{background: '#fbf7ea'}}>
      <svg width={W} height={H}>
        {Array.from({length: 19}, (_, i) => <path key={i} d={`M0 ${70 + i * 56}H${W}`} stroke="#a9cbe6" strokeWidth={3} />)}<path d="M150 0V1080M160 0V1080" stroke="#ee9a94" strokeWidth={3} />
        {[130, 540, 950].map((v) => <g key={v}><circle cx={64} cy={v + 4} r={27} fill="#cfc7b2" /><circle cx={64} cy={v} r={25} fill="#7f8a92" /></g>)}
        <g transform={`rotate(${wave(t, 1) * 5} 1650 190)`}><Cr p={Array.from({length: 26}, (_, i) => [1650 + 78 * Math.cos(i / 4), 190 + 78 * Math.sin(i / 4)])} c="#f7b32b" w={20} s={b + 1} /><Cr p={scrib(1600, 140, 100, 100)} c="#f9c74f" w={18} s={b + 4} />{Array.from({length: 10}, (_, i) => { const a = i * 0.628 + 0.2; return <Cr key={i} p={sub([1650 + 104 * Math.cos(a), 190 + 104 * Math.sin(a)], [1650 + (150 + 10 * wave(t, 4, i / 10)) * Math.cos(a), 190 + 150 * Math.sin(a)], 3)} c="#f7b32b" w={14} s={i * 3 + b} />; })}</g>
        <Cr p={[[236, 560], [236, 990], [1090, 990]].flatMap((p, i, a) => (i < 2 ? sub(p, a[i + 1], 14) : []))} c="#4b5a68" w={13} s={3 + b} />
        {BAR.map((h, i) => { const g = h * (0.94 + 0.06 * wave(t, 2, -i * 0.14)), bx = 280 + i * 112; return <g key={i}><Cr p={scrib(bx, 980 - g, 74, g)} c={i < 3 ? '#4c9f70' : '#e5534b'} w={16} s={i * 5 + b} j={7} /><Cr p={[[bx, 980], [bx, 980 - g], [bx + 74, 980 - g], [bx + 74, 980]].flatMap((p, k, a) => (k < 3 ? sub(p, a[k + 1], 5) : []))} c={i < 3 ? '#2f7a50' : '#b93430'} w={9} s={i * 5 + b + 50} /></g>; })}
        <g fill="none" strokeLinecap="round">{[0, 1].map((k) => <path key={k} d={cr(P.map((p) => [p[0], p[1]]), 12 + k + b * 3, 4)} stroke="#3f7fc4" strokeWidth={k ? 4 : 8} opacity={k ? 0.8 : 0.4} strokeDasharray="30 28" strokeDashoffset={0} />)}</g>
        <g>{Array.from({length: 6}, (_, i) => { const [a, c] = at(Math.max(0, s - 130 - i * 60)); return s > 200 + i * 60 ? <Cr key={i} p={Array.from({length: 9}, (_, k) => [a + (12 + i * 5) * Math.cos(k), c + (12 + i * 5) * Math.sin(k)])} c="#8fa3b5" w={9} s={i + b * 9} /> : null; })}</g>
        <g transform={`translate(${x} ${y}) rotate(${an})`}>
          <path d="M150 0L-110 -84L-58 -8Z" fill="#ff7a6b" /><path d="M150 0L-58 -8L-74 44Z" fill="#c93d3a" /><path d="M150 0L-74 44L-128 64Z" fill="#ff9a8a" />
          <Cr p={scrib(-60, -58, 100, 46)} c="#e5534b" w={10} s={b + 20} /><Cr p={[[150, 0], [-110, -84], [-58, -8], [150, 0], [-128, 64], [-74, 44], [-58, -8]].flatMap((p, k, a) => (k < 6 ? sub(p, a[k + 1], 6) : []))} c="#7c1f22" w={11} s={b + 30} j={4} />
        </g>
        {[[1180, 150], [420, 200], [1560, 520]].map(([a, c], i) => <Cr key={i} p={Array.from({length: 22}, (_, k) => { const q = k / 21; return [a + 30 * wave(t, 1, i * 0.3) - 90 + q * 180, c - Math.abs(Math.sin(q * 9.42)) * (q > 0.3 && q < 0.7 ? 52 : 32)]; }).concat([[a + 30 * wave(t, 1, i * 0.3) - 90, c + 4]])} c="#7fb2dd" w={13} s={i * 4 + b} />)}
      </svg>
    </AbsoluteFill>
  );
};
