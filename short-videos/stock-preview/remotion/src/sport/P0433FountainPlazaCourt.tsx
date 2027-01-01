import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, mix, arr, F, Shuttle, Grain, Svg, netFront} from './bm';

export const P0433FountainPlazaCourt: React.FC = () => {
  const t = useT(), C = {s1: '#ffb45c', s2: '#ffe2a8', b: '#1f7f86', b2: '#2fa6a0', d: '#0f4a5a', r: '#e2583a', c: '#fff1d2'};
  const jet = (x: number, h: number, w: number, p: number) => { const k = h * (0.82 + 0.18 * wave(t, 2, p)); return <g><path d={`M${x - w * 0.18} 800Q${x - w * 0.1} ${800 - k * 0.7} ${x} ${800 - k}Q${x + w * 0.1} ${800 - k * 0.7} ${x + w * 0.18} 800Z`} fill="#fff" opacity={0.85} /><path d={`M${x} ${800 - k}C${x - w * 0.5} ${800 - k * 1.05} ${x - w} ${800 - k * 0.5} ${x - w} 800M${x} ${800 - k}C${x + w * 0.5} ${800 - k * 1.05} ${x + w} ${800 - k * 0.5} ${x + w} 800M${x} ${800 - k}C${x - w * 0.3} ${800 - k} ${x - w * 0.55} ${800 - k * 0.5} ${x - w * 0.55} 800M${x} ${800 - k}C${x + w * 0.3} ${800 - k} ${x + w * 0.55} ${800 - k * 0.5} ${x + w * 0.55} 800`} fill="none" stroke="#e9ffff" strokeWidth={6} strokeDasharray="26 14" strokeDashoffset={-t * 40 * 12} opacity={0.85} /></g>; };
  const bird = (i: number) => { const u = mod(t + i / 6), x = -100 + u * 2120, y = 250 + (i % 3) * 70 + 40 * wave(t, 1, i / 6), f = wave(t, 20, i / 6) * 20; return <path key={i} d={`M${F(x + 26)} ${F(y)}q-14 -10 -26 -6L${F(x - 26)} ${F(y - f - 10)}L${F(x - 12)} ${F(y + 2)}L${F(x - 36)} ${F(y + 8)}L${F(x)} ${F(y + 10)}Z`} fill={C.c} />; };
  return (
    <AbsoluteFill><Svg bg={C.s1}>
      {arr(6, (i) => <rect key={i} y={i * 110} width={W} height={112} fill={mix(C.s1, C.s2, i / 5)} />)}<circle cx={1420} cy={420} r={150} fill={C.c} /><circle cx={1420} cy={420} r={190 + 8 * wave(t, 1)} fill={C.c} opacity={0.3} />
      <path d="M0 620C300 560 560 590 800 560V800H0ZM1120 580C1400 540 1700 560 1920 530V800H1120Z" fill="#e88f4a" />
      <g><path d="M560 800V420H1100V800Z" fill={C.b2} /><path d="M830 420H1100V800H830Z" fill={C.b} /><path d="M540 420H1120V392H540ZM560 392L830 270L1100 392Z" fill={C.c} /><path d="M830 270L1100 392H830Z" fill={C.s2} /><path d="M640 300C640 180 720 130 830 120C940 130 1020 180 1020 300Z" fill={C.b} opacity={0} />
        {arr(6, (i) => <g key={i}><rect x={592 + i * 88} y={452} width={36} height={348} fill={C.c} /><rect x={612 + i * 88} y={452} width={16} height={348} fill={C.s2} /><rect x={584 + i * 88} y={436} width={52} height={18} fill={C.c} /></g>)}<path d="M790 800V620a40 40 0 0 1 80 0V800Z" fill={C.d} /><path d="M780 330a50 50 0 1 1 100 0a50 50 0 1 1 -100 0Z" fill={C.b} /></g>
      {[[90, 360], [250, 300], [1180, 330], [1330, 250], [1500, 360], [1680, 290]].map(([x, h], i) => <g key={i}><path d={`M${x} 800V${800 - h}H${x + 150}V800Z`} fill={i % 2 ? C.r : '#f2c27a'} /><path d={`M${x + 75} 800V${800 - h}H${x + 150}V800Z`} fill="#000" opacity={0.1} /><path d={`M${x - 10} ${800 - h}H${x + 160}V${782 - h}H${x - 10}Z`} fill={C.c} />{arr(6, (k) => <path key={k} d={`M${x + 24 + (k % 2) * 66} ${800 - h + 40 + Math.floor(k / 2) * 76}v44h34v-44a17 17 0 0 0 -34 0Z`} fill={C.d} opacity={0.8} />)}</g>)}
      <rect y={796} width={W} height={290} fill="#f4cd8e" />{arr(5, (i) => <path key={i} d={`M0 ${812 + i * i * 15}H${W}`} stroke="#dba768" strokeWidth={3} />)}
      <ellipse cx={330} cy={812} rx={250} ry={34} fill={C.c} /><ellipse cx={330} cy={806} rx={220} ry={24} fill={C.b2} />{jet(330, 330, 130, 0)}{jet(210, 150, 46, 0.3)}{jet(450, 150, 46, 0.6)}
      <path d="M720 850H1720L1980 1080H520Z" fill={C.b} /><path d="M776 862H1664L1850 1066H606ZM820 862L680 1066M1620 862L1776 1066M1220 862V890M1220 980V1066M756 888H1690M660 980H1786" stroke={C.c} strokeWidth={7} fill="none" />
      <path d={netFront(690, 1750, 770, 120, t, 7, 56, 7, 8).mesh} stroke={C.d} strokeWidth={2} fill="none" opacity={0.75} /><path d={netFront(690, 1750, 770, 120, t, 7, 56, 7, 8).tape} fill={C.c} /><path d="M690 760V950M1750 760V950" stroke={C.r} strokeWidth={15} />
      {arr(6, bird)}
      <Shuttle x={470} y={1000} s={2} rot={20} tilt={0.3} spin={0.2} pal={{v: C.c, v2: '#e5b878', ln: '#b9783a', band: C.r, cork: '#fff', th: '#b9783a'}} />
    </Svg><Grain a={0.08} /></AbsoluteFill>
  );
};
