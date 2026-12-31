import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Blok kayu Bauhaus jatuh dan tersusun menjadi masjid, kemudian terangkat pergi satu demi satu. */
const BY = 900, CX = 960;
type K = 'r' | 'a' | 'h' | 't' | 'o' | 'c' | 'w';
type B = {k: K; x: number; y: number; w: number; h: number; c: string};
const C = {r: '#df5b45', b: '#2e6f9e', y: '#f3b53f', w: '#ecd0a2', c: '#fff3dc', g: '#4b9a83', p: '#e9a08d'};
const BL: B[] = [
  {k: 'r', x: -330, y: 0, w: 150, h: 110, c: C.w}, {k: 'r', x: 330, y: 0, w: 150, h: 110, c: C.w}, {k: 'a', x: 0, y: 0, w: 220, h: 220, c: C.b}, {k: 'r', x: -180, y: 0, w: 140, h: 220, c: C.c}, {k: 'r', x: 180, y: 0, w: 140, h: 220, c: C.c},
  {k: 'w', x: -330, y: 110, w: 150, h: 110, c: C.y}, {k: 'w', x: 330, y: 110, w: 150, h: 110, c: C.y}, {k: 'r', x: -480, y: 0, w: 90, h: 250, c: C.r}, {k: 'r', x: 480, y: 0, w: 90, h: 250, c: C.r},
  {k: 'r', x: 0, y: 220, w: 520, h: 56, c: C.p}, {k: 'r', x: -480, y: 250, w: 116, h: 40, c: C.w}, {k: 'r', x: 480, y: 250, w: 116, h: 40, c: C.w}, {k: 'h', x: -330, y: 220, w: 140, h: 70, c: C.g}, {k: 'h', x: 330, y: 220, w: 140, h: 70, c: C.g},
  {k: 'r', x: -480, y: 290, w: 72, h: 150, c: C.c}, {k: 'r', x: 480, y: 290, w: 72, h: 150, c: C.c}, {k: 'r', x: 0, y: 276, w: 320, h: 70, c: C.y}, {k: 't', x: -480, y: 440, w: 96, h: 92, c: C.b}, {k: 't', x: 480, y: 440, w: 96, h: 92, c: C.b}, {k: 'h', x: 0, y: 346, w: 316, h: 158, c: C.g}, {k: 'o', x: 0, y: 502, w: 44, h: 44, c: C.w}, {k: 'c', x: 0, y: 544, w: 96, h: 100, c: C.y},
];
const N = BL.length;
const path = (b: B) => { const {w, h} = b, x = -w / 2; switch (b.k) { case 'a': return `M${x} 0V${-h}H${-x}V0H${w * 0.3}V${-h * 0.42}A${w * 0.3} ${w * 0.3} 0 0 0 ${-w * 0.3} ${-h * 0.42}V0Z`; case 'w': return `M${x} 0V${-h}H${-x}V0ZM-24 -18V-52A24 24 0 0 1 24 -52V-18Z`; case 'h': return `M${x} 0A${w / 2} ${h} 0 0 1 ${-x} 0Z`; case 't': return `M${x} 0L0 ${-h}L${-x} 0Z`; case 'o': return `M${x} ${-h / 2}A${w / 2} ${h / 2} 0 1 1 ${-x} ${-h / 2}A${w / 2} ${h / 2} 0 1 1 ${x} ${-h / 2}Z`; case 'c': return `M14 -96A48 48 0 1 0 46 -24A39 39 0 1 1 14 -96Z`; default: return `M${x} 0V${-h}H${-x}V0Z`; } };
const GR = BL.map((b, i) => { const r = mulberry32(i + 3); return Array.from({length: Math.ceil(b.h / 15) + 1}, (_, k) => { const y = -k * 15 - r() * 8, a = (r() - 0.5) * 10; return `M${-b.w / 2} ${y}C${-b.w * 0.2} ${y + a} ${b.w * 0.2} ${y - a} ${b.w / 2} ${y + a * 0.4}`; }).join(''); });
const bounce = (q: number) => { if (q >= 1) return 0; if (q < 0.62) return 1 - (q / 0.62) ** 2; const r = (q - 0.62) / 0.38; return r < 0.62 ? 0.055 * 4 * (r / 0.62) * (1 - r / 0.62) : 0.014 * 4 * ((r - 0.62) / 0.38) * (1 - (r - 0.62) / 0.38); };

export const M474BlockStack: React.FC = () => {
  const t = (useT() + 0.52) % 1;
  return (
    <AbsoluteFill style={{background: '#cfe3df'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e3f0ea" /><stop offset=".55" stopColor="#c3ddd8" /><stop offset="1" stopColor="#92bcb8" /></linearGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8bd8a" /><stop offset="1" stopColor="#b97f4c" /></linearGradient>
          <linearGradient id="li" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".38" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1c10" stopOpacity=".28" /></linearGradient>
          {BL.map((b, i) => <clipPath key={i} id={'k' + i}><path d={path(b)} clipRule="evenodd" /></clipPath>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* cahaya tingkap berlengkung di dinding */}
        <g transform="skewX(-14)" fill="#fff" opacity={0.32 + 0.05 * wave(t, 1)}>{[0, 1].map((i) => <path key={i} d={`M${420 + i * 300} 640V230Q${420 + i * 300} 130 ${540 + i * 300} 70Q${660 + i * 300} 130 ${660 + i * 300} 230V640Z`} />)}</g>
        <g fill="none" stroke="#5b928c" strokeWidth={4} opacity={0.18}><circle cx={CX} cy={560} r={520} /><circle cx={CX} cy={560} r={590} strokeDasharray="4 26" strokeLinecap="round" /></g>
        <rect y={BY} width={W} height={46} fill="url(#sf)" /><rect y={BY} width={W} height={6} fill="#ffe4bd" /><rect y={BY + 46} width={W} height={H} fill="#7fa9a5" /><path d={`M0 ${BY + 46}H${W}V${BY + 90}H0Z`} fill="#2f5b58" opacity={0.25} />
        {BL.map((b, i) => {
          const t0 = 0.03 + (i / N) * 0.4, t1 = 0.62 + ((N - 1 - i) / N) * 0.27, q = (t - t0) / 0.085, o = (t - t1) / 0.09;
          if (q <= 0 || o >= 1) return null;
          const dy = bounce(q) * 1000, up = o > 0 ? o * o * (1.6 * o - 0.6 + 0.0) * 1100 : 0, side = Math.sign(b.x || (i % 2 ? 1 : -1)), rot = Math.min(1, dy / 400) * 16 * side + (o > 0 ? o * o * 26 * side : 0), y = BY - b.y - dy - Math.max(-6, up);
          return (
            <g key={i}>
              {b.y === 0 && <ellipse cx={CX + b.x + 16} cy={BY + 8} rx={(b.w / 2) * (1 + dy / 1600) + 8} ry={7} fill="#5a2f14" opacity={0.4 * Math.max(0, 1 - (dy + up) / 500)} />}
              <g transform={`translate(${CX + b.x + (o > 0 ? o * o * 90 * side : 0)} ${y}) rotate(${rot} 0 ${-b.h / 2})`}>
                <path d={path(b)} fillRule="evenodd" fill="#4a2a17" opacity={0.28} transform="translate(14 9)" />
                <path d={path(b)} fillRule="evenodd" fill={b.c} /><g clipPath={`url(#k${i})`}><path d={GR[i]} stroke="#6d3d1c" strokeWidth={2} fill="none" opacity={0.17} /><rect x={-b.w / 2} y={-b.h} width={b.w} height={b.h} fill="url(#li)" /></g>
                <path d={path(b)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} transform="translate(1.5 1.5)" /><path d={path(b)} fill="none" stroke="#4a2a17" strokeWidth={2} opacity={0.35} />
              </g>
            </g>
          );
        })}
        {/* mainan kecil di hujung rak */}
        <g transform={`translate(212 ${BY - 40}) rotate(${5 * wave(t, 2)} 0 0)`}><path d="M-70 -30A72 72 0 0 0 70 -30Z" transform="translate(0 0)" fill={C.r} /><rect x={-9} y={-110} width={18} height={80} fill={C.w} /><circle cy={-132} r={28} fill={C.y} /><circle cx={-9} cy={-141} r={8} fill="#fff" opacity={0.6} /></g>
        <g transform={`translate(1690 ${BY})`}>{[[-60, 44, C.b], [0, 60, C.y], [66, 38, C.g]].map(([x, r, c], i) => <g key={i} transform={`translate(${x} ${-(r as number)}) rotate(${12 * wave(t, 1, i * 0.3)})`}><circle r={r as number} fill={c as string} /><path d={`M0 ${-(r as number)}A${r} ${r} 0 0 1 0 ${r}Z`} fill="#fff3dc" opacity={0.85} /><circle r={r as number} fill="url(#li)" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
