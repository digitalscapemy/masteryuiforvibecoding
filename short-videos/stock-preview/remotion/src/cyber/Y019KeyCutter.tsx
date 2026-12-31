import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(14);
const SP = Array.from({length: 70}, () => ({p: r(), a: -0.15 - r() * 1.1, v: 240 + r() * 420, k: 8 + Math.floor(r() * 5), s: 3 + r() * 5}));
const CUTS = [0, 26, 10, 34, 18, 40, 8, 30, 0];
/** Mesin pemotong kunci gaya poster: roda berputar, kunci bergerak melintasi roda, gerigi terbentuk, percikan melengkung. */
export const Y019KeyCutter: React.FC = () => {
  const t = useT();
  const go = ss(0.08, 0.62, t), bk = ss(0.8, 0.97, t), pos = go - bk, cutting = ss(0.08, 0.13, t) - ss(0.6, 0.65, t), WX = 1180, WY = 450;
  const sh = 470 * pos, done = go;
  const blade = (cut: number) => { let d = 'M0 -30'; for (let i = 0; i <= 8; i++) { const x = 40 + i * 52; if (x >= 524 - 480 * cut) d += `L${x} ${-30 + CUTS[i] * (1 - ss(0.84, 0.96, t))}`; } return d + `L${456 + 34} -30L516 0L490 30H0Z`; };
  return (
    <AbsoluteFill style={{background: '#f3dfb7'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="3" fill="#1d3f47" /></pattern><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="mk"><rect width={W} height={H} fill="url(#fd)" /></mask></defs>
        <rect width={W} height={H} fill="#f3dfb7" />
        <g transform={`rotate(${t * 15} ${WX} ${WY})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${WX} ${WY}L${WX + 1900 * Math.cos((i / 24) * TAU)} ${WY + 1900 * Math.sin((i / 24) * TAU)}L${WX + 1900 * Math.cos(((i + 0.5) / 24) * TAU)} ${WY + 1900 * Math.sin(((i + 0.5) / 24) * TAU)}Z`} fill="#ecc98b" opacity={0.75} />)}</g>
        <circle cx={WX} cy={WY} r={350} fill="#f2b43f" /><circle cx={WX} cy={WY} r={350} fill="url(#ht)" opacity={0.12} />
        {/* bangku */}
        <rect y={836} width={W} height={244} fill="#1d3f47" /><rect y={836} width={W} height={16} fill="#3b7a7c" /><rect y={836} width={W} height={244} fill="url(#ht)" opacity={0.35} />
        {/* mesin */}
        <path d="M620 836V690Q620 640 670 640H1660Q1700 640 1700 690V836Z" fill="#23606a" /><path d="M620 836V690Q620 640 670 640H1660" fill="none" stroke="#7fc4bd" strokeWidth={8} /><rect x={680} y={716} width={300} height={74} rx={10} fill="#163a42" /><circle cx={1580} cy={742} r={40} fill="#f3dfb7" /><circle cx={1580} cy={742} r={28} fill="#d9432f" /><rect x={1574} y={718} width={12} height={26} rx={4} fill="#f3dfb7" transform={`rotate(${60 * cutting} 1580 742)`} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={726 + i * 70} cy={753} r={17} fill={cutting > 0.5 && wave(t, 10, i * 0.25) > 0 ? '#ffd35c' : '#8a5a2a'} />)}
        <path d="M1240 640V430Q1240 380 1290 380H1590Q1650 380 1650 440V640Z" fill="#2f7a80" /><path d="M1250 640V434Q1250 390 1292 390H1590" fill="none" stroke="#a5dcd2" strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1370} y={440 + i * 34} width={220} height={14} rx={7} fill="#163a42" />)}
        {/* roda */}
        <rect x={1170} y={WY - 22} width={130} height={44} fill="#8b959a" /><rect x={1170} y={WY - 22} width={130} height={12} fill="#dfe6e6" />
        <g transform={`rotate(${t * 360 * 5} ${WX} ${WY})`}>
          <path d={'M' + Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU, q = i % 2 ? 138 : 156; return `${WX + Math.cos(a) * q} ${WY + Math.sin(a) * q}`; }).join('L') + 'Z'} fill="#dfe6e6" stroke="#1d3f47" strokeWidth={6} strokeLinejoin="round" /><circle cx={WX} cy={WY} r={118} fill="#a9b6b8" />
          {[0, 90, 180, 270].map((a) => <circle key={a} cx={WX} cy={WY - 76} r={20} fill="#1d3f47" transform={`rotate(${a} ${WX} ${WY})`} />)}<circle cx={WX} cy={WY} r={38} fill="#ffd35c" stroke="#1d3f47" strokeWidth={6} />
        </g>
        <path d={`M${WX - 176} ${WY - 20}A178 178 0 0 1 ${WX + 150} ${WY - 96}L${WX + 122} ${WY - 72}A140 140 0 0 0 ${WX - 138} ${WY - 16}Z`} fill="#b8321f" stroke="#1d3f47" strokeWidth={6} strokeLinejoin="round" />
        {/* troli + kunci */}
        <g transform={`translate(${590 + sh * 0.999} 0)`}>
          <rect x={-110} y={654} width={250} height={34} rx={8} fill="#163a42" /><rect x={-90} y={590} width={180} height={72} rx={12} fill="#d9432f" stroke="#1d3f47" strokeWidth={6} /><rect x={-20} y={562} width={46} height={36} rx={8} fill="#8b959a" stroke="#1d3f47" strokeWidth={5} />
          <g transform="translate(70 628)"><path d={blade(done)} fill="#ffd35c" stroke="#1d3f47" strokeWidth={6} strokeLinejoin="round" /><path d="M10 14H478" stroke="#c98a1f" strokeWidth={6} /></g>
          <path d="M-90 620H-190V600" stroke="#1d3f47" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={-190} cy={588} r={26} fill="#ffd35c" stroke="#1d3f47" strokeWidth={6} />
        </g>
        {/* percikan */}
        {SP.map((s, i) => { const u = (s.p + t * s.k) % 1, d = s.v * u, x = WX - 20 - Math.cos(s.a) * d, y = WY + 150 + Math.sin(s.a) * d * 0.9 + 330 * u * u; return cutting > 0.05 && y < 836 && <path key={i} d={`M${x} ${y}l${(1 - u) * 22} ${(-Math.sin(s.a) * 14 - 10 * u) * (1 - u)}`} stroke={i % 3 ? '#fff3c4' : '#ffb02e'} strokeWidth={s.s * (1 - u * 0.7)} strokeLinecap="round" opacity={cutting} />; })}
        <path d={'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU + t * TAU * 3, q = (i % 2 ? 24 : 62) * cutting; return `${WX - 14 + Math.cos(a) * q} ${WY + 154 + Math.sin(a) * q}`; }).join('L') + 'Z'} fill="#fff3c4" stroke="#ffb02e" strokeWidth={5} />
        {/* kunci siap */}
        {[0, 1].map((i) => <g key={i} transform={`translate(${120 + i * 130} 836)`}><path d="M-26 -210Q-52 -210 -52 -178V-152Q-52 -124 -26 -124H-14V-30L0 -14L14 -30V-52L4 -62L14 -74V-124H26Q52 -124 52 -152V-178Q52 -210 26 -210Z" fill={['#d9432f', '#2f7a80', '#ffd35c'][i]} stroke="#1d3f47" strokeWidth={6} strokeLinejoin="round" /><circle cy={-178} r={12} fill="#f3dfb7" stroke="#1d3f47" strokeWidth={5} /></g>)}
        <rect x={46} y={818} width={280} height={20} rx={6} fill="#8a5a2a" stroke="#1d3f47" strokeWidth={5} />
        <rect width={W} height={H} fill="url(#ht)" opacity={0.06} mask="url(#mk)" />
      </svg>
    </AbsoluteFill>
  );
};
