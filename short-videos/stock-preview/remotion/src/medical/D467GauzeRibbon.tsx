import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Gulungan pembalut terungkai menjadi pita kain beralun merentas ruang aqua; tenunan bergerak sepanjang pita. Ruang teks atas kiri. */
const N = 120, HW = 118;
export const D467GauzeRibbon: React.FC = () => {
  const t = useT();
  // garis tengah pita: dari gulungan (kanan) ke kiri keluar bingkai, dengan lipatan 3D (normal berputar)
  const pt = (s: number) => { const x = 1370 - s * 1560, y = 700 + 150 * Math.sin(s * 5.2 + 0.2 - 0 * t) * (0.35 + s) + 34 * Math.sin(TAU * (s * 1.5 + t)) * Math.min(1, s * 5) - s * 90, tw = 0.95 * Math.sin(TAU * (s * 1.35 + t) + 0.6) * Math.min(1, s * 3.4); return {x, y, tw}; };
  const P = Array.from({length: N + 1}, (_, i) => pt(i / N)), ed = P.map((p) => { const c = Math.cos(p.tw), s = Math.sin(p.tw); return {a: [p.x - s * 46, p.y - HW * c - 26], b: [p.x + s * 46, p.y + HW * c - 26], n: s, c}; });
  const f = (v: number[]) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`, wv = (t * 24) % 1;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f7f5" /><stop offset="0.5" stopColor="#9fe3e2" /><stop offset="1" stopColor="#4fb3bb" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#0e5a66" stopOpacity="0.55" /><stop offset="1" stopColor="#0e5a66" stopOpacity="0" /></radialGradient><linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#f1f7f6" /><stop offset="1" stopColor="#a9c9cb" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={560} cy={240} rx={860} ry={420} fill="url(#gl)" /><ellipse cx={1440} cy={960} rx={430} ry={52} fill="url(#sh)" /><ellipse cx={640} cy={1000} rx={760} ry={50} fill="url(#sh)" opacity={0.6} />
      {[[300, 250, 26], [980, 160, 18], [1700, 210, 34], [180, 540, 14], [1240, 330, 12]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 1, i * 0.21) * 16}) rotate(${wave(t, 1, i * 0.3) * 16})`} opacity={0.65}><path transform={`scale(${r / 20})`} d="M-7 -20H7V-7H20V7H7V20H-7V7H-20V-7H-7Z" fill="#fff" /></g>)}
      {/* pita belakang ke depan: dari hujung kiri */}
      {Array.from({length: N}, (_, k) => N - 1 - k).map((i) => { const A = ed[i], B = ed[i + 1], lum = 0.5 + 0.5 * Math.cos(A.n * 2.2 + 0.7), v = Math.round(196 + 59 * lum), q = `M${f(A.a)}L${f(B.a)}L${f(B.b)}L${f(A.b)}Z`; return <path key={i} d={q} fill={`rgb(${v - 14},${v - 2},${v - 2})`} stroke={`rgb(${v - 14},${v - 2},${v - 2})`} strokeWidth={1.4} />; })}
      {/* tenunan: benang pakan bergerak + benang loseng */}
      <path d={Array.from({length: 96}, (_, i) => { const s = Math.min(0.9999, Math.max(0, (i + wv) / 96)) * N, j = Math.floor(s), u = s - j, A = ed[j], B = ed[Math.min(N, j + 1)]; return `M${(A.a[0] + (B.a[0] - A.a[0]) * u).toFixed(1)} ${(A.a[1] + (B.a[1] - A.a[1]) * u).toFixed(1)}L${(A.b[0] + (B.b[0] - A.b[0]) * u).toFixed(1)} ${(A.b[1] + (B.b[1] - A.b[1]) * u).toFixed(1)}`; }).join('')} stroke="#7fb0b4" strokeWidth={2.4} opacity={0.42} fill="none" />
      {Array.from({length: 15}, (_, k) => { const v = (k + 0.5) / 15; return <path key={k} d={ed.map((e, i) => `${i ? 'L' : 'M'}${(e.a[0] + (e.b[0] - e.a[0]) * v).toFixed(1)} ${(e.a[1] + (e.b[1] - e.a[1]) * v).toFixed(1)}`).join('')} stroke="#7fb0b4" strokeWidth={1.8} opacity={0.32} fill="none" />; })}
      {['a', 'b'].map((q) => <path key={q} d={ed.map((e, i) => `${i ? 'L' : 'M'}${f(e[q as 'a' | 'b'])}`).join('')} stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" />)}
      {/* gulungan */}
      <g transform="translate(1440 730)"><path d="M-150 -170C-60 -196 210 -196 270 -170V170C210 206 -60 206 -150 170Z" fill="url(#rl)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${-150 + i * 16} ${-174 - Math.sin((i / 25) * Math.PI) * 14}V${174 + Math.sin((i / 25) * Math.PI) * 18}`} stroke="#7fb0b4" strokeWidth={2} opacity={0.28} />)}{Array.from({length: 17}, (_, i) => <path key={i} d={`M-150 ${-160 + ((i * 20 + t * 20 * 24) % 340)}C-60 ${-150 + ((i * 20 + t * 20 * 24) % 340)} 200 ${-150 + ((i * 20 + t * 20 * 24) % 340)} 270 ${-160 + ((i * 20 + t * 20 * 24) % 340)}`} stroke="#7fb0b4" strokeWidth={2.2} opacity={0.32} fill="none" />)}
        <g transform="translate(270 0)"><ellipse rx={74} ry={172} fill="#eef6f5" /><g transform="scale(0.43 1)"><g transform={`rotate(${-t * 360 * 2})`}><path d={(() => { let d = ''; for (let i = 0; i <= 260; i++) { const a = (i / 260) * TAU * 7, r = 52 + (i / 260) * 114; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; } return d; })()} stroke="#93bfc2" strokeWidth={6} fill="none" /></g></g><ellipse rx={23} ry={52} fill="#4f939a" /><ellipse cx={-4} rx={17} ry={42} fill="#2c6a72" /></g>
        <path d="M-150 -170C-60 -196 210 -196 270 -170" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
    </svg></AbsoluteFill>
  );
};
