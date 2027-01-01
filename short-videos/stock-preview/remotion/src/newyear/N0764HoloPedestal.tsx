import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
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
const SL = Array.from({length: 27}, (_, i) => i);
/** Projektor hologram memaparkan 2028 berputar dengan imbasan cahaya. */
export const N0764HoloPedestal: React.FC = () => {
  const t = useT();
  const a = Math.sin(TAU * t) * 0.62, ca = Math.cos(a), sa = Math.sin(a), pj = (x: number, z: number) => { const X = x * ca + z * sa, Z = -x * sa + z * ca, s = 1400 / (1400 + Z); return [960 + X * s, s]; };
  const PTH = YR.map((d, n) => (d === 2 ? dig(2, 46) : dig(d, 60).concat([dig(d, 1)[0]])).map(([x, y]) => [-620 + n * 325 + x * 2.55, 120 + y * 3.1]));
  const ly = (q: number[][], z: number) => `M${q.map(([x, y]) => { const [X, s] = pj(x, z); return `${X.toFixed(1)} ${(400 + (y - 400) * s).toFixed(1)}`; }).join('L')}`, sc = 110 + 540 * (0.5 - 0.5 * Math.cos(TAU * t * 2)), fk = 0.9 + 0.1 * wave(t, 23);
  return (
    <AbsoluteFill style={{background: '#04141c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#0f4a5c" /><stop offset="1" stopColor="#031017" /></radialGradient><linearGradient id="b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#5ff0ff" stopOpacity="0.55" /><stop offset="1" stopColor="#5ff0ff" stopOpacity="0" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c2630" /><stop offset="0.4" stopColor="#4a7484" /><stop offset="1" stopColor="#0a1e27" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M960 800L${i * 320 - 1280} 1080`} stroke="#1d6476" strokeWidth={3} opacity={0.6} />)}{[820, 860, 920, 1000].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#1d6476" strokeWidth={3} opacity={0.5} />)}
<path d="M700 900L160 60H1760L1220 900Z" fill="url(#b)" opacity={0.6 * fk} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${760 + i * 80} 900L${260 + i * 280 + wave(t, 2, i * 0.2) * 40} 80`} stroke="#9ff8ff" strokeWidth={3} opacity={0.18 + 0.14 * wave(t, 6, i * 0.3)} />)}
<g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={fk}>{[70, 42, 14, -14, -42, -70].map((z, i) => PTH.map((q, n) => <path key={i + '-' + n} d={ly(q, z)} stroke={i === 5 ? '#d8fdff' : '#2fd8f0'} strokeWidth={i === 5 ? 13 : 7} opacity={i === 5 ? 1 : 0.26 + i * 0.09} />))}{PTH.map((q, n) => <path key={n} d={ly(q, -70)} stroke="#5ff0ff" strokeWidth={38} opacity={0.2} />)}{PTH.map((q, n) => q.filter((_, i) => i % 5 === 0).map(([x, y], i) => { const A = pj(x, -70), B = pj(x, 70); return <path key={n + '-' + i} d={`M${A[0]} ${400 + (y - 400) * A[1]}L${B[0]} ${400 + (y - 400) * B[1]}`} stroke="#5ff0ff" strokeWidth={3} opacity={0.5} />; }))}</g>
<path d={`M200 ${sc}H1720`} stroke="#eaffff" strokeWidth={5} opacity={0.75} /><rect x={200} y={sc - 50} width={1520} height={50} fill="#5ff0ff" opacity={0.1} />{SL.map((i) => <rect key={i} x={160} y={90 + i * 24 + md(t * 24 * 4, 24)} width={1600} height={5} fill="#04141c" opacity={0.28} />)}
<ellipse cx={960} cy={990} rx={440} ry={60} fill="#02090d" opacity={0.7} /><path d="M600 900V960Q960 1060 1320 960V900Z" fill="url(#m)" /><ellipse cx={960} cy={900} rx={360} ry={62} fill="#1d4452" /><ellipse cx={960} cy={896} rx={310} ry={48} fill="#0a2029" />{[290, 220, 150, 80].map((R, i) => <ellipse key={R} cx={960} cy={896} rx={R} ry={R * 0.155} fill="none" stroke="#7ff4ff" strokeWidth={7} opacity={0.3 + 0.6 * Math.max(0, wave(t, 6, i * 0.2))} />)}{Array.from({length: 13}, (_, i) => <rect key={i} x={690 + i * 42} y={962 + Math.sin((i / 12) * Math.PI) * 36} width={22} height={9} rx={4} fill={i % 3 ? '#2fd8f0' : '#ffb54a'} opacity={0.35 + 0.65 * Math.max(0, wave(t, 5, -i * 0.08))} />)}
{Array.from({length: 34}, (_, i) => { const u = md(i * 0.137 + t * 2), s = (((i * 37) % 41) / 20 - 1); return <rect key={i} x={960 + s * (280 + u * 420)} y={890 - u * 800} width={6 + (i % 3) * 3} height={6 + (i % 3) * 3} fill="#bff9ff" opacity={Math.sin(Math.PI * u) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
