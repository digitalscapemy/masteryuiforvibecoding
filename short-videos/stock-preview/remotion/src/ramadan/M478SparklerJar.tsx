import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro bunga api tangan menyala dalam balang pasir di beranda malam, percikan bercabang. */
type S = {a: number; L: number; p: number; k: number; f: number; w: number; g: number};
const mk = (seed: number, n: number, lo: number, hi: number): S[] => { const r = mulberry32(seed); return Array.from({length: n}, () => ({a: r() * TAU, L: lo + r() ** 1.5 * (hi - lo), p: r(), k: 5 + Math.floor(r() * 5), f: r(), w: 0.7 + r() * 0.9, g: 20 + r() * 60})); };
const S1 = mk(5, 250, 70, 330), S2 = mk(9, 130, 40, 190), S3 = mk(14, 110, 40, 170);
const BOK = (() => { const r = mulberry32(48); return Array.from({length: 40}, () => ({x: r() * W, y: 120 + r() * 620, s: 22 + r() * 66, c: ['#ff9d3c', '#ffc870', '#ff6d4a', '#6fa8ff', '#ffe2a6'][Math.floor(r() * 5)], o: 0.06 + r() * 0.17, p: r()})); })();
const sparks = (sp: S[], X: number, Y: number, t: number, m: number) => {
  const d = ['', '', ''], tips: string[] = [];
  for (const s of sp) {
    const u = (t * s.k + s.p) % 1, cyc = Math.floor(t * s.k + s.p) % s.k, a = s.a + cyc * 2.399, e = 1 - (1 - u) ** 2, e0 = Math.max(0, 1 - (1 - Math.max(0, u - 0.2)) ** 2), L = s.L * m * (0.7 + 0.3 * Math.cos(cyc * 5 + s.f * 9));
    const x = X + Math.cos(a) * L * e, y = Y + Math.sin(a) * L * e + s.g * u * u, x0 = X + Math.cos(a) * L * e0, y0 = Y + Math.sin(a) * L * e0 + s.g * Math.max(0, u - 0.2) ** 2, b = u < 0.45 ? 0 : u < 0.75 ? 1 : 2;
    d[b] += `M${x0.toFixed(1)} ${y0.toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`;
    if (u > 0.55 && s.f > 0.35) { const v = (u - 0.55) / 0.45, l = 34 * m * (0.6 + s.f) * Math.sin(Math.PI * v); for (let k = 0; k < 5; k++) { const q = a + (k - 2) * 0.62; tips.push(`M${(x + Math.cos(q) * l * v).toFixed(1)} ${(y + Math.sin(q) * l * v).toFixed(1)}L${(x + Math.cos(q) * l).toFixed(1)} ${(y + Math.sin(q) * l).toFixed(1)}`); } }
  }
  return {d, tips: tips.join('')};
};
const Spk: React.FC<{sp: S[]; x: number; y: number; t: number; m: number; ph: number}> = ({sp, x, y, t, m, ph}) => {
  const q = sparks(sp, x, y, t, m), fl = 1 + 0.1 * wave(t, 23, ph) + 0.07 * wave(t, 37, ph * 2);
  return (
    <g strokeLinecap="round" fill="none">
      <circle cx={x} cy={y} r={430 * m * fl} fill="url(#g2)" opacity={0.75} /><circle cx={x} cy={y} r={170 * m * fl} fill="url(#g1)" />
      <path d={q.d.join('')} stroke="#ff9c33" strokeWidth={9 * m} opacity={0.16} /><path d={q.d[2]} stroke="#ff8a2a" strokeWidth={2.2 * m} opacity={0.75} /><path d={q.d[1]} stroke="#ffc65a" strokeWidth={3 * m} opacity={0.92} /><path d={q.d[0]} stroke="#fff6d2" strokeWidth={3.6 * m} />
      <path d={q.tips} stroke="#ffe2a0" strokeWidth={2.4 * m} opacity={0.95} />
      <circle cx={x} cy={y} r={34 * m * fl} fill="#fffdf0" /><circle cx={x} cy={y} r={52 * m * fl} fill="#fff1b8" opacity={0.5} />
    </g>
  );
};

export const M478SparklerJar: React.FC = () => {
  const t = useT(), JX = 1290, JY = 900, A = [1250, 340], B = [1520, 452], C = [1070, 480];
  const smoke = Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1; return <ellipse key={i} cx={1260 + 60 * Math.sin(u * 5 + i) + u * 60} cy={300 - u * 330} rx={50 + u * 150} ry={36 + u * 90} fill="url(#sm)" opacity={0.36 * Math.sin(Math.PI * u)} />; });
  const stick = (p: number[], bx: number, k: string) => <g key={k}><path d={`M${bx} ${JY - 40}L${p[0]} ${p[1]}`} stroke="#2b1a14" strokeWidth={7} strokeLinecap="round" /><path d={`M${bx + (p[0] - bx) * 0.62} ${JY - 40 + (p[1] - JY + 40) * 0.62}L${p[0]} ${p[1]}`} stroke="#6b5a55" strokeWidth={15} strokeLinecap="round" /><path d={`M${bx + (p[0] - bx) * 0.86} ${JY - 40 + (p[1] - JY + 40) * 0.86}L${p[0]} ${p[1]}`} stroke="#ff9a3c" strokeWidth={13} strokeLinecap="round" /><path d={`M${bx - 2} ${JY - 40}L${p[0] - 2} ${p[1]}`} stroke="#ffc98a" strokeWidth={2} opacity={0.6} /></g>;
  return (
    <AbsoluteFill style={{background: '#0a0710'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".66" cy=".36" r=".8"><stop offset="0" stopColor="#5a2c1c" /><stop offset=".45" stopColor="#23131d" /><stop offset="1" stopColor="#08060f" /></radialGradient>
          <radialGradient id="g1"><stop offset="0" stopColor="#fffbe2" /><stop offset=".3" stopColor="#ffd87a" stopOpacity=".7" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient><radialGradient id="g2"><stop offset="0" stopColor="#ffb347" stopOpacity=".55" /><stop offset=".5" stopColor="#ff7a22" stopOpacity=".16" /><stop offset="1" stopColor="#ff7a22" stopOpacity="0" /></radialGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#ffd9b0" stopOpacity=".5" /><stop offset="1" stopColor="#ffd9b0" stopOpacity="0" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4526" /><stop offset=".3" stopColor="#3d2016" /><stop offset="1" stopColor="#120a0c" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".6" /><stop offset=".12" stopColor="#ffe9c8" stopOpacity=".12" /><stop offset=".5" stopColor="#fff" stopOpacity=".05" /><stop offset=".88" stopColor="#ffe9c8" stopOpacity=".14" /><stop offset="1" stopColor="#ffc987" stopOpacity=".6" /></linearGradient>
          <linearGradient id="sa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6cf94" /><stop offset="1" stopColor="#8a5830" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <g key={i}><circle cx={b.x} cy={b.y + 6 * wave(t, 1, b.p)} r={b.s} fill={b.c} opacity={b.o * (0.8 + 0.3 * wave(t, 2, b.p))} /><circle cx={b.x} cy={b.y + 6 * wave(t, 1, b.p)} r={b.s} fill="none" stroke={b.c} strokeWidth={2.5} opacity={b.o * 1.3} /></g>)}
        {smoke}
        <rect y={930} width={W} height={150} fill="url(#tb)" /><g stroke="#1c0d09" strokeWidth={4} opacity={0.6}><path d={`M0 976H${W}M0 1030H${W}`} /></g><path d={`M0 932H${W}`} stroke="#ffb871" strokeWidth={3} opacity={0.5} /><ellipse cx={1290} cy={985} rx={560} ry={52} fill="#ffad55" opacity={0.26 + 0.05 * wave(t, 23)} />
        <ellipse cx={JX} cy={1016} rx={190} ry={18} fill="#070406" opacity={0.7} />
        {/* balang */}
        <path d={`M${JX - 152} 830Q${JX} 850 ${JX + 152} 822V980Q${JX + 150} 1012 ${JX + 112} 1014H${JX - 112}Q${JX - 150} 1012 ${JX - 152} 980Z`} fill="url(#sa)" /><path d={`M${JX - 152} 880Q${JX - 40} 860 ${JX + 40} 886T${JX + 152} 872V920Q${JX + 40} 936 ${JX - 40} 910T${JX - 152} 930Z`} fill="#d9874c" opacity={0.55} /><ellipse cx={JX} cy={834} rx={150} ry={15} fill="#ffdca6" />
        {stick(C, JX - 50, 'c')}{stick(B, JX + 46, 'b')}{stick(A, JX - 6, 'a')}
        <path d={`M${JX - 128} 640C${JX - 128} 680 ${JX - 158} 686 ${JX - 158} 730V980Q${JX - 156} 1020 ${JX - 114} 1022H${JX + 114}Q${JX + 156} 1020 ${JX + 158} 980V730C${JX + 158} 686 ${JX + 128} 680 ${JX + 128} 640Z`} fill="url(#gs)" stroke="#ffdcae" strokeWidth={2.5} strokeOpacity={0.55} /><ellipse cx={JX} cy={640} rx={130} ry={13} fill="none" stroke="#ffe9c8" strokeWidth={5} opacity={0.75} /><path d={`M${JX - 130} 660Q${JX} 682 ${JX + 130} 660`} stroke="#ffe0b0" strokeWidth={2.5} fill="none" opacity={0.5} /><path d={`M${JX - 132} 740V960`} stroke="#fff3dc" strokeWidth={10} strokeLinecap="round" opacity={0.45} /><path d={`M${JX + 138} 750V900`} stroke="#ffcf94" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
        <path d={`M${JX - 156} 706Q${JX} 736 ${JX + 156} 706`} stroke="#c9a06a" strokeWidth={9} fill="none" /><g transform={`translate(${JX} 730)`}><path d="M0 -4C-34 -34 -62 -14 -42 8C-26 20 -8 8 0 -4C34 -34 62 -14 42 8C26 20 8 8 0 -4L-26 52M0 -4L22 54" stroke="#d9b07a" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        <Spk sp={S3} x={C[0]} y={C[1]} t={t} m={0.72} ph={0.6} /><Spk sp={S2} x={B[0]} y={B[1]} t={t} m={0.86} ph={0.3} /><Spk sp={S1} x={A[0]} y={A[1]} t={t} m={1.15} ph={0} />
      </svg>
    </AbsoluteFill>
  );
};
