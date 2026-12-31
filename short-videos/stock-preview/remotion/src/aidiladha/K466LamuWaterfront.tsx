import React, {useMemo} from 'react';
import {f1, H, Lg, mulberry32, Svg, times, useT, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Etsa tinta + wash: tebing batu karang Lamu, rumah berserambi gerbang dan atap makuti, dhow terangguk, keldai mengibas ekor. */
const I = '#3a2a1e';
const hat = (x: number, y: number, w: number, h: number, n: number, sd: number, sl = 14) => { const r = mulberry32(sd); return times(n, (i) => { const u = x + ((i + r() * 0.7) / n) * w, a = y + r() * h * 0.3, b = y + h * (0.6 + r() * 0.4); return `M${f1(u)} ${f1(a)}l${f1(sl * ((b - a) / h) * -1)} ${f1(b - a)}`; }).join(''); };
const B = [{x: 60, w: 250, h: 330, k: 0}, {x: 310, w: 210, h: 260, k: 1}, {x: 520, w: 290, h: 390, k: 2}, {x: 810, w: 220, h: 290, k: 0}, {x: 1030, w: 240, h: 350, k: 1}];
export const K466LamuWaterfront: React.FC = () => {
  const t = useT(), Y = 760;
  const sky = useMemo(() => { const r = mulberry32(7); return times(5, (k) => times(18, () => { const x = r() * W, y = 30 + k * 66 + r() * 50, l = 60 + r() * 190; return `M${f1(x)} ${f1(y)}q${f1(l / 2)} ${f1(-5 + r() * 10)} ${f1(l)} 0`; }).join('')); }, []);
  const Dhow: React.FC<{x: number; y: number; s: number; ph: number; c: string}> = ({x, y, s, ph, c}) => (
    <g transform={`translate(${x} ${f1(y + 7 * wave(t, 1, ph))}) rotate(${f1(2.6 * wave(t, 1, ph + 0.2))}) scale(${s})`}>
      <path d="M-170 0C-120 62 110 66 176 -34L120 -14H-160Z" fill="#8a5a38" stroke={I} strokeWidth={5} strokeLinejoin="round" /><path d={hat(-150, 4, 280, 44, 34, 3, 8)} stroke={I} strokeWidth={2.4} strokeOpacity={0.7} /><path d="M-160 -2H122" stroke="#f3e6c8" strokeWidth={7} />
      <path d="M-6 -10L10 -330" stroke={I} strokeWidth={9} strokeLinecap="round" /><path d="M-150 -96L136 -390" stroke={I} strokeWidth={7} strokeLinecap="round" />
      <path d={`M-146 -98L132 -386C${f1(150 + 14 * wave(t, 1, ph))} -250 ${f1(120 + 18 * wave(t, 1, ph + 0.1))} -120 78 -34C0 -60 -80 -80 -146 -98Z`} fill={c} stroke={I} strokeWidth={5} strokeLinejoin="round" /><path d="M-60 -178C-20 -140 40 -90 90 -66M10 -254C50 -200 90 -140 110 -110M74 -322C100 -270 116 -220 124 -190" stroke={I} strokeOpacity={0.45} strokeWidth={3} fill="none" />
      <path d={`M10 -330q24 ${f1(-6 + 6 * wave(t, 3, ph))} 46 2`} stroke="#c4452f" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <Svg bg="#f6ecd6">
      <defs><Lg id="sk" s={[[0, '#a9d3cf', 0.85], [0.7, '#f3e3bd', 0.6], [1, '#f6ecd6', 0]]} /><Lg id="se" s={[[0, '#6fbcb6', 0.9], [1, '#2f8a92', 0.95]]} /></defs>
      <rect width={W} height={H} fill="#f6ecd6" /><rect width={W} height={760} fill="url(#sk)" />
      {sky.map((d, i) => <path key={i} d={d} transform={`translate(${f1(18 * wave(t, 1, i * 0.2))} 0)`} stroke={I} strokeOpacity={0.24} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}
      {[[30, 700, 470, 40], [480, 690, 520, -30], [1010, 690, 500, 36], [1290, 700, 430, -40]].map(([x, y, h, b], i) => <Coco key={i} x={x} y={y} h={h} b={b} t={t} ph={i * 0.27} c="#4f7f5a" c2="#7fa36a" tr="#7a6248" />)}
      {B.map((q, i) => (
        <g key={i} transform={`translate(${q.x} ${Y - q.h})`}>
          <rect width={q.w} height={q.h} fill={['#f3e2c0', '#e9d0a4', '#fbf0d8'][q.k]} stroke={I} strokeWidth={4} /><path d={hat(q.w * 0.72, 8, q.w * 0.27, q.h - 14, 24, i * 5 + 1)} stroke={I} strokeOpacity={0.5} strokeWidth={2.4} /><path d={hat(4, q.h - 70, q.w * 0.6, 60, 20, i * 7 + 2, 8)} stroke={I} strokeOpacity={0.24} strokeWidth={2} />
          {q.k !== 1 && <g><path d={`M-20 6L26 -84H${q.w - 26}L${q.w + 20} 6Z`} fill="#b98d54" stroke={I} strokeWidth={4} strokeLinejoin="round" /><path d={times(4, (k) => hat(-4 + k * 6, -78 + k * 20, q.w + 6 - k * 4, 26, 34, i + k * 3, 6)).join('')} stroke={I} strokeOpacity={0.62} strokeWidth={2.4} /></g>}
          {q.k === 1 && <path d={`M-6 0H${q.w + 6}V-22H${q.w - 14}V-10H${q.w * 0.66}V-22H${q.w * 0.34}V-10H14V-22H-6Z`} fill="#fbf0d8" stroke={I} strokeWidth={4} />}
          {q.k === 2 ? <g>{times(3, (n) => <g key={n} transform={`translate(${24 + n * 84} 40)`}><path d="M0 120V44Q32 -10 64 44V120Z" fill="#6b5038" stroke={I} strokeWidth={4} /><path d="M0 120V92H64V120M8 92v28M20 92v28M32 92v28M44 92v28M56 92v28" stroke="#f3e2c0" strokeWidth={4} fill="none" /></g>)}<path d={`M0 178H${q.w}`} stroke={I} strokeWidth={4} /></g> : times(2, (n) => <g key={n} transform={`translate(${28 + n * (q.w * 0.42)} 44)`}><rect width={50} height={70} fill="#5a7f78" stroke={I} strokeWidth={4} />{times(5, (m) => <path key={m} d={`M5 ${12 + m * 13}h40`} stroke={I} strokeWidth={2.4} />)}</g>)}
          <g transform={`translate(${q.w * 0.36} ${q.h - 128})`}><rect x={-8} y={-8} width={84} height={136} fill="#8a5a38" stroke={I} strokeWidth={4} /><rect width={68} height={128} fill={['#4f7f8a', '#a8553a', '#6b4a30'][q.k]} stroke={I} strokeWidth={3} /><path d="M34 0V128" stroke={I} strokeWidth={5} />{times(8, (m) => <circle key={m} cx={m % 2 ? 51 : 17} cy={20 + Math.floor(m / 2) * 29} r={4.6} fill="#e2b45a" stroke={I} strokeWidth={1.6} />)}</g>
        </g>
      ))}
      {/* tembok laut */}
      <path d={`M0 ${Y - 4}H1400L1440 ${Y + 100}H0Z`} fill="#e0c99c" stroke={I} strokeWidth={4} /><path d={times(4, (j) => `M0 ${Y + 20 + j * 24}H${1408 + j * 9}`).join('') + times(60, (i) => `M${(i % 20) * 70 + (Math.floor(i / 20) % 2) * 35} ${Y + 20 + Math.floor(i / 20) * 24}v24`).join('')} stroke={I} strokeOpacity={0.4} strokeWidth={2.6} />
      {/* keldai */}
      <g transform={`translate(1210 ${Y - 6}) scale(1.06)`}><path d="M-58 -60L-62 0H-50L-44 -48M-34 -50L-32 0H-21L-18 -50M38 -52L36 0H48L52 -56M58 -60L64 0H75L72 -70" fill="#8f8172" stroke={I} strokeWidth={3.4} strokeLinejoin="round" /><path d="M-74 -96C-60 -118 20 -112 56 -118L88 -160L104 -160L136 -132C142 -120 132 -112 120 -114L100 -114C94 -88 84 -58 62 -48C20 -40 -30 -40 -60 -48C-80 -58 -84 -80 -74 -96Z" fill="#a89a88" stroke={I} strokeWidth={4} strokeLinejoin="round" /><path d={`M88 -158C82 ${f1(-184 - 4 * wave(t, 2))} 84 -200 92 -208C100 -196 102 -176 100 -160M100 -160C102 -182 110 -196 118 -200C122 -186 116 -168 108 -156`} fill="#8f8172" stroke={I} strokeWidth={3.4} /><path d="M54 -118L88 -160" stroke={I} strokeWidth={10} strokeDasharray="4 3" /><circle cx={112} cy={-138} r={3.6} fill={I} /><path d={`M-76 -94Q${f1(-98 + 16 * wave(t, 3))} -70 ${f1(-94 + 26 * wave(t, 3, 0.1))} -40`} stroke={I} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={hat(-60, -100, 120, 40, 26, 9, 8)} stroke={I} strokeOpacity={0.45} strokeWidth={2.2} /><path d="M-30 -114L24 -118L30 -84L-26 -80Z" fill="#c4452f" stroke={I} strokeWidth={3} /></g>
      <path d={`M1344 ${Y - 4}V${Y - 74}`} stroke={I} strokeWidth={13} strokeLinecap="round" /><path d={`M1344 ${Y - 60}Q1340 ${f1(Y - 90 + 5 * wave(t, 2))} 1332 ${Y - 132}`} stroke={I} strokeWidth={3} fill="none" />
      {/* laut */}
      <path d={`M1400 ${Y - 20}H${W}V${H}H0V${Y + 98}H1438Z`} fill="url(#se)" />
      <Dhow x={1660} y={800} s={0.94} ph={0.1} c="#fbf0d8" />
      {times(12, (i) => <path key={i} d={`M-40 ${880 + i * 17}` + times(17, (k) => `q30 ${f1(-7 - 3 * wave(t, 2, k * 0.11 + i * 0.17))} 60 0t60 0`).join('')} transform={`translate(${f1((i % 2 ? 1 : -1) * 24 * wave(t, 1, i * 0.1))} 0)`} stroke={i % 3 === 1 ? '#f6ecd6' : I} strokeOpacity={i % 3 === 1 ? 0.75 : 0.42} strokeWidth={3.2} fill="none" strokeDasharray={`${70 + (i % 5) * 30} ${46 + (i % 3) * 22}`} strokeLinecap="round" />)}
      <Dhow x={820} y={980} s={0.62} ph={0.55} c="#e9c98f" /><Dhow x={300} y={1000} s={0.5} ph={0.8} c="#fbf0d8" />
      <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={I} strokeWidth={5} /><rect x={4} y={4} width={W - 8} height={H - 8} fill="none" stroke="#f6ecd6" strokeWidth={20} />
    </Svg>
  );
};
