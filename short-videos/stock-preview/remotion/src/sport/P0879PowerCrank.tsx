import React from 'react';
import {TAU, useT, wave} from '../lib';
import {al, arr, C, G, gear, mod, P2, S} from './kit1720';

/** Infografik kutub: kelopak tork mengembang mengelilingi engkol yang berpusing. */
const tq = (a: number) => 0.2 + 0.72 * Math.abs(Math.sin(a + 0.35)) ** 1.6, LI = '#c6ff3d';
export const P0879PowerCrank: React.FC = () => {
  const t = useT(), a = t * TAU * 4, CX = 720, CY = 540, R0 = 190, K = 250, br = 1 + 0.05 * wave(t, 2), hist = arr(44, (i) => 0.45 + 0.3 * Math.sin(i * 0.7) * Math.sin(i * 0.23 + 1) + 0.18 * Math.sin(TAU * (t * 2 + i / 22)));
  const pet = (k: number): P2[] => arr(72, (i) => { const q = (i / 72) * TAU, r = R0 + K * tq(q) * k * br; return [CX + r * Math.cos(q), CY + r * Math.sin(q)]; });
  return <S bg="#0c1114">
    <defs><G id="b" r s={[[0, '#1b262b'], [1, '#080c0e']]} v={[0.38, 0.5, 0.75]} /><G id="p" r s={[[0.35, LI, 0.05], [1, LI, 0.55]]} v={[CX, CY, R0 + K]} u /><G id="m" s={[[0, '#eef3f5'], [1, '#7d8a91']]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(6, (i) => <circle key={i} cx={CX} cy={CY} r={R0 + i * 50} fill="none" stroke="#3a4a52" strokeWidth={i % 2 ? 1.5 : 2.5} strokeDasharray={i % 2 ? '4 10' : undefined} />)}{arr(24, (i) => <path key={i} d={`M${CX + R0 * Math.cos(i * 0.2618)} ${CY + R0 * Math.sin(i * 0.2618)}L${CX + (R0 + 262) * Math.cos(i * 0.2618)} ${CY + (R0 + 262) * Math.sin(i * 0.2618)}`} stroke="#2a373d" strokeWidth={i % 6 ? 1.5 : 3} />)}
    <path d={C(pet(1), true)} fill="url(#p)" stroke={LI} strokeWidth={6} /><path d={C(pet(0.66), true)} fill="none" stroke={LI} strokeWidth={2} opacity={0.4} />
    {/* bar ikut engkol */}
    {arr(36, (i) => { const q = (i / 36) * TAU, d = Math.abs(mod((a - q) / Math.PI + 0.5) - 0.5), g = Math.exp(-((d * 5) ** 2)); return <path key={i} d={`M${CX + (R0 + 8) * Math.cos(q)} ${CY + (R0 + 8) * Math.sin(q)}L${CX + (R0 + 8 + K * tq(q) * (0.25 + 0.75 * g)) * Math.cos(q)} ${CY + (R0 + 8 + K * tq(q) * (0.25 + 0.75 * g)) * Math.sin(q)}`} stroke={al(g > 0.3 ? '#ffffff' : LI, 0.25 + 0.75 * g)} strokeWidth={12} strokeLinecap="round" />; })}
    <g transform={`translate(${CX} ${CY}) rotate(${(a * 180) / Math.PI})`}><path d={gear(42, 176, 164)} fill="#26333a" stroke="#6c7c85" strokeWidth={3} /><circle r={136} fill="#0c1114" stroke="#6c7c85" strokeWidth={3} />{arr(4, (i) => <path key={i} d="M-26 0L-16 -146H16L26 0Z" fill="#26333a" stroke="#6c7c85" strokeWidth={3} transform={`rotate(${i * 90 + 45})`} />)}{[0, 180].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M-34 -30H210Q244 -24 244 0T210 30H-34Z" fill={r ? '#55636b' : 'url(#m)'} stroke="#0c1114" strokeWidth={5} /><rect x={70} y={-11} width={84} height={22} rx={11} fill={LI} opacity={0.6 + 0.4 * wave(t, 8)} /><circle cx={226} r={15} fill="#0c1114" /></g>)}<circle r={38} fill="url(#m)" /><circle r={17} fill="#0c1114" /></g>
    {[0, Math.PI].map((o, i) => { const q = a + o, r = R0 + K * tq(q) * br; return <g key={i}><circle cx={CX + r * Math.cos(q)} cy={CY + r * Math.sin(q)} r={28} fill={LI} opacity={0.25} /><circle cx={CX + r * Math.cos(q)} cy={CY + r * Math.sin(q)} r={12} fill="#fff" /></g>; })}
    {/* panel kanan tanpa tulisan */}
    <g transform="translate(1290 300)"><rect x={0} y={0} width={500} height={220} rx={18} fill="#131c20" stroke="#2a373d" strokeWidth={3} />{hist.map((h, i) => <rect key={i} x={24 + i * 10.4} y={196 - h * 160} width={7} height={h * 160} rx={3} fill={h > 0.72 ? '#ffffff' : LI} opacity={0.35 + h * 0.6} />)}<path d={`M24 ${92 + 8 * wave(t, 1)}H476`} stroke="#ff6a4d" strokeWidth={4} strokeDasharray="14 10" />
      <rect x={0} y={250} width={240} height={220} rx={18} fill="#131c20" stroke="#2a373d" strokeWidth={3} /><path d="M50 410A76 76 0 1 1 190 410" stroke="#2a373d" strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M50 410A76 76 0 1 1 190 410" stroke={LI} strokeWidth={20} fill="none" strokeLinecap="round" strokeDasharray={`${360 * (0.55 + 0.18 * wave(t, 2))} 900`} /><circle cx={120} cy={380} r={15} fill="#fff" />
      <rect x={260} y={250} width={240} height={220} rx={18} fill="#131c20" stroke="#2a373d" strokeWidth={3} />{[0, 1].map((i) => <g key={i}><circle cx={320 + i * 120} cy={350} r={42} fill="none" stroke="#2a373d" strokeWidth={14} /><circle cx={320 + i * 120} cy={350} r={42} fill="none" stroke={i ? '#ff6a4d' : LI} strokeWidth={14} strokeDasharray={`${264 * (0.5 + (i ? -1 : 1) * 0.06 * wave(t, 1))} 264`} transform={`rotate(-90 ${320 + i * 120} 350)`} /><rect x={290 + i * 120} y={420} width={60} height={12} rx={6} fill={i ? '#ff6a4d' : LI} /></g>)}</g>
  </S>;
};
