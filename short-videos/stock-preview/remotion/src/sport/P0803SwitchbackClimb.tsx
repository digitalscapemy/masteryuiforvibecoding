import React from 'react';
import {useT, wave} from '../lib';
import {along, arr, Bike, C, G, L, mod, P2, rnd, S, spl} from './kit1720';

/** Gunung berlapis dengan jalan liku-liku; basikal kecil mendaki tanpa henti. */
const KEY: P2[] = [[700, 1110], [1120, 1030], [1560, 968], [1700, 930], [1600, 892], [1180, 850], [960, 808], [1060, 768], [1450, 728], [1590, 692], [1500, 656], [1200, 622], [1090, 590], [1170, 560], [1400, 528], [1470, 500], [1400, 474], [1250, 446], [1210, 420], [1270, 396], [1345, 366], [1330, 330]];
const ROAD = spl(KEY, 14), COL = ['#e63946', '#ffb703', '#219ebc', '#ffffff', '#8338ec', '#fb5607', '#06d6a0'];
const TREES = rnd(9, 210, (r) => { const y = 560 + r() * 520; return {x: 520 + r() * 1480, y, s: 0.35 + (y - 560) / 620, k: r()}; }).filter((a) => ROAD.every((p) => Math.abs(p[0] - a.x) > 30 * a.s + 30 || p[1] < a.y - 74 * a.s - 26 || p[1] > a.y + 26)).sort((a, b) => a.y - b.y);
const w = (y: number) => 9 + ((y - 320) / 780) * 52;
export const P0803SwitchbackClimb: React.FC = () => {
  const t = useT(), left = ROAD.map((p, i) => { const q = ROAD[Math.min(i + 1, ROAD.length - 1)], o = ROAD[Math.max(0, i - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]); return [p[0] - Math.sin(a) * w(p[1]) * 0.5, p[1] + Math.cos(a) * w(p[1]) * 0.36] as P2; }), right = ROAD.map((p, i) => [2 * p[0] - left[i][0], 2 * p[1] - left[i][1]] as P2);
  return <S bg="#a9d6e5">
    <defs><G id="s" s={[[0, '#5fa8d3'], [0.7, '#cae9ff'], [1, '#fff3d6']]} /><G id="m" s={[[0, '#eef3f6'], [0.16, '#c9d3d8'], [0.34, '#8ea88c'], [1, '#3f7d4e']]} v={[0, 0, 0.15, 1]} /><G id="d" s={[[0, '#7f97a3'], [0.35, '#5c8168'], [1, '#255c3a']]} /><G id="f" s={[[0, '#7fae9f'], [1, '#b9d8c9']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    <circle cx={430} cy={250} r={86} fill="#fff6d8" />
    {[[260, 190, 1, 0], [820, 120, 0.7, 0.4], [1700, 230, 0.9, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 50 * wave(t, 1, p)} ${y}) scale(${s})`} fill="#fff" opacity={0.92}><path d="M-170 40C-190 0 -120 -20 -100 0C-90 -60 10 -70 30 -20C60 -50 130 -30 120 10C170 0 190 40 160 40Z" /></g>)}
    <path d={L([[0, 620], [150, 480], [260, 560], [420, 390], [560, 540], [700, 450], [900, 600], [1920, 620], [1920, 1080], [0, 1080]], true)} fill="url(#f)" />
    <path d={L([[0, 760], [230, 610], [420, 720], [640, 560], [820, 690], [1000, 640], [1920, 700], [1920, 1080], [0, 1080]], true)} fill="#6fa287" />
    {/* gunung utama */}
    <path d={L([[330, 1090], [560, 870], [760, 720], [880, 560], [1040, 400], [1130, 330], [1240, 180], [1310, 120], [1400, 210], [1480, 300], [1600, 380], [1710, 540], [1840, 640], [1960, 800], [1960, 1090]], true)} fill="url(#m)" />
    <path d={L([[1310, 120], [1400, 210], [1480, 300], [1600, 380], [1710, 540], [1840, 640], [1960, 800], [1960, 1090], [1620, 1090], [1760, 900], [1640, 800], [1680, 660], [1530, 560], [1540, 430], [1400, 350], [1390, 250]], true)} fill="url(#d)" opacity={0.75} />
    <path d={L([[1240, 180], [1310, 120], [1400, 210], [1440, 256], [1380, 240], [1350, 290], [1310, 230], [1270, 280], [1200, 236]], true)} fill="#fff" />
    {/* jalan */}
    <path d={L(ROAD.map(([x, y]) => [x + 3, y + w(y) * 0.42]))} fill="none" stroke="#2b4d3c" strokeOpacity={0.45} strokeWidth={22} strokeLinejoin="round" />
    <path d={L([...left, ...right.reverse()], true)} fill="#5b6470" stroke="#e9ecef" strokeWidth={3} strokeLinejoin="round" />
    <path d={L(ROAD)} fill="none" stroke="#ffe8a3" strokeWidth={2.5} strokeDasharray="14 14" opacity={0.8} />
    {(() => { const bs = arr(16, (i) => { const q = mod(t + i / 16), [x, y, a] = along(ROAD, q * 0.985 + 0.01); return {i, q, x, y, a}; }); return [...TREES.map((a) => ({y: a.y, e: <g key={'t' + a.x} transform={`translate(${a.x} ${a.y}) scale(${a.s}) skewX(${1.6 * wave(t, 2, a.k)})`}><path d="M0 -72L22 -8H-22Z" fill={a.k > 0.5 ? '#2d6a4f' : '#1f5a41'} /><path d="M0 -72L22 -8H4Z" fill="#12402c" opacity={0.5} /><rect x={-3} y={-9} width={6} height={12} fill="#5a3e2b" /></g>})), ...bs.map((b) => ({y: b.y + 6, e: <g key={'b' + b.i} opacity={Math.min(1, b.q * 30, (1 - b.q) * 30)}><ellipse cx={b.x} cy={b.y + 4} rx={w(b.y) * 0.9} ry={3} fill="#000" opacity={0.3} /><Bike x={b.x} y={b.y + 4} s={w(b.y) / 130} flip={Math.cos(b.a) < 0} rot={Math.cos(b.a) < 0 ? -Math.atan2(-Math.sin(b.a), -Math.cos(b.a)) * 57.3 : b.a * 57.3} a={t * 360 * 14} k={t * 360 * 6 + b.i * 50} n={8} c={{f: COL[b.i % 7], tire: '#14181d', seat: '#111'}} /></g>}))].sort((a, b) => a.y - b.y).map((a) => a.e); })()}
    <path d={C([[-20, 940], [200, 900], [420, 960], [640, 1040], [800, 1100], [-20, 1100]]) + 'Z'} fill="#1f5a41" />
    {rnd(3, 16, (r, i) => <path key={i} d={`M${i * 42 - 10} ${985 + r() * 50}l26 -${90 + r() * 50}l26 ${130}z`} fill={i % 2 ? '#174a34' : '#123d2b'} />)}
  </S>;
};
