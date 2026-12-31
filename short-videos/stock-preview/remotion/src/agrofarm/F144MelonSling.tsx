import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Line art satu warna: tembikai wangi tergantung dalam jaring; urat kulit terlukis sendiri dan sulur berpilin. Ruang teks kiri. */
const INK = '#14533f', CX = 1310, CY = 610, R = 262;
type L = {d: string; len: number; o: number; w: number};
const NET: L[] = (() => { // urat bercabang: grid heks terherot diproyek ke sfera
  const r = mulberry32(9), o: L[] = [], P: Record<string, [number, number]> = {}, nx = 15, ny = 13, pt = (i: number, j: number): [number, number] => { const k = `${i},${j}`; if (!P[k]) P[k] = [i + (j % 2 ? 0.5 : 0) + (r() - 0.5) * 0.56, j * 0.88 + (r() - 0.5) * 0.5]; return P[k]; };
  const pr = ([x, y]: [number, number]) => { const u = ((x - nx / 2) / (nx / 2)) * 1.32, v = ((y - (ny * 0.88) / 2) / ((ny * 0.88) / 2)) * 1.28; return [CX + Math.sin(u) * Math.cos(v) * R, CY + Math.sin(v) * R * 0.98, Math.abs(u) < 1.4 && Math.abs(v) < 1.36 ? 1 : 0]; };
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) for (const [a, b] of [[1, 0], [j % 2 ? 1 : 0, 1], [j % 2 ? 0 : -1, 1]]) { if (r() < 0.22) continue; const p = pr(pt(i, j)), q = pr(pt(i + a, j + b)); if (!p[2] || !q[2]) continue; const len = Math.hypot(q[0] - p[0], q[1] - p[1]); if (len < 6 || len > 95) continue; const mx = (p[0] + q[0]) / 2 + (r() - 0.5) * 16, my = (p[1] + q[1]) / 2 + (r() - 0.5) * 16; o.push({d: `M${p[0].toFixed(1)} ${p[1].toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, len: len * 1.15, o: Math.hypot((p[0] - CX) / R, (p[1] - (CY - R)) / (2 * R)) * 0.72 + r() * 0.18, w: 3 + r() * 3.4}); }
  return o;
})();
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number; f?: string}> = ({x, y, a, s, t, p, f = '#bfe6d0'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 5}) scale(${s})`}><path d="M0 0C-30 -26 -92 -20 -120 -62C-150 -70 -160 -108 -138 -134C-150 -170 -112 -200 -82 -190C-66 -226 -24 -234 0 -210C24 -234 66 -226 82 -190C112 -200 150 -170 138 -134C160 -108 150 -70 120 -62C92 -20 30 -26 0 0Z" fill={f} stroke={INK} strokeWidth={5.4} strokeLinejoin="round" /><path d="M0 0V-196M0 -14C-40 -40 -84 -46 -118 -84M0 -14C40 -40 84 -46 118 -84M0 -44C-28 -86 -66 -120 -80 -168M0 -44C28 -86 66 -120 80 -168M-48 -46L-60 -86M48 -46L60 -86M-40 -104L-24 -148M40 -104L24 -148" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" /></g>
);
const Tendril: React.FC<{x: number; y: number; t: number; p: number; k: number; s: number}> = ({x, y, t, p, k, s}) => { const tw = 2.4 + 0.9 * wave(t, 1, p); let d = 'M0 0'; for (let i = 1; i <= 90; i++) { const u = i / 90, a = u * tw * 6.28, r = 60 * (1 - u) ** 0.8; d += `L${(k * (70 * Math.min(1, u * 2.4) + Math.sin(a) * r * 0.55 * Math.min(1, u * 3))).toFixed(1)} ${(u * 118 + (1 - Math.cos(a)) * r * 0.5 * Math.min(1, u * 3)).toFixed(1)}`; } return <path d={d} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />; };

export const F144MelonSling: React.FC = () => {
  const t = useT(), pr = t < 0.5 ? 1 - sm((t - 0.16) / 0.26) : sm((t - 0.48) / 0.44), sw = wave(t, 1, 0.1) * 2.4;
  const ball = (u: number, v: number) => [CX + Math.sin(u) * Math.cos(v) * (R + 9), CY + Math.sin(v) * (R + 9)];
  return (
    <AbsoluteFill style={{background: '#dff3e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="mc"><circle cx={CX} cy={CY} r={R} /></clipPath><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><path d="M0 6H12" stroke={INK} strokeWidth="2.2" opacity="0.55" /></pattern><linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0.3" stopColor="#dff3e6" stopOpacity="1" /><stop offset="0.6" stopColor="#dff3e6" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="#dff3e6" /><circle cx={CX} cy={560} r={500 + wave(t, 1) * 6} fill="#c8ead6" />
        {/* rumah hijau perspektif */}
        <g stroke={INK} strokeWidth={2.4} fill="none" opacity={0.36}>{[1, 0.74, 0.55, 0.41].map((s, i) => <path key={i} d={`M${1310 - 900 * s} ${620 + 520 * s}V${620 - 210 * s}Q1310 ${620 - 900 * s} ${1310 + 900 * s} ${620 - 210 * s}V${620 + 520 * s}`} />)}{[-1, -0.62, -0.24, 0.24, 0.62, 1].map((k) => <path key={k} d={`M${1310 + 900 * k} ${620 - 210 - (1 - k * k) * 345}L${1310 + 369 * k} ${620 - 86 - (1 - k * k) * 141}`} />)}<path d="M410 1140L941 833M2210 1140L1679 833" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${941 + i * 123} 833V${620 - 86 - (1 - ((i - 3) / 3) ** 2) * 141}`} />)}</g>
        <rect width={W} height={H} fill="url(#fd)" />
        {/* dawai atas + batang menjalar */}
        <path d="M620 92H1920" stroke={INK} strokeWidth={5} /><path d={`M1960 210C1800 60 1660 160 1560 100C1460 46 1380 150 1290 104C1180 50 1080 140 960 96C900 76 850 96 800 128`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M1960 210C1800 60 1660 160 1560 100C1460 46 1380 150 1290 104C1180 50 1080 140 960 96C900 76 850 96 800 128`} stroke="#bfe6d0" strokeWidth={7.5} fill="none" strokeLinecap="round" />
        <Leaf x={1000} y={104} a={-154} s={0.94} t={t} p={0.2} /><Leaf x={1660} y={130} a={158} s={1.05} t={t} p={0.6} f="#a4dabc" /><Leaf x={1810} y={120} a={-172} s={0.86} t={t} p={0.9} /><Leaf x={1130} y={96} a={-20} s={0.5} t={t} p={0.4} f="#a4dabc" /><Leaf x={1500} y={84} a={24} s={0.52} t={t} p={0.75} />
        <Tendril x={880} y={92} t={t} p={0} k={-1} s={1.1} /><Tendril x={1744} y={118} t={t} p={0.35} k={1} s={1.05} /><Tendril x={1118} y={106} t={t} p={0.6} k={-1} s={0.86} />
        <g transform={`rotate(${sw} ${CX} 92)`}>
          {/* tali jaring belakang */}
          <g stroke={INK} strokeWidth={3} fill="none" opacity={0.5}>{[-0.7, -0.25, 0.25, 0.7].map((u) => { const [x, y] = ball(u, -0.75); return <path key={u} d={`M${CX} 92L${x} ${y}`} />; })}</g>
          <path d={`M${CX + 6} 104C${CX + 26} 170 ${CX - 20} 250 ${CX} ${CY - R + 8}`} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" /><path d={`M${CX + 6} 104C${CX + 26} 170 ${CX - 20} 250 ${CX} ${CY - R + 8}`} stroke="#bfe6d0" strokeWidth={8} fill="none" strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={R} fill="#eefaf0" stroke={INK} strokeWidth={8} />
          <g clipPath="url(#mc)"><path d={`M${CX + 90} ${CY - R}A${R * 1.06} ${R * 1.06} 0 0 1 ${CX - 90} ${CY + R}H${CX + R}V${CY - R}Z`} fill="url(#ln)" />{[-0.95, -0.55, -0.18, 0.2, 0.58, 0.96].map((u) => <path key={u} d={`M${CX} ${CY - R}Q${CX + Math.sin(u) * R * 1.9} ${CY} ${CX} ${CY + R}`} stroke="#8fcfac" strokeWidth={9} fill="none" opacity={0.6} />)}
            {NET.map((l, i) => { const k = sm((pr * 1.12 - l.o) / 0.13); return k > 0.004 ? <g key={i} fill="none" strokeLinecap="round"><path d={l.d} stroke={INK} strokeWidth={l.w + 5} strokeDasharray={`${l.len * k} 400`} /><path d={l.d} stroke="#eefaf0" strokeWidth={l.w} strokeDasharray={`${l.len * k} 400`} /></g> : null; })}
            <path d={`M${CX - R * 0.72} ${CY - R * 0.24}A${R * 0.78} ${R * 0.78} 0 0 1 ${CX - R * 0.26} ${CY - R * 0.72}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" /></g>
          <path d={`M${CX - 46} ${CY - R + 8}C${CX - 22} ${CY - R - 14} ${CX + 22} ${CY - R - 14} ${CX + 46} ${CY - R + 8}C${CX + 20} ${CY - R + 20} ${CX - 20} ${CY - R + 20} ${CX - 46} ${CY - R + 8}Z`} fill="#bfe6d0" stroke={INK} strokeWidth={5} />
          {/* jaring gantung depan: rombus */}
          <g stroke={INK} strokeWidth={3.4} fill="none">{Array.from({length: 7}, (_, j) => Array.from({length: 9}, (_, i) => { const v = 0.12 + j * 0.2, u = -1.36 + i * 0.34 + (j % 2) * 0.17, a = ball(u, v), b = ball(u + 0.17, v + 0.2), c = ball(u - 0.17, v + 0.2); return Math.abs(u) < 1.45 ? <path key={`${i}${j}`} d={`M${b}L${a}L${c}`} opacity={0.85} /> : null; }))}{[-1.36, -1.02, -0.68, -0.34, 0, 0.34, 0.68, 1.02, 1.36].map((u) => { const a = ball(u, 0.12), b = ball(u * 0.98, -0.42); return <path key={u} d={`M${a}Q${b[0] + Math.sin(u) * 14} ${b[1]} ${CX + Math.sin(u) * 16} 100`} opacity={0.8} />; })}</g>
          <circle cx={CX} cy={CY + R + 14} r={10} fill={INK} />{[-12, -4, 5, 13].map((k) => <path key={k} d={`M${CX} ${CY + R + 20}q${k * 0.6} 22 ${k + wave(t, 2, k * 0.05) * 5} 48`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />)}
          <path d={`M${CX - 14} 80q14 -26 28 0`} stroke={INK} strokeWidth={7} fill="none" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
