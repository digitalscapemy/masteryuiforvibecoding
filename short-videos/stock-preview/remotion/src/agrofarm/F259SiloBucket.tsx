import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pelan biru: lif timba mengangkat bijirin dari lubang tuangan, menuang ke corong dan turun ke silo (keratan rentas, tanpa huruf). */
const INK = '#e8f4ff', DIM = '#8fc1ee', GR = '#ffd87a';
const rnd = mulberry32(259);
const X = 560, TOP = 170, BOT = 900, R = 46; // lif
const LEN = 2 * (BOT - TOP) + TAU * R, NB = 18;
const belt = (s: number): [number, number, number] => { // jarak -> x, y, sudut
  s = ((s % LEN) + LEN) % LEN; const h = BOT - TOP;
  if (s < h) return [X - R, BOT - s, 0];
  s -= h; if (s < Math.PI * R) { const a = s / R; return [X - Math.cos(a) * R, TOP - Math.sin(a) * R, (a * 180) / Math.PI]; }
  s -= Math.PI * R; if (s < h) return [X + R, TOP + s, 180];
  s -= h; const a = s / R; return [X + Math.cos(a) * R, BOT + Math.sin(a) * R, 180 + (a * 180) / Math.PI];
};
const FALL = Array.from({length: 90}, () => ({p: rnd(), o: rnd() - 0.5, k: 3 + Math.floor(rnd() * 2), r: 3 + rnd() * 2.5}));
const SILO = [{x: 880, w: 230}, {x: 1165, w: 230}, {x: 1450, w: 230}];
const HEAP = SILO.map((_, k) => { const r = mulberry32(700 + k); return Array.from({length: 240}, () => ({x: r(), y: r(), r: 2.6 + r() * 2.4})); });

export const F259SiloBucket: React.FC = () => {
  const t = useT();
  const dash = (n: number) => -t * 24 * n;
  const lv = [0.52 + 0.05 * wave(t, 1), 0.66 + 0.05 * wave(t, 1, 0.33), 0.38 + 0.05 * wave(t, 1, 0.66)];
  const path = (i: number, q: number): [number, number] => { // corong atas -> penghantar -> silo i
    const s = SILO[i], cx = s.x + s.w / 2, ex = X + 70, ey = 190, seg = (cx - ex) / 900;
    if (q < 0.55) { const z = q / 0.55; return [ex + (cx - ex) * z, ey + Math.min(1, z / (0.06 / seg + 0.05)) * 52]; }
    const z = (q - 0.55) / 0.45, y1 = 860 - 440 * lv[i] - 40; return [cx, 242 + (y1 - 242) * z * z];
  };
  const act = [0, 1, 2].map((i) => 1); // semua silo menerima aliran
  return (
    <AbsoluteFill style={{background: '#0f4c8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b259" cx=".4" cy=".4" r=".85"><stop offset="0" stopColor="#1e6fbd" /><stop offset="1" stopColor="#0a3565" /></radialGradient>
          <pattern id="p259" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#bfe0ff" strokeOpacity=".13" strokeWidth="1.500" /></pattern>
          <pattern id="q259" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#bfe0ff" strokeOpacity=".2" strokeWidth="2.500" /></pattern>
          <pattern id="h259" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke={DIM} strokeWidth="2.500" opacity=".6" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#b259)" /><rect width={W} height={H} fill="url(#p259)" /><rect width={W} height={H} fill="url(#q259)" />
        {/* tanah */}
        <path d="M60 860H420V960H760V860H1860V900H800V1000H380V900H60Z" fill="url(#h259)" /><path d="M60 860H420V960H700M700 860H1860" stroke={INK} strokeWidth={5} fill="none" />
        {/* lubang tuangan + lori tunda */}
        <g stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round"><path d="M150 860L330 950H470L500 930" /><path d="M150 860H410" strokeDasharray="22 12" /></g>
        <g transform="translate(150 700)" stroke={INK} strokeWidth={5} fill="#0f4c8a" strokeLinejoin="round"><path d="M-70 -110H210L180 60H-40Z" /><path d="M-70 -110C0 -170 140 -180 210 -110" fill="#d8a63f" stroke={GR} /><path d="M-40 60H190M-50 92H-10M150 92H190" /><circle cx={-10} cy={112} r={42} /><circle cx={-10} cy={112} r={14} /><circle cx={150} cy={112} r={42} /><circle cx={150} cy={112} r={14} /><path d="M0 -110V60M70 -110V60M140 -110V60" stroke={DIM} strokeWidth={3} /></g>
        {FALL.slice(0, 40).map((f, i) => { const q = (t * f.k * 2 + f.p) % 1; return <circle key={i} cx={322 + q * 130 + f.o * 16} cy={770 + (q < 0.6 ? q * 250 : 150 + q * 20) + f.o * 14} r={f.r * Math.min(1, q * 6, (1 - q) * 8)} fill={GR} />; })}
        <path d="M312 752L344 762" stroke={INK} strokeWidth={8} />
        {/* menara lif */}<path d={`M${X - 92} ${BOT + 60}V${TOP - 30}C${X - 92} ${TOP - 110} ${X + 92} ${TOP - 110} ${X + 92} ${TOP - 30}V${BOT + 60}Z`} fill="#0b3b6e" fillOpacity={0.45} />
        <path d={`M${X - 92} ${BOT + 60}V${TOP - 30}C${X - 92} ${TOP - 110} ${X + 92} ${TOP - 110} ${X + 92} ${TOP - 30}V${TOP - 4}M${X + 92} ${TOP + 74}V${BOT + 60}H${X - 92}`} fill="none" stroke={INK} strokeWidth={6} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${X - 92} ${250 + i * 84}h-16M${X + 92} ${290 + i * 84}h16`} stroke={DIM} strokeWidth={4} />)}
        <path d={`M${X - R} ${BOT}V${TOP}A${R} ${R} 0 0 1 ${X + R} ${TOP}V${BOT}A${R} ${R} 0 0 1 ${X - R} ${BOT}`} fill="none" stroke={DIM} strokeWidth={7} />
        {[TOP, BOT].map((y) => <g key={y} transform={`translate(${X} ${y}) rotate(${(t * 6 * (LEN / NB) * 180) / (Math.PI * R)})`}><circle r={R - 6} fill="#0f4c8a" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((a) => <path key={a} d={`M0 -10V${-R + 10}`} stroke={INK} strokeWidth={5} transform={`rotate(${a * 60})`} />)}<circle r={9} fill={INK} /></g>)}
        {Array.from({length: NB}, (_, i) => { const [x, y, a] = belt(((i + t * 6) * LEN) / NB), full = a < 100 || a > 330; return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-5 -14H-40L-32 16H-5Z" fill={full ? '#0f4c8a' : '#0b3b6e'} stroke={INK} strokeWidth={4} strokeLinejoin="round" />{full && <path d="M-39 -12C-32 -24 -12 -24 -6 -12Z" fill={GR} />}</g>; })}
        {/* penghantar atas */}
        <path d={`M${X + 92} 166L${X + 136} 214H1590V268H${X + 120}L${X + 92} 244`} fill="#0b3b6e" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={`M${X + 140} 254H1570`} stroke={DIM} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={dash(12)} />
        {/* silo */}
        {SILO.map((s, i) => {
          const cx = s.x + s.w / 2, y0 = 860 - 440 * lv[i];
          return (
            <g key={i}>
              <clipPath id={`c259${i}`}><path d={`M${s.x + 6} ${y0 + 34}Q${cx} ${y0 - 60} ${s.x + s.w - 6} ${y0 + 34}V854H${s.x + 6}Z`} /></clipPath>
              <path d={`M${s.x} 860V400L${cx - 26} 316V268H${cx + 26}V316L${s.x + s.w} 400V860Z`} fill="#0b3b6e" fillOpacity={0.55} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <g clipPath={`url(#c259${i})`}><rect x={s.x} y={y0 - 60} width={s.w} height={560} fill="#c9922f" />{HEAP[i].map((h, k) => <circle key={k} cx={s.x + h.x * s.w} cy={y0 - 20 + h.y * (880 - y0)} r={h.r} fill={k % 3 ? GR : '#a87220'} />)}</g>
              {[440, 520, 600, 680, 760].map((y) => <path key={y} d={`M${s.x} ${y}h26M${s.x + s.w} ${y}h-26`} stroke={DIM} strokeWidth={4} />)}
              <path d={`M${s.x} 400H${s.x + s.w}`} stroke={DIM} strokeWidth={3} strokeDasharray="10 8" />
              {/* garis dimensi */}
              <path d={`M${s.x} 940H${s.x + s.w}M${s.x} 922v36M${s.x + s.w} 922v36M${s.x + 18} 930L${s.x} 940L${s.x + 18} 950M${s.x + s.w - 18} 930L${s.x + s.w} 940L${s.x + s.w - 18} 950`} stroke={DIM} strokeWidth={3} fill="none" />
              <g transform={`translate(${s.x + s.w - 34} 820)`}><rect x={-22} y={-150} width={26} height={170} rx={13} fill="#0b3b6e" stroke={INK} strokeWidth={3} /><rect x={-16} y={14 - 158 * lv[i] - 10} width={14} height={158 * lv[i]} rx={7} fill="#7df0c8" /></g>
            </g>
          );
        })}
        {FALL.map((f, i) => { const s = i % 3, q = (t * f.k + f.p) % 1, [x, y] = path(s, q); return <circle key={i} cx={x + f.o * (q > 0.55 ? 18 : 26)} cy={y + f.o * 10} r={f.r * act[s] * Math.min(1, q * 12, (1 - q) * 14)} fill={GR} />; })}
      </svg>
    </AbsoluteFill>
  );
};
