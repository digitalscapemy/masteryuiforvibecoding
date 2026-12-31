import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas tempayan nila: kain digantung pada buluh turun ke dalam pewarna dan naik semula. */
const CX = 1260, SURF = 640, CLOTH = 360;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const FOAM = (() => { const r = mulberry32(9); return Array.from({length: 46}, () => ({a: r() * 2 - 1, s: 5 + r() * 13, p: r()})); })();
const SPECK = (() => { const r = mulberry32(19); return Array.from({length: 150}, () => ({x: r() * W, y: 660 + r() * 420, s: 1.5 + r() * 5, o: 0.1 + r() * 0.3})); })();

const JAR_OUT = `M${CX - 250} 560C${CX - 270} 590 ${CX - 380} 640 ${CX - 380} 780C${CX - 380} 930 ${CX - 260} 1024 ${CX - 170} 1030H${CX + 170}C${CX + 260} 1024 ${CX + 380} 930 ${CX + 380} 780C${CX + 380} 640 ${CX + 270} 590 ${CX + 250} 560Z`;
const JAR_IN = `M${CX - 214} 556C${CX - 226} 604 ${CX - 338} 656 ${CX - 338} 780C${CX - 338} 906 ${CX - 236} 984 ${CX - 156} 988H${CX + 156}C${CX + 236} 984 ${CX + 338} 906 ${CX + 338} 780C${CX + 338} 656 ${CX + 226} 604 ${CX + 214} 556Z`;

export const M153IndigoVat: React.FC = () => {
  const t = useT();
  const dip = sm(t / 0.32) * (1 - sm((t - 0.5) / 0.32)); // 0 atas, 1 terendam
  const top = 236 + dip * 268, bot = top + CLOTH + 40, w = 150;
  const sway = wave(t, 2) * 7 * (1 - dip * 0.6);
  const edge = (side: number) => Array.from({length: 13}, (_, i) => { const p = i / 12, y = top + 30 + p * (CLOTH + 10); return `${(CX + side * (w - 8 * Math.sin(p * 5 + t * TAU)) + sway * p * p + wave(t, 1, p * 0.5) * 6 * p).toFixed(1)} ${y.toFixed(1)}`; });
  const cloth = `M${edge(-1).join('L')}Q${CX + sway} ${bot + 14 + wave(t, 2, 0.3) * 5} ${edge(1).reverse().join('L')}Z`;
  const under = Math.max(0, bot - SURF);
  return (
    <AbsoluteFill style={{background: '#e9d3b1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e6cb" /><stop offset="0.6" stopColor="#e3c093" /><stop offset="1" stopColor="#c08f5e" /></linearGradient>
          <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5533" /><stop offset="0.3" stopColor="#6c3f26" /><stop offset="1" stopColor="#3d2115" /></linearGradient>
          <linearGradient id="clay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d98a57" /><stop offset="0.5" stopColor="#b56238" /><stop offset="1" stopColor="#7e3c20" /></linearGradient>
          <linearGradient id="dye" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b63b8" /><stop offset="0.25" stopColor="#173f8a" /><stop offset="1" stopColor="#0a1c4d" /></linearGradient>
          <linearGradient id="cl" gradientUnits="userSpaceOnUse" x1="0" y1={top + 30} x2="0" y2={bot}><stop offset="0" stopColor="#fdf6e6" /><stop offset="0.24" stopColor="#dfe6ee" /><stop offset="0.42" stopColor="#8fb0dc" /><stop offset="0.7" stopColor="#3a6cba" /><stop offset="1" stopColor="#16398a" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.75" /><stop offset="1" stopColor="#fff0c8" stopOpacity="0" /></linearGradient>
          <linearGradient id="bam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9d48b" /><stop offset="0.5" stopColor="#b9973f" /><stop offset="1" stopColor="#6f5520" /></linearGradient>
          <clipPath id="in"><path d={JAR_IN} /></clipPath><clipPath id="air"><rect x={0} y={0} width={W} height={SURF} /></clipPath>
          <clipPath id="wet"><rect x={0} y={SURF} width={W} height={H} /></clipPath>
        </defs>
        <rect width={W} height={700} fill="url(#wall)" />
        {/* tetingkap lengkung + cahaya */}
        <path d="M120 470V250C120 160 180 120 220 96C260 120 320 160 320 250V470Z" fill="#fff8e2" /><path d="M120 470V250C120 160 180 120 220 96C260 120 320 160 320 250V470Z" fill="none" stroke="#a8714a" strokeWidth={16} /><path d="M220 104V470M124 300H316M124 390H316" stroke="#a8714a" strokeWidth={8} />
        <path d="M130 150L330 130L1120 660H560Z" fill="url(#ray)" opacity={0.55 + 0.1 * wave(t, 1)} />
        {/* rak kain siap */}
        <g transform="translate(1640 0)"><rect x={-20} y={470} width={320} height={20} fill="#7a4a2b" />{['#1b3f8d', '#3b6dbd', '#7fa5d8', '#c6d7ea', '#294f9e'].map((c, i) => <g key={i}><rect x={10 + (i % 2) * 8} y={430 - i * 38} width={230 - (i % 3) * 10} height={36} rx={16} fill={c} /><path d={`M${28 + (i % 2) * 8} ${442 - i * 38}h${180}`} stroke="#fff" strokeOpacity={0.28} strokeWidth={4} strokeLinecap="round" /></g>)}</g>
        <rect y={690} width={W} height={400} fill="url(#earth)" /><path d={`M0 690H${W}`} stroke="#d59a66" strokeWidth={10} />
        {SPECK.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y + 40} rx={s.s * 1.5} ry={s.s} fill={i % 3 ? '#c98d5b' : '#2a140b'} opacity={s.o} />)}
        <path d="M0 830C200 812 380 850 620 834C760 826 840 846 880 842" stroke="#4d2a18" strokeWidth={12} fill="none" opacity={0.5} />
        {/* tempayan terbelah */}
        <path d={JAR_OUT} fill="url(#clay)" stroke="#5b2a14" strokeWidth={5} /><path d={`M${CX - 268} 548H${CX - 206}V584H${CX - 262}ZM${CX + 206} 548H${CX + 268}L${CX + 262} 584H${CX + 206}Z`} fill="#e19a68" stroke="#5b2a14" strokeWidth={4} />
        <path d={JAR_IN} fill="#4a2213" />
        <g clipPath="url(#in)">
          <rect x={CX - 400} y={SURF} width={800} height={400} fill="url(#dye)" />
          {Array.from({length: 7}, (_, i) => { const p = i / 7; return <path key={i} d={`M${CX - 330} ${720 + i * 40}C${CX - 150} ${690 + i * 40 + wave(t, 1, p) * 34} ${CX + 120} ${760 + i * 40 + wave(t, 1, p + 0.3) * 34} ${CX + 330} ${716 + i * 40}`} stroke="#5b95e6" strokeWidth={14 - i} strokeOpacity={0.13} fill="none" />; })}
        </g>
        {/* kain */}
        <g><path d={cloth} fill="url(#cl)" />
          {[-0.7, -0.35, 0.05, 0.42, 0.74].map((q, i) => <path key={i} d={`M${CX + q * w} ${top + 34}C${CX + q * w + wave(t, 1, i * 0.2) * 12} ${top + 150} ${CX + q * w * 0.94 + sway} ${top + 260} ${CX + q * w + sway} ${bot - 6}`} stroke={i % 2 ? '#ffffff' : '#0c2a66'} strokeOpacity={i % 2 ? 0.4 : 0.2} strokeWidth={i % 2 ? 9 : 14} fill="none" strokeLinecap="round" />)}
        </g>
        <g clipPath="url(#in)"><g clipPath="url(#wet)">{under > 0 && <path d={cloth} fill="#0f2f78" opacity={0.62} />}</g>
          <ellipse cx={CX} cy={SURF} rx={300} ry={15} fill="#4f88dc" />
          {[0, 1, 2].map((i) => { const p = (t * 3 + i / 3) % 1; return <ellipse key={i} cx={CX} cy={SURF} rx={w + p * 160} ry={6 + p * 9} fill="none" stroke="#c2dcff" strokeWidth={3} opacity={(1 - p) * 0.8 * Math.min(1, p * 6)} />; })}
          {FOAM.map((f, i) => <ellipse key={i} cx={CX + f.a * 262 + wave(t, 1, f.p) * 8} cy={SURF + wave(t, 2, f.p) * 2 - 1} rx={f.s} ry={f.s * 0.5} fill={i % 3 ? '#8a6fd0' : '#b9a6ea'} opacity={0.8} />)}
        </g>
        <g clipPath="url(#air)"><path d={cloth} fill="url(#cl)" />{[-0.35, 0.42].map((q, i) => <path key={i} d={`M${CX + q * w} ${top + 34}C${CX + q * w + 8} ${top + 150} ${CX + q * w} ${top + 260} ${CX + q * w + sway} ${bot - 6}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={10} fill="none" />)}</g>
        {/* titis */}
        {Array.from({length: 9}, (_, i) => { const q = ((i * 0.37) % 1) * 1.7 - 0.85, p = (t * 4 + i * 0.29) % 1, y0 = bot + 4, y = y0 + p * p * (SURF - y0); return bot < SURF - 30 ? <path key={i} transform={`translate(${CX + q * w + sway} ${y}) scale(${0.7 * Math.min(1, p * 6) * Math.min(1, (SURF - 30 - bot) / 40)})`} d="M0 -16C8 -3 10 3 10 8A10 10 0 0 1 -10 8C-10 3 -8 -3 0 -16Z" fill="#2458b0" /> : null; })}
        {/* buluh + tali */}
        <path d={`M${CX - 170} ${top + 18}V-20M${CX + 170} ${top + 18}V-20`} stroke="#8a673a" strokeWidth={9} strokeDasharray="14 5" />
        <rect x={CX - 232} y={top + 2} width={464} height={32} rx={14} fill="url(#bam)" />{[-140, -20, 105].map((x) => <rect key={x} x={CX + x} y={top} width={9} height={36} rx={3} fill="#806227" />)}
        {[-120, -60, 0, 60, 120].map((x) => <path key={x} d={`M${CX + x - 12} ${top + 40}q12 -48 24 0`} fill="#fdf6e6" stroke="#d6c39c" strokeWidth={2.5} />)}
        <rect width={W} height={H} fill="#3a1a06" opacity={0.05} />
      </svg>
    </AbsoluteFill>
  );
};
