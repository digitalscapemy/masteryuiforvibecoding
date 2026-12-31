import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Laman web palsu cuma set pentas kadbod: muka cantik di hadapan, kayu penyangga di belakang. */
const Spot: React.FC<{x: number; a: number; o: number}> = ({x, a, o}) => (
  <g transform={`translate(${x} 60) rotate(${a})`}><path d="M-26 40L-250 1100H250L26 40Z" fill="url(#bm)" opacity={o} /><path d="M-40 -34H40L52 44H-52Z" fill="#2a2320" stroke="#0f0c0b" strokeWidth={4} /><rect x={-54} y={40} width={108} height={14} rx={6} fill="#ffeab8" /><path d="M0 -34V-90" stroke="#0f0c0b" strokeWidth={12} /></g>
);
const SCREWS = [[40, 40], [700, 40], [40, 470], [700, 470]];

export const Y111StageFrontSite: React.FC = () => {
  const t = useT();
  const sw = wave(t, 1) * 0.02 + wave(t, 3) * 0.004;
  const top = sw * 900;
  // bidang panel: x' = 360 + .78u + geser, y' = 300 + .24u + v
  const pt = (u: number, v: number): [number, number] => [330 + 0.86 * u + top * (1 - v / 620), 250 + 0.2 * u + v];
  return (
    <AbsoluteFill style={{background: '#2b1f1a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#35507a" /><stop offset=".5" stopColor="#24375a" /><stop offset="1" stopColor="#141d33" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7b5136" /><stop offset="1" stopColor="#432818" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".6" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></linearGradient>
          <pattern id="cor" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#b98754" /><rect width="7" height="16" fill="#a5743f" /></pattern>
          <radialGradient id="sh"><stop offset="0" stopColor="#170c06" stopOpacity=".7" /><stop offset="1" stopColor="#170c06" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bk)" />
        {Array.from({length: 17}, (_, i) => { const x = i * 124 + wave(t, 1, i * 0.13) * 12; return <path key={i} d={`M${x} 0C${x + 30} 300 ${x - 22 + wave(t, 1, i * 0.2) * 14} 560 ${x + 6} 860H${x + 62}C${x + 40} 560 ${x + 86} 300 ${x + 56} 0Z`} fill={i % 2 ? '#101a30' : '#4568a0'} opacity={0.35} />; })}
        <path d="M0 830H1920V1080H0Z" fill="url(#fl)" />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 190 - 80} 830L${i * 300 - 760} 1080`} stroke="#2f1a0e" strokeWidth={4} opacity={0.6} />)}
        <ellipse cx={930} cy={960} rx={760} ry={90} fill="url(#sh)" />
        {/* penyangga belakang */}
        {[[540, 60, 1360, 850], [700, 60, 1560, 905]].map(([u, v, bx, by], i) => { const a = pt(u, v), b = pt(u, 560); return <g key={i} stroke="#d9a866" strokeWidth={34} strokeLinecap="square"><path d={`M${b[0]} ${b[1] + 40}L${bx} ${by}`} stroke="#8a5d30" /><path d={`M${a[0]} ${a[1]}L${bx} ${by}`} /><path d={`M${a[0] + 6} ${a[1] - 8}L${bx + 6} ${by - 10}`} stroke="#f3cd90" strokeWidth={5} /><path d={`M${(a[0] + bx) / 2} ${(a[1] + by) / 2}L${b[0]} ${(b[1] + by) / 2 - 40}`} stroke="#b8854a" strokeWidth={24} /></g>; })}
        {[[1330, 852], [1540, 908]].map(([x, y], i) => <g key={i}><ellipse cx={x + 30} cy={y + 40} rx={110} ry={20} fill="url(#sh)" /><path d={`M${x - 50} ${y + 30}C${x - 70} ${y - 26} ${x + 110} ${y - 30} ${x + 100} ${y + 30}C${x + 90} ${y + 52} ${x - 40} ${y + 52} ${x - 50} ${y + 30}Z`} fill="#a88a63" /><path d={`M${x - 10} ${y - 14}Q${x + 26} ${y + 6} ${x + 60} ${y - 16}`} stroke="#6d5435" strokeWidth={6} fill="none" /></g>)}
        {/* tebal kadbod */}
        <polygon points={[pt(740, 0), [pt(740, 0)[0] + 34, pt(740, 0)[1] - 12], [pt(740, 620)[0] + 34, pt(740, 620)[1] - 12], pt(740, 620)].map((p) => p.join(',')).join(' ')} fill="url(#cor)" />
        <polygon points={[pt(0, 0), [pt(0, 0)[0] + 34, pt(0, 0)[1] - 12], [pt(740, 0)[0] + 34, pt(740, 0)[1] - 12], pt(740, 0)].map((p) => p.join(',')).join(' ')} fill="#d6a56c" />
        <g transform={`matrix(0.86 0.2 ${-top / 620} 1 ${330 + top} 250)`}>
          <rect width={740} height={620} fill="#c99a63" /><rect x={12} y={12} width={716} height={596} fill="#fdf7ea" />
          <rect x={12} y={12} width={716} height={70} fill="#e8623f" />{[52, 86, 120].map((x, i) => <circle key={x} cx={x} cy={47} r={12} fill={['#fff', '#ffd166', '#7bd389'][i]} />)}<rect x={156} y={30} width={520} height={34} rx={17} fill="#fff" /><path d="M174 44V40a7 7 0 0 1 14 0v4M170 44h22v14h-22Z" fill="#3a9d5d" stroke="#3a9d5d" strokeWidth={3} />{[0, 1, 2].map((i) => <rect key={i} x={206 + i * 90} y={43} width={74} height={9} rx={4} fill="#c9c2b4" />)}
          <rect x={44} y={112} width={300} height={220} fill="#79b8d8" /><path d="M44 332L140 210L210 290L262 240L344 332Z" fill="#3c7f9f" /><circle cx={286} cy={164} r={26} fill="#ffd166" />
          <rect x={376} y={116} width={300} height={30} fill="#4a3a2c" />{[0, 1, 2, 3].map((i) => <rect key={i} x={376} y={168 + i * 30} width={300 - (i % 3) * 50} height={13} fill="#cbbfa9" />)}<rect x={376} y={286} width={190} height={48} rx={10} fill="#e8623f" /><rect x={410} y={304} width={122} height={12} rx={6} fill="#fff" />
          {[0, 1, 2].map((i) => <g key={i}><rect x={44 + i * 218} y={368} width={196} height={196} fill={['#f6d9a8', '#cfe6d2', '#f5c4b8'][i]} /><path d={['M90 510L142 400L194 510Z', 'M316 455a46 46 0 1 0 92 0a46 46 0 1 0 -92 0', 'M532 410h92v92h-92Z'][i]} fill={['#d98b2b', '#4c9a68', '#cf5a45'][i]} /><rect x={64 + i * 218} y={532} width={120} height={11} fill="#6b5a48" opacity={0.6} /></g>)}
          <path d="M560 12L590 90L566 150L604 210" stroke="#8a6238" strokeWidth={5} fill="none" /><rect x={536} y={84} width={96} height={30} fill="#e6d6a6" opacity={0.9} transform="rotate(-18 584 99)" />
          {SCREWS.map(([x, y], i) => <circle key={i} cx={x - 10} cy={y - 12} r={7} fill="#8d8373" />)}
        </g>
        <Spot x={420} a={-16 + wave(t, 1) * 9} o={0.75} /><Spot x={960} a={4 + wave(t, 1, 0.3) * 9} o={0.65} /><Spot x={1500} a={20 + wave(t, 1, 0.6) * 9} o={0.45} />
        <rect width={W} height={26} fill="#120d0b" />
      </svg>
    </AbsoluteFill>
  );
};
