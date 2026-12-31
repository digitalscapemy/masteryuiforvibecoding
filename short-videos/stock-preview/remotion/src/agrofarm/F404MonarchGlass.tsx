import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tingkap kaca warna: rama-rama raja mengepak, cahaya menyapu panel kaca. */
type P = [number, number];
const CX = 660, CY = 520;
const r = mulberry32(404);
// latar: grid panel tak sekata, bucu dikongsi
const NX = 11, NY = 7;
const V: P[][] = Array.from({length: NY + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => [(i / NX) * W + (i % NX ? (r() - 0.5) * 95 : 0), (j / NY) * H + (j % NY ? (r() - 0.5) * 80 : 0)] as P));
const BLUES = ['#12407c', '#1a5fa8', '#2b86c9', '#0f2f63', '#3aa3d6', '#1b4f93', '#57b7d8'];
const GREENS = ['#1c6b52', '#2f9162', '#6db56a', '#14533f', '#94c96a'];
const panes = Array.from({length: NX * NY}, (_, n) => {
  const i = n % NX, j = Math.floor(n / NX), a = V[j][i], b = V[j][i + 1], c = V[j + 1][i + 1], d = V[j + 1][i], pal = j + (r() - 0.5) * 1.6 > 4.6 ? GREENS : BLUES;
  return {tris: r() > 0.45 ? [[a, b, c], [a, c, d]] : r() > 0.4 ? [[a, b, d], [b, c, d]] : [[a, b, c, d]], c: [pal[Math.floor(r() * pal.length)], pal[Math.floor(r() * pal.length)]], x: (a[0] + c[0]) / 2, y: (a[1] + c[1]) / 2};
});
const pts = (p: P[]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('') + 'Z';
const mix = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
// sayap: tepi luar + sel discal
const FORE: P[] = [[60, -150], [190, -290], [330, -390], [470, -440], [540, -400], [545, -310], [505, -220], [462, -140], [430, -70], [380, -14], [250, 14]];
const FD: P[] = [[70, -92], [150, -176], [240, -232], [292, -220], [300, -170], [262, -110], [180, -60]];
const HIND: P[] = [[200, 20], [330, 24], [420, 90], [440, 180], [412, 270], [350, 336], [262, 366], [180, 330], [120, 250], [70, 160]];
const HD: P[] = [[70, 46], [160, 60], [220, 104], [226, 160], [176, 196], [110, 150]];
const ORANGE = ['#f28a1c', '#ff9f2e', '#e8701a', '#ffb347', '#dd5f16'];
const cells = (o: P[], d: P[], root: P, seed: number) => {
  const q = mulberry32(seed), out: {p: P[]; c: string}[] = [{p: d, c: '#ffab3a'}], n = o.length;
  const near = (p: P) => d.reduce((b, x) => (Math.hypot(x[0] - p[0], x[1] - p[1]) < Math.hypot(b[0] - p[0], b[1] - p[1]) ? x : b), d[0]);
  for (let i = 0; i < n - 1; i++) {
    const a = o[i], b = o[i + 1], ia = mix(near(a), a, 0.0), ib = mix(near(b), b, 0.0), ma = mix(ia, a, 0.74), mb = mix(ib, b, 0.74);
    out.push({p: ia === ib || (ia[0] === ib[0] && ia[1] === ib[1]) ? [ia, ma, mb] : [ia, ma, mb, ib], c: ORANGE[Math.floor(q() * 5)]});
    out.push({p: [ma, a, b, mb], c: '#1b1014'});
  }
  void root; return out;
};
const FC = cells(FORE, FD, [0, 0], 1), HC = cells(HIND, HD, [0, 0], 2);
const dots = (o: P[]) => o.slice(0, -1).flatMap((a, i) => { const m = mix(a, o[i + 1], 0.3), n = mix(a, o[i + 1], 0.72), s = (p: P): P => [p[0] * 0.945, p[1] * 0.945]; return [s(m), s(n)]; });
const DF = dots(FORE), DH = dots(HIND);

const Wing: React.FC<{t: number; f: number}> = ({t, f}) => (
  <g>
    {[[HC, DH] as const, [FC, DF] as const].map(([cs, ds], k) => (
      <g key={k} transform={`translate(${k ? -28 : -34} 0) rotate(${(k ? 1 : -1) * wave(t, 2) * 3})`}>
        {cs.map((c, i) => <path key={i} d={pts(c.p)} fill={c.c} stroke="#0d0a10" strokeWidth={11} strokeLinejoin="round" />)}
        {cs.map((c, i) => <path key={i} d={pts(c.p)} fill={`url(#gl)`} opacity={c.c === '#1b1014' ? 0.12 : 0.55 + 0.35 * wave(t, 2, i * 0.13 + f)} />)}
        {ds.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9} fill="#fff6dd" stroke="#0d0a10" strokeWidth={3} />)}
        {cs.map((c, i) => <path key={i} d={pts(c.p)} fill="none" stroke="#6d6670" strokeWidth={2.2} opacity={0.8} />)}
      </g>
    ))}
  </g>
);

export const F404MonarchGlass: React.FC = () => {
  const t = useT(), flap = 0.6 + 0.4 * Math.cos(Math.PI * 2 * t * 3), lean = wave(t, 1) * 4;
  return (
    <AbsoluteFill style={{background: '#0b0f1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.85" /><stop offset="0.45" stopColor="#fff3b8" stopOpacity="0.1" /><stop offset="1" stopColor="#7a1c05" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.38" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0" /><stop offset="1" stopColor="#020818" stopOpacity="0.45" /></linearGradient>
          <radialGradient id="sun" cx="0.36" cy="0.45" r="0.62"><stop offset="0" stopColor="#fff2b0" stopOpacity="0.62" /><stop offset="0.5" stopColor="#ffd97a" stopOpacity="0.2" /><stop offset="1" stopColor="#04081a" stopOpacity="0.5" /></radialGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c080c" /><stop offset="0.5" stopColor="#5a4a52" /><stop offset="1" stopColor="#0c080c" /></linearGradient>
          <pattern id="rip" width="46" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 15Q11 7 23 15T46 15" stroke="#fff" strokeOpacity="0.09" strokeWidth="4" fill="none" /></pattern>
        </defs>
        {panes.map((p, i) => p.tris.map((q, k) => {
          const lit = Math.exp(-(((p.x * 0.8 + p.y * 0.6) / 1900 - 0.5) ** 2) * 3);
          return <g key={`${i}${k}`}><path d={pts(q as P[])} fill={p.c[k]} /><path d={pts(q as P[])} fill="#d8f4ff" opacity={0.17 * lit * (1 + wave(t, 2, -(p.x + p.y * 0.7) / 1500 + k * 0.04))} /><path d={pts(q as P[])} fill="url(#pn)" stroke="#090b14" strokeWidth={13} strokeLinejoin="round" /><path d={pts(q as P[])} fill="none" stroke="#6f7788" strokeWidth={2.4} opacity={0.65} /></g>;
        }))}
        <rect width={W} height={H} fill="url(#sun)" /><rect width={W} height={H} fill="url(#rip)" />
        <g transform={`translate(${CX} ${CY + wave(t, 3, 0.3) * 14}) rotate(${lean}) scale(1.02)`}>
          <g transform={`scale(${flap} 1)`}><Wing t={t} f={0} /></g>
          <g transform={`scale(${-flap} 1)`}><Wing t={t} f={0.5} /></g>
          <path d="M-6 -176C-30 -250 -70 -300 -118 -318M6 -176C30 -250 70 -300 118 -318" stroke="#0d0a10" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-120} cy={-319} r={11} fill="#0d0a10" /><circle cx={120} cy={-319} r={11} fill="#0d0a10" />
          <path d="M0 -190C34 -190 40 -140 30 -110C48 -70 44 -10 26 20C32 100 22 190 0 236C-22 190 -32 100 -26 20C-44 -10 -48 -70 -30 -110C-40 -140 -34 -190 0 -190Z" fill="url(#bd)" stroke="#0d0a10" strokeWidth={8} />
          {[-120, -60, 20, 62, 102, 140, 174].map((y) => <path key={y} d={`M-27 ${y}Q0 ${y + 12} 27 ${y}`} stroke="#0a070a" strokeWidth={6} fill="none" />)}
          {[-12, 12].map((x) => <circle key={x} cx={x} cy={-160} r={6} fill="#fff6dd" />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
