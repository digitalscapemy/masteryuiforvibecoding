import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(172), GR = '#1f7a5c', PK = '#ff6f91', CR = '#fdf3df', DK = '#17453b';
const DOC = Array.from({length: 18}, (_, i) => ({x: 175 + (i % 6) * 314, y: 175 + Math.floor(i / 6) * 365, a: (r() - 0.5) * 5, l: Array.from({length: 7}, () => 0.45 + r() * 0.55), k: Math.floor(r() * 3)}));
const SP = [[560, 420, 0.0, 1.25], [1290, 300, 0.12, 1.05], [1010, 830, 0.22, 1.2], [180, 860, 0.3, 0.9], [1700, 760, 0.36, 1.1], [860, 130, 0.42, 0.8]].map(([x, y, p, s]) => ({x, y, p, s, blobs: Array.from({length: 26}, (_, i) => { const a = r() * TAU, q = Math.sqrt(i / 26) * 190; return {a, q, z: 16 + r() * 40 * (1 - q / 300), c: r(), o: q / 190}; }), st: Array.from({length: 20}, () => ({a: r() * TAU, q: 130 + r() * 110, h: 18 + r() * 26}))}));
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Kulat data risograf merebak atas dokumen: tompok hijau berbulu tumbuh dari enam titik, kemudian mengecut bila dibersihkan. */
export const Y072FileMold: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="2.9" fill="#ff93ab" /></pattern><pattern id="g" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="5" cy="5" r="2.7" fill={DK} /></pattern><pattern id="n" width="7" height="7" patternUnits="userSpaceOnUse"><rect x="1" y="2" width="1.5" height="1.5" fill={CR} /><rect x="5" y="5" width="1.2" height="1.2" fill={CR} /></pattern>
        </defs>
        <rect width={W} height={H} fill="#ff7a99" /><rect width={W} height={H} fill="url(#h)" />
        {DOC.map((d, i) => { const w = wave(t, 2, i * 0.11) * 1.2; return (
          <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.a + w})`} strokeLinejoin="round"><path d="M-112 -148H64L112 -100V148H-112Z" fill={GR} opacity={0.55} transform="translate(12 13)" /><path d="M-112 -148H64L112 -100V148H-112Z" fill={CR} /><path d="M64 -148L112 -100H64Z" fill={PK} /><path d="M66 -146L110 -102H66Z" fill="url(#h)" />
            {d.k === 0 ? <><rect x={-82} y={-116} width={110} height={66} fill={PK} /><path d="M-82 -50L-46 -92L-20 -66L-2 -84L28 -50Z" fill={GR} /></> : d.k === 1 ? <><rect x={-82} y={-116} width={100} height={20} fill={GR} />{[0, 1, 2].map((k) => <rect key={k} x={-82 + k * 36} y={-46 - [22, 40, 30][k]} width={24} height={[22, 40, 30][k]} fill={PK} />)}</> : <><circle cx={-46} cy={-82} r={34} fill={PK} /><path d="M-46 -82V-116A34 34 0 0 1 -16 -66Z" fill={GR} /></>}
            {d.l.slice(0, 5).map((l, k) => <rect key={k} x={-82} y={-26 + k * 30} width={164 * l} height={11} fill={GR} opacity={0.75} />)}</g>); })}
        {/* kulat */}
        {SP.map((s, i) => { const u = (t + 1.02 - s.p) % 1, g = ss(0.04, 0.5, u) * (1 - ss(0.66, 0.9, u)); return g > 0.01 && (
          <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s})`}>
            {s.blobs.map((b, k) => { const m = ss(b.o * 0.75, b.o * 0.75 + 0.3, g), q = b.q * (0.5 + 0.5 * g); return m > 0 && <circle key={k} cx={Math.cos(b.a) * q + 9} cy={Math.sin(b.a) * q + 10} r={b.z * m * 1.5} fill={PK} opacity={0.75} />; })}
            {s.st.map((p, k) => { const m = ss(0.55, 1, g), a = p.a + wave(t, 3, k * 0.17) * 0.05, q0 = p.q * g * 0.8, q1 = q0 + p.h * m * 1.9; return m > 0 && <g key={k}><path d={`M${Math.cos(p.a) * q0} ${Math.sin(p.a) * q0}L${Math.cos(a) * q1} ${Math.sin(a) * q1}`} stroke={DK} strokeWidth={5} strokeLinecap="round" /><circle cx={Math.cos(a) * q1} cy={Math.sin(a) * q1} r={10 * m} fill={DK} /></g>; })}
            {s.blobs.map((b, k) => { const m = ss(b.o * 0.75, b.o * 0.75 + 0.3, g), q = b.q * (0.5 + 0.5 * g), z = b.z * m * (1.5 + 0.06 * wave(t, 4, b.c)); return m > 0 && <circle key={k} cx={Math.cos(b.a) * q} cy={Math.sin(b.a) * q} r={z} fill={b.c > 0.5 ? GR : '#2f9a74'} />; })}
            {s.blobs.map((b, k) => { const m = ss(b.o * 0.75 + 0.06, b.o * 0.75 + 0.36, g), q = b.q * (0.5 + 0.5 * g); return m > 0 && <g key={k}><circle cx={Math.cos(b.a) * q + 5} cy={Math.sin(b.a) * q + 6} r={b.z * m * 1.1} fill="url(#g)" />{b.c > 0.55 && <circle cx={Math.cos(b.a) * q - b.z * 0.4} cy={Math.sin(b.a) * q - b.z * 0.4} r={b.z * m * 0.26} fill={CR} />}</g>; })}
          </g>); })}
        {/* spora */}
        {Array.from({length: 40}, (_, i) => { const u = (i * 0.0617 + t * (1 + (i % 2))) % 1, x = ((i * 233) % 2000) - 40 + Math.sin(TAU * (u * 2 + i * 0.3)) * 40, y = 1120 - u * 1240; return <circle key={i} cx={x} cy={y} r={5 + (i % 3) * 3} fill={i % 3 ? DK : CR} opacity={0.75} />; })}
        <rect width={W} height={H} fill="url(#n)" opacity={0.22} />
      </svg>
    </AbsoluteFill>
  );
};
