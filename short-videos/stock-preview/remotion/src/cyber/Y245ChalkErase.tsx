import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan hijau: rajah rangkaian kapur dipadam oleh pemadam, kemudian dilukis semula garis demi garis. */
const R = mulberry32(245);
const N = [[300, 300], [300, 560], [300, 800], [620, 430], [620, 690], [930, 300], [930, 560], [930, 810]];
const E = [[0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [3, 6], [4, 6], [4, 7], [5, 6]];
const jl = (a: number[], b: number[], j = 3) => { const n = 8; return Array.from({length: n + 1}, (_, i) => { const u = i / n; return `${i ? 'L' : 'M'}${(a[0] + (b[0] - a[0]) * u + (R() - 0.5) * j).toFixed(1)} ${(a[1] + (b[1] - a[1]) * u + (R() - 0.5) * j).toFixed(1)}`; }).join(''); };
const ed = E.map(([a, b]) => { const A = N[a], B = N[b], l = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]; return {d: [0, 1].map(() => jl([A[0] + u[0] * 64, A[1] + u[1] * 64], [B[0] - u[0] * 64, B[1] - u[1] * 64])), x: (A[0] + B[0]) / 2, l: l + 30}; });
const circ = (x: number, y: number, r: number) => Array.from({length: 30}, (_, i) => { const a = (i / 28) * TAU - 1; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * (r + (R() - 0.5) * 4)).toFixed(1)} ${(y + Math.sin(a) * (r + (R() - 0.5) * 4)).toFixed(1)}`; }).join('');
const nd = N.map(([x, y], i) => ({x, y, c: [circ(x, y, 56), circ(x + 1, y - 1, 58)], k: i % 4}));
const ICON = [
  (x: number, y: number) => `M${x - 26} ${y - 22}H${x + 26}V${y + 12}H${x - 26}ZM${x} ${y + 12}V${y + 26}M${x - 16} ${y + 27}H${x + 16}`,
  (x: number, y: number) => `M${x - 20} ${y - 20}C${x - 20} ${y - 32} ${x + 20} ${y - 32} ${x + 20} ${y - 20}C${x + 20} ${y - 8} ${x - 20} ${y - 8} ${x - 20} ${y - 20}V${y + 20}C${x - 20} ${y + 32} ${x + 20} ${y + 32} ${x + 20} ${y + 20}V${y - 20}M${x - 20} ${y}C${x - 20} ${y + 12} ${x + 20} ${y + 12} ${x + 20} ${y}`,
  (x: number, y: number) => `M${x - 24} ${y + 14}C${x - 40} ${y + 12} ${x - 36} ${y - 10} ${x - 20} ${y - 8}C${x - 14} ${y - 30} ${x + 18} ${y - 26} ${x + 18} ${y - 6}C${x + 38} ${y - 8} ${x + 38} ${y + 14} ${x + 22} ${y + 14}Z`,
  (x: number, y: number) => `M${x - 22} ${y - 26}H${x + 10}L${x + 22} ${y - 14}V${y + 26}H${x - 22}ZM${x - 10} ${y - 4}H${x + 10}M${x - 10} ${y + 10}H${x + 10}`,
];
const SM = Array.from({length: 60}, () => ({x: R() * W, y: R() * 900, l: 100 + R() * 340, a: (R() - 0.5) * 60, w: 14 + R() * 46, o: 0.012 + R() * 0.03}));
const DOT = Array.from({length: 230}, () => ({x: R() * W, y: R() * 940, r: 0.7 + R() * 1.8, o: 0.1 + R() * 0.3}));

const S3 = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * x * (x * (6 * x - 15) + 10); };

export const Y245ChalkErase: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  // 0-.42 rajah dilukis dari kiri ke kanan, .42-.58 kekal, .58-.92 dipadam, .92-1 pemadam kembali
  const er = Math.min(1, Math.max(0, (t - 0.58) / 0.32)), front = 120 + er * 1020, erasing = t > 0.58 && t < 0.9;
  const ex = t > 0.5 ? (t < 0.58 ? 1500 + (120 - 1500) * ((x) => x * x * (3 - 2 * x))((t - 0.5) / 0.08) : t < 0.9 ? front : front + (1500 - front) * ((x) => x * x * (3 - 2 * x))((t - 0.9) / 0.1)) : 1500;
  const ey = erasing ? 555 + 300 * Math.sin(er * TAU * 5.5) : t > 0.5 && t <= 0.58 ? 880 + (555 - 880) * S3((t - 0.5) / 0.08) : t >= 0.9 ? 555 + 300 * Math.sin(TAU * 5.5) + (880 - 555 - 300 * Math.sin(TAU * 5.5)) * S3((t - 0.9) / 0.1) : 880;
  const draw = (x: number, k = 0) => Math.min(1, Math.max(0, (t - 0.02 - ((x - 300) / 640) * 0.3 - k) / 0.07));
  return (
    <AbsoluteFill style={{background: '#1f4a3c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.45" cy="0.4" r="0.85"><stop offset="0" stopColor="#2f6a55" /><stop offset="0.7" stopColor="#235343" /><stop offset="1" stopColor="#163a2f" /></radialGradient>
          <linearGradient id="wd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c98d52" /><stop offset="1" stopColor="#7d4f28" /></linearGradient>
          <clipPath id="kp"><rect x={t > 0.58 ? front : 0} y={0} width={W} height={H} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SM.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l} ${s.a}`} stroke="#fff" strokeWidth={s.w} opacity={s.o} strokeLinecap="round" />)}
        {/* bekas kabur yang kekal */}
        <g opacity={0.09}>{ed.map((e, i) => <path key={i} d={e.d[0]} stroke="#fff" strokeWidth={13} />)}{nd.map((n, i) => <path key={i} d={n.c[0]} stroke="#fff" strokeWidth={13} fill="none" />)}</g>
        <g clipPath="url(#kp)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {ed.map((e, i) => { const k = draw(e.x, 0.03); return k > 0 ? <g key={i}><path d={e.d[0]} stroke="#f4f1e2" strokeWidth={6} strokeDasharray={`${e.l * 1.2} 2000`} strokeDashoffset={e.l * 1.2 * (1 - k)} opacity={0.82} /><path d={e.d[1]} stroke="#fff" strokeWidth={2.5} strokeDasharray={`${e.l * 1.2} 2000`} strokeDashoffset={e.l * 1.2 * (1 - k)} opacity={0.6} transform="translate(2 -3)" /></g> : null; })}
          {nd.map((n, i) => { const k = draw(n.x), c = i === 6 ? '#ffd84f' : i === 4 ? '#ff9e8a' : '#f4f1e2'; return k > 0 ? <g key={i}><path d={n.c[0]} stroke={c} strokeWidth={6} strokeDasharray="400 900" strokeDashoffset={400 * (1 - k)} opacity={0.9} /><path d={n.c[1]} stroke={c} strokeWidth={2.4} strokeDasharray="400 900" strokeDashoffset={400 * (1 - k)} opacity={0.6} /><path d={ICON[n.k](n.x, n.y)} stroke={c} strokeWidth={5} opacity={0.9 * k} /></g> : null; })}
          {t < 0.6 || t > 0 ? E.map(([a, b], i) => { const u = (t * 6 + i * 0.17) % 1, on = draw(ed[i].x, 0.03) >= 1; return on ? <circle key={i} cx={N[a][0] + (N[b][0] - N[a][0]) * (0.2 + 0.6 * u)} cy={N[a][1] + (N[b][1] - N[a][1]) * (0.2 + 0.6 * u)} r={7} fill="#ffd84f" stroke="none" opacity={Math.sin(Math.PI * u)} /> : null; }) : null}
        </g>
        {DOT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#fff" opacity={d.o} />)}
        {/* habuk kapur jatuh */}
        {Array.from({length: 40}, (_, i) => { const u = (t * 9 + i * 0.231) % 1, o = erasing ? Math.min(1, er * 12, (1 - er) * 12) : 0; return o > 0 ? <circle key={i} cx={ex + ((i * 47) % 150) - 75} cy={ey + 40 + u * 260} r={2 + (i % 4) * 1.6} fill="#fff" opacity={o * (1 - u) * 0.65} /> : null; })}
        {/* bingkai + rak */}
        <path d="M0 0H1920V26H0ZM0 0H26V1080H0ZM1894 0H1920V1080H1894Z" fill="url(#wd)" /><path d="M0 940H1920V1080H0Z" fill="url(#wd)" /><path d="M0 940H1920V956H0Z" fill="#e6b57c" /><path d="M0 956H1920V970H0Z" fill="#4f2f17" opacity={0.6} />{[1000, 1040].map((y) => <path key={y} d={`M0 ${y}C600 ${y - 10} 1200 ${y + 12} 1920 ${y}`} stroke="#6b4120" strokeWidth={4} fill="none" opacity={0.5} />)}
        {[[260, 0, '#fff'], [360, 6, '#ffd84f'], [470, -4, '#ff9e8a'], [1720, 3, '#9adfff']].map(([x, a, c], i) => <g key={i} transform={`translate(${x} 928) rotate(${a})`}><rect x={-42} y={-10} width={84} height={20} rx={7} fill={c as string} /><rect x={-42} y={2} width={84} height={8} rx={4} fill="#000" opacity={0.16} /></g>)}
        {/* pemadam */}
        <g transform={`translate(${ex} ${ey}) rotate(${erasing ? 78 + 8 * Math.cos(er * TAU * 5.5) : 90 * (t > 0.5 && t <= 0.58 ? S3((t - 0.5) / 0.08) : t >= 0.9 ? 1 - S3((t - 0.9) / 0.1) : 0) * 0.87})`}><rect x={-104} y={-36} width={208} height={82} rx={10} fill="#0c251d" opacity={0.45} transform="translate(12 16)" /><rect x={-104} y={-44} width={208} height={48} rx={12} fill="#b9743c" /><rect x={-104} y={-44} width={208} height={14} rx={7} fill="#e0a368" /><rect x={-100} y={4} width={200} height={38} rx={4} fill="#4a5560" /><rect x={-100} y={28} width={200} height={14} rx={4} fill="#d9dcd6" opacity={0.75} />{[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x} 6V40`} stroke="#333c45" strokeWidth={4} />)}</g>
        <circle r={0} cx={wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
