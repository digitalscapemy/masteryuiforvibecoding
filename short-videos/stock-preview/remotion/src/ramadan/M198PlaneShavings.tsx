import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Ketam kayu meluncur pada papan; tatal panjang bergulung keluar dari mulut ketam, gugur di hujung, ketam diangkat balik. 2 kitaran. */
const BY = 742, INK = '#2c3322', sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
const HT = (() => { const r = mulberry32(4); return Array.from({length: 60}, () => ({x: r() * W, y: BY + 14 + r() * 74, l: 60 + r() * 260, b: (r() - 0.5) * 10})); })();
const curlPath = (L: number) => { // reben: lurus naik kemudian bergulung makin rapat
  let x = 0, y = 0, a = -1.75; const n = 110, ds = L / n; let d = 'M0 0'; for (let i = 0; i < n; i++) { const s = L - i * ds; a += ds * (1.15 / (24 + s * 0.42)); x += Math.cos(a) * ds; y += Math.sin(a) * ds; d += `L${x.toFixed(1)} ${y.toFixed(1)}`; } return d; };
const Rib: React.FC<{d: string; w?: number}> = ({d, w = 26}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 7} /><path d={d} stroke="#f2d7a2" strokeWidth={w} /><path d={d} stroke="#fff2d0" strokeWidth={w * 0.36} transform="translate(-3 -4)" /><path d={d} stroke="#c99a5a" strokeWidth={2} transform="translate(4 5)" /></g>;
const REST = [[180, 700, 330, 20], [430, 1010, 260, 200], [1180, 1016, 300, 60], [1560, 1000, 250, 140], [1770, 1030, 310, 250], [820, 1034, 220, 100]];

export const M198PlaneShavings: React.FC = () => {
  const t = (useT() + 0.255) % 1, u = (t * 2) % 1, fw = sm(u / 0.6), bk = sm((u - 0.66) / 0.34), x = 470 + (fw - bk) * 830, lift = Math.sin(Math.PI * Math.max(0, Math.min(1, (u - 0.62) / 0.38))) * 96, L = 90 + fw * 900;
  const off = Math.max(0, (u - 0.62) / 0.38), attached = u < 0.62;
  const cx = attached ? x + 36 : 1336 + off * 190, cy = attached ? BY - 128 : BY - 128 - Math.sin(Math.PI * Math.min(1, off * 1.3)) * 60 + off * off * 560;
  const wear = `M${attached ? x + 130 : 470 + 130 + 830 * (1 - 0)} ${BY}`;
  return (
    <AbsoluteFill style={{background: '#a9ad77'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ln" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 6H12" stroke={INK} strokeWidth="2.4" /></pattern><pattern id="dt" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="2.6" fill="#8a9060" /></pattern></defs>
        <rect width={W} height={H} fill="#b8bb86" /><rect width={W} height={H} fill="url(#dt)" opacity={0.75} />
        {/* papan alat */}
        <g stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.42}><path d="M1370 90H1840V104H1370Z" fill="#8a9060" />{[1430, 1540, 1650, 1770].map((x, i) => <g key={x}><path d={`M${x} 104V${128}`} />{i % 2 ? <><path d={`M${x - 16} 128H${x + 16}L${x + 11} 260H${x - 11}Z`} fill="#9aa06c" /><path d={`M${x - 15} 260H${x + 15}V390L${x} 414L${x - 15} 390Z`} fill="#d3d6a8" /></> : <><path d={`M${x - 11} 128H${x + 11}V350H${x - 11}Z`} fill="#9aa06c" /><path d={`M${x - 50} 350H${x + 50}V400H${x - 50}Z`} fill="#8a9060" /></>}</g>)}</g>
        {/* bangku */}
        <path d={`M-20 ${BY + 110}H${W + 20}V${BY + 176}H-20Z`} fill="#6f5232" stroke={INK} strokeWidth={8} /><path d={`M-20 ${BY + 150}H${W + 20}V${BY + 176}H-20Z`} fill="url(#ln)" opacity={0.4} /><path d={`M150 ${BY + 176}H290V1100H150ZM1610 ${BY + 176}H1750V1100H1610Z`} fill="#6f5232" stroke={INK} strokeWidth={8} /><path d={`M230 ${BY + 180}H286V1100H230ZM1690 ${BY + 180}H1746V1100H1690Z`} fill="url(#ln)" opacity={0.4} /><path d={`M290 1000H1610V1050H290Z`} fill="#5e4428" stroke={INK} strokeWidth={8} />
        {/* papan birch */}
        <path d={`M120 ${BY}H1800V${BY + 104}H120Z`} fill="#e6bf82" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M124 ${BY + 4}H1796V${BY + 17}H124Z`} fill="#fff0c9" />{HT.filter((h) => h.x > 140 && h.x + h.l < 1780).map((h, i) => <path key={i} d={`M${h.x} ${h.y}q${h.l / 2} ${h.b} ${h.l} 0`} stroke="#a97a41" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />)}<path d={`M620 ${BY + 62}a40 16 0 1 0 80 0a40 16 0 1 0 -80 0M642 ${BY + 62}a18 7 0 1 0 36 0a18 7 0 1 0 -36 0`} stroke="#a97a41" strokeWidth={3.4} fill="none" />
        <path d={`${wear}H1796`} stroke="#c99a5a" strokeWidth={5} opacity={attached ? 0.9 : 0} /><rect x={104} y={BY - 26} width={30} height={138} rx={4} fill="#8a6338" stroke={INK} strokeWidth={7} />
        {REST.map(([rx, ry, l, r], i) => <g key={i} transform={`translate(${rx} ${ry === 700 ? 1016 : ry}) rotate(${r}) scale(0.62)`}><Rib d={curlPath(l * 1.2)} w={24} /></g>)}
        {/* ketam */}
        <g transform={`translate(${x} ${BY - lift}) rotate(${-lift * 0.05})`} strokeLinejoin="round" stroke={INK} strokeWidth={8}>
          <path d="M-250 0V-96C-250 -112 -240 -120 -226 -120H-40L6 -22H34L70 -120H250C276 -120 300 -96 306 -66L312 0Z" fill="#b4642f" /><path d="M-246 -34H308L312 0H-250Z" fill="#7d3f1b" stroke="none" /><path d="M-250 0H312" /><path d="M-236 -108H-60" stroke="#f0a868" strokeWidth={8} strokeLinecap="round" /><path d="M84 -108H246" stroke="#f0a868" strokeWidth={8} strokeLinecap="round" />
          <path d="M20 -8L-92 -246L-58 -262L40 -26Z" fill="#dfe5e0" /><path d="M-40 -124L-86 -224L-122 -208C-104 -170 -80 -130 -62 -120Z" fill="#8a4a22" />
          <path d="M-206 -120C-232 -170 -240 -220 -214 -250C-196 -270 -160 -264 -158 -240C-156 -220 -176 -212 -172 -190C-168 -164 -140 -150 -132 -120Z" fill="#d98a4a" /><path d="M-214 -226C-218 -196 -208 -160 -194 -134" stroke="#ffd9a6" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M176 -120V-150C150 -160 144 -200 170 -216C196 -230 234 -214 232 -182C230 -160 214 -152 208 -148V-120Z" fill="#d98a4a" /><path d="M170 -190C172 -200 180 -204 190 -204" stroke="#ffd9a6" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M-240 -84C-140 -70 -100 -96 -20 -80M100 -84C180 -70 240 -96 296 -76" stroke="#7d3f1b" strokeWidth={4} fill="none" />
        </g>
        {/* tatal dari mulut ketam */}
        <g transform={`translate(${cx} ${cy}) rotate(${attached ? 0 : off * 210}) scale(${attached ? 1 : 1 - 0.3 * off})`} opacity={off > 0.86 ? (1 - off) / 0.14 : Math.min(1, fw * 14)}><Rib d={curlPath(L)} /></g>
        {Array.from({length: 9}, (_, i) => { const p = (u * 3 + i / 9) % 1; return <path key={i} transform={`translate(${x + 40 - p * 90 - i * 8} ${BY - 14 - Math.sin(Math.PI * p) * (30 + i * 5)}) rotate(${p * 300 + i * 40})`} d="M-9 0L0 -7L10 2L1 6Z" fill="#f2d7a2" stroke={INK} strokeWidth={2.4} opacity={attached && fw > 0.02 && fw < 0.97 ? 1 : 0} />; })}
        <g opacity={0}><circle r={TAU} /></g>
      </svg>
    </AbsoluteFill>
  );
};
