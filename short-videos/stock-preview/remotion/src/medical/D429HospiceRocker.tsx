import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kapur pastel: kerusi goyang berselimut di beranda hospis waktu petang, langsir nipis dan ladang lavender. Ruang teks langit kiri. */
const CH = (() => { const r = mulberry32(12); return Array.from({length: 620}, () => ({x: r() * W, y: r() * 820, l: 26 + r() * 90, a: -14 + r() * 28, w: 2 + r() * 7, o: 0.1 + r() * 0.24, c: r()})); })();
const LAV = (() => { const r = mulberry32(3); return Array.from({length: 150}, (_, i) => { const z = Math.floor(i / 50); return {x: r() * (W + 100) - 50, y: 700 + z * 44 + r() * 26, s: 0.5 + z * 0.28 + r() * 0.2, p: r(), c: Math.floor(r() * 3), z}; }).sort((a, b) => a.y - b.y); })();
const col = (y: number, c: number) => { const k = y / 820; return k < 0.3 ? ['#8f7cc9', '#a48fd8', '#7f8fd4'][Math.floor(c * 3)] : k < 0.58 ? ['#d99ac8', '#f0b1b8', '#b99bdc'][Math.floor(c * 3)] : ['#ffc99a', '#ffb087', '#ffe0ae'][Math.floor(c * 3)]; };
const chalk = (d: string, c: string, w: number, k?: React.Key) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.34} opacity={0.35} strokeDasharray="13 7 4 9" transform={`translate(${-w * 0.16} ${-w * 0.16})`} /><path d={d} stroke="#4a2f45" strokeWidth={w * 0.26} opacity={0.28} strokeDasharray="17 6 5 8" transform={`translate(${w * 0.24} ${w * 0.24})`} /></g>;
export const D429HospiceRocker: React.FC = () => {
  const t = useT(), a = wave(t, 3) * 7.5, R = 640, cx = 1290, fy = 958;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f6cbd" /><stop offset="0.42" stopColor="#d79acb" /><stop offset="0.72" stopColor="#ffbd8f" /><stop offset="1" stopColor="#ffe2ae" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fffbe2" /><stop offset="0.3" stopColor="#ffe9b0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd08f" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={860} fill="url(#sk)" />{CH.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} d={`M${-q.l / 2} 0Q0 ${-q.l * 0.06} ${q.l / 2} 0`} stroke={col(q.y, q.c)} strokeWidth={q.w} opacity={q.o * 1.6} strokeLinecap="round" fill="none" />)}
      <circle cx={760} cy={560} r={300} fill="url(#sn)" opacity={0.9 + 0.1 * wave(t, 1)} /><circle cx={760} cy={560} r={74} fill="#fffdf0" />
      <path d="M0 640C260 560 460 600 700 640C960 680 1200 560 1500 590C1700 610 1820 640 1920 610V760H0Z" fill="#9b7fc4" /><path d="M0 690C300 640 620 690 900 680C1240 660 1500 700 1920 670V884H0Z" fill="#8468b2" />
      {LAV.map((q, i) => { const s = wave(t, 2, q.p * 0.3 - q.x / 900) * 5; return <g key={i} transform={`translate(${q.x} ${q.y + 60}) scale(${q.s})`}><path d={`M0 0Q0 -40 ${s} -76`} stroke="#6f8f6a" strokeWidth={5} fill="none" />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={s * (1 + k * 0.12)} cy={-70 - k * 15} rx={11 - k * 1.8} ry={9} fill={['#a98be0', '#8f6fd0', '#c4a9ee'][(q.c + k) % 3]} />)}</g>; })}
      {/* beranda */}
      <path d="M0 876H1920V1080H0Z" fill="#b98672" />{Array.from({length: 9}, (_, i) => <g key={i}>{chalk(`M${-40} ${892 + i * i * 2.6 + i * 6}H1960`, '#94604f', 3)}</g>)}{Array.from({length: 60}, (_, i) => { const r = mulberry32(i + 90); return <path key={i} d={`M${r() * W} ${884 + r() * 190}h${40 + r() * 130}`} stroke={r() > 0.5 ? '#dba68c' : '#a06c58'} strokeWidth={3 + r() * 5} opacity={0.4} strokeLinecap="round" />; })}
      {chalk('M-20 720H1030M-20 850H1030', '#fff3e4', 15)}{Array.from({length: 13}, (_, i) => <g key={i}>{chalk(`M${30 + i * 80} 728V844`, '#f3dfd2', 9)}</g>)}{chalk('M1052 40V880', '#fff3e4', 34)}{chalk('M1860 40V880', '#e9d3cf', 34)}<path d="M0 0H1920V46H0Z" fill="#8a6a8f" />{chalk('M0 50H1920', '#fff3e4', 13)}
      {/* langsir */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 1590 + i * 36, w = (k: number) => wave(t, 2, i * 0.07 + k) * 20 * k * 2 - 40 * k * (0.6 + 0.4 * wave(t, 1)); return <path key={i} d={`M${x} 58H${x + 40}C${x + 38 + w(0.3)} 320 ${x + 34 + w(0.6)} 560 ${x + 44 + w(1)} 830L${x - 6 + w(1)} 836C${x - 2 + w(0.6)} 560 ${x + w(0.3)} 320 ${x} 58Z`} fill={i % 2 ? '#fdeee6' : '#f5d6dc'} opacity={0.8} />; })}
      {/* kerusi goyang */}
      <ellipse cx={cx + 20} cy={fy + 10} rx={300} ry={20} fill="#5e3a4a" opacity={0.4} />
      <g transform={`translate(${cx + (a * Math.PI / 180) * R} ${fy - R}) rotate(${a}) translate(0 ${R})`}>
        {chalk('M-262 -56C-160 6 150 10 286 -74', '#8d4f46', 20)}{chalk('M-130 -10L-116 -236M150 -14L110 -236', '#8d4f46', 17)}{chalk('M-120 -120L128 -120', '#7c433c', 12)}
        {[0, 1, 2, 3, 4].map((i) => <g key={i}>{chalk(`M${112 + i * 0} -240L${206 - 0} -600`, '#a8635a', i ? 0.01 : 20)}</g>)}
        <path d="M112 -236C120 -360 150 -500 196 -604C236 -606 250 -590 240 -560C200 -460 172 -350 160 -232Z" fill="#c4836f" /><path d="M122 -250C132 -370 160 -500 200 -590M146 -248C156 -370 184 -490 226 -580" stroke="#f0c0a4" strokeWidth={6} opacity={0.6} fill="none" strokeDasharray="20 8" />
        <path d="M-150 -258C-60 -276 60 -276 156 -250V-220C60 -240 -60 -240 -150 -226Z" fill="#c4836f" />{chalk('M-140 -240V-372M-168 -378C-80 -396 60 -396 146 -372', '#a8635a', 18)}
        {/* selimut */}
        <path d="M150 -470C90 -440 60 -330 40 -286C-20 -300 -90 -296 -146 -268C-166 -200 -166 -120 -150 -66C-120 -56 -84 -60 -60 -76C-66 -140 -60 -190 -40 -222C30 -230 100 -214 150 -222C170 -300 186 -400 214 -480C200 -500 170 -490 150 -470Z" fill="#8f7cd0" />{[[-128, -240], [-86, -254], [-130, -180], [-92, -190], [-124, -120], [-86, -130], [-30, -262], [20, -260], [74, -262], [90, -330], [120, -260], [126, -390], [150, -330], [166, -430]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 23) % 40 - 20})`}><rect x={-15} y={-15} width={30} height={30} rx={5} fill={['#ffc99a', '#f4eefc', '#e58fb0', '#b9a9ec'][i % 4]} opacity={0.92} /><circle r={5} fill="#8f7cd0" /></g>)}{[-146, -128, -110, -92, -74].map((x, i) => <path key={x} d={`M${x} ${-66 - i * 1.5}q${wave(t, 3, 0.1 + i * 0.04) * 5} 16 ${-a * 0.9} 30`} stroke="#c9bdf2" strokeWidth={7} strokeLinecap="round" fill="none" />)}
        <path d="M60 -300C40 -340 60 -400 110 -410C160 -414 180 -370 166 -330C150 -290 90 -276 60 -300Z" fill="#ffd9a8" /><path d="M76 -310C70 -340 90 -380 120 -388" stroke="#fff" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" />
      </g>
      {/* meja teh */}
      <g transform="translate(980 966)">{chalk('M-60 0L-46 -150M60 0L46 -150', '#8d4f46', 13)}<ellipse cy={-156} rx={92} ry={17} fill="#d59a80" /><path d="M-30 -210H26V-180C26 -160 10 -158 -2 -158C-16 -158 -30 -160 -30 -180Z" fill="#fff6ea" /><path d="M26 -204C48 -206 48 -178 24 -178" stroke="#fff6ea" strokeWidth={8} fill="none" />{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={`M${-14 + i * 12} ${-220 - u * 60}q-10 -14 0 -26t0 -26`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * u)} />; })}</g>
      {Array.from({length: 12}, (_, i) => { const r = mulberry32(i + 6), u = (r() + t) % 1; return <circle key={i} cx={100 + u * 1000} cy={480 + r() * 260 + Math.sin(TAU * (u * 2 + r())) * 40} r={4 + r() * 4} fill="#fff6d0" opacity={0.85 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
