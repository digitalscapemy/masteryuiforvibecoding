import React from 'react';
import {useT, wave} from '../lib';
import {dig, ez, fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Makro: pita kuning keluar dari sarung hitam di kanan ke kiri; tanda 2027 bergerak melepasi, 2028 berhenti di penunjuk. */
export const N0438TapeMeasure: React.FC = () => {
  const t = fr(useT() + 0.5), e = ez(t, 0.04, 0.34) - ez(t, 0.8, 0.98), k = t > 0.34 && t < 0.5 ? 9 * Math.exp(-(t - 0.34) * 50) * Math.sin((t - 0.34) * 260) : 0, S = 880, off = -e * S + k, Y = 560, TH = 300;
  const num = (s: string, x: number, c: string) => [...s].map((q, i) => <path key={i} d={dig('R', q, x - 196 + i * 104, Y - 62, 74, 138)} fill="none" stroke={c} strokeWidth={28} strokeLinejoin="round" strokeLinecap="round" />);
  return (
    <Svg bg="#d8dde2">
      <defs><LG i="bg" s={['#eef1f4', '#c3cad1']} v={[0, 0, 1, 1]} /><LG i="tp" s={['#c78f00', '#ffd21f@0.16', '#ffe45c@0.45', '#ffcf14@0.75', '#b57f00']} /><LG i="cs" s={['#4b5058', '#22252b@0.3', '#121418']} v={[0, 0, 0.4, 1]} /><RG i="bt" s={['#ffe45c', '#ffc400@0.6', '#c78f00']} c={[0.4, 0.35, 0.7]} /><LG i="mt" s={['#ffffff', '#aab2bb@0.5', '#6b737c']} /><RG i="sh" s={['#1a2530/0.45', '#1a2530/0']} /><clipPath id="tc"><rect x={-10} y={Y - TH / 2} width={1470} height={TH} /></clipPath></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><path d="M-100 1000L1100 -100M100 1080L1300 -20" stroke="#fff" strokeWidth={90} opacity={0.25} transform={`translate(${260 * wave(t, 1)} 0)`} />
      <rect x={-10} y={Y + TH / 2 - 20} width={1500} height={70} fill="url(#sh)" opacity={0.8} /><path d={`M0 ${Y + TH / 2 + 4}H1480V${Y + TH / 2 + 34}H0Z`} fill="#1a2530" opacity={0.18} />
      <g clipPath="url(#tc)"><rect x={-10} y={Y - TH / 2} width={1480} height={TH} fill="url(#tp)" /><g transform={`translate(${off} 0)`}>
        {Array.from({length: 62}, (_, i) => { const x = -60 + i * 44, b = i % 10 === 4, m = i % 5 === 4; return <g key={i}><path d={`M${x} ${Y - TH / 2}v${b ? 92 : m ? 66 : 40}`} stroke="#15171b" strokeWidth={b ? 9 : 5} />{<path d={`M${x} ${Y + TH / 2}v${b ? -66 : m ? -50 : -30}`} stroke="#15171b" strokeWidth={b ? 9 : 5} />}</g>; })}
        {num('2027', 720, '#15171b')}<path d={`M1600 ${Y - TH / 2}V${Y + TH / 2}`} stroke="#d8231f" strokeWidth={0} />{num('2028', 720 + S, '#d8231f')}
        {[280, 1160, 2040].map((x) => <g key={x}>{[0, 1, 2].map((i) => <circle key={i} cx={x - 30 + i * 30} cy={Y + 6} r={8} fill="#15171b" />)}</g>)}
      </g><path d={`M-10 ${Y - TH / 2 + 46}H1470`} stroke="#fff" strokeWidth={22} opacity={0.3} /></g>
      <g transform={`translate(${720 + k * 0.3} ${Y - TH / 2 - 26})`}><path d="M-34 -62H34L0 4Z" fill="#d8231f" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /></g><path d={`M720 ${Y + TH / 2 + 14}l-26 44h52Z`} fill="#d8231f" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={1680} cy={930} rx={420} ry={56} fill="url(#sh)" />
      <path d="M1420 300Q1420 230 1500 224H1760Q1980 230 1990 470V860Q1990 900 1950 904H1490Q1420 900 1420 840Z" fill="url(#cs)" stroke="#0a0b0d" strokeWidth={5} /><path d="M1452 320Q1456 262 1510 256H1750" stroke="#8a919b" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.7} /><rect x={1400} y={Y - TH / 2 - 16} width={66} height={TH + 32} rx={12} fill="url(#mt)" /><rect x={1424} y={Y - TH / 2} width={14} height={TH} fill="#22252b" />
      <circle cx={1740} cy={560} r={176} fill="#0a0b0d" /><circle cx={1740} cy={560} r={160} fill="url(#bt)" /><g transform={`rotate(${-e * 300} 1740 560)`}>{[0, 120, 240].map((a) => <path key={a} d="M1740 470q40 30 14 78q-46 -22 -14 -78Z" fill="#15171b" opacity={0.85} transform={`rotate(${a} 1740 560)`} />)}</g><circle cx={1740} cy={560} r={28} fill="#15171b" />
      <rect x={1500} y={196 + 14 * (ez(t, 0.0, 0.04) * (1 - ez(t, 0.34, 0.37)) + ez(t, 0.77, 0.8) * (1 - ez(t, 0.98, 1)))} width={150} height={44} rx={14} fill="url(#bt)" stroke="#8a6200" strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M1480 ${780 + i * 22}H1620`} stroke="#4b5058" strokeWidth={9} strokeLinecap="round" />)}{0 * lerp(0, 1, 0)}
    </Svg>
  );
};
