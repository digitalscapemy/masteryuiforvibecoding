import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art satu garisan: segulung wang diikat tali merah; simpulan mengetat, gulungan mengecil, kemudian longgar. */
const INK = '#1f3a8a', RD = '#e23b32';
export const W130KnotCash: React.FC = () => {
  const t = useT(), k = (0.5 - 0.5 * Math.cos(TAU * t)) ** 1.3, X = 1180, Y = 560, wa = 60 * k; // pinggang mengecil
  const R = 150, L = 330;
  const flow = t * 40;
  // badan gulungan (silinder mendatar) dengan pinggang tertekan
  const top = `M${X - L} ${Y - R}C${X - 160} ${Y - R - 8 * k} ${X - 90} ${Y - R - 6} ${X - 46} ${Y - R + wa}H${X + 46}C${X + 90} ${Y - R - 6} ${X + 160} ${Y - R - 8 * k} ${X + L} ${Y - R}`;
  const bot = `M${X - L} ${Y + R}C${X - 160} ${Y + R + 8 * k} ${X - 90} ${Y + R + 6} ${X - 46} ${Y + R - wa}H${X + 46}C${X + 90} ${Y + R + 6} ${X + 160} ${Y + R + 8 * k} ${X + L} ${Y + R}`;
  const spiral = 'M' + Array.from({length: 121}, (_, i) => { const u = i / 120, a = u * TAU * 4.25 - 1.57, q = 1 - u * 0.84; return `${X + L + Math.cos(a) * 62 * q} ${Y + Math.sin(a) * R * q}`; }).join('L');
  const S: React.FC<{d: string; w?: number; c?: string; o?: number; f?: string}> = ({d, w = 9, c = INK, o = 1, f = 'none'}) => <path d={d} stroke={c} strokeWidth={w} fill={f} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
  const pull = 90 * k, q = 1 - 0.5 * k, wv = wave(t, 3) * 6 * k;
  const ky = Y - R + wa - 18;
  const bow = (d: number) => `M${X + d * 8} ${ky}C${X + d * 70 * q} ${ky - 120 * q} ${X + d * 210 * q} ${ky - 130 * q} ${X + d * 190 * q} ${ky - 40 * q}C${X + d * 170 * q} ${ky + 20} ${X + d * 60 * q} ${ky + 8} ${X + d * 8} ${ky}`;
  const tail = (d: number) => `M${X + d * 8} ${ky}C${X + d * (90 + pull)} ${ky + 46 - k * 60} ${X + d * (190 + pull * 1.6)} ${ky + 60 - k * 150} ${X + d * (300 + pull * 2.4)} ${ky + 10 - k * 190 + wv * d}S${X + d * (430 + pull * 3)} ${ky - 60 - k * 190} ${X + d * 1350} ${ky - 120 - k * 150}`;
  return (
    <AbsoluteFill style={{background: '#f8f1e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".6" cy=".5" r=".85"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#ecdfc6" /></radialGradient><clipPath id="bd"><path d={`${top}V${Y + R}${bot.replace('M', 'L')}`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <ellipse cx={X + 30} cy={Y + 10} rx={470} ry={330} fill="#f6d3bd" opacity={0.55} transform={`rotate(-9 ${X} ${Y})`} />
        {/* garisan tanah menyambung ke gulungan */}
        <S d={`M-40 ${Y + R + 70}C200 ${Y + R + 40} 380 ${Y + R + 110} 560 ${Y + R + 72}S760 ${Y + R + 40} ${X - L - 20} ${Y + R + 34}H1500C1640 ${Y + R + 34} 1720 ${Y + R + 90} 1960 ${Y + R + 60}`} /><S d={`M${X - 260} ${Y + R + 62}H${X + 180}M${X - 170} ${Y + R + 88}H${X + 60}`} w={6} o={0.5} />
        {/* badan */}
        <path d={`${top}L${X + L} ${Y + R}${`C${X + 160} ${Y + R + 8 * k} ${X + 90} ${Y + R + 6} ${X + 46} ${Y + R - wa}H${X - 46}C${X - 90} ${Y + R + 6} ${X - 160} ${Y + R + 8 * k} ${X - L} ${Y + R}`}A62 ${R} 0 0 1 ${X - L} ${Y - R}Z`} fill="#fffaf0" /><ellipse cx={X + L} cy={Y} rx={62} ry={R} fill="#fffaf0" />
        <S d={top} /><S d={bot} /><S d={`M${X - L} ${Y - R}A62 ${R} 0 0 0 ${X - L} ${Y + R}`} /><S d={spiral} w={8} />
        {/* corak wang */}
        {[-1, 1].map((d) => <g key={d} transform={`translate(${X + d * 185 - 8} ${Y})`}><ellipse rx={40} ry={62} fill="none" stroke={INK} strokeWidth={7} /><ellipse rx={20} ry={34} fill="none" stroke={INK} strokeWidth={5} /><S d={`M-74 -92C-84 -40 -84 40 -74 92M74 -92C64 -40 64 40 74 92`} w={5} o={0.75} /></g>)}
        {[0, 1, 2, 3].map((i) => <React.Fragment key={i}><S d={`M${X - 66 - i * 15} ${Y - R + 30 + wa * (0.75 - i * 0.2)}q-10 ${26 + i * 4} -4 ${60}`} w={5} o={0.35 + 0.55 * k} /><S d={`M${X + 66 + i * 15} ${Y + R - 30 - wa * (0.75 - i * 0.2)}q10 ${-26 - i * 4} 4 ${-60}`} w={5} o={0.35 + 0.55 * k} /></React.Fragment>)}
        {/* tali */}
        {[-17, 17].map((d, i) => <g key={d}><S d={`M${X + d} ${Y - R + wa - 6}C${X + d + 30} ${Y - R * 0.4} ${X + d + 30} ${Y + R * 0.4} ${X + d} ${Y + R - wa + 6}`} c="#fffaf0" w={26} /><S d={`M${X + d} ${Y - R + wa - 6}C${X + d + 30} ${Y - R * 0.4} ${X + d + 30} ${Y + R * 0.4} ${X + d} ${Y + R - wa + 6}`} c={RD} w={14} /><path d={`M${X + d} ${Y - R + wa - 6}C${X + d + 30} ${Y - R * 0.4} ${X + d + 30} ${Y + R * 0.4} ${X + d} ${Y + R - wa + 6}`} stroke="#ffc1b5" strokeWidth={4} fill="none" strokeDasharray="8 12" strokeDashoffset={i ? flow : -flow} /></g>)}
        {[-1, 1].map((d) => <g key={d}><S d={tail(d)} c="#f8f1e2" w={28} /><S d={tail(d)} c={RD} w={14} /><path d={tail(d)} stroke="#ffc1b5" strokeWidth={4} fill="none" strokeDasharray="8 12" strokeDashoffset={-t * 20 * 20 * 0 - flow} /><S d={bow(d)} c={RD} w={14} f="#f8f1e2" /></g>)}
        <circle cx={X} cy={ky} r={28 - 5 * k} fill={RD} /><S d={`M${X - 12} ${ky - 8}q12 -9 22 0`} c="#ffc1b5" w={5} />
        {[-1, 1].map((d) => [0, 1, 2].map((i) => <S key={`${d}${i}`} d={`M${X + d * (62 + i * 10)} ${Y - R - 26 - i * 34 + wa}l${d * (24 + i * 6)} ${-20 - i * 2}`} c={RD} w={8} o={i ? k * 0.9 : k} />))}
      </svg>
    </AbsoluteFill>
  );
};
