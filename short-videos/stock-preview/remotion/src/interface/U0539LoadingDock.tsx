// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** forklift menurunkan peti pelayan | garpu naik turun, lori menunggu | dok | sisi | riso | jingga, biru | atas */
export const U0539LoadingDock: React.FC = () => {
  const t = useT();
  const lz = ss(0.14, 0.38, t) - ss(0.62, 0.86, t), dx = 80 * (ss(0.02, 0.14, t) - ss(0.86, 0.98, t)), fy = 820 - 290 * lz, FX = 900 + dx, B1 = '#1f4fa8', O1 = '#ff6a35', wr = (dx / 52) * 57.3;
  const wh = (x, y, r, a = 0) => <g key={x}><circle cx={x} cy={y} r={r} fill={B1} /><circle cx={x} cy={y} r={r * 0.5} fill="#f5eddc" /><g transform={`rotate(${a} ${x} ${y})`}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + r * 0.32 * Math.cos(i * TAU / 5)} cy={y + r * 0.32 * Math.sin(i * TAU / 5)} r={r * 0.07} fill={B1} />)}</g></g>;
  return (
    <AbsoluteFill style={{background: '#f5eddc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="o" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="7" cy="7" r="3.1" fill={O1} /></pattern><pattern id="b" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><circle cx="6" cy="6" r="2.5" fill={B1} /></pattern><pattern id="g" width="64" height="64" patternUnits="userSpaceOnUse">{A(24, (i) => <circle key={i} cx={(i * 31) % 64} cy={(i * 47) % 64} r="1.3" fill="#fff" opacity=".5" />)}</pattern></defs>
        <rect width={W} height={H} fill="#f5eddc" /><circle cx={420} cy={300} r={170} fill="url(#o)" /><path d="M0 560H1920V600H0Z" fill="url(#b)" opacity={0.4} />
        <rect x={1400} y={170} width={560} height={740} fill={B1} opacity={0.16} /><path d="M1400 170H1940V240H1400Z" fill={B1} /><path d="M0 910H1920V1080H0Z" fill={B1} /><path d="M0 910H1920V1080H0Z" fill="url(#o)" opacity={0.35} /><path d="M0 912H1920" stroke="#f5eddc" strokeWidth={6} strokeDasharray="60 40" />
        <g transform={`translate(0 ${-4 * lz * 0 + 2 * wave(t, 6)})`}><rect x={1380} y={330} width={600} height={470} fill={O1} /><rect x={1388} y={338} width={600} height={470} fill="url(#b)" opacity={0.45} /><rect x={1380} y={352} width={40} height={430} fill={B1} /><path d="M1480 430H1920M1480 520H1920M1480 610H1920M1480 700H1920" stroke="#f5eddc" strokeWidth={8} opacity={0.7} /><rect x={1370} y={796} width={600} height={34} fill={B1} /></g>{wh(1540, 866, 62)}{wh(1690, 866, 62)}
        <g transform={`translate(${dx} 0)`}><path d="M905 300V880M945 300V880" stroke={B1} strokeWidth={18} /><path d="M895 300H955" stroke={B1} strokeWidth={18} strokeLinecap="round" /><path d={`M925 ${fy - 220}V${fy + 20}`} stroke="#f5eddc" strokeWidth={8} /><path d={`M890 ${fy - 120}H960V${fy + 26}H890Z`} fill={B1} /></g>
        <g transform={`translate(${FX + 70} ${fy})`}><path d="M-60 26H360V44H-60Z" fill={B1} /><g><rect x={0} y={-10} width={340} height={14} fill={O1} /><rect x={0} y={14} width={340} height={12} fill={O1} />{[0, 150, 300].map((x) => <rect key={x} x={x} y={2} width={40} height={14} fill={B1} />)}</g><g><rect x={30} y={-300} width={280} height={290} fill={B1} /><rect x={38} y={-292} width={280} height={290} fill="url(#o)" opacity={0.4} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={50} y={-282 + i * 68} width={240} height={54} rx={6} fill="#f5eddc" />{A(6, (j) => <rect key={j} x={64 + j * 20} y={-270 + i * 68} width={11} height={30} fill={B1} />)}<circle cx={216} cy={-255 + i * 68} r={8} fill={O1} opacity={0.5 + 0.5 * wave(t, 3, i * 0.25)} /><circle cx={246} cy={-255 + i * 68} r={8} fill={O1} opacity={0.5 + 0.5 * wave(t, 4, i * 0.35)} /></g>)}<path d="M30 -300H310V-10H30ZM100 -300V-10M240 -300V-10" stroke={O1} strokeWidth={12} fill="none" /></g></g>
        <g transform={`translate(${dx} 0)`}><path d="M520 860V640Q520 600 560 600H690L740 720H890V860Z" fill={O1} /><path d="M528 868V648Q528 608 568 608H698L748 728H898V868Z" fill="url(#b)" opacity={0.35} /><path d="M600 600L640 380H830L860 720" stroke={B1} strokeWidth={20} fill="none" strokeLinejoin="round" /><path d="M620 380H850" stroke={B1} strokeWidth={28} strokeLinecap="round" /><path d="M660 640Q650 560 700 556H716V640ZM640 640H790V676H640Z" fill={B1} /><path d="M800 700L772 600" stroke={B1} strokeWidth={12} /><ellipse cx={768} cy={592} rx={38} ry={12} fill={B1} transform="rotate(-20 768 592)" /><circle cx={740} cy={350} r={17} fill={O1} opacity={0.4 + 0.6 * Math.max(0, wave(t, 6))} /><rect x={724} y={360} width={32} height={10} fill={B1} /></g>{[wh(600 + dx, 866, 54, wr), wh(840 + dx, 862, 60, wr)]}<rect width={W} height={H} fill="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};
