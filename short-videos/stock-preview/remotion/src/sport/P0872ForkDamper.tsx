import React from 'react';
import {useT, wave} from '../lib';
import {arr, G, mod, rnd, S} from './kit1720';

/** Gaya x-ray: fork suspensi dibelah, spring memampat dan minyak melalui injap. */
export const P0872ForkDamper: React.FC = () => {
  const t = useT(), c = 0.5 - 0.5 * Math.cos(6.28318 * t * 3), d = 190 * c, v = Math.sin(6.28318 * t * 3), SY = '#35e0e8', MG = '#ff4fd0', X1 = 850, X2 = 1230, TY = 150 + d, LY = 560, BY = 950;
  const coil = (x: number, y0: number, y1: number, w: number, n: number, col: string) => arr(n, (i) => { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n, m = (a + b) / 2; return <g key={i}><path d={`M${x - w} ${a}C${x - w} ${m + 6} ${x + w} ${m - 8} ${x + w} ${m + 2}`} stroke={col} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4} /><path d={`M${x + w} ${m + 2}C${x + w} ${b + 4} ${x - w} ${b - 10} ${x - w} ${b}`} stroke={col} strokeWidth={13} fill="none" strokeLinecap="round" /></g>; });
  return <S bg="#03121a">
    <defs><G id="b" r s={[[0, '#0c3a4a'], [1, '#020b10']]} v={[0.54, 0.5, 0.75]} /><G id="t" s={[[0, SY, 0.55], [0.18, SY, 0.1], [0.5, SY, 0.04], [0.82, SY, 0.1], [1, SY, 0.55]]} v={[0, 0, 1, 0]} /><G id="o" s={[[0, MG, 0.75], [1, MG, 0.35]]} /><G id="lo" s={[[0, '#a8f5ff', 0.5], [0.2, '#a8f5ff', 0.12], [0.8, '#a8f5ff', 0.12], [1, '#a8f5ff', 0.5]]} v={[0, 0, 1, 0]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(28, (i) => <path key={i} d={`M0 ${i * 40}H1920`} stroke={SY} strokeWidth={1} opacity={0.05} />)}
    {/* roda samar */}
    <g transform={`translate(${(X1 + X2) / 2} 950)`} opacity={0.5}><rect x={-62} y={-700} width={124} height={900} rx={58} fill="url(#t)" stroke={SY} strokeWidth={3} />{arr(18, (i) => <path key={i} d={`M-60 ${-690 + mod(i / 18 + t * 3) * 880}l60 24l60 -24`} stroke={SY} strokeWidth={4} fill="none" opacity={0.5} />)}</g>
    {/* mahkota + stem */}
    <g transform={`translate(0 ${d})`}><path d={`M${X1 - 84} 120Q${X1 - 84} 70 ${X1 - 30} 66H${X2 + 30}Q${X2 + 84} 70 ${X2 + 84} 120V180H${X1 - 84}Z`} fill="url(#lo)" stroke={SY} strokeWidth={5} /><rect x={(X1 + X2) / 2 - 40} y={-300} width={80} height={370} fill="url(#t)" stroke={SY} strokeWidth={4} /></g>
    {[X1, X2].map((x, k) => <g key={k}>
      {/* stanchion */}
      <rect x={x - 56} y={TY} width={112} height={560} fill="url(#t)" stroke={SY} strokeWidth={4} />
      {/* kaki bawah */}
      <path d={`M${x - 84} ${LY - 40}H${x + 84}V900Q${x + 84} 990 ${x + 40} 1010H${x - 40}Q${x - 84} 990 ${x - 84} 900Z`} fill="url(#lo)" stroke="#a8f5ff" strokeWidth={5} /><path d={`M${x - 92} ${LY - 62}H${x + 92}V${LY - 30}H${x - 92}Z`} fill={MG} opacity={0.8} /><circle cx={x} cy={978} r={22} fill="none" stroke="#a8f5ff" strokeWidth={6} />
    </g>)}
    {/* kiri: spring */}
    {coil(X1, TY + 46, BY - 30, 38, 15, MG)}<rect x={X1 - 46} y={TY + 30} width={92} height={18} rx={6} fill="#a8f5ff" /><rect x={X1 - 46} y={BY - 30} width={92} height={18} rx={6} fill="#a8f5ff" />
    {/* kanan: peredam */}
    <rect x={X2 - 44} y={TY + 90} width={88} height={460} fill="url(#o)" opacity={0.55} /><rect x={X2 - 9} y={TY + 300} width={18} height={BY - TY - 300} fill="#a8f5ff" opacity={0.85} />
    <g transform={`translate(${X2} ${700})`}><path d="M-46 -24H46V24H-46Z" fill="#a8f5ff" /><path d="M-30 -24V24M30 -24V24" stroke="#03121a" strokeWidth={11} /><path d={`M-44 ${-34 - 8 * Math.max(0, v)}H44M-44 ${34 + 8 * Math.max(0, -v)}H44`} stroke={MG} strokeWidth={8} strokeLinecap="round" /></g>
    {arr(18, (i) => { const q = mod(i / 18 - c), s = i % 2 ? 30 : -30, y = 700 - 210 + q * 420, n = Math.abs(y - 700) < 60; return <circle key={i} cx={X2 + (n ? s : s * (0.3 + 0.9 * Math.abs(Math.sin(i * 2.4))))} cy={y} r={n ? 6 : 8} fill="#ffd1f4" opacity={0.9 * Math.min(1, q * 8, (1 - q) * 8)} />; })}
    {/* penunjuk sapuan */}
    <g transform="translate(420 300)"><rect x={-26} y={0} width={52} height={440} rx={26} fill="none" stroke={SY} strokeWidth={5} /><rect x={-14} y={428 - 410 * (0.08 + 0.86 * c)} width={28} height={410 * (0.08 + 0.86 * c)} rx={14} fill={MG} />{arr(9, (i) => <path key={i} d={`M44 ${24 + i * 49}h${i % 4 ? 20 : 40}`} stroke={SY} strokeWidth={4} />)}<path d={`M-50 ${18 + 410 * (1 - (0.08 + 0.86 * c))}l-34 -18v36z`} fill="#a8f5ff" /></g>
    <path d={arr(60, (i) => `${i ? 'L' : 'M'}${170 + i * 9} ${(880 - 60 * (0.5 - 0.5 * Math.cos(6.28318 * (t * 3 + i / 30)))).toFixed(1)}`).join('')} stroke={MG} strokeWidth={5} fill="none" /><circle cx={170 + 59 * 9} cy={880 - 60 * (0.5 - 0.5 * Math.cos(6.28318 * (t * 3 + 59 / 30)))} r={11} fill="#fff" />
    {rnd(3, 40, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080 + 20 * wave(t, 1, r())} r={1 + r() * 2.5} fill={SY} opacity={0.35} />)}
  </S>;
};
