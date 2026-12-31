import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tasik beku dari atas: retakan ais merebak dari timbunan syiling berat, kepingan ais bergerak dan air gelap kelihatan, kemudian membeku semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(384), CX = 690, CY = 540;
// kepingan kutub: jejari cincin × sektor
const NA = 13, RS = [0, 120, 230, 370, 560, 830];
const ang = Array.from({length: NA}, (_, i) => ((i + (r() - 0.5) * 0.5) / NA) * TAU);
const nod = RS.map((R, j) => ang.map((a, i) => { const q = R * (1 + (r() - 0.5) * 0.24), b = a + (j % 2 ? 0.12 : -0.08) + (r() - 0.5) * 0.12; void i; return [Math.cos(b) * q, Math.sin(b) * q * 0.96]; }));
const PC: {p: number[][]; c: number[]; j: number; s: number; f: number}[] = [];
for (let j = 0; j < RS.length - 1; j++) for (let i = 0; i < NA; i++) { const k = (i + 1) % NA, p = j ? [nod[j][i], nod[j][k], nod[j + 1][k], nod[j + 1][i]] : [[0, 0], nod[1][i], nod[1][k]]; PC.push({p, c: [p.reduce((a, v) => a + v[0], 0) / p.length, p.reduce((a, v) => a + v[1], 0) / p.length], j, s: r() * 2 - 1, f: r()}); }
const FR = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, l: 40 + r() * 260, a: r() * 180, w: 1 + r() * 3.6, o: 0.12 + r() * 0.35}));
const BUB = Array.from({length: 120}, () => ({x: r() * W, y: r() * H, s: 3 + r() * 13, o: 0.14 + r() * 0.3}));
const CO = Array.from({length: 17}, (_, i) => ({a: i * 2.4, q: Math.sqrt(i / 17) * 84, h: Math.max(0, 5 - Math.floor(Math.sqrt(i) * 1.15))}));
export const W384ThinIce: React.FC = () => {
  const t = useT(), z = (t + 0.4) % 1, g = ss((z - 0.1) / 0.5) * (1 - ss((z - 0.78) / 0.2)), sk = 3 * wave(t, 30) * Math.exp(-(((z - 0.16) / 0.05) ** 2)) + 3 * wave(t, 26) * Math.exp(-(((z - 0.32) / 0.04) ** 2));
  return (
    <AbsoluteFill style={{background: '#c4e2ef'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b384" cx=".36" cy=".5" r=".85"><stop offset="0" stopColor="#7fbfd9" /><stop offset=".5" stopColor="#b9dfec" /><stop offset="1" stopColor="#eaf6fa" /></radialGradient><radialGradient id="w384"><stop offset="0" stopColor="#041a30" /><stop offset=".75" stopColor="#0c3d5e" /><stop offset="1" stopColor="#16577c" /></radialGradient><radialGradient id="c384" cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#fff4bd" /><stop offset=".5" stopColor="#f0b93c" /><stop offset="1" stopColor="#a86e16" /></radialGradient><radialGradient id="s384"><stop offset="0" stopColor="#072338" stopOpacity=".7" /><stop offset="1" stopColor="#072338" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b384)" />
      <g transform={`translate(${sk} ${sk * 0.6})`}>
        {BUB.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s} fill="#fff" opacity={b.o} />)}{FR.map((f, i) => <path key={i} d={`M${-f.l / 2} 0q${f.l * 0.3} ${f.w * 4} ${f.l * 0.55} ${-f.w}t${f.l * 0.45} ${f.w * 2}`} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} stroke={i % 4 ? '#ffffff' : '#5fa3c2'} strokeWidth={f.w} fill="none" opacity={f.o} strokeLinecap="round" />)}
        {/* air gelap di bawah kepingan */}
        <g transform={`translate(${CX} ${CY})`}>
          {PC.map((q, i) => { const st = [0, 0.1, 0.26, 0.46, 0.66][q.j], k = ss((g - st) / 0.34); if (k <= 0) return null; const out = 1 + k * (0.1 - q.j * 0.012), sh = q.j === 0 ? 0.2 : 1; const P = q.p.map(([x, y]) => [(x - q.c[0]) * (1 + k * 0.04) + q.c[0], (y - q.c[1]) * (1 + k * 0.04) + q.c[1]]); void out; void sh; return <path key={i} d={`M${P.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`} fill="url(#w384)" stroke="#0c3d5e" strokeWidth={5 * k} strokeLinejoin="round" />; })}
          {PC.map((q, i) => { const st = [0, 0.1, 0.26, 0.46, 0.66][q.j], k = ss((g - st) / 0.34); if (k <= 0) return null; const sc = 1 - k * (0.13 - q.j * 0.014), dr = k * (10 + q.f * 9), l = Math.hypot(q.c[0], q.c[1]) || 1, bob = k * 3 * wave(t, 2, q.f); return <g key={i} transform={`translate(${q.c[0] + (q.c[0] / l) * dr * 0.7 + bob} ${q.c[1] + (q.c[1] / l) * dr * 0.7 - bob}) rotate(${q.s * k * 5}) scale(${sc})`}><path d={`M${q.p.map(([x, y]) => `${(x - q.c[0]).toFixed(1)} ${(y - q.c[1]).toFixed(1)}`).join('L')}Z`} fill="#5fa3c2" transform={`translate(${5 * k} ${7 * k})`} /><path d={`M${q.p.map(([x, y]) => `${(x - q.c[0]).toFixed(1)} ${(y - q.c[1]).toFixed(1)}`).join('L')}Z`} fill={['#b9dfec', '#cdeaf3', '#c2e4ef', '#d8eff6', '#e2f3f8'][q.j]} stroke="#fff" strokeWidth={5} strokeLinejoin="round" /><path d={`M${-26 + q.s * 20} -14l34 10 26 -16`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" /></g>; })}
          {/* hujung retakan halus mendahului */}
          {ang.map((a, i) => { const L = 60 + ss(g * 1.25) * 900, n = 9; return g > 0.004 ? <path key={i} d={`M${Array.from({length: n + 1}, (_, k) => { const R = (k / n) * L, b = a + 0.05 * Math.sin(k * 2.3 + i * 1.7); return `${(Math.cos(b) * R).toFixed(1)} ${(Math.sin(b) * R * 0.96).toFixed(1)}`; }).join('L')}`} stroke="#f7fdff" strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.9 * Math.min(1, g * 8)} /> : null; })}
          {/* syiling */}<ellipse cx={24} cy={34} rx={210} ry={180} fill="url(#s384)" /><g transform={`translate(0 ${g * 5}) rotate(${g * 7 + 1.2 * wave(t, 2) * g}) scale(${1 - g * 0.05})`}>{CO.map((c, i) => ({...c, i, x: Math.cos(c.a) * c.q * 1.25, y: Math.sin(c.a) * c.q * 1.1})).sort((a, b) => a.h - b.h).map((c) => Array.from({length: c.h + 1}, (_, k) => <g key={`${c.i}${k}`} transform={`translate(${c.x - k * 3.2} ${c.y - k * 6.4})`}><circle r={40} cx={3} cy={5} fill="#7a4c0e" opacity={0.75} /><circle r={40} fill="url(#c384)" /><circle r={27} fill="none" stroke="#b67d1d" strokeWidth={4} />{k === c.h && <path d="M-26 -14A30 30 0 0 1 4 -30" stroke="#fffbe0" strokeWidth={5} fill="none" strokeLinecap="round" />}</g>))}</g>
        </g>
      </g>
      {/* salji ditiup merentas ais */}
      {Array.from({length: 15}, (_, i) => { const q = (t * (1 + (i % 2)) + i * 0.381) % 1, y = 40 + i * 72; return <path key={i} d={`M${-520 + q * (W + 700)} ${y}q90 -18 190 0t210 -10`} stroke="#fff" strokeWidth={6 + (i % 4) * 5} strokeLinecap="round" fill="none" opacity={0.26 * Math.sin(q * Math.PI)} />; })}
      {/* kesan luncur kasut ais di kanan */}
      <g fill="none" stroke="#fff" strokeWidth={5} opacity={0.75} strokeLinecap="round"><path d="M1390 -20C1500 200 1840 240 1760 460S1420 640 1560 860S1860 980 1940 960" /><path d="M1410 -20C1520 186 1862 230 1780 466S1444 640 1580 850S1866 966 1940 944" /></g><g opacity={0}>{TAU}</g>
    </svg></AbsoluteFill>
  );
};
