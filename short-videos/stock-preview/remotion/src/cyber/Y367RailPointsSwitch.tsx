import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rel mainan kayu dari atas: wesel beralih sendiri, dua kereta api kayu mengelilingi gelung angka lapan yang berkongsi rel. */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
type P2 = [number, number];
/** Gelung oval dengan pusat dan jejari. */
const oval = (cx: number, cy: number, L: number, R: number) => { const per = 4 * L + TAU * R; return {per, at: (u: number): [number, number, number] => { let s = (((u % 1) + 1) % 1) * per; if (s < 2 * L) return [cx - L + s, cy - R, 0]; s -= 2 * L; if (s < Math.PI * R) { const a = -Math.PI / 2 + s / R; return [cx + L + Math.cos(a) * R, cy + Math.sin(a) * R, a * 57.2958 + 90]; } s -= Math.PI * R; if (s < 2 * L) return [cx + L - s, cy + R, 180]; s -= 2 * L; const a = Math.PI / 2 + s / R; return [cx - L + Math.cos(a) * R, cy + Math.sin(a) * R, a * 57.2958 + 90]; }, d: `M${cx - L} ${cy - R}H${cx + L}A${R} ${R} 0 0 1 ${cx + L} ${cy + R}H${cx - L}A${R} ${R} 0 0 1 ${cx - L} ${cy - R}Z`}; };
const A = oval(1010, 540, 420, 390), B = oval(1010, 540, 330, 200);
const LINK = 'M1090 150C1230 150 1230 340 1370 340', LINK2 = 'M930 930C790 930 790 740 650 740';
const GR = (() => { const r = mulberry32(16); return Array.from({length: 46}, (_, i) => `M-20 ${i * 24 + r() * 10}C${400 + r() * 200} ${i * 24 - 16 + r() * 30} ${1200 + r() * 200} ${i * 24 + 16 - r() * 30} 1940 ${i * 24 + r() * 10}`); })();
const Trk: React.FC<{d: string; n?: string}> = ({d}) => <g fill="none"><path d={d} stroke="#5b3318" strokeWidth={98} opacity={0.35} transform="translate(8 13)" /><path d={d} stroke="#a8672f" strokeWidth={94} /><path d={d} stroke="#e8b775" strokeWidth={84} /><path d={d} stroke="#c98d4c" strokeWidth={84} strokeDasharray="3 57" opacity={0.7} /><path d={d} stroke="#9c5f2c" strokeWidth={52} /><path d={d} stroke="#e8b775" strokeWidth={30} /><path d={d} stroke="#fff" strokeWidth={5} opacity={0.18} transform="translate(-3 -4)" /></g>;
const Car: React.FC<{k: number; c: string; lead?: boolean; t: number}> = ({k, c, lead, t}) => <g><rect x={-54} y={-31} width={108} height={62} rx={lead ? 24 : 12} fill="#3a1f10" opacity={0.42} transform="translate(9 14)" />{[-32, 32].map((x) => [-1, 1].map((s) => <rect key={`${x}${s}`} x={x - 14} y={s * 31 - 6} width={28} height={12} rx={5} fill="#3a2a22" />))}<rect x={-54} y={-31} width={108} height={62} rx={lead ? 24 : 12} fill={c} /><path d={`M-44 -23H${lead ? 34 : 44}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} />{lead ? <><rect x={-46} y={-25} width={42} height={50} rx={9} fill="#fff" opacity={0.92} /><rect x={-40} y={-19} width={30} height={38} rx={6} fill={c} /><circle cx={24} r={15} fill="#ffd257" /><circle cx={24} r={8} fill="#3a2a22" />{[-14, 14].map((y) => <circle key={y} cx={48} cy={y} r={6} fill="#fff6cf" opacity={0.7 + 0.3 * wave(t, 6)} />)}</> : k % 2 ? <>{[-27, 0, 27].map((x) => <circle key={x} cx={x} r={13} fill="#e8b775" stroke="#a8672f" strokeWidth={4} />)}</> : <rect x={-38} y={-18} width={76} height={36} rx={6} fill="#fff" opacity={0.35} />}</g>;

export const Y367RailPointsSwitch: React.FC = () => {
  const t = useT(), sw = [ss(0.14, 0.18, t) - ss(0.4, 0.44, t), ss(0.62, 0.66, t) - ss(0.86, 0.9, t)];
  const train = (o: typeof A, u: number, cols: string[], dir = 1) => cols.map((c, i) => ({c, i, p: o.at(u - (dir * i * 126) / o.per)}));
  const T1 = train(A, t, ['#d8432f', '#f0a63a', '#3b8f6b', '#d8432f']), T2 = train(B, 0.35 - 2 * t, ['#2f6fb5', '#f0a63a', '#7ab648'], -1);
  const Pts: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {[0, 1].map((k) => { const q = (t * 4 + k / 2) % 1; return <circle key={k} r={66 + q * 78} fill="none" stroke={s > 0.5 ? '#e02f2f' : '#3b8f6b'} strokeWidth={9 * (1 - q) + 1} opacity={(1 - q) * (0.35 + 0.65 * s)} />; })}
    <g transform={`rotate(${-3 + 17 * s})`}><path d="M-66 -9H76L96 0L76 9H-66Z" fill="#8a4a1f" transform="translate(4 7)" opacity={0.6} /><path d="M-66 -9H76L96 0L76 9H-66Z" fill={s > 0.5 ? '#e02f2f' : '#3b8f6b'} /><path d="M-56 -3H70" stroke="#fff" strokeWidth={4} opacity={0.6} strokeLinecap="round" /></g><circle cx={-60} r={17} fill="#ffd257" stroke="#8a4a1f" strokeWidth={5} /><circle cx={-60} r={5} fill="#8a4a1f" /></g>;
  const Lever: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y})`}><rect x={-46} y={-32} width={92} height={64} rx={16} fill="#3a1f10" opacity={0.4} transform="translate(8 12)" /><rect x={-46} y={-32} width={92} height={64} rx={16} fill="#c98d4c" /><rect x={-34} y={-9} width={68} height={18} rx={9} fill="#5b3318" /><circle cx={-22 + 44 * s} cy={5} r={22} fill="#3a1f10" opacity={0.4} /><circle cx={-22 + 44 * s} r={22} fill={s > 0.5 ? '#e02f2f' : '#3b8f6b'} /><circle cx={-28 + 44 * s} cy={-7} r={6} fill="#fff" opacity={0.7} /></g>;
  const tree: P2[] = [[190, 170], [120, 420], [250, 900], [100, 700], [1010, 540], [880, 520], [1140, 565], [1820, 120], [1850, 960]];
  return (
    <AbsoluteFill style={{background: '#d9a566'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3d2a0" /><stop offset="1" stopColor="#d49a58" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#tb)" />{GR.map((d, i) => <path key={i} d={d} stroke="#b57a3c" strokeWidth={i % 4 ? 2.5 : 5} fill="none" opacity={0.28} />)}{[270, 540, 810].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#8a5a2a" strokeWidth={5} opacity={0.45} />)}
        <Trk d={LINK} /><Trk d={LINK2} /><Trk d={A.d} /><Trk d={B.d} />
        {tree.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={i > 3 && i < 7 ? 44 : 58} cx={12} cy={18} fill="#3a1f10" opacity={0.35} /><circle r={i > 3 && i < 7 ? 44 : 58} fill={i % 2 ? '#4f9b5a' : '#3b8f6b'} /><circle r={i > 3 && i < 7 ? 28 : 38} fill={i % 2 ? '#6fb873' : '#58a884'} /><circle r={i > 3 && i < 7 ? 12 : 17} fill="#a4d99a" /></g>)}
        <Pts x={1100} y={150} s={sw[0]} r={4} /><Pts x={920} y={930} s={sw[1]} r={184} />
        <Lever x={1230} y={64} s={sw[0]} /><Lever x={790} y={1020} s={sw[1]} />
        {[...T1, ...T2].map((q, i) => <g key={i} transform={`translate(${q.p[0]} ${q.p[1]}) rotate(${q.p[2] + (i >= T1.length ? 180 : 0)})`}>{q.i > 0 && <rect x={i >= T1.length ? 48 : 48} y={-5} width={28} height={10} rx={4} fill="#3a2a22" />}<Car k={q.i} c={q.c} lead={q.i === 0} t={t} /></g>)}
        {/* stesen */}
        <g transform="translate(690 540)"><rect x={-90} y={-60} width={200} height={130} rx={10} fill="#3a1f10" opacity={0.35} transform="translate(12 18)" /><rect x={-90} y={-60} width={200} height={130} rx={10} fill="#d8432f" /><path d="M-90 5H110" stroke="#8f2415" strokeWidth={7} /><path d="M-90 -60L-60 5L-90 70M110 -60L80 5L110 70" stroke="#8f2415" strokeWidth={5} fill="none" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-46 + i * 20} -52V-6M${-46 + i * 20} 16V62`} stroke="#f07c66" strokeWidth={6} strokeLinecap="round" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
