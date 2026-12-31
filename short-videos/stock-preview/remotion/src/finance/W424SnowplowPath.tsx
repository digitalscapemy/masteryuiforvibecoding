import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster perjalanan: jentera sodok salji kuning membuka jalan di gunung; jalan bergerak seamless. */
const PINE = (() => { const r = mulberry32(4); return Array.from({length: 26}, (_, i) => ({x: (i / 26) * 2400, s: 0.7 + r() * 0.7, d: r(), k: i % 3})); })();
const FLK = (() => { const r = mulberry32(9); return Array.from({length: 110}, () => ({x: r(), y: r(), s: 2 + r() * 5, k: 1 + Math.floor(r() * 2), p: r()})); })();
const SPR = (() => { const r = mulberry32(11); return Array.from({length: 120}, () => ({p: r(), a: r(), v: 0.6 + r() * 0.7, s: 7 + r() * 24})); })();
const Pine: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-16} width={14} height={28} fill="#24304a" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-20 - i * 52})`}><path d={`M${-70 + i * 14} 12L0 -78L${70 - i * 14} 12Z`} fill="#1f4e6b" /><path d={`M${-70 + i * 14} 12L0 -78L-6 -8Z`} fill="#e9f5fb" /><path d={`M${-70 + i * 14} 12Q-30 -2 -14 14Q10 0 ${70 - i * 14} 12L0 -78Z`} fill="#fff" opacity={0.35} /></g>)}</g>;
export const W424SnowplowPath: React.FC = () => {
  const t = useT(), SC = 2400, sc = (k: number, x: number, w = SC) => ((((x - t * w * k) % w) + w) % w) - 240, b = wave(t, 12) * 1.8, RY = 838;
  const tile = 240;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d7fb0" /><stop offset="0.55" stopColor="#a9d6ea" /><stop offset="1" stopColor="#eef8fc" /></linearGradient><linearGradient id="y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd23f" /><stop offset="1" stopColor="#f2a41c" /></linearGradient><linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d8431f" /><stop offset="1" stopColor="#ff7a3c" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={420} cy={250} r={92} fill="#fff6d8" /><circle cx={420} cy={250} r={150} fill="#fff6d8" opacity={0.25} />
      <path d="M560 640L980 170L1090 290L1160 230L1500 640Z" fill="#5d8fb8" /><path d="M980 170L1090 290L1160 230L1210 292L1130 340L1080 400L1020 330L960 420L900 340L820 350Z" fill="#fff" /><path d="M980 170L1020 330L960 420L1000 640H1500L1160 230L1090 290Z" fill="#3b6a96" opacity={0.45} /><path d="M1240 640L1610 260L1960 640ZM-100 640L160 330L420 560L520 640Z" fill="#6fa3c8" /><path d="M1610 260L1700 356L1640 420L1590 370L1520 430L1500 372ZM160 330L240 402L190 450L150 410L90 440L96 408Z" fill="#fff" />
      <path d="M0 640C260 560 560 610 860 590S1500 560 1920 610V900H0Z" fill="#cfe6f1" />
      {PINE.filter((p) => p.k === 0).map((p, i) => { const x = sc(1, p.x * 0.5 + 0, 1200) * 1; return <React.Fragment key={i}>{[0, 1200].map((o) => <Pine key={o} x={x + o} y={650 + p.d * 24} s={p.s * 0.5} />)}</React.Fragment>; })}
      <path d="M0 720C400 690 1000 730 1920 700V900H0Z" fill="#e9f5fb" />
      {PINE.filter((p) => p.k !== 0).map((p, i) => <Pine key={i} x={sc(1, p.x)} y={742 + p.d * 26} s={p.s * 1.05} />)}
      {/* jalan */}
      <rect y={RY - 40} width={W} height={150} fill="#3b4a60" /><rect y={RY - 40} width={W} height={10} fill="#5a6c84" />
      {Array.from({length: 11}, (_, i) => { const x = i * tile - ((t * 20) % 1) * tile; return <rect key={i} x={x} y={RY + 26} width={120} height={14} fill="#ffd23f" />; })}
      {/* salji belum dibuka di hadapan (kanan) */}
      <path d={`M1370 ${RY + 112}C1378 ${RY - 20} 1410 ${RY - 96} 1500 ${RY - 118}C1640 ${RY - 140} 1780 ${RY - 112} 1960 ${RY - 124}V${RY + 130}H1370Z`} fill="#fff" />{Array.from({length: 5}, (_, i) => { const x = 1500 + ((((i * 150 - t * 6 * 150) % 750) + 750) % 750); return <path key={i} d={`M${x} ${RY - 40 + (i % 3) * 44}q30 -14 62 0`} stroke="#c5deeb" strokeWidth={8} strokeLinecap="round" fill="none" />; })}<path d={`M1390 ${RY + 112}C1400 ${RY} 1430 ${RY - 70} 1500 ${RY - 96}`} stroke="#c5deeb" strokeWidth={14} fill="none" strokeLinecap="round" />
      {/* semburan */}
      {SPR.map((q, i) => { const u = (t * 6 + q.p) % 1, a = -0.7 - q.a * 1.15, v = 560 * q.v, x = 1400 + Math.cos(a) * v * u, y = RY + 20 + Math.sin(a) * v * u + 520 * u * u; return <circle key={i} cx={x} cy={y} r={q.s * Math.sin(Math.PI * Math.min(1, u + 0.12))} fill={i % 3 ? '#fff' : '#d3e8f3'} />; })}
      {/* jentera */}
      <g transform={`translate(1000 ${RY + 40 + b})`}><ellipse cx={40} cy={34} rx={400} ry={16} fill="#1c2638" opacity={0.45} />
        <path d="M-330 -60H-40V-240H-330Z" fill="#e2574c" /><path d="M-344 -240H-26L-46 -282H-324Z" fill="#fff" /><path d="M-330 -60H-40V-100H-330Z" fill="#b83a34" />{[-280, -220, -160, -100].map((x) => <path key={x} d={`M${x} -230V-68`} stroke="#b83a34" strokeWidth={8} />)}
        <path d="M-40 -60V-330H110C150 -330 170 -240 190 -190L290 -170C318 -164 326 -140 326 -60Z" fill="url(#y)" /><path d="M-14 -304H92C118 -304 134 -240 146 -196H-14Z" fill="#cdeaf6" /><path d="M20 -304L-14 -240V-196H20L70 -304Z" fill="#fff" opacity={0.6} /><path d="M58 -190V-66" stroke="#c97f10" strokeWidth={5} /><rect x={74} y={-168} width={34} height={9} rx={4} fill="#5a3a08" /><path d="M200 -150H312V-128H206Z" fill="#5a3a08" /><rect x={296} y={-116} width={30} height={26} rx={6} fill="#fff6d8" /><rect x={-50} y={-66} width={390} height={24} fill="#24304a" />
        <g transform="translate(30 -346)"><rect x={-28} y={-6} width={56} height={22} rx={8} fill="#ff8a1c" /><path d="M0 0L-260 -60V60Z" fill="#ffd98a" opacity={0.5 * Math.max(0, wave(t, 8))} /><path d="M0 0L260 -60V60Z" fill="#ffd98a" opacity={0.5 * Math.max(0, -wave(t, 8))} /></g>
        {[-250, -120, 220].map((x, i) => <g key={i} transform={`translate(${x} -20)`}><circle r={58} fill="#1c2638" /><g transform={`rotate(${t * 360 * 14})`}>{Array.from({length: 10}, (_, k) => <rect key={k} transform={`rotate(${k * 36})`} x={-7} y={-62} width={14} height={14} rx={3} fill="#33415c" />)}{Array.from({length: 5}, (_, k) => <circle key={k} cx={Math.cos(k * TAU / 5) * 19} cy={Math.sin(k * TAU / 5) * 19} r={5} fill="#7b8aa3" />)}</g><circle r={30} fill="none" stroke="#c9d6e4" strokeWidth={6} /><circle r={8} fill="#c9d6e4" /></g>)}
        <path d="M330 -80H384M330 -40H384" stroke="#24304a" strokeWidth={16} /><path d="M372 -156C430 -130 432 -10 398 30L374 30C396 -20 396 -110 352 -150Z" fill="url(#bl)" stroke="#8f2a10" strokeWidth={5} /><path d="M400 -110C414 -70 412 -30 400 4" stroke="#ffc09a" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      {/* tebing salji hadapan */}
      <path d={'M-20 1100V' + Array.from({length: 41}, (_, i) => `${i ? 'L' : ''}${i ? i * 50 - 40 + ' ' : ''}${946 + 14 * Math.sin((i * 50) / 1920 * TAU * 3 + t * TAU * 6)}`).join('').replace(/^/, '') + 'V1100Z'} fill="#fff" /><path d={'M-20 1100L' + Array.from({length: 41}, (_, i) => `${i * 50 - 40} ${1010 + 16 * Math.sin((i * 50) / 1920 * TAU * 2 + t * TAU * 5)}`).join('L') + 'V1100Z'} fill="#d3e8f3" />
      {FLK.map((f, i) => { const u = (f.y + t * f.k) % 1, x = (((f.x - t * f.k) % 1) + 1) % 1; return <circle key={i} cx={x * 2000 - 40 + wave(t, 2, f.p) * 14} cy={u * 1120 - 20} r={f.s} fill="#fff" opacity={0.85} />; })}
    </svg></AbsoluteFill>
  );
};
