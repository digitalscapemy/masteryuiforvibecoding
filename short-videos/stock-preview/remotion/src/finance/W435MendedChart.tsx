import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Denim koyak berbentuk garis carta dijahit semula dengan benang jingga; jarum bergerak merentas koyakan. */
const K: [number, number][] = [[-60, 330], [200, 300], [420, 420], [640, 380], [860, 560], [1080, 500], [1290, 640], [1500, 420], [1700, 330], [1980, 210]];
const L = K.slice(1).map((p, i) => Math.hypot(p[0] - K[i][0], p[1] - K[i][1])), TOT = L.reduce((a, b) => a + b, 0);
const at = (u: number): [number, number, number] => { let d = u * TOT; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const f = d / L[i], a = K[i], b = K[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; } d -= L[i]; } return [0, 0, 0]; };
const NS = 46, FR = (() => { const r = mulberry32(3); return Array.from({length: 210}, (_, i) => ({u: (i + r()) / 210, s: r() > 0.5 ? 1 : -1, l: 14 + r() * 30, a: (r() - 0.5) * 1.1, p: r()})); })();
export const W435MendedChart: React.FC = () => {
  const t = useT(), v = t < 0.8 ? t / 0.8 : 1, un = t > 0.86 ? (t - 0.86) / 0.14 : 0, head = -0.08 + v * 1.02, tail = 0.02 + un * 1.02, on = t < 0.86;
  const closed = (u: number) => { const a = 1 / (1 + Math.exp(-(head - 0.02 - u) * 60)), b = 1 / (1 + Math.exp(-(u - tail) * 60)); return u < 0.05 ? 1 : u > 0.95 ? 1 : a * b; };
  const gap = (u: number) => (5 + 44 * (1 - closed(u))) * Math.min(1, Math.min(u, 1 - u) * 14 + 0.05);
  const edge = (s: number) => Array.from({length: 141}, (_, i) => { const u = i / 140, [x, y, a] = at(u), g = gap(u) + (i % 2) * 2.5; return `${(x - Math.sin(a) * g * s).toFixed(1)} ${(y + Math.cos(a) * g * s).toFixed(1)}`; });
  const up = edge(-1), dn = edge(1), hole = `M${up.join('L')}L${[...dn].reverse().join('L')}Z`;
  const fi = head * NS, si = Math.floor(fi), f = fi - si, [nx, ny, na] = at(Math.min(0.955, head)), bob = Math.sin(f * Math.PI);
  const st = (i: number) => { const u = i / NS, [x, y, a] = at(u), g = gap(u) + 30, c = -Math.sin(a), s = Math.cos(a), d = 13; return {A: [x + c * -g - Math.cos(a) * d, y + s * -g - Math.sin(a) * d], B: [x + c * g + Math.cos(a) * d, y + s * g + Math.sin(a) * d]}; };
  const nd = [nx + 70 * (1 - un), ny - 60 - 90 * bob], na2 = (-48 + bob * 12) / 57.3, ey = [nd[0] + Math.cos(na2) * 238, nd[1] + Math.sin(na2) * 238];
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="dn" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#2c4a7c" /><path d="M-2 9L9 -2M5 16L16 5" stroke="#5b7fb4" strokeWidth={3.4} /><path d="M-2 14L14 -2" stroke="#1d3560" strokeWidth={2.4} /><path d="M0 3H14M0 10H14" stroke="#7fa0cc" strokeWidth={0.8} opacity={0.4} /></pattern><radialGradient id="li" cx="0.35" cy="0.25" r="0.95"><stop offset="0" stopColor="#dbe8ff" stopOpacity="0.34" /><stop offset="0.5" stopColor="#0c1830" stopOpacity="0" /><stop offset="1" stopColor="#0a1430" stopOpacity="0.66" /></radialGradient><linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#c3ccd8" /><stop offset="1" stopColor="#6d7889" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#dn)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 80 - 20} -10C${i * 80 + 14} 300 ${i * 80 - 30} 700 ${i * 80 + 10} 1090`} stroke={i % 3 ? '#8fb0dc' : '#152a50'} strokeWidth={10 + (i % 4) * 9} opacity={0.09} fill="none" />)}
      <rect width={W} height={H} fill="url(#li)" />
      {/* jahitan tepi seluar */}
      {[900, 924].map((y) => <path key={y} d={`M-20 ${y}C500 ${y + 14} 1300 ${y - 16} 1940 ${y + 4}`} stroke="#e08a35" strokeWidth={6} strokeDasharray="28 11" fill="none" strokeLinecap="round" />)}<path d="M-20 948C500 962 1300 932 1940 952" stroke="#14274a" strokeWidth={9} fill="none" opacity={0.6} />
      <path d={hole} fill="none" stroke="#0a1730" strokeWidth={34} opacity={0.3} transform="translate(5 10)" strokeLinejoin="round" /><path d={hole} fill="#a8322d" stroke="#14274a" strokeWidth={6} strokeLinejoin="round" /><path d={hole} fill="none" stroke="#a9c4e8" strokeWidth={3} strokeDasharray="7 9" />
      {FR.map((q, i) => { const g = gap(q.u); if (g < 12) return null; const [x, y, a] = at(q.u), k = Math.min(1, (g - 12) / 26), bx = x - Math.sin(a) * g * q.s, by = y + Math.cos(a) * g * q.s, an = a + q.s * -Math.PI / 2 + q.a + wave(t, 2, q.p) * 0.1; return <path key={i} d={`M${bx} ${by}q${Math.cos(an + 0.4) * q.l * 0.5 * k} ${Math.sin(an + 0.4) * q.l * 0.5 * k} ${Math.cos(an) * q.l * k} ${Math.sin(an) * q.l * k}`} stroke={i % 3 ? '#e8f0fb' : '#9bb9e2'} strokeWidth={3} fill="none" strokeLinecap="round" />; })}
      {Array.from({length: NS}, (_, i) => { if (i / NS < 0.055 || i / NS > 0.93 || i > si || i / NS < tail - 0.001 || (un > 0 && i / NS < tail)) return null; const {A, B} = st(i), k = i === si ? f : 1, e = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]; const n = st(i - 1); return <g key={i} strokeLinecap="round"><path d={`M${A}L${e}`} stroke="#0a1730" strokeWidth={13} opacity={0.4} transform="translate(4 7)" /><path d={`M${A}L${e}`} stroke="#d9741f" strokeWidth={13} /><path d={`M${A[0] - 2} ${A[1] - 2}L${e[0] - 2} ${e[1] - 2}`} stroke="#ffc07a" strokeWidth={4} strokeDasharray="7 5" /><circle cx={A[0]} cy={A[1]} r={5} fill="#0a1730" />{k === 1 && <circle cx={B[0]} cy={B[1]} r={5} fill="#0a1730" />}{void n}</g>; })}
      {/* anak panah denim di hujung */}
      <g transform="translate(1700 330) rotate(-24)"><path d="M-60 -78L130 0L-60 78L-26 0Z" fill="#0a1730" opacity={0.4} transform="translate(6 12)" /><path d="M-60 -78L130 0L-60 78L-26 0Z" fill="#d9741f" stroke="#8a4310" strokeWidth={4} strokeLinejoin="round" /><path d="M-42 -56L100 0L-42 56L-14 0Z" fill="none" stroke="#ffd9a8" strokeWidth={5} strokeDasharray="14 8" /></g>
      {/* jarum + benang */}
      {on && <g opacity={Math.max(0, Math.min(1, (t - 0.11) * 24, (0.86 - t) * 24))}><path d={`M${st(si).A[0] + (st(si).B[0] - st(si).A[0]) * f} ${st(si).A[1] + (st(si).B[1] - st(si).A[1]) * f}C${nx - 40} ${ny - 190} ${ey[0] - 90} ${ey[1] - 130} ${ey[0]} ${ey[1]}`} stroke="#0a1730" strokeWidth={9} opacity={0.3} fill="none" transform="translate(14 34)" /><path d={`M${st(si).A[0] + (st(si).B[0] - st(si).A[0]) * f} ${st(si).A[1] + (st(si).B[1] - st(si).A[1]) * f}C${nx - 40} ${ny - 190} ${ey[0] - 90} ${ey[1] - 130} ${ey[0]} ${ey[1]}`} stroke="#e88a35" strokeWidth={9} fill="none" strokeLinecap="round" />
        <g transform={`translate(${nd[0]} ${nd[1]}) rotate(${-48 + bob * 12 + 0 * na})`}><path d="M-60 0C40 -11 180 -15 262 -13C288 -12 288 12 262 13C180 15 40 11 -60 0Z" fill="#0a1730" opacity={0.35} transform="translate(-10 60)" /><path d="M-60 0C40 -11 180 -15 262 -13C288 -12 288 12 262 13C180 15 40 11 -60 0Z" fill="url(#nd)" stroke="#5b6678" strokeWidth={2} /><path d="M212 -4H260a4 4 0 0 1 0 9H212a4 4 0 0 1 0 -9Z" fill="#2c4a7c" /><path d="M-20 -3C60 -8 140 -9 200 -9" stroke="#fff" strokeWidth={3} fill="none" /></g></g>}
      <path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
