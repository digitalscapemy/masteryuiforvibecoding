import React from 'react';
import {H, TAU, useT, W} from '../lib';
import {clamp, ease, fr, G, seq, Sv} from './P0601StartCorral';

/** Pelan stadium larian dilukis garis demi garis kemudian terpadam; kertas biru. */
export const P0773StadiumBlueprint: React.FC = () => {
  const t0 = useT(), t = fr(t0 + 0.55), CX = 700, CY = 470;
  // dash melalui pathLength=1
  const D = (d: string, a: number, w = 3, o = 1, key?: string) => { const e = ease(clamp((t - a * 0.42) / 0.14)), x = ease(clamp((t - 0.8 - a * 0.1) / 0.1)); return e > 0.001 && x < 0.999 ? <path key={key ?? d} d={d} pathLength={1} stroke="#eaf4ff" strokeWidth={w} fill="none" strokeDasharray={`${Math.max(0, e - x)} 2`} strokeDashoffset={-x} opacity={o} strokeLinecap="butt" /> : null; };
  const oval = (q: number) => `M${CX - 210} ${CY - q}H${CX + 210}A${q} ${q} 0 0 1 ${CX + 210} ${CY + q}H${CX - 210}A${q} ${q} 0 0 1 ${CX - 210} ${CY - q}Z`;
  const hd = (t * 1.0) % 1, pen = seq(3, (i) => i);
  return (
    <Sv>
      <defs><G id="b" r a={[0.42, 0.42, 0.85]} s={[[0, '#1f6cc4'], [0.6, '#15529f'], [1, '#0d3b7a']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(49, (i) => <path key={i} d={`M${i * 40} 0V${H}`} stroke="#9fc8f5" strokeWidth={i % 5 ? 1 : 2} opacity={i % 5 ? 0.13 : 0.26} />)}{seq(28, (i) => <path key={i} d={`M0 ${i * 40}H${W}`} stroke="#9fc8f5" strokeWidth={i % 5 ? 1 : 2} opacity={i % 5 ? 0.13 : 0.26} />)}
      <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke="#eaf4ff" strokeWidth={4} opacity={0.8} /><rect x={50} y={50} width={W - 100} height={H - 100} fill="none" stroke="#eaf4ff" strokeWidth={1.5} opacity={0.6} />
      {/* paksi */}{D(`M${CX - 600} ${CY}H${CX + 600}`, 0, 1.8, 0.7)}{D(`M${CX} ${CY - 400}V${CY + 400}`, 0.03, 1.8, 0.7)}{D(`M${CX - 210} ${CY - 390}V${CY + 390}`, 0.05, 1.4, 0.5)}{D(`M${CX + 210} ${CY - 390}V${CY + 390}`, 0.06, 1.4, 0.5)}
      {seq(7, (i) => D(oval(146 + i * 15), 0.12 + i * 0.05, i === 0 || i === 6 ? 5 : 2.4))}
      {D(`M${CX - 190} ${CY - 100}H${CX + 190}V${CY + 100}H${CX - 190}Z`, 0.4, 3)}{D(`M${CX + 46} ${CY}A46 46 0 1 1 ${CX + 45.9} ${CY - 1}`, 0.46, 3)}{D(`M${CX} ${CY - 100}V${CY + 100}`, 0.44, 3)}{D(`M${CX - 190} ${CY - 44}H${CX - 140}V${CY + 44}H${CX - 190}M${CX + 190} ${CY - 44}H${CX + 140}V${CY + 44}H${CX + 190}`, 0.48, 3)}
      {[262, 306, 350].map((q, i) => D(oval(q), 0.5 + i * 0.05, i === 2 ? 6 : 3))}
      {seq(56, (i) => { const L = 420, C = Math.PI * 306, T = 2 * L + 2 * C, s = (i / 56) * T; let x: number, y: number, a: number; if (s < L) { x = CX - 210 + s; y = CY - 306; a = -Math.PI / 2; } else if (s < L + C) { a = -Math.PI / 2 + (s - L) / 306; x = CX + 210 + Math.cos(a) * 306; y = CY + Math.sin(a) * 306; } else if (s < 2 * L + C) { x = CX + 210 - (s - L - C); y = CY + 306; a = Math.PI / 2; } else { a = Math.PI / 2 + (s - 2 * L - C) / 306; x = CX - 210 + Math.cos(a) * 306; y = CY + Math.sin(a) * 306; } const c = Math.cos(a) * 42, n = Math.sin(a) * 42; return D(`M${x - c} ${y - n}L${x + c} ${y + n}`, 0.6 + (i / 56) * 0.24, 2, 0.85, `s${i}`); })}
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <React.Fragment key={i}>{D(`M${CX + a * 470} ${CY + b * 360}m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0`, 0.74 + i * 0.03, 3)}{D(`M${CX + a * 470} ${CY + b * 360}L${CX + a * 240} ${CY + b * 150}`, 0.8 + i * 0.03, 1.6, 0.6)}</React.Fragment>)}
      {/* dimensi */}{D(`M${CX - 560} ${CY + 420}H${CX + 560}M${CX - 560} ${CY + 404}V${CY + 436}M${CX + 560} ${CY + 404}V${CY + 436}M${CX - 560} ${CY + 420}l22 -9v18ZM${CX + 560} ${CY + 420}l-22 -9v18Z`, 0.84, 2.6)}
      {/* keratan rentas tribun di kanan bawah */}
      {D('M1370 920H1800M1420 920V880H1470V840H1520V800H1570V760H1620V720H1670V680H1720V920', 0.55, 4)}{D('M1740 920V600L1400 660L1404 684L1740 634', 0.66, 4)}{D('M1470 920V880M1520 920V840M1570 920V800M1620 920V760M1670 920V720', 0.72, 2, 0.7)}{seq(13, (i) => D(`M${1380 + i * 33} 920l-18 24`, 0.76 + i * 0.008, 2, 0.7, `h${i}`))}
      {/* blok tajuk: ikon & garisan kosong */}
      {D('M1370 120H1800V400H1370ZM1370 210H1800M1370 300H1800M1530 300V400', 0.2, 3)}{D('M1402 165m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0M1402 139V191M1376 165H1428', 0.3, 3)}{[[1460, 155, 300], [1460, 178, 210], [1400, 246, 340], [1400, 270, 250], [1560, 340, 200], [1560, 366, 140]].map(([x, y, w], i) => D(`M${x} ${y}H${x + w}`, 0.34 + i * 0.03, 5, 0.6, `t${i}`))}{D('M1420 376L1450 326L1480 376Z', 0.5, 3)}
      {/* kompas dan titik lukis */}
      {pen.map((i) => { const a = TAU * (t0 * (i + 1) + i / 3), q = 146 + i * 45, x = CX + Math.cos(a) * (210 + q) * 0.96, y = CY + Math.sin(a) * q; return <g key={i} opacity={0.75}><path d={`M${x - 15} ${y}H${x + 15}M${x} ${y - 15}V${y + 15}`} stroke="#ffe08a" strokeWidth={3} /><circle cx={x} cy={y} r={7} fill="none" stroke="#ffe08a" strokeWidth={2.5} /></g>; })}{hd < -1 ? <path d="M0 0" /> : null}
    </Sv>
  );
};
