import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Steampunk: perisai loyang berisi gear bersambung nisbah betul; tiga bolt mengunci mengikut giliran. */
const M = 7.2, X = 700, Y = 545; // modul gigi
const tooth = (n: number) => { const r = (n * M) / 2, o = r + M * 0.92, i = r - M * 1.1; let s = ''; for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, p = (Math.PI * 2) / n; ([[i, -0.3], [o, -0.14], [o, 0.14], [i, 0.3]] as number[][]).forEach(([q, d], j) => { const b = a + d * p; s += `${k || j ? 'L' : 'M'}${(Math.cos(b) * q).toFixed(1)} ${(Math.sin(b) * q).toFixed(1)}`; }); } return s + 'Z'; };
type Gr = {n: number; x: number; y: number; d: number; ph: number; c: number; sp: number};
// rantai gear: setiap anak diletak pada sudut dari induk; fasa supaya gigi masuk ke celah
const GE: Gr[] = [{n: 36, x: 0, y: 30, d: 1, ph: 0, c: 0, sp: 6}];
const add = (pi: number, n: number, deg: number, c: number, sp: number) => { const p = GE[pi], a = (deg * Math.PI) / 180, D = ((p.n + n) * M) / 2 + 0.6; const x = p.x + Math.cos(a) * D, y = p.y + Math.sin(a) * D, phP = (p.ph * Math.PI) / 180, th = Math.PI + a + ((a - phP) * p.n) / n + Math.PI / n; GE.push({n, x, y, d: -p.d, ph: (th * 180) / Math.PI, c, sp}); return GE.length - 1; };
const g1 = add(0, 18, -140, 1, 6), g2 = add(0, 24, -38, 2, 4); add(0, 18, 92, 1, 3); add(g1, 12, -84, 2, 3); add(g2, 12, -96, 1, 4); add(0, 12, 172, 2, 3); add(0, 12, 28, 1, 3);
const COL = [['#d9a441', '#8a5a1c', '#f4d489'], ['#b8703a', '#6b3a18', '#e6a870'], ['#9aa0a0', '#4e5555', '#d5dada']];
const SH = (k: number) => `M0 ${-405 * k}Q${120 * k} ${-335 * k} ${318 * k} ${-318 * k}Q${352 * k} ${40 * k} ${190 * k} ${262 * k}Q${110 * k} ${370 * k} 0 ${425 * k}Q${-110 * k} ${370 * k} ${-190 * k} ${262 * k}Q${-352 * k} ${40 * k} ${-318 * k} ${-318 * k}Q${-120 * k} ${-335 * k} 0 ${-405 * k}Z`;
const R = mulberry32(295), DU = Array.from({length: 46}, () => ({x: R() * W, y: R() * H, r: 1.5 + R() * 3, p: R(), k: 1 + Math.floor(R() * 2)}));
const RV = [[-268, -278], [268, -278], [-304, -120], [304, -120], [-276, 70], [276, 70], [-190, 222], [190, 222], [-84, 334], [84, 334], [-130, -324], [130, -324]];

export const Y295ClockworkShield: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  // gear utama berputar satu gigi-jarak x 12 (1/3 pusingan; jejari 6 → simetri); 36 gigi → 120°
  const A = 120 * t, ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * x * (x * (6 * x - 15) + 10); }, lock = (i: number) => ss((t - 0.12 - i * 0.1) / 0.07) * (1 - ss((t - 0.8 - i * 0.03) / 0.07)), all = ss((t - 0.4) / 0.05) * (1 - ss((t - 0.78) / 0.05));
  const gear = (g: Gr, i: number) => { const [c, d, l] = COL[g.c], r = (g.n * M) / 2, ang = g.ph + (g.d * A * 36) / g.n, ri = r * 0.76, rh = r * 0.26; return <g key={i} transform={`translate(${g.x} ${g.y})`}><g transform="translate(7 11)" opacity={0.45}><circle r={r} fill="#140a04" /></g><g transform={`rotate(${ang})`}><path d={tooth(g.n)} fill={c} stroke={d} strokeWidth={2} /><circle r={ri} fill={d} /><circle r={ri - 5} fill="#24140a" />{Array.from({length: g.sp}, (_, k) => <path key={k} transform={`rotate(${(k * 360) / g.sp})`} d={`M${-r * 0.075} 0L${-r * 0.05} ${-ri}H${r * 0.05}L${r * 0.075} 0Z`} fill={c} stroke={d} strokeWidth={1.5} />)}<circle r={rh} fill={c} stroke={d} strokeWidth={2.5} /></g><path d={`M${-r * 0.86 * 0.94} ${-r * 0.3}A${r * 0.88} ${r * 0.88} 0 0 1 ${r * 0.1} ${-r * 0.87}`} stroke={l} strokeWidth={r * 0.045} fill="none" strokeLinecap="round" opacity={0.85} /><circle r={rh * 0.55} fill={l} /><circle r={rh * 0.36} fill={d} /></g>; };
  return (
    <AbsoluteFill style={{background: '#241509'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.36" cy="0.45" r="0.85"><stop offset="0" stopColor="#7a4a24" /><stop offset="0.5" stopColor="#43270f" /><stop offset="1" stopColor="#170c04" /></radialGradient><linearGradient id="br" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fbe3a0" /><stop offset="0.3" stopColor="#c98f35" /><stop offset="0.55" stopColor="#f0cb74" /><stop offset="0.8" stopColor="#8d5c1d" /><stop offset="1" stopColor="#d8a548" /></linearGradient><linearGradient id="st" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f3f6f6" /><stop offset="0.4" stopColor="#a9b2b2" /><stop offset="1" stopColor="#525b5b" /></linearGradient><radialGradient id="in"><stop offset="0" stopColor="#4a2c14" /><stop offset="1" stopColor="#1c0f06" /></radialGradient><radialGradient id="gr"><stop offset="0" stopColor="#7dffc0" stopOpacity="0.75" /><stop offset="1" stopColor="#7dffc0" stopOpacity="0" /></radialGradient><clipPath id="c"><path d={SH(0.87)} /></clipPath><clipPath id="c2"><path d={SH(1.02)} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* plat dinding berpaku */}
        {[0, 1, 2, 3].map((i) => <g key={i} opacity={0.5}><path d={`M${i * 520 - 60} 0V1080`} stroke="#120903" strokeWidth={5} /><path d={`M${i * 520 - 56} 0V1080`} stroke="#8a5a2c" strokeWidth={2} />{[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={i * 520 - 34} cy={60 + j * 192} r={8} fill="#8a5a2c" />)}</g>)}
        {/* paip dan tolok */}
        <path d="M1920 940H1240Q1190 940 1190 890V800Q1190 760 1150 760H980" stroke="#7a4520" strokeWidth={38} fill="none" /><path d="M1920 932H1240Q1198 932 1198 886V800" stroke="#c98350" strokeWidth={8} fill="none" />{[[1320, 940], [1720, 940], [1190, 846]].map(([x, y], i) => <rect key={i} x={x - (i < 2 ? 15 : 28)} y={y - (i < 2 ? 28 : 15)} width={i < 2 ? 30 : 56} height={i < 2 ? 56 : 30} rx={5} fill="#d9a441" stroke="#6b4514" strokeWidth={3} />)}
        <g transform="translate(1520 872)"><circle r={76} fill="url(#br)" /><circle r={61} fill="#f7ecd2" />{Array.from({length: 11}, (_, i) => <path key={i} transform={`rotate(${-120 + i * 24})`} d="M0 -56V-44" stroke={i > 7 ? '#c23a22' : '#3a2410'} strokeWidth={4.5} />)}<g transform={`rotate(${-62 + 82 * all + 4 * wave(t, 9)})`}><path d="M-4 12L0 -46L4 12Z" fill="#c23a22" /></g><circle r={8} fill="#3a2410" /></g>
        {/* wap */}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + i / 5) % 1; return <circle key={i} cx={1720 + 40 * Math.sin(u * 5 + i)} cy={910 - 260 * u} r={18 + 62 * u} fill="#e8d6bc" opacity={0.17 * Math.sin(Math.PI * u)} />; })}
        <g transform={`translate(${X} ${Y})`}>
          <path d={SH(1.06)} fill="#0d0602" opacity={0.55} transform="translate(22 30)" /><path d={SH(1.06)} fill="#6b4514" /><path d={SH(1.04)} fill="url(#br)" /><path d={SH(0.9)} fill="#6b4514" /><path d={SH(0.87)} fill="url(#in)" />
          <g clipPath="url(#c)">{GE.slice(1).map(gear)}{gear(GE[0], 0)}</g>
          {/* bolt */}
          {[[-1, -120], [1, -120], [0, 0]].map(([s, y], i) => { const k = lock(i); return s ? <g key={i} transform={`translate(${s * (330 - 0)} ${y - 60}) scale(${s} 1)`}><rect x={-96 + 0} y={-32} width={86} height={64} rx={7} fill="url(#br)" stroke="#5c3a10" strokeWidth={3} /><rect x={-68} y={-17} width={106 + 78 * k} height={34} rx={9} fill="url(#st)" stroke="#2f3636" strokeWidth={2.5} /><rect x={-82} y={-25} width={36} height={50} rx={5} fill="#a8742a" /><circle cx={-64} r={7} fill={k > 0.9 ? '#7dffc0' : '#5c3a10'} /></g> : <g key={i} transform="translate(0 372)"><rect x={-38} y={-66} width={76} height={70} rx={7} fill="url(#br)" stroke="#5c3a10" strokeWidth={3} /><rect x={-18} y={-34} width={36} height={78 + 62 * k} rx={9} fill="url(#st)" stroke="#2f3636" strokeWidth={2.5} /><rect x={-28} y={-58} width={56} height={32} rx={5} fill="#a8742a" /><circle cy={-42} r={7} fill={k > 0.9 ? '#7dffc0' : '#5c3a10'} /></g>; })}
          {RV.map(([x, y], i) => <g key={i} transform={`translate(${x * 1.012} ${y * 1.012})`}><circle r={12} fill="#6b4514" /><circle r={9.5} cx={-1} cy={-1.5} fill="#f0cb74" /><circle r={4} cx={-3} cy={-4} fill="#fff3cf" /></g>)}
          {/* permata tengah */}
          <g transform="translate(0 30)"><circle r={150} fill="url(#gr)" opacity={0.12 + 0.75 * all} /><circle r={60} fill="#6b4514" /><circle r={55} fill="url(#br)" /><circle r={42} fill={all > 0.5 ? '#1f8f62' : '#4a3420'} /><circle r={42} fill="#7dffc0" opacity={0.5 * all} /><path d="M-19 1L-5 15L21 -14" stroke="#fff3cf" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.3 + 0.7 * all} /><path d="M-30 -18A35 35 0 0 1 -6 -34" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} /></g>
          <g clipPath="url(#c2)"><path d="M-120 -480H-20L-260 480H-360Z" fill="#fff6d8" opacity={0.1} transform={`translate(${-500 + 1400 * ((t * 1 + 0.35) % 1)} 0)`} /></g>
        </g>
        {DU.map((d, i) => <circle key={i} cx={d.x + 30 * wave(t, d.k, d.p)} cy={d.y + 22 * wave(t, 1, d.p + 0.3)} r={d.r} fill="#ffd98a" opacity={0.22 + 0.2 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
