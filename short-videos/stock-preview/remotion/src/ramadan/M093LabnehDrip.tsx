import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Still life minimal: kain labneh tergantung, air dadih menitis ke mangkuk seramik. */
const CX = 1310, BY = 640;
const WV = (() => { const r = mulberry32(5); return Array.from({length: 26}, (_, i) => ({f: (i + 0.5) / 26 * 2 - 1, o: 0.05 + r() * 0.12, w: 5 + r() * 13, d: r() > 0.5})); })();
const LEAF = (() => { const r = mulberry32(8); return Array.from({length: 15}, (_, i) => ({f: i / 14, s: i % 2 ? 1 : -1, a: 34 + r() * 26, l: 74 + r() * 34})); })();

export const M093LabnehDrip: React.FC = () => {
  const t = useT(), K = 5, sw = wave(t, 1) * 1.5, y0 = BY + 34;
  return (
    <AbsoluteFill style={{background: '#ecebe8'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0.7"><stop offset="0" stopColor="#fbfaf8" /><stop offset="0.6" stopColor="#e9e7e3" /><stop offset="1" stopColor="#cfccc6" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f2ee" /><stop offset="1" stopColor="#d6d2ca" /></linearGradient>
          <radialGradient id="bag" cx="0.34" cy="0.55" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#f3f0ea" /><stop offset="0.85" stopColor="#d3cec5" /><stop offset="1" stopColor="#b9b3a8" /></radialGradient>
          <linearGradient id="bw" x1="0" x2="1"><stop offset="0" stopColor="#c9c5bd" /><stop offset="0.26" stopColor="#ffffff" /><stop offset="0.65" stopColor="#e3dfd8" /><stop offset="1" stopColor="#a8a298" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b48a" /><stop offset="0.5" stopColor="#b98a5c" /><stop offset="1" stopColor="#86603c" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.2" stopColor="#6d675c" stopOpacity="0.42" /><stop offset="1" stopColor="#6d675c" stopOpacity="0" /></radialGradient>
          <radialGradient id="dp" cx="0.36" cy="0.4" r="0.7"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#e9ecdc" /><stop offset="1" stopColor="#b8bda2" /></radialGradient>
          <clipPath id="wh"><ellipse cx={CX} cy={856} rx={214} ry={43} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* cahaya tingkap di dinding */}
        <g opacity={0.7} transform={`translate(${wave(t, 1, 0.2) * 5} 0)`}>{[0, 1].map((i) => [0, 1].map((j) => <path key={`${i}${j}`} d={`M${220 + i * 210} ${120 + j * 250 + i * 34}l190 32v226l-190 -32Z`} fill="#fff" />))}</g>
        {/* bayang di dinding */}
        <g transform={`translate(150 46) rotate(${sw} ${CX} 150)`} opacity={0.16} fill="#5d574c"><path d={`M${CX - 14} 150L${CX - 26} 300C${CX - 170} 360 ${CX - 190} 560 ${CX - 70} 640Q${CX} 676 ${CX + 70} 640C${CX + 190} 560 ${CX + 170} 360 ${CX + 26} 300L${CX + 14} 150Z`} /></g><rect x={900} y={172} width={960} height={26} fill="#5d574c" opacity={0.12} />
        <rect y={890} width={W} height={190} fill="url(#tb)" /><rect y={890} width={W} height={4} fill="#fff" />
        {/* rak kayu */}
        <path d="M900 0V178M1740 0V178" stroke="#a89f90" strokeWidth={9} /><rect x={800} y={128} width={1040} height={44} rx={22} fill="url(#wd)" /><path d="M830 142H1810" stroke="#f0d6b4" strokeWidth={5} strokeLinecap="round" opacity={0.7} />{[960, 1130, 1500, 1660].map((x) => <path key={x} d={`M${x} 158q40 -8 84 0`} stroke="#86603c" strokeWidth={3} fill="none" />)}
        {/* kain */}
        <g transform={`rotate(${sw} ${CX} 150)`}>
          {[[-1, 0], [1, 0]].map(([s], i) => <path key={i} d={`M${CX + s * 20} 262C${CX + s * 40} 220 ${CX + s * 100} 226 ${CX + s * 120} 300C${CX + s * 126} 336 ${CX + s * 96} 340 ${CX + s * 90} 312C${CX + s * 80} 270 ${CX + s * 50} 270 ${CX + s * 24} 292Z`} fill="#e9e5dc" stroke="#bdb7aa" strokeWidth={3} />)}
          <path d={`M${CX - 12} 126C${CX - 34} 120 ${CX - 36} 180 ${CX - 14} 190L${CX - 22} 280H${CX + 22}L${CX + 14} 190C${CX + 36} 180 ${CX + 34} 120 ${CX + 12} 126Z`} fill="#e3dfd5" stroke="#bdb7aa" strokeWidth={3} />
          <path d={`M${CX - 24} 280C${CX - 40} 330 ${CX - 190} 372 ${CX - 192} 500C${CX - 190} 600 ${CX - 90} ${BY + 10} ${CX} ${BY + 36}C${CX + 90} ${BY + 10} ${CX + 190} 600 ${CX + 192} 500C${CX + 190} 372 ${CX + 40} 330 ${CX + 24} 280Z`} fill="url(#bag)" />
          {WV.map((q, i) => { const x = q.f; return <path key={i} d={`M${CX + x * 22} 290C${CX + x * 44} 350 ${CX + x * 196} 400 ${CX + x * 188} 504C${CX + x * 176} 590 ${CX + x * 80} 640 ${CX + x * 6} ${BY + 32}`} stroke={q.d ? '#8f887a' : '#fff'} strokeWidth={q.w} fill="none" opacity={q.o * (q.d ? 1 : 2.4)} strokeLinecap="round" />; })}
          <path d={`M${CX - 30} 274Q${CX} 290 ${CX + 30} 274M${CX - 31} 288Q${CX} 304 ${CX + 31} 288`} stroke="#a8845c" strokeWidth={9} fill="none" strokeLinecap="round" /><ellipse cx={CX} cy={BY + 4} rx={60} ry={30} fill="#c9cdb4" opacity={0.35 + 0.1 * wave(t, K)} />
        </g>
        {/* mangkuk */}
        <ellipse cx={CX + 70} cy={1000} rx={330} ry={36} fill="url(#sh)" />
        <ellipse cx={CX} cy={852} rx={240} ry={52} fill="#fff" /><ellipse cx={CX} cy={856} rx={222} ry={45} fill="#c9c5bb" /><ellipse cx={CX} cy={864} rx={212} ry={40} fill="#eef0de" />
        <g clipPath="url(#wh)">{[0, 1, 2].map((i) => { const p = (K * t + 0.02 + i / 3) % 1; const q = ((K * t + 0.3) % 1 + i) / 3; return <ellipse key={i} cx={CX} cy={862} rx={10 + q * 230} ry={(10 + q * 230) * 0.19} fill="none" stroke={i % 2 ? '#fff' : '#b8bda2'} strokeWidth={7 * (1 - q)} opacity={(1 - q) * 0.95 + p * 0} />; })}<ellipse cx={CX - 84} cy={852} rx={74} ry={9} fill="#fff" opacity={0.75} /></g>
        {/* titis: cecah permukaan pada fasa 0 */}
        {(() => { const p = (K * t + 0.3) % 1, x = CX + sw * -8.6; const g = Math.min(1, p / 0.62), f = p > 0.62 ? (p - 0.62) / 0.38 : 0, y = y0 + 6 + g * 16 + f * f * (862 - y0 - 22), s = 0.35 + 0.65 * g; return <g><path transform={`translate(${x} ${y}) scale(${s} ${s * (1 + f * 0.3)})`} d="M0 -34C6 -12 17 -2 17 10A17 17 0 0 1 -17 10C-17 -2 -6 -12 0 -34Z" fill="url(#dp)" stroke="#aab094" strokeWidth={1.6} />{p < 0.3 && [-1, 0, 1].map((k) => { const q = p / 0.3; return <circle key={k} cx={CX + k * 40 * q} cy={856 - (k ? 46 : 78) * 4 * q * (1 - q)} r={(k ? 6 : 9) * (1 - q * 0.6)} fill="url(#dp)" />; })}</g>; })()}
        <path d={`M${CX - 240} 852C${CX - 226} 960 ${CX - 130} 1000 ${CX - 70} 1002H${CX + 70}C${CX + 130} 1000 ${CX + 226} 960 ${CX + 240} 852A240 52 0 0 1 ${CX - 240} 852Z`} fill="url(#bw)" /><path d={`M${CX - 240} 852A240 52 0 0 0 ${CX + 240} 852`} stroke="#fff" strokeWidth={7} fill="none" /><path d={`M${CX - 224} 912Q${CX} 976 ${CX + 224} 912`} stroke="#8f9a6a" strokeWidth={6} fill="none" opacity={0.75} />
        {/* ranting zaitun atas meja */}
        <g transform={`translate(1640 1010) rotate(${-8 + wave(t, 1, 0.3) * 0.8})`}><ellipse cx={130} cy={26} rx={210} ry={16} fill="url(#sh)" /><path d="M-60 10Q80 -34 300 -20" stroke="#7a6a4a" strokeWidth={7} fill="none" strokeLinecap="round" />{LEAF.map((l, i) => { const x = -40 + l.f * 330, y = 6 - 40 * Math.sin(l.f * 2.2); return <path key={i} transform={`translate(${x} ${y}) rotate(${l.s * l.a - 8})`} d={`M0 0Q${l.l * 0.5} -15 ${l.l} 0Q${l.l * 0.5} 13 0 0Z`} fill={i % 3 ? '#8f9f6c' : '#b3c092'} />; })}{[[60, 4], [170, -10]].map((o, i) => <g key={i}><ellipse cx={o[0]} cy={o[1]} rx={24} ry={19} fill="#6b7a3c" /><ellipse cx={o[0] - 7} cy={o[1] - 6} rx={7} ry={4} fill="#d6e0a8" /></g>)}</g>
        <circle r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
