import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Set blok kayu ukir ajrakh disusun knolling; satu demi satu terangkat, berputar 90° dan duduk semula. Gaya linocut. */
const RD = '#9c2a1c', IN = '#16264d', CR = '#f3e3c3', WD = '#d59a55', S = 252, GAP = 296;
const sm = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * x * (x * (x * 6 - 15) + 10); };
const four = (f: React.ReactNode) => [0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}>{f}</g>);
const eight = (f: React.ReactNode) => [0, 45, 90, 135, 180, 225, 270, 315].map((a) => <g key={a} transform={`rotate(${a})`}>{f}</g>);
const MOT: React.ReactNode[] = [
  <>{eight(<path d="M0 -18C-20 -38 -18 -66 0 -88C18 -66 20 -38 0 -18Z" fill={CR} />)}{four(<><path d="M54 -100H100V-54C82 -58 58 -82 54 -100Z" fill={CR} /><circle cx={80} cy={-80} r={8} fill={IN} /></>)}<circle r={14} fill={CR} /></>,
  <>{four(<><path d="M0 0L-26 -52L0 -104L26 -52Z" fill={CR} /><path d="M0 -30L-10 -52L0 -76L10 -52Z" fill={IN} /><path d="M46 -46m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0" fill={CR} /><circle cx={46} cy={-46} r={12} fill={IN} /><circle cx={92} cy={-92} r={13} fill={CR} /></>)}</>,
  <>{[104, 76, 48, 22].map((r, i) => <g key={r}><rect x={-r} y={-r} width={r * 2} height={r * 2} fill={i % 2 ? IN : CR} transform={i % 2 ? 'rotate(45) scale(.76)' : ''} /></g>)}{eight(<circle cy={-36} r={6} fill={RD} />)}<circle r={11} fill={CR} /></>,
  <>{four(<><path d="M0 -6C-46 -20 -60 -62 -44 -104C-22 -92 -6 -74 0 -50C6 -74 22 -92 44 -104C60 -62 46 -20 0 -6Z" fill={CR} /><path d="M0 -20C-20 -34 -30 -54 -30 -76M0 -20C20 -34 30 -54 30 -76" stroke={IN} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M76 -76L100 -100L104 -62L62 -104Z" fill={CR} /></>)}</>,
  <>{eight(<><path d="M-15 -100H15L0 -62Z" fill={CR} /><path d="M0 -20V-58" stroke={CR} strokeWidth={9} strokeLinecap="round" /></>)}<circle r={62} fill="none" stroke={CR} strokeWidth={9} /><circle r={24} fill={CR} /><circle r={11} fill={IN} />{four(<circle cx={88} cy={-88} r={15} fill={CR} />)}</>,
  <>{four(<><path d="M8 -8H54V-54H8Z" fill={CR} /><path d="M20 -20H42V-42H20Z" fill={IN} /><path d="M58 -8H104V-54H58ZM8 -58H54V-104H8Z" fill={CR} /><path d="M81 -14L98 -31L81 -48L64 -31ZM31 -64L48 -81L31 -98L14 -81Z" fill={IN} /><path d="M60 -104H104V-60Z" fill={CR} /></>)}</>,
];
const POS = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1]], X0 = 960, Y0 = 394;

export const M190AjrakhBlocks: React.FC = () => {
  const t = useT();
  const Gouge: React.FC<{s: number}> = ({s}) => <g>{Array.from({length: 26}, (_, i) => { const x = ((i * 67 + s * 31) % 232) - 116, y = ((i * 109 + s * 17) % 232) - 116; return <path key={i} d={`M${x} ${y}l${10 + (i % 3) * 6} ${-3 + (i % 4)}`} stroke="#8c5522" strokeWidth={3} strokeLinecap="round" opacity={0.7} />; })}</g>;
  return (
    <AbsoluteFill style={{background: RD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="cl" width="148" height="148" patternUnits="userSpaceOnUse"><rect width="148" height="148" fill={RD} /><g transform="translate(74 74) scale(.62)">{eight(<path d="M0 -22C-18 -40 -16 -64 0 -84C16 -64 18 -40 0 -22Z" fill={IN} stroke={CR} strokeWidth={5} />)}<circle r={13} fill={CR} /></g>{[[0, 0], [148, 0], [0, 148], [148, 148]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path d="M0 -26L26 0L0 26L-26 0Z" fill={CR} /><path d="M0 -13L13 0L0 13L-13 0Z" fill={IN} /></g>)}<path d="M74 0V10M74 138V148M0 74H10M138 74H148" stroke={CR} strokeWidth={5} /></pattern>
          <pattern id="ct" width="58" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M4 8q12 -5 26 0M34 18q9 -4 18 0" stroke="#c25a42" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.55" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#cl)" />
        {/* jalur kain kosong kiri */}
        <path d={`M0 0H640V${H}H0Z`} fill={RD} /><path d={`M0 0H640V${H}H0Z`} fill="url(#ct)" /><path d={`M640 0V${H}M664 0V${H}`} stroke={CR} strokeWidth={8} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M652 ${i * 72 - 10}m-5 0h10v42h-10z`} fill={IN} />)}
        {/* papan */}
        <rect x={770} y={204} width={972} height={676} rx={10} fill={IN} transform="translate(20 24)" /><rect x={770} y={204} width={972} height={676} rx={10} fill={CR} stroke={IN} strokeWidth={9} />{Array.from({length: 38}, (_, i) => <path key={i} d={`M${790 + ((i * 211) % 880)} ${222 + i * 17}q22 -5 48 0`} stroke="#d2b98b" strokeWidth={4} fill="none" strokeLinecap="round" />)}
        {POS.map(([c, r], i) => { const u = (t - i / 6 + 1) % 1, k = sm((u - 0.02) / 0.2), lift = Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.02) / 0.2))); return (
          <g key={i} transform={`translate(${X0 + c * GAP} ${Y0 + r * GAP})`}>
            <g transform={`translate(${10 + lift * 34} ${13 + lift * 42}) rotate(${k * 90}) scale(${1 + lift * 0.07})`}><rect x={-S / 2} y={-S / 2} width={S} height={S} rx={8} fill={IN} opacity={1} /></g>
            <g transform={`translate(${-lift * 8} ${-lift * 16}) rotate(${k * 90}) scale(${1 + lift * 0.13})`}><rect x={-S / 2} y={-S / 2} width={S} height={S} rx={8} fill={WD} stroke={IN} strokeWidth={8} /><Gouge s={0} /><g transform="rotate(90)"><Gouge s={0} /></g><g transform="rotate(180)"><Gouge s={0} /></g><g transform="rotate(270)"><Gouge s={0} /></g><rect x={-112} y={-112} width={224} height={224} fill={i % 2 ? RD : IN} />{MOT[i]}<rect x={-112} y={-112} width={224} height={224} fill="none" stroke={CR} strokeWidth={5} /></g>
          </g>); })}
      </svg>
    </AbsoluteFill>
  );
};
