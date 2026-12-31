import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Risograph 3 dakwat (biru, karang, kuning) + halftone: roda pintal memintal gumpalan bulu jadi benang pada gelendong. */
const B = '#2b4a9b', C = '#ff6f61', Yl = '#ffc84a', PA = '#f6efe2';
const WX = 830, WY = 560, WR = 270, FX = 1330, FY = 470;
/** Lapisan dakwat berganjak sedikit (misregistration). */
const Ink: React.FC<{d: string; c: string; o?: string; dx?: number; dy?: number}> = ({d, c, o, dx = 0, dy = 0}) => <g style={{mixBlendMode: 'multiply'}}><path d={d} fill={c} transform={`translate(${dx} ${dy})`} />{o ? <path d={d} fill={o} transform={`translate(${dx} ${dy})`} /> : null}</g>;
const circ = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
const annu = (x: number, y: number, r: number, q: number) => circ(x, y, r) + `M${x - q} ${y}A${q} ${q} 0 1 0 ${x + q} ${y}A${q} ${q} 0 1 0 ${x - q} ${y}Z`;
const puff = (x: number, y: number, r: number, n: number, t: number) => { let d = ''; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, rr = r * (1 + 0.05 * wave(t, 1, i / n)); const px = x + rr * Math.cos(a), py = y + rr * 0.78 * Math.sin(a); d += i ? `A${r * 0.42} ${r * 0.4} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)}` : `M${px} ${py}`; } return d + 'Z'; };

export const F011WoolSpinning: React.FC = () => {
  const t = useT(), rot = 720 * t, ped = Math.sin(TAU * 2 * t), fly = 360 * 10 * t;
  const cr = TAU * 2 * t, ax = WX + 74 * Math.sin(cr), ay = WY - 74 * Math.cos(cr); // engkol
  const pdy = 902 - 26 * ped;
  void ped;
  const yarn = `M1660 700C1600 ${620 + 10 * wave(t, 3)} 1520 ${520 + 8 * wave(t, 4)} ${FX + 62} ${FY}`;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {([['f11b1', B, 3.4], ['f11b2', B, 5.6], ['f11c1', C, 3.6], ['f11c2', C, 5.8], ['f11y', Yl, 5.2]] as const).map(([id, c, r]) => <pattern key={id} id={id} width={13} height={13} patternUnits="userSpaceOnUse" patternTransform={`rotate(${id.includes('b') ? 45 : id.includes('c') ? 75 : 15})`}><circle cx={6.500} cy={6.500} r={r} fill={c} /></pattern>)}
          <pattern id="f11gr" width={160} height={160} patternUnits="userSpaceOnUse">{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 67) % 160} cy={(i * 41 + i * i * 3) % 160} r={0.7 + (i % 4) * 0.45} fill={PA} opacity={0.8} />)}</pattern>
        </defs>
        {/* dinding + lantai */}
        <Ink d={`M0 0H${W}V860H0Z`} c="url(#f11y)" /><Ink d={`M0 860H${W}V${H}H0Z`} c={C} o="url(#f11b1)" /><Ink d={`M0 852H${W}v14H0Z`} c={B} />
        {/* tingkap */}
        <path d="M120 90H560V640H120Z" fill={PA} /><Ink d="M132 100H550V630H132Z" c="url(#f11b1)" dx={5} dy={-4} />
        <Ink d={circ(400 + 6 * wave(t, 1), 270, 74)} c={Yl} /><Ink d={circ(406 + 6 * wave(t, 1), 266, 74)} c="url(#f11c1)" />
        <Ink d="M132 630V500C210 430 280 500 350 460C430 410 500 470 550 440V630Z" c="url(#f11b2)" /><Ink d="M132 630V560C240 510 330 590 430 540C480 520 520 530 550 520V630Z" c={B} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${200 + i * 110 + 9 * wave(t, 1, i / 3)} ${545 + (i % 2) * 20})`}><path d={puff(0, 0, 21, 9, 0)} fill={PA} /><path d="M18 -8h14v10h-14zM-8 14v14M8 14v14" fill={B} stroke={B} strokeWidth={4} /></g>)}
        <path d="M120 90H560V640H120ZM140 110V356H330V110ZM350 110V356H540V110ZM140 376V620H330V376ZM350 376V620H540V376Z" fill={C} fillRule="evenodd" style={{mixBlendMode: 'multiply'}} /><path d="M100 640H580V672H100Z" fill={B} />
        {/* cahaya tingkap jatuh ke lantai */}
        <path d="M250 1080L560 866H900L700 1080Z" fill={PA} opacity={0.55} /><path d="M430 1080L640 866" stroke={C} strokeWidth={16} opacity={0.7} />
        {/* bayang */}
        <ellipse cx={1010} cy={962} rx={520} ry={40} fill={B} opacity={0.4} style={{mixBlendMode: 'multiply'}} />
        {/* kaki belakang + bangku */}
        <Ink d={`M${WX - 22} ${WY}L${WX - 190} 950H${WX - 150}L${WX + 16} ${WY}Z M${WX - 8} ${WY}L${WX + 170} 950H${WX + 210}L${WX + 26} ${WY}Z`} c={C} o="url(#f11b2)" />
        <Ink d="M620 800L1480 690V742L620 852Z" c={C} o="url(#f11b1)" /><Ink d="M1430 720L1500 960H1462L1392 724Z M700 838L650 966H690L742 832Z" c={C} o="url(#f11b2)" />
        <path d="M620 800L1480 690" stroke={Yl} strokeWidth={9} />
        {/* tiang spindel */}
        <Ink d={`M${FX - 66} 716L${FX - 60} ${FY - 70}H${FX - 34}L${FX - 28} 712Z M${FX + 40} 700L${FX + 42} ${FY - 70}H${FX + 68}L${FX + 78} 696Z`} c={C} o="url(#f11b2)" /><circle cx={FX - 47} cy={FY - 80} r={20} fill={C} /><circle cx={FX + 55} cy={FY - 80} r={20} fill={C} />
        {/* tali pemacu */}
        <path d={`M${WX + 30} ${WY - WR - 4}L${FX - 40} ${FY - 40}M${WX + 60} ${WY + WR - 8}L${FX - 40} ${FY + 40}`} stroke={B} strokeWidth={6} strokeDasharray="30 9" strokeDashoffset={-39 * 40 * t} />
        {/* pedal + penghubung */}
        <path d={`M${ax} ${ay}L${WX - 40} ${pdy}`} stroke={B} strokeWidth={13} strokeLinecap="round" /><path d={`M${WX - 150} ${pdy + 8}L${WX + 180} 950V972L${WX - 150} ${pdy + 32}Z`} fill={C} /><path d={`M${WX - 150} ${pdy + 8}L${WX + 180} 950V972L${WX - 150} ${pdy + 32}Z`} fill="url(#f11b2)" />
        {/* roda besar */}
        <g transform={`rotate(${rot} ${WX} ${WY})`}>
          {Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30} ${WX} ${WY})`}><path d={`M${WX - 7} ${WY - 40}L${WX - 11} ${WY - 110}L${WX - 17} ${WY - 130}L${WX - 9} ${WY - 152}L${WX - 8} ${WY - WR + 30}H${WX + 8}L${WX + 9} ${WY - 152}L${WX + 17} ${WY - 130}L${WX + 11} ${WY - 110}L${WX + 7} ${WY - 40}Z`} fill={i % 3 ? B : C} /></g>)}
          <path d={annu(WX, WY, WR, WR - 46)} fill={C} /><path d={annu(WX, WY, WR, WR - 46)} fill="url(#f11b1)" /><path d={annu(WX, WY, WR + 5, WR - 7)} fill={B} /><path d={annu(WX, WY, WR - 40, WR - 48)} fill={B} />
          {Array.from({length: 12}, (_, i) => <circle key={i} cx={WX + (WR - 24) * Math.cos((i + 0.5) * TAU / 12)} cy={WY + (WR - 24) * Math.sin((i + 0.5) * TAU / 12)} r={7} fill={Yl} />)}
          <circle cx={WX} cy={WY} r={46} fill={B} /><circle cx={WX} cy={WY} r={24} fill={Yl} />
        </g>
        <circle cx={ax} cy={ay} r={13} fill={Yl} stroke={B} strokeWidth={5} />
        {/* gelendong + flyer */}
        <g transform={`translate(${FX} ${FY})`}>
          <rect x={-90} y={-7} width={190} height={14} rx={7} fill={B} />
          <path d="M-34 -48H-22V48H-34ZM34 -48H46V48H34Z" fill={C} /><path d={`M-22 ${-36}C-8 ${-44} 20 ${-44} 34 ${-36}V36C20 44 -8 44 -22 36Z`} fill={PA} />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-19 + i * 6} -38q3 38 0 76`} stroke={i % 2 ? B : C} strokeWidth={2.600} fill="none" opacity={0.75} />)}
          <g transform={`scale(1 ${Math.cos((fly * Math.PI) / 180)})`}><path d="M58 0C58 -76 30 -78 -40 -74M58 0C58 76 30 78 -40 74" stroke={B} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
          <circle cx={-46} r={39} fill="none" stroke={B} strokeWidth={9} />
        </g>
        {/* gumpalan bulu dalam bakul + benang bergerak */}
        <path d={puff(1700, 730, 150, 13, t)} fill={PA} /><path d={puff(1706, 726, 150, 13, t)} fill="url(#f11b1)" opacity={0.55} /><path d={puff(1680, 712, 100, 11, t)} fill={PA} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1610 + i * 44} ${720 + (i % 2) * 34}q20 -34 46 -8t40 -14`} stroke={B} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />)}
        <Ink d="M1540 770H1870L1826 970H1584Z" c={Yl} o="url(#f11c2)" /><path d={Array.from({length: 4}, (_, i) => `M${1550 + i * 12} ${800 + i * 46}H${1862 - i * 11}`).join('')} stroke={B} strokeWidth={6} strokeDasharray="26 12" /><path d="M1528 756H1882V782H1528Z" fill={C} />
        <path d={yarn} stroke={PA} strokeWidth={17} fill="none" /><path d={yarn} stroke={C} strokeWidth={10} fill="none" /><path d={yarn} stroke={B} strokeWidth={10} fill="none" strokeDasharray="5 13" strokeDashoffset={-18 * 24 * t} />
        {/* bola benang */}
        {[[1190, 930, 62, C, B], [1300, 950, 46, Yl, C], [380, 960, 70, B, Yl]].map(([x, y, r, c, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${12 * wave(t, 1, i / 3)})`}><circle r={r as number} fill={c as string} />{[-0.5, -0.2, 0.1, 0.4].map((k) => <path key={k} d={`M${-(r as number) * 0.9} ${(r as number) * k}Q0 ${(r as number) * (k - 0.7)} ${(r as number) * 0.9} ${(r as number) * k}`} stroke={d as string} strokeWidth={5} fill="none" />)}<path d={`M${-(r as number) * 0.5} ${-(r as number) * 0.8}Q${(r as number) * 0.3} 0 ${-(r as number) * 0.3} ${(r as number) * 0.9}`} stroke={d as string} strokeWidth={5} fill="none" /></g>)}
        <rect width={W} height={H} fill="url(#f11gr)" />
      </svg>
    </AbsoluteFill>
  );
};
