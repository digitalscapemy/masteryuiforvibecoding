import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas papercut: baldi turun ke air bawah tanah dan naik semula di telaga wakaf. */
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const R = mulberry32(61), WX = 620, TOP = 410, WAT = 860;
const layer = (y: number, amp: number, s: number) => { const r = mulberry32(s), p = Array.from({length: 13}, (_, i) => y + (r() - 0.5) * amp); return `M-40 ${p[0]}` + p.map((q, i) => i ? `C${(i - 0.5) * 165 - 40} ${p[i - 1]} ${(i - 0.5) * 165 - 40} ${q} ${i * 165 - 40} ${q}` : '').join('') + `V${H + 60}H-40Z`; };
const LAY = [[470, 26, '#b86f3f'], [560, 50, '#a05a34'], [660, 56, '#85462c'], [760, 60, '#693525'], [870, 40, '#4c261f']].map(([y, a, c], i) => ({d: layer(y as number, a as number, 3 + i), c: c as string}));
const STONE = Array.from({length: 46}, () => ({x: R() * W, y: 520 + R() * 520, r: 10 + R() * 22, a: R() * 180})).filter((s) => Math.abs(s.x - WX) > 210);
const Sh: React.FC<{d: string; c: string; o?: number; y?: number}> = ({d, c, o = 0.35, y = 10}) => <g><path d={d} fill="#1c0b08" opacity={o * 0.5} transform={`translate(${y * 0.4} ${y})`} /><path d={d} fill="#1c0b08" opacity={o * 0.6} transform={`translate(${y * 0.2} ${y * 0.5})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={2} opacity={0.28} /></g>;
export const M412VillageWell: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const dn = ss((t - 0.04) / 0.36) * (1 - ss((t - 0.52) / 0.36)), by = 350 + dn * (WAT + 26 - 350), full = t > 0.46 && t < 0.95 ? 1 : 0, sp = t > 0.4 && t < 0.62 ? Math.sin(((t - 0.4) / 0.22) * Math.PI) : 0;
  const rot = dn * 360 * 5, swing = wave(t, 4) * 5 * Math.sin(Math.PI * dn);
  const drip = full && t > 0.56;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d6a4" /><stop offset="1" stopColor="#f9ecca" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#52d0d0" /><stop offset="1" stopColor="#137487" /></linearGradient>
          <linearGradient id="sf" x1="0" x2="1"><stop offset="0" stopColor="#120707" /><stop offset="0.5" stopColor="#3a1e1a" /><stop offset="1" stopColor="#120707" /></linearGradient>
          <clipPath id="sc"><rect x={WX - 120} y={TOP - 20} width={240} height={606} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g>
          <circle cx={1330} cy={196} r={92} fill="#fbf3dc" />
          {[1, 0].map((k) => <g key={k} transform={`translate(${wave(t, 1, k * 0.4) * 34} 0)`}><Sh d={k ? 'M1110 236C1120 190 1180 190 1194 214C1210 170 1290 172 1300 212C1330 196 1374 208 1374 240Z' : 'M140 190C150 146 212 146 226 170C242 126 322 128 332 168C362 152 406 164 406 196Z'} c="#fffaf0" o={0.16} /></g>)}
        </g>
        <Sh d={`M-40 410C200 320 420 360 640 336C900 306 1160 360 1420 306C1600 270 1780 320 1960 300V600H-40Z`} c="#e2b06d" o={0.2} />
        <Sh d={`M-40 440C240 392 480 400 700 392C980 380 1240 420 1500 376C1700 344 1840 376 1960 366V600H-40Z`} c="#c9b45f" o={0.24} />
        {/* rumah bulat + pokok */}
        {[[1430, 396, 1], [1600, 380, 0.82], [1240, 412, 0.66]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Sh d="M-62 0V-70H62V0Z" c="#e9c998" /><Sh d="M-92 -62L0 -158L92 -62Z" c="#9c5b34" /><path d="M-16 0V-36C-16 -52 16 -52 16 -36V0Z" fill="#5f3220" /><path d="M-60 -78L0 -142M-30 -72L6 -140M60 -78L10 -138" stroke="#c8854f" strokeWidth={4} /></g>)}
        <g transform="translate(236 440)"><Sh d="M-14 0C-10 -80 -20 -130 -46 -170L-34 -178C-14 -150 0 -130 4 -110C10 -140 30 -160 56 -178L64 -168C34 -140 18 -90 18 0Z" c="#7d4a2c" />{[[-60, -188, 120, 0], [70, -190, 118, 0.3], [4, -226, 142, 0.6]].map(([x, y, w, p], i) => <Sh key={i} c={['#6f9446', '#8aab50', '#5c7f3e'][i]} d={`M${x - w + wave(t, 1, p) * 8} ${y + 18}C${x - w} ${y - 34} ${x - w * 0.3} ${y - 52} ${x + wave(t, 1, p) * 8} ${y - 46}C${x + w * 0.5} ${y - 52} ${x + w} ${y - 24} ${x + w + wave(t, 1, p) * 8} ${y + 18}C${x + w * 0.3} ${y + 32} ${x - w * 0.4} ${y + 32} ${x - w + wave(t, 1, p) * 8} ${y + 18}Z`} />)}</g>
        {/* tanah */}
        <Sh d={`M-40 440C300 428 620 446 960 436C1300 428 1600 446 1960 434V${H + 60}H-40Z`} c="#8fa24b" />
        {LAY.map((l, i) => <Sh key={i} d={l.d} c={l.c} y={14} />)}
        {STONE.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.r} ry={s.r * 0.62} fill={['#d59a66', '#c07f52', '#e3b282'][i % 3]} opacity={0.5} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}
        {[[90, 470], [330, 470], [980, 468], [1290, 466]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q${10 + i * 4} 50 -8 90t16 80M${x} ${y + 60}q-30 20 -36 60M${x + 2} ${y + 96}q30 16 34 56`} stroke="#e0b07a" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.65} />)}
        {/* akuifer */}
        <path d={`M-40 ${WAT + 60}C200 ${WAT + 20} 380 ${WAT + 60} ${WX - 130} ${WAT + 8}H${WX + 130}C900 ${WAT + 60} 1200 ${WAT + 10} 1960 ${WAT + 70}V1010C1400 ${1000} 700 1040 -40 1000Z`} fill="#1c0b08" opacity={0.4} transform="translate(0 -9)" />
        <path d={`M-40 ${WAT + 60}C200 ${WAT + 20} 380 ${WAT + 60} ${WX - 130} ${WAT + 8}H${WX + 130}C900 ${WAT + 60} 1200 ${WAT + 10} 1960 ${WAT + 70}V1010C1400 1000 700 1040 -40 1000Z`} fill="url(#wt)" />
        {[0, 1, 2].map((i) => <path key={i} d={Array.from({length: 60}, (_, k) => `${k ? 'L' : 'M'}${k * 40 - 200} ${WAT + 74 + i * 26 + 7 * Math.sin((k * TAU) / 5)}`).join('')} transform={`translate(${(i % 2 ? -1 : 1) * 200 * ((t * (1 + i)) % 1)} 0)`} stroke="#c8fbf4" strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />)}
        {/* syaf */}
        <g clipPath="url(#sc)">
          <rect x={WX - 120} y={TOP} width={240} height={620} fill="url(#sf)" />
          <path d={`M${WX - 100} ${WAT + 5 * wave(t, 2)}Q${WX - 50} ${WAT - 10 * wave(t, 2)} ${WX} ${WAT + 5 * wave(t, 2, 0.5)}T${WX + 100} ${WAT + 5 * wave(t, 2)}V1040H${WX - 100}Z`} fill="url(#wt)" />
          {[0, 1, 2].map((i) => { const p = (t * 6 + i / 3) % 1; return <ellipse key={i} cx={WX} cy={WAT + 6} rx={20 + p * 78} ry={3 + p * 9} fill="none" stroke="#dffffb" strokeWidth={5} opacity={(1 - p) * (0.2 + 0.8 * sp)} />; })}
        </g>
        {/* dinding batu */}
        {[-1, 1].map((s) => Array.from({length: 14}, (_, i) => { const y = TOP + 6 + i * 40, w = 44 + ((i * 7 + (s > 0 ? 3 : 0)) % 4) * 7, x = s < 0 ? WX - 94 - w : WX + 94; return <Sh key={`${s}${i}`} d={`M${x + 6} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 8}V${y + 28}Q${x + w} ${y + 36} ${x + w - 6} ${y + 36}H${x + 6}Q${x} ${y + 36} ${x} ${y + 28}V${y + 8}Q${x} ${y} ${x + 6} ${y}Z`} c={['#d9c6a6', '#c7b08b', '#e6d6b8', '#b99f7a'][(i * 3 + (s > 0 ? 1 : 0)) % 4]} o={0.4} y={5} />; }))}
        {/* tali + baldi (dalam telaga: depan syaf, belakang bibir) */}
        <g transform={`rotate(${swing * 0.35} ${WX} 214)`}>
          <path d={`M${WX} 214V${by - 74}`} stroke="#f0dcb0" strokeWidth={8} /><path d={`M${WX} 214V${by - 74}`} stroke="#9a6c3d" strokeWidth={8} strokeDasharray="4 12" strokeDashoffset={-by} />
          <g transform={`translate(${WX} ${by}) rotate(${swing})`}>
            <path d="M-44 -18C-40 -88 40 -88 44 -18" stroke="#5d6b75" strokeWidth={8} fill="none" />
            <Sh d="M-50 -18H50L38 62H-38Z" c="#c94f3a" o={0.4} y={6} /><path d="M-47 2H47M-42 38H42" stroke="#f3c9a0" strokeWidth={7} /><ellipse cy={-18} rx={50} ry={11} fill={full ? '#7ff0ea' : '#6d2a20'} stroke="#f3c9a0" strokeWidth={5} />
            {full > 0 && <ellipse cx={-10} cy={-20} rx={20} ry={3.4} fill="#e8fffc" />}
          </g>
          {drip && Array.from({length: 6}, (_, i) => { const p = (t * 14 + i / 6) % 1; return <path key={i} d={`M${WX - 34 + i * 14} ${by + 66 + p * p * 150}q-6 12 0 16q6 -4 0 -16Z`} fill="#8df2ec" opacity={1 - p} />; })}
        </g>
        {/* bibir telaga + tiang + kapi */}
        <Sh d={`M${WX - 164} ${TOP + 44}V${TOP - 40}H${WX - 88}V${TOP + 44}Z`} c="#d9c6a6" /><Sh d={`M${WX + 88} ${TOP + 44}V${TOP - 40}H${WX + 164}V${TOP + 44}Z`} c="#c7b08b" />
        <path d={`M${WX - 160} ${TOP}H${WX - 92}M${WX + 92} ${TOP}H${WX + 160}`} stroke="#8d7654" strokeWidth={4} />
        <Sh d={`M${WX - 178} ${TOP - 62}H${WX - 80}V${TOP - 36}H${WX - 178}Z`} c="#efe2c6" /><Sh d={`M${WX + 80} ${TOP - 62}H${WX + 178}V${TOP - 36}H${WX + 80}Z`} c="#efe2c6" />
        {[-128, 128].map((x) => <Sh key={x} d={`M${WX + x - 13} ${TOP - 60}V150H${WX + x + 13}V${TOP - 60}Z`} c="#8b5430" />)}
        <g transform={`translate(${WX} 214)`}><Sh d="M-150 -9H190V9H-150Z" c="#a96b3e" y={6} /><Sh d="M-52 -26H52V26H-52Z" c="#e0b67c" y={6} />{[-36, -20, -4, 12, 28, 42].map((x) => <path key={x} d={`M${x} -26l-8 52`} stroke="#9a6c3d" strokeWidth={5} />)}
          <g transform="translate(190 0)"><path d={`M0 0L${Math.sin((rot * Math.PI) / 180) * 8} ${-56 * Math.cos((rot * Math.PI) / 180)}h46`} stroke="#5f3220" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" fill="none" /></g></g>
        <Sh d={`M${WX - 220} 156L${WX} 52L${WX + 220} 156L${WX + 196} 174L${WX} 82L${WX - 196} 174Z`} c="#9c4a33" /><Sh d={`M${WX - 196} 174L${WX} 82L${WX + 196} 174Z`} c="#c96a45" y={6} />
      </svg>
    </AbsoluteFill>
  );
};
