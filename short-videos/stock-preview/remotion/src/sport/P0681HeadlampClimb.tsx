import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, lerp, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(451), ST = seq(150, () => [r() * W, r() * 640, 0.7 + r() * 1.8, r()]);
const ZZ = [[240, 1030], [520, 975], [420, 915], [700, 862], [850, 884], [930, 800], [800, 752], [960, 700], [1110, 708], [1030, 628], [1150, 566], [1076, 505], [1166, 438], [1118, 372], [1176, 286]];
const SEG = ZZ.slice(1).map((b, i) => Math.hypot(b[0] - ZZ[i][0], b[1] - ZZ[i][1]) * (1 + i * 0.12)), TOT = SEG.reduce((a, b) => a + b, 0);
const at = (u: number) => { let d = clamp(u, 0, 0.9999) * TOT; for (let i = 0; i < SEG.length; i++) { if (d <= SEG[i]) return [lerp(ZZ[i][0], ZZ[i + 1][0], d / SEG[i]), lerp(ZZ[i][1], ZZ[i + 1][1], d / SEG[i])]; d -= SEG[i]; } return ZZ[14]; };
const sk = (seed: number, pk: number[][]) => { const q = mulberry32(seed), o: number[][] = []; pk.slice(1).forEach((b, i) => { const a = pk[i], n = Math.max(2, Math.round(Math.abs(b[0] - a[0]) / 34)); seq(n, (k) => o.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n) + (k ? (q() - 0.5) * 34 : 0)])); }); return pl([...o, pk[pk.length - 1], [1960, 1120], [-40, 1120]]); };
const M0 = sk(2, [[-40, 720], [240, 470], [420, 590], [660, 430], [860, 560], [1500, 500], [1700, 380], [1960, 560]]), M1 = sk(5, [[-40, 980], [320, 830], [640, 780], [900, 560], [1060, 380], [1176, 268], [1290, 400], [1440, 560], [1640, 720], [1960, 900]]), FR = sk(9, [[-40, 960], [200, 1010], [460, 1048], [800, 1066], [1300, 1060], [1600, 1010], [1960, 940]]);
/** Sungai lampu kepala mendaki gunung malam secara zigzag. */
export const P0681HeadlampClimb: React.FC = () => {
  const t = useT(), N = 110;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#040a1f'], [0.5, '#0f2450'], [0.85, '#33568c']]} /><G id="m1" s={[[0, '#16294f'], [1, '#070d1f']]} /><G id="gl" r s={[[0, '#fff3cf', 0.95], [0.25, '#ffd58a', 0.45], [1, '#ffc060', 0]]} /><G id="mo" r s={[[0, '#dfeaff', 0.5], [1, '#dfeaff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <path d="M-20 560C400 330 900 200 1940 60V190C1100 300 500 460 -20 700Z" fill="#8fb0e8" opacity={0.1} /><path d="M-20 600C400 390 900 260 1940 120V160C1100 290 500 440 -20 660Z" fill="#c9dcff" opacity={0.1} />
      {ST.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.4 + 0.35 * wave(t, 1 + (i % 3), p)} />)}
      <circle cx={420} cy={220} r={190} fill="url(#mo)" /><path d="M420 150A70 70 0 1 0 486 244A56 56 0 1 1 420 150Z" fill="#f3f7ff" />
      <path d={M0} fill="#1d3766" /><path d={M1} fill="url(#m1)" /><path d={pl([[1176, 268], [1130, 318], [1150, 340], [1168, 326], [1190, 352], [1226, 328]])} fill="#cfe0ff" opacity={0.75} />
      {seq(8, (i) => <path key={i} d={`M${1176 + (i - 3.5) * 26} ${330 + Math.abs(i - 3.5) * 26}L${1176 + (i - 3.5) * 130 + (i % 2) * 30} ${640 + i * 20}`} stroke="#3c5c98" strokeWidth={5} opacity={0.28} />)}
      <path d={pl(ZZ, false)} stroke="#4a6aa8" strokeWidth={5} fill="none" opacity={0.45} strokeLinejoin="round" />
      {seq(N, (i) => { const jit = (fr(i * 0.618) - 0.5) * 0.6, u = fr(t * 1 + (i + jit) / N), p = at(u), z = lerp(1, 0.24, u ** 0.7), b = 2 * Math.abs(wave(t, 20, i * 0.37)) * z * 3, o = clamp(u * 30) * clamp((1 - u) * 30), q = at(u + 0.004), d = q[0] > p[0] ? 1 : -1; return <g key={i} opacity={o}><circle cx={p[0]} cy={p[1] - 14 * z - b} r={27 * z} fill="url(#gl)" /><path d={`M${p[0]} ${p[1] - 14 * z - b}l${d * 62 * z} ${4 * z}l0 ${16 * z}Z`} fill="#ffe7b0" opacity={0.3} /><circle cx={p[0]} cy={p[1] - 14 * z - b} r={4.4 * z + 0.9} fill={i % 9 ? '#fffbea' : '#ffb07a'} /></g>; })}
      {/* gerbang puncak bercahaya */}
      <circle cx={1176} cy={262} r={90 + 8 * wave(t, 2)} fill="url(#gl)" opacity={0.7} /><path d="M1160 276V240H1192V276" stroke="#fff6dc" strokeWidth={5} fill="none" /><path d={`M1192 240l26 ${7 + 3 * wave(t, 4)}l-26 9Z`} fill="#ff8f5a" />
      <path d={FR} fill="#03060f" />{seq(40, (i) => { const x = i * 50 - 20, h = 50 + 70 * fr(i * 0.618), y = 1040 - 90 * Math.abs(i / 20 - 1) ** 2; return <path key={i} d={`M${x - h * 0.22} ${y + 50}L${x} ${y - h}L${x + h * 0.22} ${y + 50}Z`} fill="#03060f" />; })}
      {seq(3, (i) => { const u = fr(t + i / 3); return <ellipse key={i} cx={-500 + u * 2900} cy={760 + i * 80} rx={460} ry={34} fill="#b9ceff" opacity={0.1 * Math.sin(Math.PI * u)} />; })}
      <path d={`M0 0`} opacity={TAU * 0} />
    </Sv>
  );
};
