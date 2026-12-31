import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cyanotype: planisfera berputar di bawah topeng ufuk, tepi sapuan emulsi dan bayang pakis. */
const CX = 660, CY = 540;
const INK = '#eaf5fb', PR = '#0c3a73';
const rn = mulberry32(72);
const STAR = Array.from({length: 240}, () => { const a = rn() * TAU, r = Math.sqrt(rn()) * 372; return {x: r * Math.cos(a), y: r * Math.sin(a), s: 1.2 + rn() ** 3 * 6, p: rn()}; });
const CONS = Array.from({length: 11}, (_, i) => { let a = (i / 11) * TAU + rn() * 0.3, r = 110 + rn() * 190; const pts: number[][] = []; for (let j = 0; j < 4 + Math.floor(rn() * 4); j++) { pts.push([r * Math.cos(a), r * Math.sin(a)]); a += (rn() - 0.3) * 0.32; r = Math.min(355, Math.max(60, r + (rn() - 0.5) * 110)); } return pts; });
const MW = Array.from({length: 420}, () => { const u = rn() * 2 - 1, g = (rn() + rn() + rn() - 1.5) * 62; return {x: u * 360, y: g + 90 * Math.sin(u * 2.4), s: 0.8 + rn() * 1.8}; }).filter((q) => Math.hypot(q.x, q.y) < 372);
const EDGE = (() => { let d = ''; const P = 150; for (let i = 0; i < P; i++) { const u = i / P, side = Math.floor(u * 4), f = (u * 4) % 1, j = rn() * 34; const [x, y] = side === 0 ? [40 + f * (W - 80), 34 + j] : side === 1 ? [W - 40 - j, 34 + f * (H - 68)] : side === 2 ? [W - 40 - f * (W - 80), H - 34 - j] : [40 + j, H - 34 - f * (H - 68)]; d += `${i ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(0)}`; } return d + 'Z'; })();
const WASH = Array.from({length: 46}, () => ({y: 40 + rn() * 1000, w: 10 + rn() * 50, o: 0.03 + rn() * 0.08, x: rn() * 300, c: rn() > 0.5}));

const Fern: React.FC<{x: number; y: number; r: number; s: number; sw: number}> = ({x, y, r, s, sw}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + sw}) scale(${s})`} fill={INK}>
    <path d="M-3 0C-2 -200 6 -380 26 -540L30 -540C14 -380 8 -200 5 0Z" />
    {Array.from({length: 22}, (_, i) => { const u = i / 22, py = -70 - u * 460, px = 26 * u * u, l = 130 * Math.sin(Math.PI * (0.16 + u * 0.8)) * (1 - u * 0.3) + 8; return <g key={i} transform={`translate(${px} ${py})`}>{[1, -1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${-26 - u * 20 + sw * 0.6})`}><path d={`M0 0C${l * 0.4} -9 ${l * 0.8} -7 ${l} 0C${l * 0.8} 7 ${l * 0.4} 9 0 5Z`} />{Array.from({length: 5}, (_, j) => <path key={j} d={`M${l * (0.16 + j * 0.16)} 0l${l * 0.1} ${-15 + j * 2}l${l * 0.05} ${15 - j * 2}l${-l * 0.02} ${14 - j * 2}Z`} />)}</g>)}</g>; })}
  </g>
);

export const M281PlanisphereCyanotype: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#efe9da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bl" cx="0.4" cy="0.5" r="0.8"><stop offset="0" stopColor="#1f63a8" /><stop offset="0.6" stopColor="#14508f" /><stop offset="1" stopColor={PR} /></radialGradient>
          <clipPath id="ed"><path d={EDGE} /></clipPath><clipPath id="dk"><circle r={380} /></clipPath>
          <pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.9" fill="#fff" opacity="0.13" /><circle cx="5.500" cy="5" r="0.9" fill="#001a3c" opacity="0.16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#f3eddf" /><path d={EDGE} fill="#6d9cc4" transform="translate(-8 6)" opacity={0.4} /><path d={EDGE} fill="url(#bl)" />
        <g clipPath="url(#ed)">
          {WASH.map((w, i) => <path key={i} d={`M${-w.x} ${w.y}C600 ${w.y - 26} 1300 ${w.y + 22} 2000 ${w.y - 8}`} stroke={w.c ? '#5fa0d8' : '#062a5a'} strokeWidth={w.w} opacity={w.o} fill="none" />)}
          {/* pakis kanan bawah dan atas */}
          <g opacity={0.9}><Fern x={1730} y={1130} r={-28} s={1.12} sw={wave(t, 1) * 3} /></g><g opacity={0.5}><Fern x={1900} y={1100} r={-14} s={0.9} sw={wave(t, 1, 0.3) * 3} /></g>
          <g transform={`translate(${CX} ${CY})`}>
            <circle r={462} fill={PR} opacity={0.55} /><circle r={462} fill="none" stroke={INK} strokeWidth={5} /><circle r={404} fill="none" stroke={INK} strokeWidth={2.6} />
            {/* skala luar berputar bertentangan */}
            <g transform={`rotate(${-t * 90})`}>{Array.from({length: 120}, (_, i) => <path key={i} transform={`rotate(${i * 3})`} d={`M0 -404V${i % 5 ? -414 : -424}`} stroke={INK} strokeWidth={i % 5 ? 1.8 : 3.4} />)}{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 15}) translate(0 -442)`}><path d={i % 3 === 0 ? 'M5 -12A13 13 0 1 0 5 12A10 10 0 1 1 5 -12Z' : 'M0 -12L4 -4L12 0L4 4L0 12L-4 4L-12 0L-4 -4Z'} fill={INK} /></g>)}</g>
            {/* carta bintang */}
            <g clipPath="url(#dk)"><g transform={`rotate(${t * 360})`}>
              {[95, 190, 285, 378].map((r) => <circle key={r} r={r} fill="none" stroke={INK} strokeWidth={1.6} opacity={0.6} strokeDasharray={r === 190 ? '10 7' : undefined} />)}{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -30V-380" stroke={INK} strokeWidth={1.3} opacity={0.5} />)}<circle cx={52} cy={30} r={236} fill="none" stroke={INK} strokeWidth={3} opacity={0.85} />
              {MW.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill={INK} opacity={0.4} />)}
              {CONS.map((c, i) => <g key={i}><path d={'M' + c.map((q) => q.join(' ')).join('L')} fill="none" stroke={INK} strokeWidth={2.4} opacity={0.9} />{c.map((q, j) => <circle key={j} cx={q[0]} cy={q[1]} r={5.5} fill={INK} />)}</g>)}
              {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={INK} opacity={0.85} />)}<circle r={7} fill={INK} /><circle r={16} fill="none" stroke={INK} strokeWidth={2} />
            </g></g>
            {/* topeng ufuk separa lut, tetap */}
            <path fillRule="evenodd" d="M-392 0A392 392 0 1 0 392 0A392 392 0 1 0 -392 0ZM-318 58C-330 -170 -180 -316 0 -318C180 -316 330 -170 318 58C250 210 110 262 0 264C-110 262 -250 210 -318 58Z" fill="#0b356a" opacity={0.88} /><path d="M-318 58C-330 -170 -180 -316 0 -318C180 -316 330 -170 318 58C250 210 110 262 0 264C-110 262 -250 210 -318 58Z" fill="none" stroke={INK} strokeWidth={6} />
            {/* siluet kota pada ufuk bawah topeng */}
            <path d="M-262 196L-250 176V140L-242 122L-234 140V158H-190C-194 126 -166 118 -150 92C-134 118 -106 126 -110 158H-70V120L-62 100L-54 120V172H-30C-34 132 -10 122 0 96C10 122 34 132 30 172H70V146H110C106 120 136 114 146 92C156 114 186 120 182 146H214V112L222 94L230 112V166L262 196C190 244 90 264 0 266C-90 264 -190 244 -262 196Z" fill={INK} />
            <circle cy={-392} r={11} fill={INK} /><path d="M-10 -404L0 -384L10 -404Z" fill={INK} />
          </g>
        </g>
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
