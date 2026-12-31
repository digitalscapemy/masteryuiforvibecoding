import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Bauhaus: pita mRNA bergerak melalui ribosom separuh bulatan; tRNA masuk, rantai manik protein memanjang ke atas. */
const RD = '#e2382c', BL = '#1f4fa3', YL = '#f6b91f', BK = '#1b1a1e', CR = '#f3ead6';
const ST = 6, CW = 156; // 6 kodon setiap loop
const Sh: React.FC<{k: number; s: number}> = ({k, s}) => [<circle key={0} r={s} fill={RD} />, <rect key={1} x={-s} y={-s} width={2 * s} height={2 * s} fill={BL} />, <path key={2} d={`M0 ${-s * 1.15}L${s * 1.1} ${s * 0.85}H${-s * 1.1}Z`} fill={YL} />][((k % 3) + 3) % 3];

export const D328RibosomeTape: React.FC = () => {
  const t = useT(), g = t * ST, k = Math.floor(g), f = g - k, e = f < 0.4 ? 0 : (() => { const u = (f - 0.4) / 0.6; return u * u * (3 - 2 * u); })(), pos = k + e, RX = 1130, TY = 800;
  // rantai: manik ke-i dari hujung ribosom, laluan melengkung berombak
  const chain = (s: number) => { const x = RX - 40 - s * 1.02, y = 330 - 74 * Math.sin(s / 175 + 0.4) + 12 * Math.sin(s / 90 - TAU * 2 * t) * Math.min(1, s / 200); return s < 90 ? [RX - 78 + 38.2 * (s / 90), 544 + (s / 90) * (chain0 - 544)] : [x + 92, y]; };
  const chain0 = 330 - 74 * Math.sin(90 / 175 + 0.4) + 12 * Math.sin(1 - TAU * 2 * t) * 0.45;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="st" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="22" fill={BK} /></pattern></defs>
      <rect width={W} height={H} fill={CR} />
      <circle cx={1590} cy={250} r={330} fill="#ead9b6" /><rect x={0} y={TY + 130} width={W} height={150} fill={BK} /><path d={`M0 0H330L0 330Z`} fill={BL} opacity={0.95} /><path d="M0 0H150L0 150Z" fill={YL} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1590} cy={250} r={60 + i * 54 + 10 * wave(t, 1, i * 0.15)} fill="none" stroke={BK} strokeWidth={4} opacity={0.5} />)}
      <rect x={1810} y={560} width={110} height={400} fill={RD} /><rect x={1700} y={700} width={110} height={230} fill="url(#st)" />
      <g transform={`rotate(${t * 360} 190 1005)`}><circle cx={190} cy={1005} r={50} fill={YL} /><path d="M190 955a50 50 0 0 1 0 100Z" fill={RD} /></g>{Array.from({length: 14}, (_, i) => <rect key={i} x={330 + i * 110} y={990} width={60} height={30} fill={[RD, YL, BL][i % 3]} opacity={0.4 + 0.6 * Math.max(0, wave(t, 2, -i / 14))} />)}
      {/* subunit besar */}
      <path d={`M${RX - 330} 720A330 330 0 0 1 ${RX + 330} 720Z`} fill={RD} /><path d={`M${RX} 390A330 330 0 0 1 ${RX + 330} 720H${RX}Z`} fill="#b7271d" /><path d={`M${RX - 200} 720A200 200 0 0 1 ${RX + 200} 720Z`} fill={BK} /><rect x={RX - 34} y={384} width={68} height={170} fill={BK} />
      {/* tRNA: dua tapak + satu masuk + satu keluar */}
      {[-1, 0, 1, 2].map((i) => {
        const id = k + i, sl = i - e; // slot 0 = P, 1 = A
        const inn = i === 1 ? Math.min(1, f / 0.4) : 1, x = i === 2 ? RX - 78 + CW + 260 + (1 - e) * 420 : RX - 78 + sl * CW + (i === 1 ? (1 - inn) * 260 : 0), y = i === 2 ? 494 - (1 - e) * 900 : 704 + (i === 1 ? -(1 - inn) * 210 : 0) + (sl < 0 ? -sl * -sl * 190 : 0);
         const o = i === -1 ? 1 - e : 1;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${i === 2 ? 60 : i === 1 ? (1 - inn) * 60 : sl < 0 ? sl * 50 : 0})`} opacity={i === -1 ? Math.max(0, 1 - f * 2.4) : 1}><path d="M-15 0V-96H15V0Z" fill={CR} /><circle cy={-104} r={33} fill={CR} /><circle cy={-104} r={14} fill={BK} /><rect x={-52} y={-14} width={104} height={24} fill={CR} />{[-34, 0, 34].map((q, j) => <rect key={j} x={q - 12} y={10} width={24} height={30} fill={[YL, BL, RD][(((id * 2 + j) % 3) + 3) % 3]} />)}{i >= 1 && <g transform="translate(0 -160)"><Sh k={id} s={25} /></g>}<path d={`M0 0V${o}`} /></g>;
      })}
      {/* pita mRNA */}
      <rect x={0} y={TY - 40} width={W} height={36} fill={BK} />
      {Array.from({length: 16}, (_, i) => { const id = i - 7, x = RX - 78 + (id - e) * CW; return <g key={i} transform={`translate(${x} ${TY - 40})`}>{[-34, 0, 34].map((q, j) => <rect key={j} x={q - 14} y={-24} width={28} height={30} fill={[BL, RD, YL][((((k + id) * 2 + j) % 3) + 3) % 3]} />)}<rect x={-55} y={8} width={110} height={12} fill={CR} /></g>; })}
      {/* subunit kecil */}
      <path d={`M${RX - 260} ${TY + 4}H${RX + 260}V${TY + 60}A70 70 0 0 1 ${RX + 190} ${TY + 130}H${RX - 190}A70 70 0 0 1 ${RX - 260} ${TY + 60}Z`} fill={BL} /><path d={`M${RX} ${TY + 4}H${RX + 260}V${TY + 60}A70 70 0 0 1 ${RX + 190} ${TY + 130}H${RX}Z`} fill="#173c80" /><circle cx={RX - 150} cy={TY + 66} r={28} fill={YL} /><circle cx={RX + 150} cy={TY + 66} r={28} fill={RD} />
      {/* rantai protein */}
      {(() => { const P = Array.from({length: 20}, (_, i) => ({id: k - i, s: (i + e) * 66})), pts = Array.from({length: 60}, (_, i) => chain((i / 59) * 19 * 66)); return <g><path d={pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')} stroke={BK} strokeWidth={9} fill="none" />{P.map((p, i) => { const [x, y] = chain(p.s); return <g key={i} transform={`translate(${x} ${y}) rotate(${12 * wave(t, 1, i * 0.1)})`}><g stroke={CR} strokeWidth={5}><Sh k={p.id} s={28} /></g></g>; })}</g>; })()}
    </svg>
  );
};
