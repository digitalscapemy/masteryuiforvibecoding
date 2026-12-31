import React from 'react';
import {f1, H, lit, mod, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Terminal bas dari atas (diagram rata serong): lapan petak; bas masuk dari jalan, parkir, keluar mengikut giliran. */
const CS = ['#2f7fd0', '#f28c28', '#f4f1e6', '#2aa58f', '#e2533a', '#f5c23a', '#5f6fd0', '#f28c28'];
const Bus: React.FC<{x: number; y: number; a: number; c: string; on: boolean}> = ({x, y, a, c, on}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}>
    <rect x={-104} y={-26} width={216} height={64} rx={12} fill="#1a2436" opacity={0.3} />
    <rect x={-110} y={-32} width={216} height={64} rx={13} fill={lit(c, -0.18)} /><rect x={-106} y={-28} width={206} height={56} rx={11} fill={c} />
    <path d="M84 -26H94Q102 -26 102 -16V16Q102 26 94 26H84Q90 0 84 -26Z" fill="#26364a" /><path d="M88 -20Q94 -20 95 -8L91 -6Q91 -14 88 -20Z" fill="#8fb4d0" />
    <rect x={-72} y={-15} width={48} height={30} rx={5} fill={lit(c, 0.35)} /><path d="M-66 -9h36M-66 -3h36M-66 3h36M-66 9h36" stroke={lit(c, -0.15)} strokeWidth={2.4} /><rect x={-4} y={-13} width={26} height={26} rx={4} fill={lit(c, 0.35)} /><rect x={38} y={-13} width={26} height={26} rx={4} fill={lit(c, 0.35)} />
    <path d="M-104 -20H78M-104 20H78" stroke={c === '#f4f1e6' ? '#2f7fd0' : '#ffffff'} strokeWidth={5} opacity={0.9} />
    <rect x={88} y={-40} width={6} height={10} rx={2} fill="#26364a" /><rect x={88} y={30} width={6} height={10} rx={2} fill="#26364a" />
    {on && <g><circle cx={104} cy={-21} r={5} fill="#fff6c8" /><circle cx={104} cy={21} r={5} fill="#fff6c8" /></g>}
    {!on && <g><circle cx={-108} cy={-21} r={4} fill="#a83a30" /><circle cx={-108} cy={21} r={4} fill="#a83a30" /></g>}
  </g>);
// petak i: pusat x, y; laluan atas lorong y=LY
const BX = (i: number) => 250 + i * 142, BY = 330, LY = 720;
const path = (i: number, u: number): [number, number, number] => {
  // u 0..1 masuk: dari kiri sepanjang lorong, belok ke atas ke petak; -> hidung ke atas
  const R = 130, x0 = -900, L1 = BX(i) - R - x0, L2 = (Math.PI / 2) * R, L3 = LY - R - BY, T = L1 + L2 + L3; const s = u * T;
  if (s < L1) return [x0 + s, LY, 0];
  if (s < L1 + L2) { const a = (s - L1) / R; return [BX(i) - R + R * Math.sin(a), LY - R + R * Math.cos(a), -a * 57.2958]; }
  return [BX(i), LY - R - (s - L1 - L2), -90];
};
const out = (i: number, u: number): [number, number, number] => {
  // undur ke bawah lalu ke hadapan ke kanan
  const R = 130, dn = LY - R - BY, L2 = (Math.PI / 2) * R, b = 0.36; 
  if (u < b) { const s = sm(u / b) * (dn + L2); if (s < dn) return [BX(i), BY + s, -90]; const a = (s - dn) / R; return [BX(i) - R + R * Math.cos(a), LY - R + R * Math.sin(a), -90 + a * 57.2958]; }
  const v = (u - b) / (1 - b); return [BX(i) - R + v * v * (3 - v) * 0.5 * 2700, LY, 0];
};
export const K495BusTerminal: React.FC = () => {
  const t = useT();
  // empat petak bergerak bergilir (jarak minimum disemak), empat lagi kekal terparkir
  const PH: Record<number, number> = {0: 0.25, 2: 0.75, 5: 0, 7: 0.5};
  const buses = times(8, (i) => { const q = i in PH ? mod(t + PH[i] + 0.1) : 0.3; const p = q < 0.2 ? path(i, 1 - (1 - q / 0.2) ** 1.8) : q < 0.4 ? path(i, 1) : q < 0.66 ? out(i, (q - 0.4) / 0.26) : ([-2000, LY, 0] as [number, number, number]); return {i, p, q, on: q < 0.18 || q > 0.38}; });
  return (
    <Svg bg="#3c4656">
      <rect width={W} height={H} fill="#424d5f" />
      <g transform="translate(120 60) rotate(-8 960 540)">
        <rect x={-500} y={-400} width={3000} height={640} fill="#d9dfe2" />{times(50, (i) => <path key={i} d={`M${-500 + i * 60} -400V240`} stroke="#c2cad0" strokeWidth={3} />)}{times(11, (i) => <path key={i} d={`M-500 ${-400 + i * 60}H2500`} stroke="#c2cad0" strokeWidth={3} />)}
        {/* bangunan terminal: bumbung bergelung */}
        <rect x={150} y={-196} width={1170} height={250} rx={10} fill="#1a2436" opacity={0.25} transform="translate(12 16)" /><rect x={150} y={-196} width={1170} height={250} rx={10} fill="#2f7fd0" />{times(13, (i) => <g key={i}><rect x={160 + i * 89} y={-186} width={82} height={230} fill={i % 2 ? '#4f9ae2' : '#3f8cd8'} /><path d={`M${160 + i * 89} -186h20v230h-20z`} fill="#8fc2f0" opacity={0.5} /></g>)}<rect x={560} y={-160} width={340} height={170} rx={8} fill="#f28c28" /><rect x={576} y={-144} width={308} height={138} rx={5} fill="#ffb050" />{times(4, (i) => <rect key={i} x={590 + i * 74} y={-128} width={58} height={106} rx={4} fill="#bfe2f5" />)}
        {times(3, (i) => <g key={i} transform={`translate(${300 + i * 60} -70)`}><circle r={24} fill="#c2cad0" /><g transform={`rotate(${f1(t * 360 * 6)})`}>{times(4, (k) => <path key={k} transform={`rotate(${k * 90})`} d="M0 0L-7 -20H7Z" fill="#5a6675" />)}</g><circle r={5} fill="#26364a" /></g>)}
        {/* kanopi pejalan + bangku + tanaman */}
        {times(8, (i) => <g key={i} transform={`translate(${BX(i)} 128)`}><rect x={-44} y={-18} width={88} height={26} rx={5} fill="#8a5a34" /><path d="M-44 -9H44M-44 0H44" stroke="#6b4426" strokeWidth={2.5} /><g transform={`translate(71 -6) rotate(${f1(5 * wave(t, 2, i * 0.17))})`}><circle r={24} fill="#c9854a" /><circle r={19} fill="#4a9a5a" />{times(7, (k) => <ellipse key={k} transform={`rotate(${k * 51.4})`} cx={14} rx={15} ry={6} fill={k % 2 ? '#6fc27a' : '#3f8f52'} />)}</g></g>)}
        {/* aspal */}
        <rect x={-500} y={200} width={3000} height={1300} fill="#4a5568" /><rect x={-500} y={188} width={3000} height={16} fill="#f5f1e2" /><path d={times(50, (i) => `M${-500 + i * 60} 188h30v16h-30z`).join('')} fill="#f5b82a" />
        {times(9, (i) => <path key={i} d={`M${BX(i) - 71} 206V452`} stroke="#ffffff" strokeWidth={7} />)}{times(8, (i) => { const b = buses[i], f = b.q > 0.17 && b.q < 0.43; return <g key={i}><path d={`M${BX(i) - 60} 210H${BX(i) + 60}V448H${BX(i) - 60}Z`} fill={f ? '#5f8a72' : '#54607a'} opacity={0.7} /><path d={`M${BX(i)} 410l-18 24h12v26h12v-26h12z`} fill="#f5b82a" /><circle cx={BX(i)} cy={176} r={9} fill={b.on ? '#ffb02a' : '#4fd08a'} stroke="#26364a" strokeWidth={4} /></g>; })}
        <path d={times(24, (i) => `M${-480 + i * 130} 800h70v9h-70z`).join('')} fill="#f5f1e2" /><path d={times(4, (i) => `M${-60 + i * 520} 712h64v-16l34 24l-34 24v-16h-64z`).join('')} fill="#f5f1e2" opacity={0.6} />
        <rect x={-500} y={900} width={3000} height={16} fill="#f5f1e2" /><rect x={-500} y={916} width={3000} height={700} fill="#6fae7a" />{times(26, (i) => <path key={i} d={`M${-500 + i * 120} 916h60v700h-60z`} fill="#7cbb86" />)}{times(12, (i) => <g key={i} transform={`translate(${-200 + i * 190} 980)`}><circle cx={10} cy={14} r={46} fill="#1a2436" opacity={0.22} /><g transform={`rotate(${f1(4 * wave(t, 1, i * 0.21))})`}>{times(9, (k) => <path key={k} transform={`rotate(${k * 40})`} d="M0 -5Q34 -20 58 0Q34 12 0 5Z" fill={k % 2 ? '#3f8f52' : '#58ad66'} />)}</g><circle r={8} fill="#8a5a34" /></g>)}
        {/* bas lalu di lorong bawah */}
        {(() => { const x = -700 + mod(t + 0.55) * 3400; return <Bus x={x} y={852} a={0} c="#2aa58f" on />; })()}
        {buses.map((b) => <Bus key={b.i} x={b.p[0]} y={b.p[1]} a={b.p[2]} c={CS[b.i]} on={b.on} />)}
      </g><Vig c="#0f1828" o={0.35} />
    </Svg>
  );
};
