import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Risograph dua warna: empat radio dua hala atas dok; isyarat bergilir antara radio, butiran halftone dan salah daftar. */
const BL = '#2b4fa8', PK = '#ff6f91', CR = '#f7efdc', DK = '#1d2f6b';
const Radio: React.FC<{x: number; h: number; k: number; a: number; t: number}> = ({x, h, k, a, t}) => {
  const y = 800 - h - 6 * a * Math.abs(wave(t, 20)), w = 190;
  return (
    <g transform={`translate(${x} ${y}) rotate(${1.2 * a * wave(t, 20, 0.25)} 0 ${h})`}>
      <g transform="translate(9 -7)" fill={PK}><rect x={-w / 2} y={0} width={w} height={h} rx={26} /><rect x={-w / 2 + 16} y={-210} width={32} height={226} rx={15} /></g>
      <g fill="none" stroke={DK} strokeWidth={9} strokeLinejoin="round"><rect x={-w / 2} y={0} width={w} height={h} rx={26} fill={BL} fillOpacity={k % 2 ? 0.9 : 0.16} /><rect x={-w / 2 + 16} y={-210} width={32} height={216} rx={15} fill={DK} /><rect x={22} y={-34} width={48} height={38} rx={8} fill={BL} /></g>
      {[0, 1, 2].map((i) => <path key={i} d={`M${30 + i * 14} -30V-6`} stroke={CR} strokeWidth={4} />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-w / 2 + 18} ${-190 + i * 34}h28`} stroke={PK} strokeWidth={5} />)}
      <rect x={-66} y={34} width={132} height={78} rx={10} fill={CR} stroke={DK} strokeWidth={8} />{Array.from({length: 9}, (_, i) => { const q = 6 + (8 + 22 * a) * Math.abs(wave(t, 5 + (i % 4), i * 0.23 + k * 0.1)); return <rect key={i} x={-53 + i * 12} y={73 - q} width={7} height={q * 2} rx={3} fill={a > 0.3 ? PK : BL} />; })}
      <circle cx={0} cy={h - 118} r={62} fill={CR} fillOpacity={0.9} stroke={DK} strokeWidth={8} />{Array.from({length: 37}, (_, i) => { const r = i === 0 ? 0 : i < 7 ? 15 : i < 19 ? 30 : 45, n = i < 7 ? 6 : i < 19 ? 12 : 18, an = ((i < 7 ? i - 1 : i < 19 ? i - 7 : i - 19) / n) * TAU; return <circle key={i} cx={r * Math.cos(an)} cy={h - 118 + r * Math.sin(an)} r={4.6 + 1.4 * a} fill={DK} />; })}
      {h > 330 && [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-60 + (i % 3) * 44} y={132 + Math.floor(i / 3) * 34} width={32} height={22} rx={6} fill={i === 4 ? PK : DK} />)}
      <circle cx={66} cy={18} r={9} fill={a > 0.3 ? PK : CR} stroke={DK} strokeWidth={4} />
    </g>
  );
};
export const Y447RadioDock: React.FC = () => {
  const t = (useT() + 0.36) % 1, X = [450, 780, 1120, 1450], Hh = [330, 400, 320, 380], act = (i: number) => { const e = (((t - i / 4) % 1) + 1) % 1; return e < 0.24 ? Math.min(1, e / 0.03, (0.24 - e) / 0.03) : 0; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: CR}}>
      <rect width={W} height={H} fill={CR} />
      {/* halftone latar */}
      {Array.from({length: 33}, (_, i) => Array.from({length: 13}, (_, k) => { const x = i * 60 + (k % 2) * 30, y = 30 + k * 52, r = 3 + 15 * Math.max(0, 1 - Math.hypot(x - 950, y - 830) / 900) * (0.88 + 0.12 * wave(t, 1, (x + y) / 900)); return <circle key={`${i}-${k}`} cx={x} cy={y} r={r} fill={PK} opacity={0.5} />; }))}
      <circle cx={1640} cy={210} r={120} fill={BL} opacity={0.9} /><circle cx={1652} cy={202} r={120} fill="none" stroke={PK} strokeWidth={9} />
      {/* lengkung isyarat dari antena aktif */}
      {X.map((x, i) => { const a = act(i), ax = x - 63, ay = 800 - Hh[i] - 210; return a > 0 && [0, 1, 2, 3].map((k) => { const e = (t * 12 + k / 4) % 1, r = 40 + e * 300, o = a * (1 - e); return <g key={`${i}${k}`} opacity={o}>{[-1, 1].map((s) => <g key={s}><path d={`M${ax + s * r * 0.62 + 7} ${ay - r * 0.72 - 6}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${ax + s * r * 0.62 + 7} ${ay + r * 0.72 - 6}`} stroke={PK} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M${ax + s * r * 0.62} ${ay - r * 0.72}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${ax + s * r * 0.62} ${ay + r * 0.72}`} stroke={BL} strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}</g>; }); })}
      {X.map((x, i) => <Radio key={i} x={x} h={Hh[i]} k={i} a={act(i)} t={t} />)}
      {/* dok */}
      <rect x={276} y={776} width={1370} height={150} rx={30} fill={PK} transform="translate(10 -7)" /><rect x={276} y={776} width={1370} height={150} rx={30} fill={BL} stroke={DK} strokeWidth={9} />
      {Array.from({length: 46}, (_, i) => <circle key={i} cx={300 + i * 29.5} cy={912} r={7} fill={DK} />)}
      {X.map((x, i) => <g key={i}><rect x={x - 112} y={770} width={224} height={42} rx={12} fill={DK} /><path d={`M${x - 92} 782H${x + 92}`} stroke={PK} strokeWidth={5} />{[0, 1, 2, 3].map((k) => { const f = ((t * 2 + i * 0.25) % 1) * 5; return <rect key={k} x={x - 62 + k * 34} y={842} width={24} height={34} rx={5} fill={f > k + 0.5 || act(i) > 0 ? CR : DK} />; })}</g>)}
      <rect y={926} width={W} height={154} fill={DK} /><rect y={926} width={W} height={13} fill={PK} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 90 - 40} 1080l60 -120`} stroke={BL} strokeWidth={9} opacity={0.6} />)}
      {/* wayar gelung */}
      <path d={'M1646 870' + Array.from({length: 13}, (_, i) => `q18 ${-46 - 6 * wave(t, 1, i * 0.08)} 24 0t-2 6`).join('')} stroke={DK} strokeWidth={11} fill="none" strokeLinejoin="round" />
    </svg>
  );
};
