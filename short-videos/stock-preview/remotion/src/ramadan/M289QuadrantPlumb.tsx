import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kuadran kayu marquetry: ladung tembaga berayun perlahan merentas arka gading, urat kayu setiap kepingan berlainan arah. */
const OX = 900, OY = 150, RA = 800;
const at = (d: number, r: number): [number, number] => [OX + r * Math.sin((d * Math.PI) / 180), OY + r * Math.cos((d * Math.PI) / 180)];
const s2 = (p: number[]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const arc = (r0: number, r1: number, a: number, b: number) => `M${s2(at(a, r0))}L${s2(at(a, r1))}A${r1} ${r1} 0 0 0 ${s2(at(b, r1))}L${s2(at(b, r0))}A${r0} ${r0} 0 0 1 ${s2(at(a, r0))}Z`;
const WOOD: [string, string, string][] = [['wal', '#5b3220', '#3c1e12'], ['map', '#e9c795', '#c9995c'], ['che', '#a2512f', '#74331b'], ['ebo', '#2a1a16', '#120a08'], ['oak', '#c48f55', '#96632f'], ['ivo', '#f6ead0', '#dcc49a'], ['grn', '#4a6b55', '#30493a']];
const rn = mulberry32(41);

export const M289QuadrantPlumb: React.FC = () => {
  const t = useT();
  const A0 = 0, A1 = 78, dg = 40 + 27 * wave(t, 1), lag = 4 * wave(t, 1, 0.22), L = 742, b = at(dg, L);
  const cen = at(39, 440);
  const star = (n: number, a: number, k: number, o = 0) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n + o, r = i % 2 ? a * k : a; return [r * Math.sin(q), -r * Math.cos(q)]; });
  const facet = (n: number, a: number, k: number, c1: string, c2: string, o = 0) => { const p = star(n, a, k, o); return Array.from({length: n * 2}, (_, i) => { const q = p[i], w = p[(i + 1) % (n * 2)]; return <path key={i} d={`M0 0L${s2(q)}L${s2(w)}Z`} fill={`url(#${i % 2 ? c1 : c2})`} stroke="#1a0d08" strokeWidth={1.2} />; }); };
  return (
    <AbsoluteFill style={{background: '#7a4628'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {WOOD.map(([id, c, d], i) => <pattern key={id} id={id} width={150} height={64} patternUnits="userSpaceOnUse" patternTransform={`rotate(${[12, -34, 58, 84, -12, 0, 30][i]})`}><rect width={150} height={64} fill={c} />{Array.from({length: 13}, (_, j) => <path key={j} d={`M0 ${j * 5 + 2}Q37 ${j * 5 + 2 + (j % 3 - 1) * 5} 75 ${j * 5 + 2}T150 ${j * 5 + 2}`} stroke={d} strokeWidth={0.8 + (j % 4) * 0.6} fill="none" opacity={0.6} />)}</pattern>)}
          <pattern id="wall" width={260} height={H} patternUnits="userSpaceOnUse"><rect width={260} height={H} fill="#9c6238" />{Array.from({length: 24}, (_, j) => <path key={j} d={`M${j * 11 + 4} 0C${j * 11 + (j % 5) * 5 - 6} 360 ${j * 11 + 12 - (j % 3) * 8} 720 ${j * 11 + 4} 1080`} stroke="#5f3417" strokeWidth={1 + (j % 4)} fill="none" opacity={0.28} />)}<rect width={5} height={H} fill="#3a1c0c" /><rect x={5} width={2} height={H} fill="#d79b63" opacity={0.6} /></pattern>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2c10" /><stop offset="0.35" stopColor="#ffd3a0" /><stop offset="0.6" stopColor="#c9723a" /><stop offset="1" stopColor="#4a200a" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4d6" stopOpacity="0.32" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1a0802" stopOpacity="0.5" /></linearGradient>
          <filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" /><rect width={W} height={H} fill="url(#gl)" />
        <path d={arc(0, RA + 40, A0 - 6, A1 + 6)} fill="#160702" opacity={0.6} transform="translate(22 30)" filter="url(#bl)" />
        {/* badan kuadran */}
        <path d={`M${OX - 26} ${OY - 40}L${s2(at(A0 - 5, RA + 34))}A${RA + 34} ${RA + 34} 0 0 0 ${s2(at(A1 + 5, RA + 34))}L${OX + 14} ${OY - 46}Z`} fill="url(#wal)" stroke="#1a0d08" strokeWidth={5} />
        <path d={arc(0, RA, A0, A1)} fill="url(#che)" stroke="#e9c795" strokeWidth={5} />
        {/* jalur segi tiga gading/eboni */}
        {Array.from({length: 26}, (_, i) => { const a = A0 + i * 3, m = a + 1.5, e = a + 3; return <g key={i}><path d={`M${s2(at(a, 596))}L${s2(at(e, 596))}L${s2(at(m, 640))}Z`} fill="url(#ivo)" /><path d={`M${s2(at(a, 640))}L${s2(at(e, 640))}L${s2(at(a, 596))}Z`} fill="none" /><path d={`M${s2(at(a, 640))}L${s2(at(m, 640))}L${s2(at(a, 596))}ZM${s2(at(m, 640))}L${s2(at(e, 640))}L${s2(at(e, 596))}Z`} fill="url(#ebo)" /></g>; })}
        <path d={arc(588, 596, A0, A1)} fill="url(#map)" /><path d={arc(640, 648, A0, A1)} fill="url(#map)" />
        {/* arka gading dengan tanda */}
        <path d={arc(660, 780, A0 + 0.6, A1 - 0.6)} fill="url(#ivo)" stroke="#1a0d08" strokeWidth={2} />{Array.from({length: 77}, (_, i) => { const a = A0 + 1 + i, big = i % 5 === 0, near = Math.max(0, 1 - Math.abs(a - dg) / 3); return <path key={i} d={`M${s2(at(a, 780))}L${s2(at(a, big ? 736 : 756))}`} stroke={near > 0.3 ? '#b03a1c' : '#2a1a16'} strokeWidth={(big ? 5 : 2.4) + near * 2} />; })}
        {Array.from({length: 13}, (_, i) => { const p = at(A0 + 6 + i * 5.5, 698); return <g key={i} transform={`translate(${s2(p)}) rotate(${-(A0 + 6 + i * 5.5)}) scale(0.9)`}><path d="M0 -22L14 0L0 22L-14 0Z" fill={i % 2 ? 'url(#che)' : 'url(#grn)'} stroke="#1a0d08" strokeWidth={1.4} /></g>; })}
        {/* medalion bintang tengah */}
        <g transform={`translate(${s2(cen)}) rotate(-39)`}><circle r={136} fill="url(#ebo)" stroke="#e9c795" strokeWidth={6} />{facet(16, 126, 0.72, 'oak', 'map')}{facet(8, 100, 0.56, 'grn', 'ivo')}{facet(8, 58, 0.5, 'che', 'map', 0.39)}<circle r={13} fill="url(#ivo)" stroke="#1a0d08" strokeWidth={2} /></g>
        {[[10, 380], [68, 380], [24, 220], [54, 220]].map(([d, r], i) => <g key={i} transform={`translate(${s2(at(d, r))}) rotate(${-d})`}><g transform={`scale(${i < 2 ? 0.44 : 0.36})`}><circle r={124} fill="url(#ebo)" stroke="#e9c795" strokeWidth={8} />{facet(8, 112, 0.55, i % 2 ? 'grn' : 'che', 'ivo')}</g></g>)}
        <path d={arc(478, 490, A0 + 2, A1 - 2)} fill="none" /><path d={`M${s2(at(39, 60))}L${s2(at(39, 286))}`} stroke="#e9c795" strokeWidth={5} />
        {/* bidik loyang pada tepi atas */}
        {[150, 640].map((r) => { const p = at(A1 + 2.4, r); return <g key={r} transform={`translate(${s2(p)}) rotate(${-A1})`}><path d="M-6 -22H40V22H-6Z" fill="url(#br)" stroke="#3a1608" strokeWidth={3} /><circle cx={20} r={7} fill="#160702" /></g>; })}
        <path d={arc(0, RA + 34, A0 - 5, A1 + 5)} fill="url(#gl)" />
        {/* ladung */}
        <g opacity={0.4} transform="translate(16 22)"><path d={`M${OX} ${OY}L${s2(b)}`} stroke="#160702" strokeWidth={5} /><circle cx={b[0]} cy={b[1] + 30} r={34} fill="#160702" filter="url(#bl)" /></g>
        <path d={`M${OX} ${OY}L${s2(b)}`} stroke="#fbeccb" strokeWidth={5} /><path d={`M${OX} ${OY}L${s2(b)}`} stroke="#b03a1c" strokeWidth={5} strokeDasharray="9 9" /><circle cx={at(dg, 640)[0]} cy={at(dg, 640)[1]} r={9} fill="#f6ead0" stroke="#3a1608" strokeWidth={2.4} />
        <g transform={`translate(${s2(b)}) rotate(${-dg * 0.35 - lag})`}><path d="M-11 -8H11V10H-11Z" fill="url(#br)" /><path d="M-15 8H15C36 20 38 52 24 74C14 90 5 98 0 122C-5 98 -14 90 -24 74C-38 52 -36 20 -15 8Z" fill="url(#br)" stroke="#3a1608" strokeWidth={2.4} /><path d="M-31 40H31M-29 52H29" stroke="#4a200a" strokeWidth={3} /></g>
        <circle cx={OX} cy={OY} r={25} fill="url(#br)" stroke="#3a1608" strokeWidth={3} /><circle cx={OX - 6} cy={OY - 7} r={7} fill="#fff2dc" />
        {/* paku gantungan dan debu cahaya */}
        <path d={`M${OX + 40} ${OY - 40}C${OX + 40} ${OY - 110} ${OX - 40} ${OY - 110} ${OX - 30} ${OY - 40}`} fill="none" stroke="#b03a1c" strokeWidth={8} /><circle cx={OX + 4} cy={OY - 96} r={13} fill="url(#br)" />
        {Array.from({length: 26}, (_, i) => { const x = 60 + ((i * 197) % 780), y = 120 + ((i * 331) % 860); return <circle key={i} cx={x + wave(t, 1, i * 0.17) * 26} cy={y + wave(t, 1, i * 0.31) * 20} r={1.6 + (i % 3)} fill="#ffe7b8" opacity={0.28 + 0.24 * wave(t, 2, i * 0.23)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
void rn; void TAU;
