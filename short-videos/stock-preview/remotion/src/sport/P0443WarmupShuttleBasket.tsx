import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulse, TAU, useT, W, wave} from '../lib';
import {mod, lerp, rnd, arr, F, Shuttle, Svg} from './bm';

const SL = arr(15, (i) => { const q = rnd(i + 20), r = i < 5 ? 0 : i < 10 ? 1 : 2; return {x: 1120 + (i % 5) * 118 + (q() - 0.5) * 44 + (r === 1 ? 30 : 0), y: 560 - r * 50 + Math.abs((i % 5) - 2) * 16, a: -120 + q() * 60 + ((i % 5) - 2) * 18, sp: q()}; });
export const P0443WarmupShuttleBasket: React.FC = () => {
  const t = useT(), n = 4, B = <g><path d="M1020 560H1680L1610 930Q1606 950 1586 950H1114Q1094 950 1090 930Z" fill="#e8b27c" />{arr(8, (r) => arr(17, (i) => { const y = 582 + r * 46, k = (y - 560) / 390, x0 = lerp(1026, 1094, k), x1 = lerp(1674, 1606, k), w = (x1 - x0) / 17; return <path key={`${r}${i}`} d={`M${F(x0 + i * w + 3)} ${y + 20}Q${F(x0 + (i + 0.5) * w)} ${(i + r) % 2 ? y - 6 : y + 6} ${F(x0 + (i + 1) * w - 3)} ${y + 20}V${y + 28}Q${F(x0 + (i + 0.5) * w)} ${(i + r) % 2 ? y + 46 : y + 34} ${F(x0 + i * w + 3)} ${y + 28}Z`} fill={(i + r) % 2 ? '#f4c995' : '#c98a55'} />; }))}<rect x={1002} y={540} width={696} height={44} rx={22} fill="#d99a62" /><path d={arr(28, (i) => `M${1016 + i * 24.5} 582l16 -40`).join('')} stroke="#b9784a" strokeWidth={6} /></g>;
  return (
    <AbsoluteFill><Svg bg="#cfe9f2">
      <rect width={W} height={760} fill="#cdebf3" /><path d={arr(9, (i) => `M${i * 260 - 80} 0h120v760h-120Z`).join('')} fill="#fff" opacity={0.25} /><rect y={740} width={W} height={340} fill="#a8dcc4" /><path d="M0 860H1920M420 760L160 1080" stroke="#fff" strokeWidth={14} opacity={0.9} /><rect y={724} width={W} height={20} fill="#f7d9c4" />
      <ellipse cx={1350} cy={956} rx={360} ry={30} fill="#5f9f86" opacity={0.4} /><path d="M1040 560C1060 250 1640 250 1660 560" fill="none" stroke="#c98a55" strokeWidth={28} /><path d="M1040 560C1060 250 1640 250 1660 560" fill="none" stroke="#f4c995" strokeWidth={10} strokeDasharray="22 18" />
      {SL.slice().reverse().map((s, i) => <Shuttle key={i} x={s.x} y={s.y + 4 * pulse(mod(t * n), 0.72, 0.08) * (i % 2 ? 1 : -1)} s={1.75} rot={s.a + 180 + 2 * wave(t, 1, s.sp)} tilt={0.35} spin={s.sp * 6} pal={{v2: '#c8d9e6', ln: '#a5b9ca', band: ['#ff9aa2', '#7ec8e3', '#ffd48a'][i % 3]}} />)}
      {arr(n, (i) => { const u = mod(t + i / n) * 1.25; if (u > 1) return null; const x = lerp(-120, 1360, u), y = 560 - 620 * (1 - (2 * u - 1) ** 2) * 0.75 - 60 * u, dy = (2 * (2 * u - 1) * 2) * 620 * 0.75 - 60, ang = (Math.atan2(dy, 1480) * 360) / TAU; return <Shuttle key={i} x={x} y={y} s={1.75} rot={ang} tilt={0.25} spin={TAU * u * 2} pal={{v2: '#c8d9e6', ln: '#a5b9ca', band: '#ff9aa2'}} />; })}
      {B}
      <g transform="translate(330 850)"><ellipse cy={104} rx={230} ry={18} fill="#5f9f86" opacity={0.4} /><Shuttle x={-90} y={46} s={2.1} rot={160} tilt={0.35} spin={0.4} pal={{v2: '#c8d9e6', ln: '#a5b9ca', band: '#7ec8e3'}} /><rect x={70} y={-190} width={104} height={292} rx={20} fill="#ffb7b2" /><rect x={70} y={-190} width={104} height={48} rx={16} fill="#fff" /><path d="M70 -60H174V20H70Z" fill="#fff" opacity={0.6} /><rect x={82} y={-130} width={12} height={220} rx={6} fill="#fff" opacity={0.5} /></g>
    </Svg></AbsoluteFill>
  );
};
