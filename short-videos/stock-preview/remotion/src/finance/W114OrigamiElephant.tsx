import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Origami: gajah kertas merah berjalan di tempat atas kad kredit yang melentur antara dua blok. */
type P = [number, number];
const S = (p: P[]) => p.map((v) => v.map((q) => q.toFixed(1)).join(',')).join(' ');
const F: React.FC<{p: P[]; c: string}> = ({p, c}) => <g><polygon points={S(p)} fill={c} stroke={c} strokeWidth={1.5} strokeLinejoin="round" /><polygon points={S(p)} fill="url(#pt)" opacity={0.35} /></g>;
const R1 = '#e8503f', R2 = '#c93a30', R3 = '#a22a27', R4 = '#f57560', R5 = '#ff9880', R6 = '#7f1f21';

export const W114OrigamiElephant: React.FC = () => {
  const t = useT(), st = wave(t, 2), bend = 74 + 20 * Math.abs(wave(t, 2)) ** 0.8, by = bend - 74, X = 1140;
  const tr = wave(t, 1) * 16 + wave(t, 2, 0.1) * 7, ear = wave(t, 2, 0.2), tail = wave(t, 2, 0.4) * 16;
  const deck = (x: number) => 836 + bend * Math.max(0, 1 - ((x - X) / 520) ** 2);
  const foot = (x: number, ph: number): P => { const u = Math.max(0, wave(t, 2, ph)); return [x + u * 14, deck(x) - u * 26]; };
  const leg = (x: number, w: number, ph: number, c: string, d: string) => { const f = foot(x, ph), top = 600 + by; return <><F p={[[x - w, top], [x + 6, top], [f[0] + 4, f[1]], [f[0] - w * 0.8, f[1]]]} c={c} /><F p={[[x + 6, top], [x + w, top], [f[0] + w * 0.8, f[1]], [f[0] + 4, f[1]]]} c={d} /></>; };
  // belalai: rantai segmen
  const seg: {a: P; b: P}[] = []; let ax = 1508, ay = 470 + by, an = 78;
  for (let i = 0; i <= 6; i++) { const w = 44 - i * 5.4, q = (an * TAU) / 360, nx = -Math.sin(q), ny = Math.cos(q); seg.push({a: [ax + nx * w, ay + ny * w], b: [ax - nx * w, ay - ny * w]}); ax += Math.cos(q) * 56; ay += Math.sin(q) * 56; an += -4 - tr * 0.55 - i * 3.6; }
  return (
    <AbsoluteFill style={{background: '#f3e9da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".3" cy=".25" r="1"><stop offset="0" stopColor="#fffaf0" /><stop offset=".6" stopColor="#f0e3cf" /><stop offset="1" stopColor="#d6c2a5" /></radialGradient>
          <linearGradient id="pt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#40060a" stopOpacity=".45" /></linearGradient>
          <linearGradient id="cd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f7c86" /><stop offset=".5" stopColor="#45a5a8" /><stop offset="1" stopColor="#23636e" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5b3d22" stopOpacity=".5" /><stop offset="1" stopColor="#5b3d22" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[0, 0, 560, 0, 300, 420], [560, 0, 300, 420, 900, 330], [0, 0, 300, 420, 0, 760], [300, 420, 900, 330, 640, 900], [1920, 0, 1500, 260, 1920, 520], [1500, 260, 1920, 520, 1700, 900]].map((q, i) => <polygon key={i} points={`${q[0]},${q[1]} ${q[2]},${q[3]} ${q[4]},${q[5]}`} fill={i % 2 ? '#fff' : '#cbb390'} opacity={0.13} />)}
        <ellipse cx={X} cy={1036} rx={720} ry={34} fill="url(#sh)" />
        {/* blok penyokong */}
        {[-1, 1].map((d) => { const x = X + d * 540; return <g key={d}><F p={[[x - 92, 850], [x + 92, 850], [x + 104, 1034], [x - 104, 1034]]} c="#e2cfb0" /><F p={[[x - 92, 850], [x, 940], [x - 104, 1034]]} c="#f1e3ca" /><F p={[[x + 92, 850], [x, 940], [x + 104, 1034]]} c="#c6ad86" /><F p={[[x - 104, 1034], [x, 940], [x + 104, 1034]]} c="#d5bf9b" /></g>; })}
        {/* kad melentur */}
        {(() => { const top = Array.from({length: 41}, (_, i) => X - 610 + i * 30.5).map((x) => [x, Math.min(850, 0) || deck(Math.max(X - 520, Math.min(X + 520, x)))] as P), bot = [...top].reverse().map(([x, y]) => [x, y + 26] as P); const band = [...top.slice(6, 12)], bb = [...band].reverse().map(([x, y]) => [x, y + 11] as P); return <g><polygon points={S([...top.map(([x, y]) => [x, y + 16] as P), ...[...top].reverse().map(([x, y]) => [x, y + 46] as P)])} fill="#5b3d22" opacity={0.16} /><polygon points={S([...top, ...bot])} fill="url(#cd)" stroke="#2f7c86" strokeWidth={6} strokeLinejoin="round" /><polyline points={S(top)} stroke="#b9ecea" strokeWidth={5} fill="none" /><polygon points={S([...band.map(([x, y]) => [x, y + 7] as P), ...bb.map(([x, y]) => [x, y + 7] as P)])} fill="#f5cf6b" /></g>; })()}
        {[-3, -2, -1, 1, 2, 3].map((k) => <path key={k} d={`M${X + k * 74} ${deck(X + k * 74) + 46}l${k * 3} ${20 + 22 * Math.abs(st)}`} stroke="#b9503f" strokeWidth={6} strokeLinecap="round" opacity={0.25 + 0.6 * Math.abs(st)} />)}
        {/* ekor */}
        <g transform={`rotate(${tail} 838 ${470 + by})`}><F p={[[850, 440 + by], [836, 480 + by], [782, 620 + by], [798, 622 + by]]} c={R3} /><F p={[[782, 610 + by], [804, 616 + by], [782, 668 + by]]} c={R6} /></g>
        {leg(1010, 58, 0, R3, R6)}{leg(1322, 56, 0.5, R3, R6)}
        <g transform={`translate(0 ${by})`}>
          <F p={[[830, 440], [960, 330], [1000, 560]]} c={R2} /><F p={[[960, 330], [1160, 300], [1000, 560]]} c={R4} /><F p={[[1160, 300], [1350, 350], [1210, 560]]} c={R1} /><F p={[[1160, 300], [1210, 560], [1000, 560]]} c="#ee604c" />
          <F p={[[830, 440], [1000, 560], [870, 690]]} c={R3} /><F p={[[1000, 560], [1210, 560], [1110, 700]]} c={R2} /><F p={[[870, 690], [1000, 560], [1110, 700]]} c="#b6312b" /><F p={[[1350, 350], [1400, 640], [1210, 560]]} c={R2} /><F p={[[1210, 560], [1400, 640], [1110, 700]]} c={R3} />
        </g>
        {leg(910, 62, 0.5, R1, R2)}{leg(1236, 60, 0, R1, R2)}
        {seg.slice(0, -1).map((s, i) => { const n = seg[i + 1]; return <g key={i}><F p={[s.a, s.b, n.b]} c={i % 2 ? R4 : R5} /><F p={[s.a, n.b, n.a]} c={i % 2 ? R2 : R1} /></g>; })}
        <g transform={`translate(0 ${by}) rotate(${wave(t, 1, 0.1) * 1.6} 1400 430)`}>
          <F p={[[1300, 350], [1420, 270], [1440, 430]]} c={R5} /><F p={[[1420, 270], [1540, 330], [1440, 430]]} c={R4} /><F p={[[1540, 330], [1556, 460], [1440, 430]]} c={R1} /><F p={[[1300, 350], [1440, 430], [1390, 560]]} c={R2} /><F p={[[1440, 430], [1556, 460], [1470, 550]]} c={R2} /><F p={[[1440, 430], [1470, 550], [1390, 560]]} c={R3} />
          <F p={[[1452, 520], [1486, 510], [1600, 590], [1560, 586]]} c="#fffaf0" /><F p={[[1452, 520], [1560, 586], [1520, 590]]} c="#dcc9aa" />
          <polygon points="1478,398 1498,388 1512,402 1494,414" fill="#2b0c0e" />
          <F p={[[1400, 330], [1290 - ear * 14, 290], [1236 - ear * 26, 420]]} c={R4} /><F p={[[1400, 330], [1236 - ear * 26, 420], [1300 - ear * 20, 540]]} c={R1} /><F p={[[1400, 330], [1300 - ear * 20, 540], [1412, 480]]} c={R3} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
