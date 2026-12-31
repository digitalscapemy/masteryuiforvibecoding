import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mesin peramal pasang surut: engkol berputar pada kadar berlainan menggerakkan takal, dawai menjumlahkan gerakan dan pen melukis lengkung laut. */
const G = [{k: 2, a: 34, p: 0, r: 74, c: '#c8553a'}, {k: 1, a: 26, p: 0.3, r: 88, c: '#2f7f86'}, {k: 4, a: 14, p: 0.1, r: 54, c: '#d99a2e'}, {k: 3, a: 18, p: 0.62, r: 62, c: '#4a5f9c'}];
const X = [900, 1140, 1380, 1620], TOP = 420, LOW = 640, PR = 40;
const dy = (i: number, t: number) => G[i].a * Math.sin(TAU * (G[i].k * t + G[i].p));
const sum = (t: number) => G.reduce((s, _, i) => s + dy(i, t), 0);
const gear = (n: number, r: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [u, q] of [[0, r - 5], [0.22, r + 7], [0.5, r + 7], [0.72, r - 5]]) { const a = TAU * ((i + u) / n); d += `${d ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
const INK = '#22304a';

export const M287TidePredictor: React.FC = () => {
  const t = useT();
  const PENX = 640, PY0 = 660, py = PY0 + sum(t) * 1.15, SP = 760; // satu loop = 760 px kertas
  const curve = (x: number) => PY0 + sum(t - (PENX - x) / SP) * 1.15;
  let c = `M0 ${curve(0).toFixed(1)}`; for (let x = 8; x <= PENX; x += 8) c += `L${x} ${curve(x).toFixed(1)}`;
  const Pulley = ({x, y, r = PR, rot}: {x: number; y: number; r?: number; rot: number}) => <g transform={`translate(${x} ${y})`}><circle cx={4} cy={7} r={r + 5} fill={INK} opacity={0.18} /><circle r={r + 5} fill="url(#br)" stroke={INK} strokeWidth={3} /><circle r={r - 5} fill="#f6ecd4" stroke={INK} strokeWidth={2} /><g transform={`rotate(${rot})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d={`M-4 ${-r + 5}H4V${r - 5}H-4Z`} fill="url(#br)" />)}</g><circle r={10} fill="url(#br)" stroke={INK} strokeWidth={2.4} /></g>;
  // dawai: dari sauh kanan, bersilih atas (bergerak) dan bawah (tetap)
  const ys = X.map((_, i) => TOP + dy(i, t)), LX = [780, 1020, 1260, 1500];
  let wire = `M1740 ${LOW + 150}V${ys[3]}`; wire = `M${X[3] + PR} ${LOW + 170}V${ys[3]}`;
  for (let i = 3; i >= 0; i--) { wire += `A${PR} ${PR} 0 0 0 ${X[i] - PR} ${ys[i]}L${LX[i] + PR} ${LOW}A${PR} ${PR} 0 0 1 ${LX[i] - PR} ${LOW}`; if (i > 0) wire += `L${X[i - 1] + PR} ${ys[i - 1]}`; }
  wire += `V${300}A28 28 0 0 0 684 300L684 300`;
  return (
    <AbsoluteFill style={{background: '#e9dcc0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfe0dc" /><stop offset="1" stopColor="#8fb3b3" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffedb8" /><stop offset="0.45" stopColor="#dba648" /><stop offset="1" stopColor="#94601c" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a2c" /><stop offset="1" stopColor="#4c2212" /></linearGradient>
          <linearGradient id="pa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9dcbc" /><stop offset="0.2" stopColor="#fffaea" /><stop offset="0.9" stopColor="#fdf4dc" /><stop offset="1" stopColor="#cdb98c" /></linearGradient>
          <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fa3ad" stopOpacity="0.6" /><stop offset="1" stopColor="#4fa3ad" stopOpacity="0.1" /></linearGradient>
          <clipPath id="pc"><rect y={440} width={PENX + 60} height={440} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* langit dinding: orbit bulan halus */}
        <g fill="none" stroke="#fff" opacity={0.35}><circle cx={300} cy={200} r={130} strokeWidth={2.4} strokeDasharray="6 9" /><circle cx={300} cy={200} r={34} fill="#fff" fillOpacity={0.35} strokeWidth={3} /></g><g transform={`translate(${300 + 130 * Math.cos(TAU * t)} ${200 + 130 * Math.sin(TAU * t)})`}><circle r={19} fill="#fffbe8" stroke="#22304a" strokeOpacity={0.3} strokeWidth={2} /><circle cx={6} cy={-3} r={4} fill="#d9cfae" /></g>
        {/* meja dan bingkai */}
        <rect y={930} width={W} height={150} fill="url(#wd)" /><rect y={926} width={W} height={9} fill="#d99a62" />{[968, 1012, 1050].map((y, i) => <path key={y} d={`M0 ${y}C600 ${y + 8 - i * 6} 1300 ${y - 7} 1920 ${y + 3}`} stroke="#2f1208" strokeWidth={3} fill="none" opacity={0.5} />)}
        <path d="M720 930V120H1840V930H1790V172H770V930Z" fill="url(#wd)" stroke={INK} strokeWidth={4} /><rect x={770} y={172} width={1020} height={758} fill="#f4e8cd" opacity={0.55} /><path d="M770 700H1790V716H770Z" fill="url(#br)" stroke={INK} strokeWidth={2.4} /><path d="M690 120C900 86 1100 76 1280 30C1460 76 1660 86 1870 120V142H690Z" fill="url(#wd)" stroke={INK} strokeWidth={4} /><path transform="translate(1280 92)" d="M8 -24A26 26 0 1 0 8 24A21 21 0 1 1 8 -24Z" fill="url(#br)" />
        {[742, 1816].map((x) => [250, 450, 650, 850].map((y) => <path key={`${x}${y}`} transform={`translate(${x} ${y})`} d="M0 -26L13 0L0 26L-13 0Z" fill="url(#br)" />))}
        {/* engkol + yok */}
        {G.map((g, i) => { const a = g.k * t * 360 + g.p * 360, x = X[i], y = 262, px = x + g.a * Math.cos(TAU * (g.k * t + g.p)), pyy = y + g.a * Math.sin(TAU * (g.k * t + g.p)), ty = ys[i]; return <g key={i}>
          <g transform={`translate(${x + 5} ${y + 8}) rotate(${a})`} opacity={0.18}><path d={gear(Math.round(g.r / 3) , g.r)} fill={INK} /></g><g transform={`translate(${x} ${y}) rotate(${a})`}><path d={gear(Math.round(g.r / 3), g.r)} fill={g.c} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><circle r={g.r * 0.72} fill="#f6ecd4" stroke={INK} strokeWidth={2} />{Array.from({length: 5}, (_, j) => <path key={j} transform={`rotate(${j * 72})`} d={`M-5 0L-8 ${-g.r * 0.76}H8L5 0Z`} fill={g.c} />)}<circle r={g.r * 0.2} fill={g.c} stroke={INK} strokeWidth={2} /></g>
          <path d={`M${x - 9} ${pyy + 13}H${x + 9}V${ty - 8}H${x - 9}Z`} fill="url(#br)" stroke={INK} strokeWidth={2.4} /><rect x={x - 48} y={pyy - 14} width={96} height={28} rx={13} fill="url(#br)" stroke={INK} strokeWidth={3} /><rect x={x - 38} y={pyy - 6} width={76} height={12} rx={6} fill="#5a3a14" /><circle cx={px} cy={pyy} r={10} fill="#fff6d8" stroke={INK} strokeWidth={3} /></g>; })}
        {/* takal bawah tetap, atas bergerak, dawai */}
        {LX.map((x, i) => <g key={i}><path d={`M${x - 7} ${LOW}H${x + 7}V702H${x - 7}Z`} fill="url(#br)" stroke={INK} strokeWidth={2.4} /><Pulley x={x} y={LOW} rot={sum(t) * (1.4 + i * 0.1)} /></g>)}
        {X.map((x, i) => <Pulley key={i} x={x} y={ys[i]} rot={-sum(t) * (1.2 + i * 0.1)} />)}
        <path d={wire} fill="none" stroke="#fff8e0" strokeWidth={7} strokeLinejoin="round" /><path d={wire} fill="none" stroke="#a02f1c" strokeWidth={4} strokeLinejoin="round" /><circle cx={X[3] + PR} cy={LOW + 170} r={12} fill="url(#br)" stroke={INK} strokeWidth={3} /><path d={`M${X[3] + PR - 24} ${LOW + 182}H${X[3] + PR + 24}V${LOW + 200}H${X[3] + PR - 24}Z`} fill="url(#br)" stroke={INK} strokeWidth={2.4} />
        {/* kertas bergerak ke kiri + lengkung */}
        <rect y={446} width={PENX + 50} height={440} fill={INK} opacity={0.18} transform="translate(0 14)" /><rect x={-6} y={440} width={PENX + 60} height={440} fill="url(#pa)" stroke={INK} strokeWidth={3} />
        <g clipPath="url(#pc)">{Array.from({length: 22}, (_, i) => { const x = ((i * 38 - t * SP) % 836 + 836) % 836 - 40; return <path key={i} d={`M${x} 470V850`} stroke="#8fb3b3" strokeWidth={i % 2 ? 1.6 : 1.6} opacity={0.55} />; })}{[520, 590, 660, 730, 800].map((y) => <path key={y} d={`M0 ${y}H${PENX + 60}`} stroke="#8fb3b3" strokeWidth={y === 660 ? 3 : 1.6} opacity={0.6} />)}
          {Array.from({length: 44}, (_, i) => { const x = ((i * 19 - t * SP) % 836 + 836) % 836 - 40; return <g key={i}><rect x={x} y={450} width={8} height={8} rx={2} fill={INK} opacity={0.45} /><rect x={x} y={862} width={8} height={8} rx={2} fill={INK} opacity={0.45} /></g>; })}
          <path d={`${c}L${PENX} 850H0Z`} fill="url(#se)" /><path d={c} fill="none" stroke="#1f5f78" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /></g>
        {/* dram kanan kertas dan pen */}
        <rect x={PENX + 40} y={424} width={34} height={472} rx={12} fill="url(#br)" stroke={INK} strokeWidth={3} /><path d={`M${PENX + 40} 460H${PENX + 74}M${PENX + 40} 860H${PENX + 74}`} stroke={INK} strokeWidth={2} />
        <path d={`M684 300V${py}`} stroke="#fff8e0" strokeWidth={7} /><path d={`M684 300V${py}`} stroke="#a02f1c" strokeWidth={4} /><g><circle cx={712} cy={300} r={31} fill="url(#br)" stroke={INK} strokeWidth={3} /><circle cx={712} cy={300} r={17} fill="#f6ecd4" stroke={INK} strokeWidth={2} /><circle cx={712} cy={300} r={6} fill={INK} /></g>
        <g transform={`translate(0 ${py})`}><rect x={662} y={-28} width={44} height={56} rx={8} fill="url(#br)" stroke={INK} strokeWidth={3} /><path d={`M664 -12H${PENX + 30}L${PENX} 0L${PENX + 30} 12H664Z`} fill="#c8553a" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d={`M${PENX + 14} -6L${PENX} 0L${PENX + 14} 6Z`} fill={INK} /><circle cx={PENX} r={6 + wave(t, 6)} fill="#1f5f78" /></g>
      </svg>
    </AbsoluteFill>
  );
};
