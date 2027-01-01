import React from 'react';
import {useT} from '../lib';
import {arr, C, G, mod, P2, S, sm} from './kit1720';

/** Vektor instruksional: lengan caliper mengapit rim, kabel tertarik, anak panah daya. */
const BL = '#1f4f8f', RD = '#e2483d', CR = '#f7efdd', IK = '#1c2733';
export const P0854RimBrakePads: React.FC = () => {
  const t = useT(), q = mod(t * 2), k = sm(0.08, 0.3, q) * (1 - sm(0.58, 0.82, q)), a = 6 * (1 - k), pull = 26 * k;
  const arm = (s: number) => <g transform={`translate(1060 330) rotate(${-s * a}) scale(${s} 1)`} stroke={IK} strokeWidth={6} strokeLinejoin="round"><path d={C([[-16, -40], [60, -64], [190, -30], [270, 90], [262, 240], [226, 352], [168, 350], [196, 236], [196, 130], [130, 46], [40, 22], [-20, 34]], true)} fill={s > 0 ? BL : '#2f6cb8'} /><path d="M70 -36C170 -20 226 60 232 150" stroke="#9cc2ea" strokeWidth={10} fill="none" strokeLinecap="round" /><rect x={100} y={300} width={92} height={74} rx={12} fill="#8d99a6" /><path d="M58 292H112V384H58Q66 338 58 292Z" fill={RD} /><path d="M70 306V370M84 304V372" strokeWidth={5} /><circle cx={146} cy={337} r={19} fill={CR} /><path d="M138 337h16M146 329v16" strokeWidth={5} /></g>;
  const arr2 = (x: number, d: number) => <path d={`M${x} 667h${d * (70 + 20 * k)}m${-d * 28} -24l${d * 28} 24l${-d * 28} 24`} stroke={RD} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.2 + 0.8 * k} />;
  return <S bg={CR}>
    <defs><G id="r" s={[[0, '#aeb8c2'], [0.5, '#f4f7f9'], [1, '#8d99a6']]} v={[0, 0, 1, 0]} /><pattern id="d" width={34} height={34} patternUnits="userSpaceOnUse"><circle cx={17} cy={17} r={3.4} fill="#e2cfa6" /></pattern></defs>
    <rect width={1920} height={1080} fill={CR} /><rect width={1920} height={1080} fill="url(#d)" /><circle cx={1060} cy={560} r={470} fill="#f9dca0" /><circle cx={1060} cy={560} r={500} fill="none" stroke="#f0c56b" strokeWidth={6} strokeDasharray="30 22" strokeDashoffset={-t * 52 * 6} />
    {/* tayar, rim keratan depan */}
    <path d="M1002 690V1100H1118V690Z" fill="url(#r)" stroke={IK} strokeWidth={6} />{arr(7, (i) => <path key={i} d={`M1002 ${700 + mod(i / 7 + t * 4) * 420}H1118`} stroke="#c3ccd4" strokeWidth={5} />)}
    <path d="M1002 620H1118V712Q1060 742 1002 712Z" fill="url(#r)" stroke={IK} strokeWidth={6} /><path d="M1008 622C980 560 996 470 1060 462C1124 470 1140 560 1112 622Z" fill="#2b3440" stroke={IK} strokeWidth={6} /><g stroke="#566170" strokeWidth={6}>{arr(5, (i) => { const y = 480 + mod(i / 5 + t * 8) * 130; return <path key={i} d={`M${1018 - 6 * Math.sin(((y - 470) / 150) * 3)} ${y}q42 -20 84 0`} fill="none" />; })}</g>
    {arm(-1)}{arm(1)}
    <circle cx={1060} cy={326} r={42} fill={CR} stroke={IK} strokeWidth={7} /><path d="M1038 326L1049 307H1071L1082 326L1071 345H1049Z" fill="#8d99a6" stroke={IK} strokeWidth={5} />
    {/* kabel */}
    <path d={`M1228 -20V${190 - pull * 0.3}`} stroke={IK} strokeWidth={26} /><path d={`M1228 -20V${190 - pull * 0.3}`} stroke="#59677a" strokeWidth={14} /><path d={`M1228 180V${352 - pull}`} stroke="#8d99a6" strokeWidth={7} /><rect x={1206} y={176 - pull * 0.3} width={44} height={38} rx={8} fill={RD} stroke={IK} strokeWidth={5} /><circle cx={1228} cy={352 - pull} r={15} fill={CR} stroke={IK} strokeWidth={5} />
    <path d={`M1300 ${220 - pull}v-90m-24 30l24 -30l24 30`} stroke={RD} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.25 + 0.75 * k} />
    {arr2(790, 1)}{arr2(1330, -1)}
    {/* tuil brek pada hendal */}
    <g transform="translate(400 560)"><circle r={210} fill="#fff" stroke={IK} strokeWidth={7} /><circle r={188} fill="#dcebf4" /><path d="M-150 -40H60C140 -40 150 70 70 80H20" stroke={IK} strokeWidth={48} fill="none" strokeLinecap="round" /><path d="M-150 -40H60C140 -40 150 70 70 80H20" stroke="#59677a" strokeWidth={34} fill="none" strokeLinecap="round" /><g transform={`rotate(${20 * k} 70 -50)`}><path d={C([[50, -84], [96, -76], [150, 0], [140, 92], [104, 138], [94, 128], [112, 84], [110, 20], [70, -30]], true)} fill={RD} stroke={IK} strokeWidth={6} /></g><circle cx={72} cy={-54} r={13} fill={CR} stroke={IK} strokeWidth={5} /></g>
    <path d={C([[600, 470], [690, 400], [780, 470], [860, 430]] as P2[])} stroke={BL} strokeWidth={7} fill="none" strokeDasharray="18 16" strokeDashoffset={-t * 34 * 10} />
  </S>;
};
