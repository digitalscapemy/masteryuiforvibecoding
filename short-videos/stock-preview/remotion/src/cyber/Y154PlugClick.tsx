import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Makro produk: plag rangkaian jernih meluncur masuk ke port, klik, lampu port hidup. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const WIRE = ['#f08a2c', '#fff1dc', '#3ba35a', '#dff2e2', '#2c6fd6', '#d9e6fb', '#8a5a34', '#f1e2d4'];

export const Y154PlugClick: React.FC = () => {
  const t = useT();
  const inn = ss(0.12, 0.3, t) - ss(0.76, 0.94, t), dx = -430 + inn * 632, clip = Math.exp(-(((t - 0.275) / 0.02) ** 2)), on = t > 0.3 && t < 0.77;
  const led = on ? 0.45 + 0.55 * Math.max(0, wave(t, 14)) : 0, PX = 1190, Y = 470;
  return (
    <AbsoluteFill style={{background: '#c9ced3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef0f2" /><stop offset=".6" stopColor="#c6ccd2" /><stop offset="1" stopColor="#8f98a1" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a636c" /><stop offset=".08" stopColor="#d9dfe4" /><stop offset=".3" stopColor="#a9b2ba" /><stop offset="1" stopColor="#6b747d" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".95" /><stop offset=".2" stopColor="#d9eefa" stopOpacity=".55" /><stop offset=".7" stopColor="#a9cfe2" stopOpacity=".5" /><stop offset="1" stopColor="#7fa9bf" stopOpacity=".75" /></linearGradient>
          <linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0a0" /><stop offset=".3" stopColor="#ffcc21" /><stop offset=".75" stopColor="#d99a08" /><stop offset="1" stopColor="#8f6200" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b57d14" /><stop offset=".5" stopColor="#ffe58a" /><stop offset="1" stopColor="#c68d1e" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0d1013" /><stop offset="1" stopColor="#2c3238" /></linearGradient><radialGradient id="lg"><stop offset="0" stopColor="#7dff9a" stopOpacity=".95" /><stop offset="1" stopColor="#3bff70" stopOpacity="0" /></radialGradient><radialGradient id="la"><stop offset="0" stopColor="#ffc35a" stopOpacity=".95" /><stop offset="1" stopColor="#ff9f1a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#39424a" stopOpacity=".55" /><stop offset="1" stopColor="#39424a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 860H1920V1080H0Z" fill="#9aa3ab" /><path d="M0 860H1920" stroke="#e9edf0" strokeWidth={5} />
        <ellipse cx={640 + dx * 0.6} cy={900} rx={720} ry={60} fill="url(#sh)" />
        {/* dalam port (keratan) */}
        <rect x={PX} y={250} width={730} height={610} fill="url(#mt)" /><rect x={PX - 8} y={Y - 180} width={500} height={330} fill="url(#dk)" />
        <path d={`M${PX + 90} ${Y + 146}V${Y + 196}H${PX + 270}V${Y + 146}Z`} fill="#14181c" />
        {/* spring emas port */}
        <path d={`M${PX + 480} ${Y - 150}H${PX + 250}L${PX + 130} ${Y - 96 - inn * 26}`} fill="none" stroke="url(#gd)" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        {/* kabel + plag */}
        <g transform={`translate(${dx} 0)`}>
          <path d={`M-700 ${Y + 60}C-300 ${Y + 90 + wave(t, 1) * 14} 100 ${Y + 30} 470 ${Y}`} fill="none" stroke="#6b4a00" strokeWidth={156} opacity={0.35} transform="translate(0 16)" /><path d={`M-700 ${Y + 60}C-300 ${Y + 90 + wave(t, 1) * 14} 100 ${Y + 30} 470 ${Y}`} fill="none" stroke="#e8ab10" strokeWidth={150} /><path d={`M-700 ${Y + 20}C-300 ${Y + 50 + wave(t, 1) * 14} 100 ${Y - 10} 470 ${Y - 40}`} fill="none" stroke="#ffe06a" strokeWidth={44} /><path d={`M-700 ${Y + 108}C-300 ${Y + 138 + wave(t, 1) * 14} 100 ${Y + 78} 470 ${Y + 48}`} fill="none" stroke="#b97f05" strokeWidth={46} opacity={0.75} />
          {/* but getah */}
          <path d={`M330 ${Y - 104}L690 ${Y - 128}Q720 ${Y - 128} 720 ${Y - 100}V${Y + 100}Q720 ${Y + 128} 690 ${Y + 128}L330 ${Y + 104}Q306 ${Y} 330 ${Y - 104}Z`} fill="url(#cb)" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${390 + i * 52} ${Y - 88 - i * 3}V${Y + 88 + i * 3}`} stroke="#9a6d02" strokeWidth={17} strokeLinecap="round" opacity={0.75} />)}
          {/* badan jernih */}
          <path d={`M720 ${Y - 118}H1150Q1172 ${Y - 118} 1172 ${Y - 96}V${Y + 96}Q1172 ${Y + 118} 1150 ${Y + 118}H720Z`} fill="#dfeef6" opacity={0.55} />
          {WIRE.map((c, i) => <path key={i} d={`M720 ${Y - 62 + i * 18}C820 ${Y - 62 + i * 18} 860 ${Y - 50 + i * 13} 940 ${Y - 48 + i * 12}H1110`} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />)}{WIRE.map((c, i) => <path key={i} d={`M720 ${Y - 66 + i * 18}C820 ${Y - 66 + i * 18} 860 ${Y - 54 + i * 13} 940 ${Y - 52 + i * 12}H1110`} stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.6} />)}
          {on && WIRE.map((_, i) => <path key={i} d={`M720 ${Y - 62 + i * 18}C820 ${Y - 62 + i * 18} 860 ${Y - 50 + i * 13} 940 ${Y - 48 + i * 12}H1110`} stroke="#fff" strokeWidth={8} fill="none" pathLength={1} strokeDasharray=".08 .92" strokeDashoffset={-((t * 12 + i * 0.27) % 1)} strokeLinecap="round" opacity={0.9} />)}
          <path d={`M1040 ${Y - 122}H1150V${Y - 60}H1060Q1040 ${Y - 60} 1040 ${Y - 80}Z`} fill="url(#gd)" stroke="#8a5f0c" strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1056 + i * 20} ${Y - 118}V${Y - 66}`} stroke="#8a5f0c" strokeWidth={3.4} />)}
          <path d={`M720 ${Y - 118}H1150Q1172 ${Y - 118} 1172 ${Y - 96}V${Y + 96}Q1172 ${Y + 118} 1150 ${Y + 118}H720Z`} fill="url(#gl)" opacity={0.6} /><path d={`M720 ${Y - 118}H1150Q1172 ${Y - 118} 1172 ${Y - 96}V${Y + 96}Q1172 ${Y + 118} 1150 ${Y + 118}H720Z`} fill="none" stroke="#fff" strokeWidth={5} /><path d={`M740 ${Y - 98}H1010`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.85} /><path d={`M740 ${Y + 88}H1130`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          {/* klip */}
          <g transform={`rotate(${-7 * clip - (t > 0.72 && t < 0.86 ? Math.sin(((t - 0.72) / 0.14) * Math.PI) * 6 : 0)} 1150 ${Y + 122})`}><path d={`M1156 ${Y + 118}L780 ${Y + 176}Q756 ${Y + 182} 760 ${Y + 160}L1060 ${Y + 112}Z`} fill="#cfe5f0" opacity={0.92} stroke="#fff" strokeWidth={4} /><path d={`M990 ${Y + 140}L996 ${Y + 176}L1060 ${Y + 164}L1056 ${Y + 130}Z`} fill="#b3d2e2" stroke="#fff" strokeWidth={4} /></g>
        </g>
        {/* muka panel depan */}
        <path fillRule="evenodd" d={`M${PX - 34} 210H1920V900H${PX - 34}ZM${PX - 34} ${Y - 170}V${Y + 140}H${PX + 470}V${Y - 170}Z`} fill="url(#mt)" /><path d={`M${PX - 34} ${Y - 170}V210H1920M${PX - 34} ${Y + 140}V900`} stroke="#f4f7f9" strokeWidth={6} fill="none" /><path d={`M${PX - 34} ${Y - 170}H${PX + 470}M${PX - 34} ${Y + 140}H${PX + 470}`} stroke="#3c454d" strokeWidth={9} />
        <path d={`M${PX + 470} ${Y - 170}V${Y + 140}`} stroke="#3c454d" strokeWidth={9} />{[[1290, 260], [1860, 260], [1860, 850], [1290, 850]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={24} fill="#4a535b" /><circle cx={x - 3} cy={y - 3} r={19} fill="#c9d0d6" /><path d={`M${x - 14} ${y - 10}L${x + 8} ${y + 4}M${x - 10} ${y + 6}L${x + 4} ${y - 12}`} stroke="#4a535b" strokeWidth={5} /></g>)}
        {[['#5dff86', 'lg', 1500, led], ['#ffb52e', 'la', 1640, on ? 0.4 + 0.6 * Math.max(0, wave(t, 9, 0.4)) : 0]].map(([c, g, x, o], i) => <g key={i}><rect x={+x - 40} y={700} width={80} height={46} rx={10} fill="#2f373e" /><rect x={+x - 33} y={707} width={66} height={32} rx={6} fill={String(c)} opacity={0.16 + 0.84 * +o} /><circle cx={+x} cy={723} r={150} fill={`url(#${g})`} opacity={0.75 * +o} /></g>)}
        {clip > 0.05 && [-40, -10, 20].map((a, i) => <path key={a} d={`M${PX - 80 - i * 40} ${Y + 230 + i * 10}l${-30 - i * 10} ${54}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={clip} />)}
      </svg>
    </AbsoluteFill>
  );
};
