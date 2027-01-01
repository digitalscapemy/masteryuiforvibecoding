import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, G, L, mod, P2, rnd, S} from './kit1720';

/** Keratan mangkuk konkrit: BMX berayun dari bibir ke bibir, melayang di puncak. */
const R = 560, CX = 960, CY = 330, NE = '#9dff3c';
export const P0869BowlPendulum: React.FC = () => {
  const t = useT(), q = mod(t * 2 + 0.13), half = q < 0.5 ? 0 : 1, f = (q % 0.5) * 2, s = half ? -1 : 1;
  // f 0..1: puncak udara sisi belakang -> lantai -> puncak udara sisi hadapan; badan berpusing 180 darjah di udara
  const A = 0.17, p0 = s * (Math.PI / 2); let x: number, y: number, r: number, air = 0;
  if (f < A || f > 1 - A) { const st = f < A, k = st ? f / A : (1 - f) / A, side = st ? -s : s; x = CX + side * (R - 4); y = CY - 170 * (1 - k * k); air = 1 - k; r = -side * (90 + 14 * air); } else { const k = (f - A) / (1 - 2 * A), a = p0 * (1 - 2 * (k - 0.07 * Math.sin(TAU * k))); x = CX - R * Math.sin(a); y = CY + R * Math.cos(a); r = (a * 180) / Math.PI; }
  const tr = arr(16, (i) => { const a = Math.PI / 2 - (i / 15) * Math.PI; return [CX + (R - 90) * Math.sin(a), CY + (R - 90) * Math.cos(a)] as P2; });
  return <S bg="#d8dadb">
    <defs><G id="s" s={[[0, '#eceeee'], [1, '#c3c7c9']]} /><G id="c" s={[[0, '#8f9598'], [1, '#53585b']]} /><G id="in" r s={[[0, '#f7f8f8'], [0.7, '#dfe2e3'], [1, '#b4b9bb']]} v={[CX, CY - 100, R + 120]} u /><pattern id="p" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 11H22" stroke="#3f4447" strokeWidth={2.5} opacity={0.5} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><path d="M0 330V120H130V60H210V180H300V330ZM1620 330V150H1700V40H1790V210H1920V330Z" fill="#b4b9bb" /><circle cx={960} cy={190} r={110} fill={NE} />
    <path d={`M0 ${CY}H${CX - R}A${R} ${R} 0 0 0 ${CX + R} ${CY}H1920V1080H0Z`} fill="url(#c)" /><path d={`M0 ${CY}H${CX - R}A${R} ${R} 0 0 0 ${CX + R} ${CY}H1920V1080H0Z`} fill="url(#p)" />
    <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 0 ${CX + R} ${CY}Z`} fill="url(#in)" opacity={0.55} />{arr(6, (i) => <path key={i} d={`M${CX - R + 10} ${CY + 4}A${R - 10} ${(R - 10) * (0.2 + i * 0.15)} 0 0 0 ${CX + R - 10} ${CY + 4}`} stroke="#a4aaad" strokeWidth={3} fill="none" opacity={0.6} />)}
    <path d={`M0 ${CY}H${CX - R}A${R} ${R} 0 0 0 ${CX + R} ${CY}H1920`} stroke="#2b2f31" strokeWidth={14} fill="none" /><path d={`M${CX - R} ${CY + 6}A${R} ${R} 0 0 0 ${CX + R} ${CY + 6}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} transform="translate(0 -12)" />
    {[CX - R, CX + R].map((a) => <circle key={a} cx={a} cy={CY} r={15} fill={NE} stroke="#2b2f31" strokeWidth={6} />)}
    <path d={L(tr)} stroke={NE} strokeWidth={9} strokeDasharray="2 30" strokeLinecap="round" fill="none" opacity={0.9} strokeDashoffset={-32 * t * 20} />
    {arr(5, (i) => { const k = mod(t * 4 + i / 5); return <path key={i} d={`M${CX + (i - 2) * 190 - 40} ${960 + 20 * (i % 2)}h80`} stroke={NE} strokeWidth={10} strokeLinecap="round" opacity={0.25 + 0.5 * k * (1 - k) * 4} />; })}
    <Bike x={x} y={y} s={1.02} kind="bmx" rot={r} a={-r * 7.8} k={30 + air * 60} n={12} c={{f: '#2b2f31', f2: '#2b2f31', tire: '#1a1c1e', rim: NE, sp: '#8f9598', seat: NE, bar: '#2b2f31', metal: '#c3c7c9'}} />
    {rnd(4, 60, (g, i) => <circle key={i} cx={g() * 1920} cy={CY + 30 + g() * 720} r={1.5 + g() * 3} fill="#2b2f31" opacity={0.25} />)}
    <path d={`M1500 ${CY}V${CY - 120}q40 ${-14 + 8 * wave(t, 4)} 90 0v56q-50 ${-10 - 6 * wave(t, 4)} -90 0`} stroke="#2b2f31" strokeWidth={8} fill={NE} transform="translate(130 0)" />
  </S>;
};
