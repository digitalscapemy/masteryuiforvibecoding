import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Linocut: kereta api hospital merentas jejambat batu, asap bergulung. */
const HATCH = (x0: number, x1: number, y0: number, y1: number, n: number, s: number) => L(n, s, (r) => { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), l = 16 + r() * 50; return `M${x} ${y}q${l * 0.5} ${3 + r() * 4} ${l} ${r() * 5}l${-l * 0.5} 5z`; }).join('');
const H1 = HATCH(0, 1920, 560, 760, 210, 3), H2 = HATCH(0, 1920, 850, 1070, 240, 6);
export const D023HospitalTrain: React.FC = () => {
  const t = useT(), k = '#16221c', c = '#f2ead4', g = '#2f7d5b', y = 560, s = mod(t * 6) * 320, wa = t * 360 * 24;
  const Wh: React.FC<{x: number; r: number}> = ({x, r}) => <g transform={`translate(${x} ${-r})`}><circle r={r} fill={k} /><circle r={r * 0.72} fill="none" stroke={c} strokeWidth={r * 0.14} /><path d={[0, 45, 90, 135].map((q) => { const a = (q * Math.PI) / 180; return `M${-Math.cos(a) * r * 0.7} ${-Math.sin(a) * r * 0.7}L${Math.cos(a) * r * 0.7} ${Math.sin(a) * r * 0.7}`; }).join('')} stroke={c} strokeWidth={r * 0.1} transform={`rotate(${wa})`} /></g>;
  return (
    <Sv bg={c}>
      <g>{N(17).map((i) => <path key={i} d={`M0 ${40 + i * 27}Q${480 + 60 * wave(t, 1, i / 9)} ${30 + i * 27 + 12 * Math.sin(i)} 960 ${42 + i * 27}T1920 ${36 + i * 27}`} stroke={g} strokeWidth={2 + (i / 17) * 7} fill="none" opacity={0.5} />)}</g>
      <circle cx={360} cy={250} r={130} fill={c} /><circle cx={360} cy={250} r={112} fill="#e2703a" />{N(28).map((i) => <path key={i} transform={`translate(360 250) rotate(${i * 12.857 + t * 360 / 28 * 2})`} d="M-5 -140L0 -196L5 -140Z" fill="#e2703a" />)}
      <path d="M0 620L200 430L340 540L560 330L760 560L930 440L1130 600L1360 360L1560 540L1720 420L1920 590V900H0Z" fill={g} /><path d="M560 330L760 560L640 520L600 430L540 480L500 420ZM1360 360L1560 540L1450 510L1400 430L1340 480L1310 420ZM200 430L340 540L240 520L190 470Z" fill={c} /><path d={H1} fill={c} opacity={0.75} />
      <path d="M0 830Q500 740 960 820T1920 790V1080H0Z" fill={k} /><path d={H2} fill={g} />
      <g transform={`translate(${-s} 0)`}>{N(8).map((i) => <g key={i} transform={`translate(${i * 320} 0)`}><path d={`M0 ${y + 40}H320V${y + 100}H0Z`} fill={k} /><path d={`M-34 ${y + 90}H34L42 1080H-42Z`} fill={k} /><path d={`M34 ${y + 90}Q40 ${y + 250} 40 ${y + 250}A120 150 0 0 1 280 ${y + 250}L286 ${y + 90}Z`} fill={k} />{N(7).map((j) => <path key={j} d={`M${-28 + (j % 2) * 10} ${y + 126 + j * 62}h${34}v9h-34z`} fill={c} />)}{N(9).map((j) => { const a = Math.PI + (j / 8) * Math.PI; return <path key={j} d={`M${160 + Math.cos(a) * 126} ${y + 250 + Math.sin(a) * 156}L${160 + Math.cos(a) * 146} ${y + 250 + Math.sin(a) * 178}`} stroke={c} strokeWidth={7} />; })}<path d={`M0 ${y + 56}h150v8h-150zM170 ${y + 56}h140v8h-140z`} fill={c} />{N(8).map((j) => <path key={j} d={`M${j * 40} ${y + 24}h22v16h-22z`} fill={k} />)}</g>)}</g>
      <path d={`M0 ${y}H1920V${y + 9}H0Z`} fill={k} />
      {N(13).map((i) => { const p = mod(i / 13 + t * 3), x = 1500 - p * 1350, r = 26 + p * 86; return <g key={i} opacity={p > 0.86 ? (1 - p) / 0.14 : 1}><circle cx={x} cy={310 - Math.pow(p, 0.7) * 180 + 20 * Math.sin(i * 2)} r={r * Math.min(1, p * 9)} fill={k} /><circle cx={x + 5} cy={302 - Math.pow(p, 0.7) * 180 + 20 * Math.sin(i * 2)} r={(r - 9) * Math.min(1, p * 9)} fill={c} /><path d={`M${x - r * 0.4} ${330 - Math.pow(p, 0.7) * 180 + 20 * Math.sin(i * 2)}q${r * 0.4} ${r * 0.34} ${r * 0.8} 0`} stroke={k} strokeWidth={6} fill="none" /></g>; })}
      <g transform={`translate(0 ${y + 1.6 * wave(t, 12)})`}>
        {[-60, 400, 860].map((x, i) => <g key={i} transform={`translate(${x} 0)`}><path d="M0 -40V-196Q210 -232 430 -196V-40Z" fill={k} /><path d="M14 -52V-184Q210 -216 416 -184V-52Z" fill={c} /><path d="M14 -96H416V-52H14Z" fill={g} />{[0, 1, 2, 3].map((j) => j === (i % 2 ? 2 : 1) ? <path key={j} d={plus(66 + j * 98, -138, 32)} fill={g} /> : <g key={j}><rect x={32 + j * 98} y={-168} width={68} height={56} fill={k} /><path d={`M${40 + j * 98} -120L${64 + j * 98} -160H${76 + j * 98}L${52 + j * 98} -120Z`} fill="#f2b84a" /></g>)}<path d="M30 -76H400M30 -66H400" stroke={c} strokeWidth={3} strokeDasharray="30 12" /><path d="M430 -40h34v-12h-34z" fill={k} /><Wh x={70} r={27} /><Wh x={136} r={27} /><Wh x={296} r={27} /><Wh x={362} r={27} /></g>)}
        <g transform="translate(1322 0)"><path d="M0 -44V-190H120V-150H400Q440 -140 440 -96Q440 -58 410 -44Z" fill={k} /><path d="M14 -176H60V-120H14ZM72 -176H108V-120H72Z" fill="#f2b84a" /><path d="M-14 -190Q60 -214 134 -190V-176H-14Z" fill={k} /><path d="M160 -150V-190H220V-150ZM170 -198H210V-186H170Z" fill={k} /><path d="M160 -178h60v8h-60z" fill={c} /><path d="M340 -150L330 -246H392L382 -150Z" fill={k} /><path d="M322 -258H400V-240H322Z" fill={c} stroke={k} strokeWidth={6} />{[180, 250, 320].map((x) => <path key={x} d={`M${x} -148V-52`} stroke={c} strokeWidth={6} />)}<path d="M130 -110H430" stroke={g} strokeWidth={12} /><circle cx={436} cy={-120} r={17} fill="#f2b84a" stroke={k} strokeWidth={6} /><path d="M410 -44L486 -8H400Z" fill={k} /><path d="M420 -30L460 -12M410 -24L436 -10" stroke={c} strokeWidth={5} /><Wh x={70} r={42} /><Wh x={170} r={42} /><Wh x={270} r={42} /><Wh x={364} r={24} /><path d={`M${70 + 24 * Math.cos((wa * Math.PI) / 180)} ${-42 + 24 * Math.sin((wa * Math.PI) / 180)}h200`} stroke={c} strokeWidth={11} strokeLinecap="round" /></g>
      </g>
    </Sv>
  );
};
