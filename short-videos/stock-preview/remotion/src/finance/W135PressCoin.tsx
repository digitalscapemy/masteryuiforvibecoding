import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint: penekan hidraulik memampatkan syiling; garis dimensi dan tolok bergerak mengikut omboh. */
const L = '#e8f4ff', X = 760;
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Ln: React.FC<{d: string; w?: number; o?: number; da?: string; off?: number; f?: string}> = ({d, w = 4, o = 1, da, off = 0, f = 'none'}) => <path d={d} stroke={L} strokeWidth={w} opacity={o} strokeDasharray={da} strokeDashoffset={off} fill={f} strokeLinejoin="round" strokeLinecap={da ? 'butt' : 'round'} />;

export const W135PressCoin: React.FC = () => {
  const t = useT(), dn = ss(0.08, 0.4, t) * (1 - ss(0.72, 0.98, t)), sq = ss(0.3, 0.44, t) * (1 - ss(0.72, 0.94, t)), tr = t > 0.4 && t < 0.72 ? wave(t, 30) * 1.6 : 0;
  const BED = 828, ch = 178 - 112 * sq, cw = 120 + 92 * sq, top = BED - ch, py = Math.min(top - 4, 420 + 226 * dn + 116 * sq) + tr; // muka plat
  const coin = `M${X - cw} ${top + 12}Q${X - cw} ${top} ${X - cw + 14} ${top}H${X + cw - 14}Q${X + cw} ${top} ${X + cw} ${top + 12}C${X + cw + 40 * sq} ${top + ch * 0.35} ${X + cw + 40 * sq} ${top + ch * 0.65} ${X + cw} ${BED - 12}Q${X + cw} ${BED} ${X + cw - 14} ${BED}H${X - cw + 14}Q${X - cw} ${BED} ${X - cw} ${BED - 12}C${X - cw - 40 * sq} ${top + ch * 0.65} ${X - cw - 40 * sq} ${top + ch * 0.35} ${X - cw} ${top + 12}Z`;
  const dimX = X + 360, ar = (x: number, y: number, a: number) => <path d="M0 0L-9 24H9Z" fill={L} transform={`translate(${x} ${y}) rotate(${a})`} />;
  const hatch = (x: number, y: number, w: number, h: number, id: string) => <g key={id}><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath><g clipPath={`url(#${id})`}>{Array.from({length: Math.ceil((w + h) / 20)}, (_, i) => <path key={i} d={`M${x + i * 20} ${y}l${-h} ${h}`} stroke={L} strokeWidth={2} opacity={0.38} />)}</g></g>;
  return (
    <AbsoluteFill style={{background: '#0f4c97'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".4" cy=".45" r=".85"><stop offset="0" stopColor="#1d69c2" /><stop offset=".6" stopColor="#12509c" /><stop offset="1" stopColor="#0a3269" /></radialGradient><pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#cfe6ff" strokeWidth="1" opacity=".16" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#cfe6ff" strokeWidth="2" opacity=".24" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <Ln d={`M40 40H${W - 40}V${H - 40}H40Z`} w={5} /><Ln d={`M56 56H${W - 56}V${H - 56}H56Z`} w={2} o={0.6} />
        {/* rangka */}
        <Ln d={`M${X - 330} 910V150H${X + 330}V910`} w={6} /><Ln d={`M${X - 270} 880V250H${X + 270}V880`} w={4} />{hatch(X - 330, 150, 60, 760, 'h1')}{hatch(X + 270, 150, 60, 760, 'h2')}{hatch(X - 270, 150, 540, 100, 'h3')}
        <Ln d={`M${X - 400} 910H${X + 400}V956H${X - 400}Z`} w={6} />{hatch(X - 400, 910, 800, 46, 'h4')}<Ln d={`M${X - 270} ${BED + 6}H${X + 270}V910H${X - 270}Z`} w={5} /><Ln d={`M${X - 200} ${BED + 6}V910M${X + 200} ${BED + 6}V910`} w={2} o={0.6} />
        {[-300, 300].map((d) => [200, 860].map((y) => <g key={`${d}${y}`}><circle cx={X + d} cy={y} r={15} fill="#12509c" stroke={L} strokeWidth={4} /><Ln d={`M${X + d - 9} ${y}h18M${X + d} ${y - 9}v18`} w={3} /></g>))}
        {/* silinder + omboh */}
        <Ln d={`M${X - 88} 250V${382}H${X + 88}V250`} w={5} f="#12509c" /><rect x={X - 82} y={252} width={164} height={Math.max(4, (py - 430) * 0.32 + 26)} fill="#9fd0ff" opacity={0.3} /><Ln d={`M${X - 82} ${278 + (py - 430) * 0.32}H${X + 82}`} w={9} />
        <Ln d={`M${X - 42} ${282 + (py - 430) * 0.32}V${py - 58}M${X + 42} ${282 + (py - 430) * 0.32}V${py - 58}`} w={5} /><Ln d={`M${X - 16} ${300 + (py - 430) * 0.32}V${py - 58}`} w={2} o={0.5} />
        <Ln d={`M${X - 226} ${py - 58}H${X + 226}V${py}H${X - 226}Z`} w={6} f="#175cae" /><g transform={`translate(0 ${py - 58})`}>{hatch(X - 226, 0, 452, 58, 'h5')}</g>
        <Ln d={`M${X} 100V1000`} w={2} o={0.7} da="34 9 7 9" />
        {/* syiling (keratan) */}
        <path d={coin} fill="#cfe6ff" opacity={0.26} /><Ln d={coin} w={6} />{Array.from({length: 13}, (_, i) => { const x = X - cw + 18 + (i * (2 * cw - 36)) / 12; return <Ln key={i} d={`M${x} ${top + 12}C${x + (x - X) * 0.2 * sq} ${top + ch * 0.4} ${x + (x - X) * 0.2 * sq} ${top + ch * 0.6} ${x} ${BED - 12}`} w={2.4} o={0.65} />; })}
        <ellipse cx={X} cy={top + ch / 2} rx={52 + 30 * sq} ry={Math.max(12, 52 - 38 * sq)} fill="none" stroke={L} strokeWidth={4} /><Ln d={Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU, k = i % 2 ? 0.42 : 0.86; return `${i ? 'L' : 'M'}${X + Math.sin(a) * k * (52 + 30 * sq)} ${top + ch / 2 - Math.cos(a) * k * Math.max(12, 52 - 38 * sq)}`; }).join('') + 'Z'} w={3} />
        {/* retak tekanan */}
        {sq > 0.4 && [-1, 1].map((d) => [0, 1, 2].map((i) => <Ln key={`${d}${i}`} d={`M${X + d * (cw + 48 + i * 6)} ${top + ch * (0.2 + i * 0.3)}l${d * 40 * sq} ${(i - 1) * 14}`} w={6} o={(sq - 0.4) * 1.6} />))}
        {/* dimensi tinggi */}
        <Ln d={`M${X + cw + 60} ${top}H${dimX + 40}M${X + 290} ${BED + 6}H${dimX + 40}`} w={2} o={0.8} /><Ln d={`M${dimX} ${top + 6}V${BED}`} w={3} />{ar(dimX, top + 2, 0)}{ar(dimX, BED + 4, 180)}<rect x={dimX + 26} y={(top + BED) / 2 - 12} width={40 + ch * 0.4} height={10} fill={L} /><rect x={dimX + 26} y={(top + BED) / 2 + 6} width={34} height={8} fill={L} opacity={0.6} />
        {/* dimensi lebar */}
        <Ln d={`M${X - cw} ${BED + 20}V1006M${X + cw} ${BED + 20}V1006`} w={2} o={0.7} da="10 8" /><Ln d={`M${X - cw + 6} 994H${X + cw - 6}`} w={3} />{ar(X - cw + 2, 994, -90)}{ar(X + cw - 2, 994, 90)}
        {/* hos + tolok tekanan */}
        <Ln d={`M${X - 88} 300H${X - 200}C${X - 260} 300 ${X - 240} 210 ${X - 330} 210H${X - 440}`} w={14} o={0.35} /><Ln d={`M${X - 88} 300H${X - 200}C${X - 260} 300 ${X - 240} 210 ${X - 330} 210H${X - 440}`} w={5} da="22 16" off={-t * 38 * 14} />
        <g transform={`translate(${X - 520} 250)`}><circle r={104} fill="#12509c" stroke={L} strokeWidth={6} /><circle r={88} fill="none" stroke={L} strokeWidth={2} opacity={0.6} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M0 -84V${i % 3 ? -72 : -62}`} stroke={L} strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${-135 + i * 22.5})`} />)}<path d="M0 14V-66" stroke="#ffd36b" strokeWidth={8} strokeLinecap="round" transform={`rotate(${-130 + 236 * (dn * 0.25 + sq * 0.75) + tr * 3})`} /><circle r={12} fill={L} /></g>
        {/* paparan sisi: bulatan syiling asal dan sesudah */}
        <g transform="translate(200 700)" opacity={0.95}><circle r={86} fill="none" stroke={L} strokeWidth={5} /><circle r={66} fill="none" stroke={L} strokeWidth={2.5} /><circle r={86 + 60 * sq} fill="none" stroke={L} strokeWidth={3} strokeDasharray="12 9" transform={`rotate(${t * 60})`} /><Ln d="M-170 0H170M0 -170V170" w={2} o={0.6} da="26 8 6 8" /></g>
        {/* blok tajuk kosong */}
        <Ln d="M1480 880H1864V1024H1480ZM1480 928H1864M1480 976H1864M1690 880V1024" w={3} />{[0, 1, 2].map((i) => <g key={i}><rect x={1498} y={898 + i * 48} width={120 - i * 24} height={12} fill={L} opacity={0.75} /><rect x={1710} y={898 + i * 48} width={90 + i * 18} height={12} fill={L} opacity={0.5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
