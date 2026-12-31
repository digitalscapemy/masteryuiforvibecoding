import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster stesen minyak 50-an: pam merah, dail berpusing, muncung menitiskan titis emas terakhir. */
const RD = '#d8352a', RL = '#f0624b', RK = '#97201d', TQ = '#2fb3ac', TD = '#17736f', CR = '#fdf0d3', IN = '#2a2230', r = mulberry32(41);
const GR = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2, k: r()}));

export const W153FuelPumpRetro: React.FC = () => {
  const t = useT(), P = 660, d1 = (t * 4) % 1, drop = (o: number) => { const u = (d1 + o) % 1, f = Math.max(0, (u - 0.45) / 0.55); return {g: Math.min(1, u / 0.45), y: f * f * 420, on: u < 0.985}; }, A = drop(0), rip = (d1 + 0.02) % 1;
  return (
    <AbsoluteFill style={{background: TQ}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#6fcdc2" /><g transform={`rotate(${t * 15} 1180 640)`}>{Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, b = ((i + 0.5) / 24) * TAU; return <path key={i} d={`M1180 640L${1180 + Math.cos(a) * 1700} ${640 + Math.sin(a) * 1700}L${1180 + Math.cos(b) * 1700} ${640 + Math.sin(b) * 1700}Z`} fill={TQ} opacity={0.55} />; })}</g>
        <circle cx={1180} cy={640} r={280} fill={CR} /><circle cx={1180} cy={640} r={226} fill="#f8b64c" />
        <path d="M0 700L220 560H330L420 640L620 610L820 700H1920V1080H0Z" fill={TD} opacity={0.6} /><path d="M1200 720L1420 600H1560L1700 660L1920 620V1080H1200Z" fill={TD} opacity={0.6} /><path d="M0 760H1920V1080H0Z" fill="#e8a55c" /><path d="M980 760H1100L1920 1010V1080H700Z" fill="#574a58" /><path d="M1040 760L1300 1080" stroke={CR} strokeWidth={10} strokeDasharray="42 34" strokeDashoffset={-t * 76 * 5} /><path d="M0 800C300 780 600 810 900 790" stroke="#c97f3a" strokeWidth={9} fill="none" />
        {/* kaktus + tiang papan kosong */}
        {[[1660, 800, 0.8], [260, 850, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-22 0V-190A22 22 0 0 1 22 -190V-90H44V-130A16 16 0 0 1 76 -130V-80A32 32 0 0 1 44 -54H22V0ZM-22 -50H-46A30 30 0 0 1 -78 -80V-120A16 16 0 0 1 -46 -120V-86H-22Z" fill={TD} />)}
        <g transform="translate(1520 0)"><rect x={-9} y={330} width={18} height={470} fill={IN} /><path d="M-130 250L0 170L130 250L104 370H-104Z" fill={RD} stroke={CR} strokeWidth={12} /><circle cy={286} r={50} fill={CR} /><path d="M0 250C16 274 24 286 24 298A24 24 0 0 1 -24 298C-24 286 -16 274 0 250Z" fill={RD} /></g>
        {/* pam */}
        <path d={`M${P - 260} 1000H${P + 330}L${P + 460} 1050H${P - 300}Z`} fill="#8d5524" opacity={0.6} /><rect x={P - 250} y={950} width={500} height={60} rx={12} fill={CR} /><rect x={P - 250} y={984} width={500} height={26} fill="#cdb98e" />
        <circle cx={P} cy={112} r={92} fill={CR} stroke={IN} strokeWidth={10} /><path d={`M${P} 44C${P + 32} 88 ${P + 48} 112 ${P + 48} 134A48 48 0 0 1 ${P - 48} 134C${P - 48} 112 ${P - 32} 88 ${P} 44Z`} fill={RD} /><path d={`M${P - 26} 130A28 28 0 0 0 ${P - 6} 158`} stroke={CR} strokeWidth={9} fill="none" strokeLinecap="round" /><rect x={P - 60} y={196} width={120} height={34} fill={IN} />
        <path d={`M${P - 200} 300C${P - 200} 240 ${P - 150} 222 ${P - 100} 222H${P + 100}C${P + 150} 222 ${P + 200} 240 ${P + 200} 300V950H${P - 200}Z`} fill={RD} /><path d={`M${P + 110} 222C${P + 150} 224 ${P + 200} 240 ${P + 200} 300V950H${P + 130}Z`} fill={RK} /><path d={`M${P - 170} 310C${P - 168} 270 ${P - 140} 252 ${P - 100} 250`} stroke={RL} strokeWidth={18} fill="none" strokeLinecap="round" /><rect x={P - 176} y={340} width={18} height={560} rx={9} fill={RL} />
        <circle cx={P - 6} cy={390} r={122} fill={IN} /><circle cx={P - 6} cy={390} r={106} fill={CR} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M0 -96V${i % 6 ? -84 : -72}`} stroke={i > 17 ? RD : IN} strokeWidth={i % 6 ? 5 : 10} transform={`translate(${P - 6} 390) rotate(${i * 15})`} />)}<path d="M-9 18L0 -78L9 18Z" fill={RD} transform={`translate(${P - 6} 390) rotate(${t * 720})`} /><path d="M-8 14L0 -50L8 14Z" fill={IN} transform={`translate(${P - 6} 390) rotate(${t * 360})`} /><circle cx={P - 6} cy={390} r={13} fill={IN} />
        <rect x={P - 146} y={548} width={280} height={92} rx={12} fill={IN} /><clipPath id="wn"><rect x={P - 136} y={558} width={260} height={72} rx={7} /></clipPath><g clipPath="url(#wn)">{[0, 1, 2, 3].map((i) => { const o = (t * [1, 2, 4, 8][i] * 80) % 80; return <g key={i}><rect x={P - 136 + i * 66} y={558} width={62} height={72} fill={i > 2 ? RD : CR} />{[-1, 0, 1].map((j) => <g key={j} fill={i > 2 ? CR : IN}><rect x={P - 120 + i * 66} y={574 + j * 80 + o} width={30} height={40} rx={15} fill="none" stroke={i > 2 ? CR : IN} strokeWidth={0} /><path d={`M${P - 105 + i * 66} ${574 + j * 80 + o}l16 20l-16 20l-16 -20Z`} /></g>)}</g>; })}</g>
        <rect x={P - 146} y={672} width={280} height={216} rx={16} fill={RK} /><path d={`M${P - 60} 700H${P + 48}L${P + 30} 860H${P - 42}Z`} fill={RD} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${P - 128} ${714 + i * 44}H${P - 78}M${P + 66} ${714 + i * 44}H${P + 116}`} stroke={RL} strokeWidth={10} strokeLinecap="round" />)}
        {/* hos + muncung */}
        <path d={`M${P + 200} 470C${P + 400} 460 ${P + 330} 930 ${P + 480} 900S${P + 480} 520 ${P + 560} 452`} stroke={IN} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M${P + 200} 462C${P + 392} 452 ${P + 322} 922 ${P + 472} 892S${P + 472} 512 ${P + 552} 444`} stroke="#6b5f70" strokeWidth={8} fill="none" strokeLinecap="round" />
        <g transform={`translate(${P + 572} 430) rotate(${8 + wave(t, 2) * 1.6})`}><path d="M-40 30L-20 -40H90C120 -40 130 -20 130 0L196 44L258 128L228 146L168 76L110 44H10L-6 70Z" fill={RD} stroke={IN} strokeWidth={9} strokeLinejoin="round" /><path d="M10 44C10 110 100 112 110 44" stroke={IN} strokeWidth={13} fill="none" /><path d="M40 44L58 84" stroke={IN} strokeWidth={12} strokeLinecap="round" /><path d="M-10 -22H86" stroke={RL} strokeWidth={13} strokeLinecap="round" /><path d="M176 62L236 142" stroke={CR} strokeWidth={17} /></g>
        {(() => { const x = P + 800, y0 = 588; return <g><path transform={`translate(${x} ${y0 + A.y}) scale(${A.g})`} d="M0 -46C22 -14 32 4 32 20A32 32 0 0 1 -32 20C-32 4 -22 -14 0 -46Z" fill="#f8b64c" stroke={IN} strokeWidth={7} opacity={A.on ? 1 : 0} /><path transform={`translate(${x} ${y0 + A.y}) scale(${A.g})`} d="M-14 18A16 16 0 0 0 -2 32" stroke={CR} strokeWidth={7} fill="none" strokeLinecap="round" />
          <ellipse cx={x} cy={1028} rx={120} ry={20} fill="#f8b64c" stroke={IN} strokeWidth={6} /><ellipse cx={x} cy={1028} rx={20 + rip * 90} ry={4 + rip * 14} fill="none" stroke={CR} strokeWidth={6 * (1 - rip)} />{rip < 0.4 && [-1, -0.4, 0.4, 1].map((d) => <circle key={d} cx={x + d * rip * 260} cy={1020 - Math.sin((rip / 0.4) * Math.PI) * 70} r={9 * (1 - rip)} fill="#f8b64c" stroke={IN} strokeWidth={4} />)}</g>; })()}
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k > 0.5 ? CR : IN} opacity={0.15} />)}<rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={CR} strokeWidth={15} />
      </svg>
    </AbsoluteFill>
  );
};
