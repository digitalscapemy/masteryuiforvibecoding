import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Fasad Hausa Kano: simpulan timbul besar, jalur warna mengalir sepanjang simpulan, mercu zankwaye; gaya screenprint. */
const IN = '#1c2a6b', YE = '#f6b92f', GR = '#1f8a5a', CR = '#fff1d6', TE = '#e06a3a', DK = '#10173f';
const CX = 960, CY = 690;
// simpulan utara: laluan tertutup empat gelung + dua gelung panjang bersilang
const KNOT = ['M-150 -46C-250 -46 -250 -190 -150 -190C-60 -190 -46 -100 -46 0C-46 100 -60 190 -150 190C-250 190 -250 46 -150 46C-100 46 -40 46 0 46C40 46 100 46 150 46C250 46 250 190 150 190C60 190 46 100 46 0C46 -100 60 -190 150 -190C250 -190 250 -46 150 -46C100 -46 40 -46 0 -46C-40 -46 -100 -46 -150 -46Z', 'M0 -232L232 0L0 232L-232 0Z'];
const SMALL = ['M-54 -18C-92 -18 -92 -70 -54 -70C-20 -70 -18 -36 -18 0C-18 36 -20 70 -54 70C-92 70 -92 18 -54 18H54C92 18 92 70 54 70C20 70 18 36 18 0C18 -36 20 -70 54 -70C92 -70 92 -18 54 -18Z'];
const plait = (n: number, w: number, h: number, s: number) => { let d = `M0 0`; for (let i = 0; i < n; i++) d += `C${i * w + w * 0.4} ${(i % 2 ? -1 : 1) * s * h} ${i * w + w * 0.6} ${(i % 2 ? -1 : 1) * s * h} ${(i + 1) * w} 0`; return d; };
const Strand: React.FC<{d: string; w: number; t: number; per: number; n: number; c: [string, string, string]; dir?: number}> = ({d, w, t, per, n, c, dir = 1}) => (
  <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={d} stroke={DK} strokeWidth={w + 13} opacity={0.5} transform="translate(9 12)" /><path d={d} stroke={DK} strokeWidth={w + 9} /><path d={d} stroke={CR} strokeWidth={w} transform="translate(-1.5 -2)" /><path d={d} stroke={c[0]} strokeWidth={w - 5} />
    <path d={d} stroke={c[1]} strokeWidth={w - 5} strokeLinecap="butt" pathLength={per * n} strokeDasharray={`${per * 0.36} ${per * 0.64}`} strokeDashoffset={-dir * t * per * 3} /><path d={d} stroke={c[2]} strokeWidth={w - 5} strokeLinecap="butt" pathLength={per * n} strokeDasharray={`${per * 0.16} ${per * 0.84}`} strokeDashoffset={-dir * t * per * 3 - per * 0.52} />
    <path d={d} stroke={CR} strokeWidth={3} opacity={0.7} pathLength={per * n} strokeDasharray={`${per * 0.06} ${per * 0.04}`} strokeDashoffset={-dir * t * per * 3} />
  </g>
);

export const M135HausaRelief: React.FC = () => {
  const t = useT();
  const pin = (x: number, y: number, s: number, i: number) => <g key={`${x}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-38 6C-36 -40 -22 -74 -7 -118Q0 -138 7 -118C22 -74 36 -40 38 6Z" fill={DK} transform="translate(8 8)" opacity={0.4} /><path d="M-38 6C-36 -40 -22 -74 -7 -118Q0 -138 7 -118C22 -74 36 -40 38 6Z" fill={TE} stroke={DK} strokeWidth={6} /><path d="M-28 0C-26 -40 -14 -70 -5 -106C-9 -60 -12 -30 -12 0Z" fill={CR} opacity={0.55} /><path d="M-32 -26Q0 -16 32 -26" stroke={[YE, GR, CR][i % 3]} strokeWidth={9} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: YE}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="gr" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2.4" cy="2.4" r="1.5" fill={DK} /></pattern>
          <linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id="mk"><rect width={W} height={H} fill="url(#fa)" /></mask>
          <pattern id="pl" width="160" height="120" patternUnits="userSpaceOnUse"><path d="M10 30q30 -10 60 2M90 90q24 8 52 -2M30 100l20 3M120 24l18 2" stroke={DK} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#ffd05a" />
        {/* matahari screenprint + burung */}
        <circle cx={380} cy={196} r={104} fill={TE} />{[0, 1, 2].map((i) => <path key={i} d={`M${270 + wave(t, 1, i / 3) * 26} ${190 + i * 32}h${230 - i * 20}`} stroke="#ffd05a" strokeWidth={9 + i * 3} />)}
        {[0, 1, 2, 3].map((i) => { const f = wave(t, 6, i * 0.23) * 16; return <path key={i} d={`M-32 ${-f}Q-14 -16 0 0Q14 -16 32 ${-f}Q14 -4 0 11Q-14 -4 -32 ${-f}Z`} fill={IN} transform={`translate(${1330 + i * 92 + wave(t, 1, i * 0.06) * 44} ${150 + (i % 2) * 48 + wave(t, 1, 0.25 + i * 0.1) * 14})`} />; })}
        <path d="M-20 520C200 430 420 470 640 430S1300 470 1500 420S1840 450 1940 430V700H-20Z" fill={GR} />
        <path d="M0 660Q500 640 960 664T1920 650V1080H0Z" fill="#e89a2c" />
        {/* fasad */}
        <path d={`M150 1090V470H560V400H1360V470H1770V1090Z`} fill={DK} transform="translate(14 12)" opacity={0.4} /><path d={`M150 1090V470H560V400H1360V470H1770V1090Z`} fill={TE} stroke={DK} strokeWidth={9} strokeLinejoin="round" /><path d={`M150 1090V470H560V400H1360V470H1770V1090Z`} fill="url(#pl)" />
        <path d={`M1500 474H1770V1090H1500Z`} fill="url(#gr)" opacity={0.35} />
        {[190, 322, 454].map((x, i) => pin(x, 468, 0.95, i))}{[1466, 1598, 1730].map((x, i) => pin(x, 468, 0.95, i + 1))}{[600, 780, 960, 1140, 1320].map((x, i) => pin(x, 398, i === 2 ? 1.45 : 1.15, i))}
        {/* panel tengah */}
        <rect x={640} y={440} width={640} height={500} fill={IN} stroke={DK} strokeWidth={9} /><rect x={654} y={454} width={612} height={472} fill="none" stroke={YE} strokeWidth={6} />
        <g transform={`translate(${CX} ${CY}) scale(0.96)`}><Strand d={KNOT[1]} w={36} t={t} per={100} n={8} c={[GR, YE, CR]} dir={-1} /><Strand d={KNOT[0]} w={42} t={t} per={100} n={14} c={[TE, CR, YE]} /><path d="M0 -30L30 0L0 30L-30 0Z" fill={YE} stroke={DK} strokeWidth={7} transform={`rotate(${t * 90})`} /></g>
        {/* panel sisi */}
        {[[200, 540, 0], [1330, 540, 1]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y})`}><rect width={390} height={262} fill={k ? GR : YE} stroke={DK} strokeWidth={8} /><rect x={12} y={12} width={366} height={238} fill="none" stroke={CR} strokeWidth={5} />
          <g transform="translate(106 131) scale(0.84)"><Strand d={SMALL[0]} w={21} t={t} per={100} n={6} c={[IN, k ? YE : TE, CR]} dir={k ? 1 : -1} /></g><g transform="translate(284 131) scale(0.84)"><Strand d={SMALL[0]} w={21} t={t} per={100} n={6} c={[TE, k ? CR : GR, k ? YE : CR]} dir={k ? -1 : 1} /></g></g>)}
        {/* jalur anyaman bawah */}
        {[[164, 6], [1290, 6]].map(([x, n], k) => <g key={k}><rect x={x} y={842} width={466} height={86} fill={IN} stroke={DK} strokeWidth={8} /><g transform={`translate(${x + 14} 885)`}><Strand d={plait(n, 73, 44, 1)} w={16} t={t} per={100} n={5} c={[YE, TE, CR]} /><Strand d={plait(n, 73, 44, -1)} w={16} t={t} per={100} n={5} c={[GR, CR, YE]} /></g></g>)}
        {/* tapak */}
        <path d="M100 960H1820V1080H100Z" fill={DK} /><path d={'M100 960' + 'l36 44l36 -44'.repeat(24)} fill={YE} /><path d={'M100 1044' + 'l36 -34l36 34'.repeat(24) + 'V1080H100Z'} fill={GR} />
        <rect y={1040} width={W} height={40} fill={IN} />
      </svg>
    </AbsoluteFill>
  );
};
