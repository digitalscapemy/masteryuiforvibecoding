import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kapal kargo beratur di luar pelabuhan yang tutup, dilihat dari atas: setiap kapal hanyut pada saunya, penghalang merah menutup pintu masuk. */
const r = mulberry32(307), COL = ['#e8503a', '#f2a93b', '#3f8fb5', '#f3e9d6', '#5aa779', '#a7485e', '#27506e'];
const WV = Array.from({length: 230}, () => ({x: r() * W, y: r() * H, s: 0.5 + r() * 0.9, p: r(), o: 0.1 + r() * 0.22}));
const SH = [[930, 210, -64, 1.0, 9, '#b8362c'], [1130, 505, -58, 1.12, 10, '#21455f'], [850, 720, -66, 0.92, 8, '#2f6b5b'], [1190, 880, -60, 0.8, 7, '#8a3a2b'], [640, 420, -62, 0.72, 6, '#34383f'], [480, 850, -60, 0.6, 5, '#21455f'], [610, 90, -65, 0.62, 5, '#8a3a2b']].map(([x, y, a, s, n, c]) => ({x: +x, y: +y, a: +a, s: +s, n: +n, c: String(c), p: r(), k: Array.from({length: 60}, () => (r() > 0.1 ? COL[Math.floor(r() * COL.length)] : ''))}));
const HULL = (L: number) => `M${-L} -48C${-L - 14} -20 ${-L - 14} 20 ${-L} 48H${L * 0.74}C${L * 0.92} 40 ${L + 34} 14 ${L + 40} 0C${L + 34} -14 ${L * 0.92} -40 ${L * 0.74} -48Z`;
const Ship: React.FC<{q: (typeof SH)[0]; t: number}> = ({q, t}) => {
  const L = q.n * 22, a = q.a + 5 * wave(t, 1, q.p) + 1.5 * wave(t, 2, q.p * 2);
  return <g transform={`translate(${q.x} ${q.y}) scale(${q.s})`}>
    <path d={`M${L + 110} -70L${(L + 30) * Math.cos((a * TAU) / 360)} ${(L + 30) * Math.sin((a * TAU) / 360)}`} stroke="#d7eef2" strokeWidth={3} strokeDasharray="7 6" opacity={0} />
    <g transform={`rotate(${a})`}>{[34, 20].map((e, i) => <path key={e} d={HULL(L)} transform={`scale(${1 + (e + 8 * wave(t, 2, q.p + i * 0.2)) / L / 1.4} ${1 + (e + 8 * wave(t, 2, q.p + i * 0.2)) / 60})`} fill="none" stroke="#d6f3f2" strokeWidth={3} opacity={0.22 + i * 0.12} />)}
      <path d={HULL(L)} transform="translate(-16 22)" fill="#06283c" opacity={0.5} /><path d={HULL(L)} fill={q.c} /><path d={HULL(L)} transform="scale(.965 .86)" fill="#c9b89a" />
      {Array.from({length: q.n - 1}, (_, i) => [0, 1, 2, 3].map((j) => { const c = q.k[i * 4 + j]; return c ? <g key={`${i}${j}`}><rect x={-L + 78 + i * 38} y={-37 + j * 19} width={35} height={17} fill={c} /><rect x={-L + 78 + i * 38} y={-37 + j * 19} width={35} height={5} fill="#fff" opacity={0.3} /></g> : <rect key={`${i}${j}`} x={-L + 78 + i * 38} y={-37 + j * 19} width={35} height={17} fill="#4e4a44" />; }))}
      <rect x={-L + 14} y={-42} width={46} height={84} rx={4} fill="#fbf7ec" /><rect x={-L + 44} y={-36} width={10} height={72} fill="#2a4354" /><circle cx={-L + 28} r={11} fill={q.c} /><circle cx={L + 12} r={6 + 2 * wave(t, 5, q.p)} fill="#ff5140" /></g>
    <path d="M0 0" /></g>;
};
export const W307AnchoredShips: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0f5b7c'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s307" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stopColor="#0a3d5e" /><stop offset=".55" stopColor="#12698a" /><stop offset="1" stopColor="#3fa3ab" /></linearGradient><radialGradient id="r307"><stop offset="0" stopColor="#ff5a42" stopOpacity=".8" /><stop offset="1" stopColor="#ff5a42" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#s307)" />
      {WV.map((w, i) => { const q = (t + w.p) % 1; return <path key={i} transform={`translate(${w.x + q * 60 - 30} ${w.y + q * 26}) scale(${w.s})`} d="M-26 0Q-13 -12 0 0T26 0" fill="none" stroke="#c9f1ef" strokeWidth={3.5} strokeLinecap="round" opacity={w.o * Math.sin(q * Math.PI) * 1.6} />; })}
      {SH.map((q, i) => <Ship key={i} q={q} t={t} />)}
      {/* daratan pelabuhan kanan */}
      <path d="M1500 0H1920V1080H1560V800H1470V690H1600V390H1470V280H1500Z" fill="#06283c" opacity={0.4} transform="translate(-16 14)" /><path d="M1500 0H1920V1080H1560V800H1470V690H1600V390H1470V280H1500Z" fill="#cdbf9f" /><path d="M1500 0H1512V292H1484V378H1612V702H1484V788H1572V1080H1560V800H1470V690H1600V390H1470V280H1500Z" fill="#8c7d60" />
      {Array.from({length: 8}, (_, y) => Array.from({length: 5}, (_, x) => <g key={`${y}${x}`}><rect x={1660 + x * 50} y={24 + y * 34 + (y > 3 ? 40 : 0)} width={46} height={16} fill={COL[(x * 3 + y * 2) % 7]} opacity={(x + y) % 5 ? 1 : 0.15} /></g>))}
      {Array.from({length: 7}, (_, y) => Array.from({length: 5}, (_, x) => <rect key={`${y}${x}`} x={1660 + x * 50} y={820 + y * 34} width={46} height={16} fill={COL[(x * 2 + y * 5 + 1) % 7]} opacity={(x * y) % 4 ? 1 : 0.15} />))}
      {[70, 190, 860, 1000].map((y) => <g key={y}><rect x={y < 400 ? 1440 : 1500} y={y} width={190} height={22} fill="#e8b33a" /><rect x={y < 400 ? 1520 : 1580} y={y - 20} width={52} height={62} fill="#c98a1e" /><rect x={(y < 400 ? 1450 : 1510)} y={y + 4} width={26} height={14} fill="#7c5510" /></g>)}
      <rect x={1690} y={440} width={190} height={210} fill="#f3ecda" /><path d="M1690 440H1880V545H1690Z" fill="#b7563f" /><path d="M1690 545H1880V650H1690Z" fill="#8e3d2c" /><path d="M1690 545H1880" stroke="#fff" strokeWidth={4} opacity={0.5} />
      {/* penghalang terapung */}
      {Array.from({length: 12}, (_, i) => { const y = 400 + i * 26, x = 1484 + 16 * wave(t, 2, i * 0.09) * Math.sin((i / 11) * Math.PI); return <rect key={i} x={x - 11} y={y - 11} width={22} height={24} rx={8} fill={i % 2 ? '#fff6e6' : '#e6402f'} stroke="#5d1c14" strokeWidth={2} />; })}
      {[335, 745].map((y, i) => <g key={y}><circle cx={1500} cy={y} r={120} fill="url(#r307)" opacity={0.5 + 0.5 * wave(t, 5, i * 0.5)} /><circle cx={1500} cy={y} r={15} fill="#e6402f" stroke="#fff6e6" strokeWidth={5} /></g>)}
    </svg></AbsoluteFill>
  );
};
