import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, L, mod, S} from './kit1720';

/** Rumah pelancar ujian masa gaya art deco, basikal aero meluncur turun tanjakan. */
const AU = '#d9a441', CR = '#f3e3bf', BK = '#10191f', TE = '#1f6f6d';
export const P0808TrialRamp: React.FC = () => {
  const t = useT();
  const pos = (q: number) => { const s = q * q * 2700 + q * 260 - 190; return s < 900 ? {x: 420 + s * 0.94, y: 560 + s * 0.342, r: 20} : s < 1000 ? {x: 1266 + (s - 900) * 0.97, y: 868 + (s - 900) * 0.2, r: 20 * (1 - (s - 900) / 100)} : {x: 1363 + s - 1000, y: 888, r: 0}; };
  return <S bg={BK}>
    <defs><G id="g" s={[[0, '#f6d98a'], [0.5, AU], [1, '#8f6420']]} /><G id="t" s={[[0, '#2b8d88'], [1, '#0f3d40']]} /><G id="k" s={[[0, '#0b1318'], [1, '#173039']]} /></defs>
    <rect width={1920} height={1080} fill="url(#k)" />
    {/* sinar kipas */}
    <g transform={`translate(420 560) rotate(${t * 30})`}>{arr(24, (i) => <path key={i} d="M0 0L2100 -140V140Z" fill={i % 2 ? '#1b444b' : '#132c34'} transform={`rotate(${i * 15})`} opacity={0.9} />)}</g>
    {arr(5, (i) => <circle key={i} cx={420} cy={560} r={330 + i * 62} fill="none" stroke={AU} strokeWidth={i % 2 ? 2 : 6} opacity={0.5 - i * 0.07} />)}
    {/* menara kota geometri */}
    {[[980, 300, 90], [1100, 220, 110], [1250, 340, 90], [1380, 150, 120], [1540, 280, 100], [1680, 200, 110], [1830, 320, 100]].map(([x, y, w], i) => <g key={i} opacity={0.95}><path d={`M${x} 900V${y + 60}H${x + 14}V${y + 30}H${x + 28}V${y}H${x + w - 28}V${y + 30}H${x + w - 14}V${y + 60}H${x + w}V900Z`} fill="#0d2329" stroke={AU} strokeWidth={2.5} /><path d={`M${x + w / 2} ${y}V${y - 60}`} stroke={AU} strokeWidth={4} /><path d={L(arr(9, (k) => [x + 22 + (k % 2) * (w - 44), y + 90 + k * 50]))} fill="none" stroke={AU} strokeWidth={1.5} opacity={0.45} />{arr(3, (k) => <rect key={k} x={x + 20 + k * (w - 40) / 3 + 3} y={y + 70} width={8} height={800 - y} fill={AU} opacity={0.16 + 0.12 * wave(t, 1, i * 0.2 + k * 0.1)} />)}</g>)}
    <rect y={888} width={1920} height={192} fill="#0b1115" /><path d="M0 888H1920" stroke={AU} strokeWidth={8} /><path d="M0 906H1920" stroke={AU} strokeWidth={2} />{arr(17, (i) => <path key={i} d={`M${i * 130 - 60} 1080L${i * 110 + 90} 922H${i * 110 + 140}L${i * 130 + 10} 1080Z`} fill={TE} opacity={0.3} />)}
    {/* tanjakan */}
    <path d="M420 560L1266 868L1363 888H420Z" fill="url(#t)" stroke={AU} strokeWidth={6} />{arr(13, (i) => <path key={i} d={`M${470 + i * 64} 888V${560 + (50 + i * 64) * 0.364}`} stroke={AU} strokeWidth={3} opacity={0.6} />)}<path d="M420 556L1266 864L1363 886" fill="none" stroke="url(#g)" strokeWidth={16} />
    {/* basikal dalam dan luar rumah */}
    {arr(3, (i) => { const q = mod(t + i / 3) * 1.4; const p = pos(q); return p.x < 2400 ? <g key={i}><Bike x={p.x} y={p.y} s={0.98} kind="aero" rot={p.r} a={((p.x - 420) / 98) * 57.3} k={((p.x - 420) / 98) * 20} disc={AU} c={{f: CR, tire: '#050809', rim: '#26343a', bar: CR, seat: AU, metal: AU}} /></g> : null; })}
    {/* rumah */}
    <path d="M60 888V330H110V270H170V216H420V888Z" fill="#12262c" stroke={AU} strokeWidth={6} /><path d="M420 216H486V300H470V540H420Z" fill="url(#g)" />
    <path d="M60 560H440V580H60Z" fill="url(#g)" /><path d="M60 330H420M110 270H420" stroke={AU} strokeWidth={4} />
    {arr(7, (i) => <path key={i} d={`M${200 + i * 32} 216V${150 - (3 - Math.abs(3 - i)) * 28}H${220 + i * 32}V216Z`} fill="url(#g)" opacity={0.75 + 0.25 * wave(t, 2, i * 0.12)} />)}
    {arr(4, (i) => <g key={i}><path d={`M${92 + i * 80} 858V660L${124 + i * 80} 620L${156 + i * 80} 660V858Z`} fill="url(#t)" stroke={AU} strokeWidth={3} /><path d={`M${124 + i * 80} 640V858`} stroke={AU} strokeWidth={2} /></g>)}
    <path d="M240 540V400A90 90 0 0 1 420 400V540Z" fill="#060c0f" stroke="url(#g)" strokeWidth={10} /><path d="M264 540V404A66 66 0 0 1 396 404" fill="none" stroke={AU} strokeWidth={3} />{arr(5, (i) => <circle key={i} cx={100 + i * 0} cy={380 + i * 34} r={10} fill={mod(t * 3) * 5 > i ? '#ffe7a8' : '#4b3b1a'} stroke={AU} strokeWidth={2} />)}
    <path d="M26 26H1894V1054H26Z" fill="none" stroke={AU} strokeWidth={6} /><path d="M44 44H1876V1036H44Z" fill="none" stroke={AU} strokeWidth={2} />
  </S>;
};
