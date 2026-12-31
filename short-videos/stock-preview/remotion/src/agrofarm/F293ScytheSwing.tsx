import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Art deco: sabit panjang emas berayun seperti bandul di atas ladang gandum bergaya; tangkai menunduk apabila bilah melintas. */
const G1 = '#f3d58a', G2 = '#d4a444', G3 = '#8f6420', DK = '#0b2b26', MD = '#12453c', LT = '#1d6353';
const PX = 960, PY = 104;
const rnd = mulberry32(293);
const ROW = [0, 1, 2].map((r) => Array.from({length: 31}, (_, i) => ({x: i * 66 - 30 + (r % 2) * 33, h: 170 + (r === 1 ? 26 : 0) + 24 * Math.abs(Math.sin(i * 0.63)) + rnd() * 10})));
const ear = (s: number, c: string, c2: string) => <g transform={`scale(${s})`}><path d="M0 0V-20" stroke={c2} strokeWidth={5} />{[0, 1, 2, 3, 4].map((k) => <g key={k}>{[-1, 1].map((q) => <path key={q} d={`M0 ${-14 - k * 17}C${q * 16} ${-18 - k * 17} ${q * 20} ${-34 - k * 17} ${q * 15} ${-48 - k * 17}C${q * 4} ${-40 - k * 17} 0 ${-30 - k * 17} 0 ${-14 - k * 17}Z`} fill={q > 0 ? c2 : c} />)}</g>)}<path d="M0 -84C-8 -98 -6 -112 0 -124C6 -112 8 -98 0 -84Z" fill={c} />{[-16, -8, 8, 16].map((a) => <path key={a} d={`M0 -90L${a * 1.4} -146`} stroke={c} strokeWidth={2.4} />)}</g>;

export const F293ScytheSwing: React.FC = () => {
  const t = useT();
  const th = 27 * wave(t, 2), om = Math.cos(TAU * 2 * t);
  const rad = (th * Math.PI) / 180, bx = PX - Math.sin(rad) * 730; // kedudukan bilah pada ladang
  const bend = (x: number) => { const d = (x - bx + om * 30) / 190; return Math.exp(-d * d) * om * -34; };
  return (
    <AbsoluteFill style={{background: DK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="g293" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c4" /><stop offset=".4" stopColor={G2} /><stop offset=".7" stopColor={G3} /><stop offset="1" stopColor={G1} /></linearGradient>
          <linearGradient id="b293" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".45" stopColor="#d8e2dd" /><stop offset="1" stopColor="#7d928a" /></linearGradient>
          <linearGradient id="h293" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={G3} /><stop offset=".35" stopColor="#ffe9ad" /><stop offset="1" stopColor={G3} /></linearGradient>
          <radialGradient id="k293" gradientUnits="userSpaceOnUse" cx={PX} cy="720" r="1100"><stop offset="0" stopColor="#1f6a58" /><stop offset=".5" stopColor="#10403a" /><stop offset="1" stopColor="#071d1a" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#k293)" />
        {/* sinar kipas */}
        {Array.from({length: 25}, (_, i) => { const a = Math.PI + (i / 24) * Math.PI, w = 0.026, gl = 0.18 + 0.22 * Math.max(0, wave(t, 2, -i / 24)); return <path key={i} d={`M${PX + Math.cos(a - w) * 330} ${780 + Math.sin(a - w) * 330}L${PX + Math.cos(a - w) * 1500} ${780 + Math.sin(a - w) * 1500}L${PX + Math.cos(a + w) * 1500} ${780 + Math.sin(a + w) * 1500}L${PX + Math.cos(a + w) * 330} ${780 + Math.sin(a + w) * 330}Z`} fill={G2} opacity={gl * 0.55} />; })}
        {[300, 262, 224].map((r, i) => <path key={r} d={`M${PX - r} 780A${r} ${r} 0 0 1 ${PX + r} 780Z`} fill={i === 0 ? 'none' : i === 1 ? G2 : '#f7e2a6'} stroke={G1} strokeWidth={i === 0 ? 6 : 0} />)}
        {/* bukit kipas bersisik */}
        {[0, 1].map((r) => Array.from({length: 13}, (_, i) => { const x = i * 160 + (r % 2) * 80 - 40, y = 800 + r * 44; return <g key={`${r}${i}`}>{[96, 72, 48, 24].map((q, k) => <path key={q} d={`M${x - q} ${y}A${q} ${q} 0 0 1 ${x + q} ${y}Z`} fill={k % 2 ? MD : LT} stroke={G2} strokeWidth={3} />)}</g>; }))}
        <rect y={842} width={W} height={260} fill={DK} />
        {/* gandum belakang */}
        {[0, 1].map((r) => <g key={r}>{ROW[r].map((s, i) => { const y0 = 960 + r * 66, b = bend(s.x) * (0.8 + r * 0.2) + wave(t, 1, -s.x / 1900) * 2; return <g key={i} transform={`translate(${s.x} ${y0}) rotate(${b})`}><path d={`M0 0V${-s.h + 60}`} stroke={r ? G2 : G3} strokeWidth={5} /><path d={`M0 ${-s.h * 0.3}C18 ${-s.h * 0.42} 26 ${-s.h * 0.56} 26 ${-s.h * 0.7}C10 ${-s.h * 0.6} 0 ${-s.h * 0.46} 0 ${-s.h * 0.3}Z`} fill={r ? '#2f7f62' : '#235f4e'} /><g transform={`translate(0 ${-s.h + 66})`}>{ear(0.8, r ? G1 : G2, r ? G2 : G3)}</g></g>; })}</g>)}
        {/* sabit bandul */}
        <g transform={`rotate(${th} ${PX} ${PY})`}>
          <g transform="translate(16 18)" opacity={0.28} fill="#02100d"><rect x={PX - 9} y={PY} width={18} height={690} /><path d={`M${PX - 20} ${PY + 690}C${PX + 150} ${PY + 640} ${PX + 330} ${PY + 690} ${PX + 430} ${PY + 830}C${PX + 300} ${PY + 740} ${PX + 130} ${PY + 722} ${PX - 14} ${PY + 752}Z`} /></g>
          <path d={`M${PX - 10} ${PY}H${PX + 10}L${PX + 13} ${PY + 730}H${PX - 13}Z`} fill="url(#h293)" stroke={DK} strokeWidth={3} />
          {[0.08, 0.12, 0.5, 0.54, 0.86, 0.9].map((q) => <rect key={q} x={PX - 17} y={PY + 720 * q} width={34} height={11} rx={3} fill={G1} stroke={DK} strokeWidth={3} />)}
          {[250, 480].map((y, i) => <g key={y}><path d={`M${PX} ${PY + y}H${PX - 96}`} stroke={DK} strokeWidth={26} strokeLinecap="round" /><path d={`M${PX} ${PY + y}H${PX - 96}`} stroke={G2} strokeWidth={18} strokeLinecap="round" /><path d={`M${PX - 8} ${PY + y - 5}H${PX - 92}`} stroke="#fff0bd" strokeWidth={4} strokeLinecap="round" /><circle cx={PX - 100} cy={PY + y} r={16} fill={i ? G2 : G1} stroke={DK} strokeWidth={3} /></g>)}
          {/* bilah melengkung simetri ke kanan */}
          <path d={`M${PX - 22} ${PY + 690}C${PX + 150} ${PY + 636} ${PX + 330} ${PY + 684} ${PX + 440} ${PY + 836}C${PX + 300} ${PY + 738} ${PX + 130} ${PY + 722} ${PX - 16} ${PY + 754}Z`} fill="url(#b293)" stroke={DK} strokeWidth={4} strokeLinejoin="round" /><path d={`M${PX - 14} ${PY + 746}C${PX + 130} ${PY + 714} ${PX + 300} ${PY + 730} ${PX + 424} ${PY + 822}`} stroke="#fff" strokeWidth={5} fill="none" /><path d={`M${PX + 10} ${PY + 698}C${PX + 160} ${PY + 656} ${PX + 300} ${PY + 690} ${PX + 390} ${PY + 780}`} stroke={G2} strokeWidth={6} fill="none" />
          <path d={`M${PX - 34} ${PY + 676}H${PX + 34}V${PY + 762}H${PX - 34}Z`} fill="url(#g293)" stroke={DK} strokeWidth={4} /><path d={`M${PX - 20} ${PY + 719}L${PX} ${PY + 692}L${PX + 20} ${PY + 719}L${PX} ${PY + 746}Z`} fill={DK} />
        </g>
        {/* paksi */}
        <g transform={`translate(${PX} ${PY})`}><path d="M-190 -104H190L120 -40H-120Z" fill="url(#g293)" /><path d="M-150 -104H150L96 -56H-96Z" fill={MD} /><circle r={42} fill="url(#g293)" stroke={DK} strokeWidth={4} /><circle r={27} fill={DK} /><circle r={14} fill={G1} /></g>
        {/* gandum hadapan */}
        {ROW[2].map((s, i) => { const b = bend(s.x) * 1.15 + wave(t, 1, -s.x / 1900) * 2; return <g key={i} transform={`translate(${s.x} 1112) rotate(${b})`}><path d={`M0 0V${-s.h + 40}`} stroke={G1} strokeWidth={6} /><path d={`M0 ${-s.h * 0.4}C-22 ${-s.h * 0.5} -30 ${-s.h * 0.66} -30 ${-s.h * 0.82}C-12 ${-s.h * 0.7} 0 ${-s.h * 0.56} 0 ${-s.h * 0.4}Z`} fill="#3f9a76" /><g transform={`translate(0 ${-s.h + 50})`}>{ear(0.98, '#fff0bd', G1)}</g></g>; })}
        {/* bingkai deco */}
        <path d={`M40 40H700L740 80M1180 80L1220 40H1880V1040M40 40V1040`} stroke={G2} strokeWidth={6} fill="none" /><path d="M64 64H690M1230 64H1856V1020M64 64V1020" stroke={G1} strokeWidth={2.5} fill="none" />{[[40, 40, 1], [1880, 40, -1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s} 1)`}>{[130, 100, 70, 40].map((q, i) => <path key={q} d={`M0 ${q}A${q} ${q} 0 0 0 ${q} 0L0 0Z`} fill={i % 2 ? DK : G2} stroke={G1} strokeWidth={2.5} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
