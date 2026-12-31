import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor rata: dapur malam; pintu peti ais terbuka, cahaya tumpah, isi hampir kosong, lampu berkelip, pintu tertutup semula. */
const X = 1010, YT = 120, WD = 400, HT = 790, IN = '#0e1a35';
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

export const W194FridgeBare: React.FC = () => {
  const t = (useT() + 0.4) % 1, op = ss(0.08, 0.26, t) * (1 - ss(0.78, 0.94, t)), a = op * 1.95, fl = 1 - 0.75 * (Math.exp(-(((t - 0.3) / 0.006) ** 2)) + Math.exp(-(((t - 0.33) / 0.005) ** 2)) + Math.exp(-(((t - 0.62) / 0.006) ** 2)) + Math.exp(-(((t - 0.645) / 0.004) ** 2))), L = Math.min(1, op * 5) * fl;
  // pintu berengsel kanan; unjuran ringkas
  const HX = X + WD, dw = Math.cos(a) * WD, dz = Math.sin(a) * WD, k = 1 + dz / 1500, ex = HX - dw, sk = (y: number) => 540 + (y - 540) * k, D = (u: number, y: number) => { const q = 1 + (dz * u) / 1500; return [HX - dw * u, 540 + (y - 540) * q]; }, pg = (p: number[][]) => p.map((v) => v.map((m) => m.toFixed(1)).join(',')).join(' ');
  const back = a > Math.PI / 2 || dw < 0, G = YT + HT;
  const door = <g strokeLinejoin="round"><polygon points={pg([D(0, YT), D(1, YT), D(1, G), D(0, G)])} fill={back ? '#e9f1f7' : '#3f7fb8'} stroke={back ? '#e9f1f7' : '#3f7fb8'} strokeWidth={14} />
    {back ? <><polygon points={pg([D(0.1, YT + 30), D(0.9, YT + 30), D(0.9, G - 30), D(0.1, G - 30)])} fill="#cfdfec" />{[0.26, 0.5, 0.76].map((v, i) => { const y = YT + HT * v; return <g key={i}><polygon points={pg([D(0.12, y), D(0.88, y), D(0.88, y + 46), D(0.12, y + 46)])} fill="#a9c6de" /><polygon points={pg([D(0.12, y), D(0.88, y), D(0.88, y + 9), D(0.12, y + 9)])} fill="#fff" /></g>; })}{(() => { const b = D(0.36, YT + HT * 0.5), c = D(0.62, YT + HT * 0.5); return <><path d={`M${b[0] - 22} ${b[1]}V${b[1] - 74}L${b[0] - 9} ${b[1] - 98}V${b[1] - 120}H${b[0] + 9}V${b[1] - 98}L${b[0] + 22} ${b[1] - 74}V${b[1]}Z`} fill="#e2543f" /><rect x={b[0] - 11} y={b[1] - 132} width={22} height={16} rx={4} fill="#fff" /><rect x={c[0] - 18} y={c[1] - 56} width={36} height={56} rx={6} fill="#ffc63d" /></>; })()}</>
      : <><polygon points={pg([D(0.06, YT + 20), D(0.12, YT + 20), D(0.12, G - 20), D(0.06, G - 20)])} fill="#69a5d8" /><polygon points={pg([D(0, YT + 250), D(1, YT + 250), D(1, YT + 262), D(0, YT + 262)])} fill="#1f4f80" /><polygon points={pg([D(0.84, YT + 120), D(0.91, YT + 120), D(0.91, YT + 226), D(0.84, YT + 226)])} fill="#dfeaf3" /><polygon points={pg([D(0.84, YT + 290), D(0.91, YT + 290), D(0.91, YT + 480), D(0.84, YT + 480)])} fill="#dfeaf3" />{[[0.42, 0.14, '#ffc63d'], [0.6, 0.2, '#e2543f'], [0.36, 0.5, '#7fd0a0']].map(([u, v, c], i) => { const p = D(u as number, YT + HT * (v as number)); return <circle key={i} cx={p[0]} cy={p[1]} r={13} fill={c as string} />; })}</>}</g>;
  return (
    <AbsoluteFill style={{background: '#152546'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d3260" /><stop offset="1" stopColor="#101d3c" /></linearGradient><linearGradient id="gw" gradientUnits="userSpaceOnUse" x1={X} y1="0" x2="80" y2="0"><stop offset="0" stopColor="#ffe9a0" stopOpacity=".62" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></linearGradient><radialGradient id="in" cx=".5" cy=".12" r=".95"><stop offset="0" stopColor="#ffffff" /><stop offset=".3" stopColor="#fff3c2" /><stop offset="1" stopColor="#cfe2ef" /></radialGradient><clipPath id="wn"><rect x={150} y={150} width={330} height={330} rx={8} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 7}, (_, j) => Array.from({length: 12}, (_, i) => <rect key={`${i}${j}`} x={i * 164 + 4} y={520 + j * 60} width={156} height={52} rx={5} fill="#fff" opacity={((i * 7 + j * 5) % 4) * 0.008 + 0.012} />))}
        {/* tingkap bulan */}
        <rect x={132} y={132} width={366} height={366} rx={14} fill="#0b1429" /><g clipPath="url(#wn)"><rect x={150} y={150} width={330} height={330} fill="#2a4a8a" /><circle cx={370} cy={240} r={44} fill="#fff3c9" /><circle cx={390} cy={228} r={39} fill="#2a4a8a" />{Array.from({length: 13}, (_, i) => <circle key={i} cx={170 + ((i * 83) % 300)} cy={166 + ((i * 47) % 170)} r={2 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * wave(t, 3, i * 0.17)} />)}<path d="M150 420L210 370L250 400L310 340L380 410L420 380L480 430V480H150Z" fill="#152a55" /></g><path d="M315 150V480M150 315H480" stroke="#0b1429" strokeWidth={13} /><rect x={112} y={492} width={406} height={22} rx={6} fill="#26407a" />
        {/* kaunter */}
        <rect y={690} width={840} height={24} fill="#31508c" /><rect y={714} width={826} height={220} fill="#1b2f5a" />{[20, 292, 564].map((x) => <g key={x}><rect x={x} y={734} width={246} height={186} rx={10} fill="#223a6c" /><rect x={x + 96} y={752} width={54} height={10} rx={5} fill="#6f8fc4" /></g>)}
        <g transform="translate(640 690)"><path d="M-54 -96H54L42 0H-42Z" fill="#c9573f" />{[-40, -14, 12, 38].map((q, i) => <path key={i} d="M0 0C-20 -50 -12 -90 0 -116C12 -90 20 -50 0 0Z" fill={i % 2 ? '#3f8a6a' : '#2f6e55'} transform={`translate(0 -92) rotate(${q + wave(t, 1, i * 0.2) * 3})`} />)}</g>
        <rect y={930} width={W} height={150} fill="#0f1a35" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${960 + (i - 4) * 190} 930L${960 + (i - 4) * 330} 1080`} stroke="#22366a" strokeWidth={4} />)}
        {/* cahaya tumpah */}
        <g opacity={L}><path d={`M${X} ${YT + 20}L60 -60V1140L${X} ${G - 20}Z`} fill="url(#gw)" opacity={op} /><path d={`M${X} ${G}H${X + WD}L${X + WD - 60} 1080H${X - 660 * op}Z`} fill="#ffe9a0" opacity={0.42 * op} /></g>
        <ellipse cx={X + WD / 2} cy={932} rx={WD * 0.62} ry={13} fill="#060c1c" opacity={0.7} />
        {/* badan peti */}
        <rect x={X - 16} y={YT - 16} width={WD + 32} height={HT + 32} rx={30} fill="#2f6699" /><rect x={X} y={YT} width={WD} height={HT} rx={18} fill={IN} /><rect x={X + 14} y={YT + 14} width={WD - 28} height={HT - 28} rx={12} fill="url(#in)" opacity={0.12 + 0.88 * L} />
        <g opacity={0.25 + 0.75 * L}><rect x={X + 140} y={YT + 22} width={120} height={20} rx={10} fill="#fffbe0" />{[232, 400, 566].map((y) => <g key={y}><rect x={X + 14} y={YT + y} width={WD - 28} height={12} fill="#9dbdd6" /><rect x={X + 14} y={YT + y} width={WD - 28} height={4} fill="#fff" /></g>)}
          <rect x={X + 34} y={YT + 612} width={WD - 68} height={140} rx={14} fill="#b8d2e4" /><rect x={X + 34} y={YT + 612} width={WD - 68} height={24} rx={12} fill="#8fb2cd" /><rect x={X + 160} y={YT + 654} width={80} height={13} rx={6} fill="#6f97b6" />
          {/* sisa isi: sebiji lemon, sebiji telur, balang */}
          <g transform={`translate(${X + 120} ${YT + 396})`}><ellipse cy={2} rx={46} ry={6} fill="#5f86a4" opacity={0.5} /><path d="M-54 -34C-46 -40 -44 -62 0 -62S46 -40 54 -34C46 -28 44 -4 0 -4S-46 -28 -54 -34Z" fill="#ffd23a" /><path d="M-26 -44Q-10 -54 12 -52" stroke="#fff3b0" strokeWidth={8} fill="none" strokeLinecap="round" /></g><g transform={`translate(${X + 290} ${YT + 562})`}><ellipse cy={3} rx={32} ry={5} fill="#5f86a4" opacity={0.5} /><path d="M0 -76C24 -76 36 -40 36 -24S20 0 0 0S-36 -8 -36 -24S-24 -76 0 -76Z" fill="#fff" /><path d="M-18 -48Q-12 -62 0 -66" stroke="#d6e4ee" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          <g transform={`translate(${X + 282} ${YT + 230})`}><rect x={-34} y={-92} width={68} height={92} rx={13} fill="#fff" opacity={0.75} /><rect x={-34} y={-24} width={68} height={24} rx={9} fill="#d9573f" /><rect x={-28} y={-108} width={56} height={20} rx={6} fill="#6f97b6" /></g></g>
        {/* lalat kecil */}
        <g opacity={op} transform={`translate(${X + 110 + Math.cos(TAU * t * 5) * 60} ${YT + 170 + Math.sin(TAU * t * 7) * 40})`}><ellipse cx={-6} cy={-5} rx={8} ry={4} fill="#fff" opacity={0.75} transform={`rotate(${wave(t, 60) * 30})`} /><circle r={5} fill={IN} /></g>
        {door}{!back && a < 0.04 && null}
        <circle r={0} cx={ex} cy={sk(0)} />
      </svg>
    </AbsoluteFill>
  );
};
