import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, G, gear, L, mod, P2, rnd, S} from './kit1720';

/** Hologram: motor tengah e-basikal dibelah, stator berdenyut, gear berputar, tenaga mengalir dari bateri. */
const B = '#2f8bff', CY_ = '#8fe6ff';
export const P0889EbikeMotor: React.FC = () => {
  const t = useT(), MX = 860, MY = 620, ro = t * 360 * 3, flow = (d: string, c: string, w: number, n: number) => <><path d={d} stroke={c} strokeWidth={w * 2.4} fill="none" opacity={0.18} strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeDasharray="26 22" strokeDashoffset={-t * 48 * n} strokeLinecap="round" /></>;
  return <S bg="#030a1c">
    <defs><G id="b" r s={[[0, '#0d2f6b'], [1, '#030a1c']]} v={[0.45, 0.55, 0.7]} /><G id="g" s={[[0, CY_, 0.3], [1, B, 0.06]]} /><G id="h" r s={[[0, CY_, 0.55], [1, CY_, 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(25, (i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke={B} strokeWidth={1} opacity={0.1} />)}{arr(4, (i) => { const y = mod(i / 4 + t) * 1180 - 50; return <rect key={i} y={y} width={1920} height={3} fill={CY_} opacity={0.12} />; })}
    {/* tiub rangka dengan bateri */}
    <g transform={`translate(${MX + 40} ${MY - 90}) rotate(-49)`}><rect x={60} y={-74} width={800} height={148} rx={34} fill="url(#g)" stroke={CY_} strokeWidth={4} /><rect x={150} y={-48} width={560} height={96} rx={18} fill="none" stroke={B} strokeWidth={4} />{arr(10, (i) => { const on = mod(i / 10 + t * 2) ; return <rect key={i} x={164 + i * 54} y={-36} width={42} height={72} rx={9} fill={CY_} opacity={0.2 + 0.7 * (1 - on)} />; })}</g>
    <path d={`M${MX - 20} ${MY - 120}L${MX - 200} -60`} stroke={CY_} strokeWidth={76} opacity={0.12} /><path d={`M${MX - 58} ${MY - 120}L${MX - 236} -60M${MX + 18} ${MY - 130}L${MX - 162} -60`} stroke={CY_} strokeWidth={4} opacity={0.8} />
    <path d={`M${MX - 120} ${MY + 20}L120 ${MY - 30}M${MX - 110} ${MY + 56}L120 ${MY + 10}`} stroke={CY_} strokeWidth={4} opacity={0.8} />
    {flow(`M${MX + 480} ${MY - 590}L${MX + 90} ${MY - 142}Q${MX + 50} ${MY - 90} ${MX} ${MY - 60}`, '#ffffff', 7, 10)}
    {/* badan motor */}
    <path d={L([[MX - 190, MY - 160], [MX + 60, MY - 210], [MX + 300, MY - 90], [MX + 330, MY + 90], [MX + 180, MY + 230], [MX - 100, MY + 220], [MX - 240, MY + 70]] as P2[], true)} fill="url(#g)" stroke={CY_} strokeWidth={6} strokeLinejoin="round" /><circle cx={MX} cy={MY} r={330} fill="url(#h)" opacity={0.3 + 0.08 * wave(t, 6)} />
    {/* stator 12 gegelung + rotor 8 magnet */}
    <g transform={`translate(${MX} ${MY})`}><circle r={176} fill="#05142f" stroke={B} strokeWidth={6} />{arr(12, (i) => { const k = Math.max(0, Math.cos(TAU * (t * 3 * 4 - i / 3))); return <g key={i} transform={`rotate(${i * 30})`}><rect x={-20} y={-168} width={40} height={54} rx={8} fill={CY_} opacity={0.14 + 0.8 * k ** 2} /><path d="M-20 -158H20M-20 -146H20M-20 -134H20M-20 -122H20" stroke="#dff8ff" strokeWidth={3} opacity={0.5 + 0.5 * k} /></g>; })}<g transform={`rotate(${ro})`}><circle r={104} fill="#0a2452" stroke={CY_} strokeWidth={4} />{arr(8, (i) => <path key={i} d={`M${-28} -98A102 102 0 0 1 28 -98L20 -70H-20Z`} fill={i % 2 ? '#ffffff' : B} transform={`rotate(${i * 45})`} />)}<path d={gear(12, 46, 34)} fill={CY_} /><circle r={14} fill="#05142f" /></g></g>
    {/* gear penurun 36 gigi dan piring engkol */}
    <g transform={`translate(${MX + 186} ${MY + 30}) rotate(${-ro / 3 + 5})`} opacity={0.95}><path d={gear(36, 142, 130)} fill="#0a2452" fillOpacity={0.75} stroke={CY_} strokeWidth={3} />{arr(6, (i) => <circle key={i} cx={84 * Math.cos(i * 1.0472)} cy={84 * Math.sin(i * 1.0472)} r={24} fill="none" stroke={B} strokeWidth={5} />)}<circle r={40} fill="none" stroke={CY_} strokeWidth={6} /></g>
    <g transform={`translate(${MX + 186} ${MY + 30}) rotate(${t * 360})`}><circle r={246} fill="none" stroke={CY_} strokeWidth={3} opacity={0.6} /><path d={gear(48, 262, 250)} fill="none" stroke={CY_} strokeWidth={3} opacity={0.8} /><path d="M-22 0L-14 330H14L22 0ZM-22 0L-14 -330H14L22 0Z" fill={CY_} fillOpacity={0.2} stroke="#fff" strokeWidth={4} /><rect x={-66} y={322} width={132} height={28} rx={8} fill="none" stroke="#fff" strokeWidth={4} /><rect x={-66} y={-350} width={132} height={28} rx={8} fill="none" stroke="#fff" strokeWidth={4} /><circle r={24} fill="#fff" /></g>
    {/* panel */}
    <g transform="translate(1440 250)"><path d="M0 0H360V-60M0 0V470H360" stroke={B} strokeWidth={4} fill="none" opacity={0.7} /><path d="M36 190A112 112 0 1 1 250 190" stroke={B} strokeWidth={20} fill="none" opacity={0.35} strokeLinecap="round" /><path d="M36 190A112 112 0 1 1 250 190" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeDasharray={`${300 + 90 * wave(t, 2)} 900`} />{arr(5, (i) => <g key={i}><rect x={30} y={280 + i * 36} width={290} height={12} rx={6} fill={B} opacity={0.3} /><rect x={30} y={280 + i * 36} width={150 + 110 * wave(t, 1 + (i % 3), i * 0.17)} height={12} rx={6} fill={i % 2 ? '#fff' : CY_} /></g>)}</g>
    {rnd(5, 60, (r, i) => { const q = mod(r() + t * (1 + (i % 2))); return <circle key={i} cx={r() * 1920} cy={1080 - q * 1120} r={1.5 + r() * 3} fill={CY_} opacity={0.6 * Math.sin(Math.PI * q)} />; })}
  </S>;
};
