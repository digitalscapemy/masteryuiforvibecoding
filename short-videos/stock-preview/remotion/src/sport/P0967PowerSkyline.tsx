import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, G, mix, mod, rnd, S} from './kit1720';

/** Bar kuasa kayuhan menjadi bandar malam: bangunan naik turun seperti graf, basikal melintas atas bumbung. */
const N = 24, WD = 80, GY = 960;
const hh = (i: number, t: number) => 250 + 120 * Math.sin(TAU * (i / N * 2 - t)) + 62 * Math.sin(TAU * (i / N * 5 + t * 2)) + 40 * Math.sin(TAU * (i / N * 3 - t * 2 + 0.3));
export const P0967PowerSkyline: React.FC = () => {
  const t = useT(), col = (h: number) => { const q = Math.max(0, Math.min(1, (h - 90) / 370)); return q < 0.35 ? mix('#2f6bd8', '#23c4b8', q / 0.35) : q < 0.65 ? mix('#23c4b8', '#ffc53d', (q - 0.35) / 0.3) : mix('#ffc53d', '#ff4a5a', (q - 0.65) / 0.35); };
  const top = (x: number) => { const s = 130, f = (u: number) => hh(mod(u / WD - 0.5, N), t); let a = 0; for (let k = -3; k <= 3; k++) a += f(x + k * s / 3); return GY - a / 7; }, line = (x: number) => top(x) - 92;
  const bike = (p: number, c: string) => { const x = mod(t + p) * 2400 - 240, y = line(x), a = (Math.atan2(line(x + 60) - line(x - 60), 120) * 180) / Math.PI; return <Bike key={p} x={x} y={y} s={0.82} rot={a} kind="aero" a={t * 360 * 6} k={t * 360 * 4 + p * 180} n={10} deep={20} c={{f: c, tire: '#0a0f22', rim: '#e9f0ff', sp: '#8fa3d0', seat: '#e9f0ff', bar: '#e9f0ff', metal: '#8fa3d0'}} />; };
  return <S bg="#0b1230">
    <defs><G id="s" s={[[0, '#070b22'], [0.7, '#1b2560'], [1, '#4a3a8a']]} /><G id="m" r s={[[0, '#fff7d9'], [0.3, '#ffe9a8', 0.35], [1, '#ffe9a8', 0]]} /></defs><rect width={1920} height={1080} fill="url(#s)" />{rnd(3, 120, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 480} r={0.8 + r() * 1.8} fill="#fff" opacity={0.45 + 0.4 * wave(t, 2, r())} />)}<circle cx={1560} cy={190} r={210} fill="url(#m)" /><circle cx={1560} cy={190} r={64} fill="#fff7d9" />
    {arr(5, (i) => <path key={i} d={`M0 ${GY - 110 - i * 105}H1920`} stroke="#8fa3d0" strokeWidth={2} strokeDasharray="4 16" opacity={0.32} />)}{rnd(5, 30, (r, i) => <rect key={i} x={i * 66 - 20} y={GY - 150 - r() * 260} width={62} height={430} fill="#141b45" />)}
    {arr(N, (i) => { const h = hh(i, t), x = i * WD, c = col(h), y = GY - h; return <g key={i}><rect x={x + 5} y={y} width={WD - 10} height={h} fill={mix('#101738', c, 0.3)} /><rect x={x + 5} y={y} width={WD - 10} height={13} fill={c} /><rect x={x + 5} y={y} width={7} height={h} fill={c} opacity={0.75} />{arr(Math.floor((h - 34) / 36), (k) => [0, 1, 2].map((w) => <rect key={k + '-' + w} x={x + 20 + w * 17} y={GY - 32 - k * 36} width={10} height={18} fill={(i * 7 + k * 3 + w * 5) % 4 ? c : '#101738'} opacity={(i * 7 + k * 3 + w * 5) % 4 ? 0.85 : 0.6} />))}{i % 4 === 1 && <><path d={`M${x + 40} ${y}v-44`} stroke={c} strokeWidth={4} /><circle cx={x + 40} cy={y - 46} r={6} fill="#ff4a5a" opacity={0.5 + 0.5 * wave(t, 4, i * 0.1)} /></>}</g>; })}
    <path d={'M' + arr(97, (i) => `${i * 20} ${line(i * 20).toFixed(1)}`).join('L')} stroke="#5fe7ff" strokeWidth={22} fill="none" opacity={0.18} strokeLinejoin="round" /><path d={'M' + arr(97, (i) => `${i * 20} ${line(i * 20).toFixed(1)}`).join('L')} stroke="#dffaff" strokeWidth={6} fill="none" strokeLinejoin="round" />
    {bike(0.55, '#ff4a5a')}{bike(0.05, '#ffc53d')}
    <rect y={GY} width={1920} height={130} fill="#080c20" /><path d={`M0 ${GY}H1920`} stroke="#5fe7ff" strokeWidth={4} />{arr(N, (i) => { const h = hh(i, t); return <rect key={i} x={i * WD + 5} y={GY + 10} width={WD - 10} height={h * 0.2} fill={col(h)} opacity={0.16} />; })}{arr(49, (i) => <path key={i} d={`M${i * 40} ${GY}v${i % 4 ? 12 : 26}`} stroke="#8fa3d0" strokeWidth={3} />)}
  </S>;
};
