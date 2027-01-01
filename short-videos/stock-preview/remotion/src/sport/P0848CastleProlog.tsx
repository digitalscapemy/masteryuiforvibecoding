import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, lerp, mod, rnd, S, sh, sm} from './kit1720';

/** Mainan papan kayu: basikal masuk istana melalui jambatan angkat. */
const WD = (id: string, c: string) => <G id={id} s={[[0, sh(c, 0.22)], [0.45, c], [1, sh(c, -0.2)]]} v={[0, 0, 1, 1]} />;
export const P0848CastleProlog: React.FC = () => {
  const t = useT(), up = sm(0.8, 0.9, t) * (1 - sm(0.94, 1.0, t)), ang = -72 * up;
  const tow = (x: number, y: number, w: number, h: number, f: string, cone?: string, k = 0) => <g><path d={`M${x} ${y}V${y - h}H${x + w}V${y}Z`} fill="#3a2414" opacity={0.25} transform="translate(12 10)" /><rect x={x} y={y - h} width={w} height={h} fill={`url(#${f})`} />{arr(4, (i) => <path key={i} d={`M${x + 8} ${y - h + 40 + i * h * 0.24}q${w * 0.3} ${i % 2 ? 10 : -10} ${w - 16} 2`} stroke="#8a5a30" strokeWidth={3} fill="none" opacity={0.3} />)}{arr(3, (i) => <rect key={i} x={x - 8 + i * ((w + 16 - w * 0.26) / 2)} y={y - h - 34} width={w * 0.26} height={42} fill={`url(#${f})`} />)}{cone && <><path d={`M${x - 20} ${y - h - 8}L${x + w / 2} ${y - h - 170}L${x + w + 20} ${y - h - 8}Z`} fill={`url(#${cone})`} /><path d={`M${x + w / 2} ${y - h - 168}v-70`} stroke="#8a5a30" strokeWidth={8} strokeLinecap="round" /><path d={`M${x + w / 2 + 3} ${y - h - 236}Q${x + w / 2 + 34} ${y - h - 250 + 12 * wave(t, 4, k)} ${x + w / 2 + 74} ${y - h - 226 + 12 * wave(t, 4, k + 0.3)}L${x + w / 2 + 3} ${y - h - 196}Z`} fill="url(#ye)" /></>}<path d={`M${x + w / 2 - 15} ${y - h * 0.62}v-34a15 15 0 0 1 30 0v34z`} fill="#4a2b18" /></g>;
  return <S bg="#bfe0e6">
    <defs><G id="s" s={[[0, '#9fd3e0'], [1, '#f4ead0']]} />{WD('wd', '#d9a866')}{WD('re', '#d1473a')}{WD('bl', '#3b76b5')}{WD('ye', '#f0b93a')}{WD('gr', '#6fa653')}{WD('dk', '#a8703c')}</defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    {[[260, 190, 0], [820, 120, 0.4]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, p)} ${y})`}><path d="M-130 36H120A40 40 0 0 0 110 -40A60 60 0 0 0 10 -66A56 56 0 0 0 -90 -40A40 40 0 0 0 -130 36Z" fill="#3a2414" opacity={0.18} transform="translate(8 10)" /><path d="M-130 36H120A40 40 0 0 0 110 -40A60 60 0 0 0 10 -66A56 56 0 0 0 -90 -40A40 40 0 0 0 -130 36Z" fill="#fbf4e4" /></g>)}
    <path d="M-20 660C240 540 420 620 640 600S900 560 1040 640V1100H-20Z" fill="url(#gr)" />{rnd(4, 7, (r, i) => <g key={i} transform={`translate(${70 + i * 120} ${650 - r() * 40})`}><rect x={-8} y={-20} width={16} height={60} fill="url(#dk)" /><circle cy={-60} r={48} fill={`url(#${i % 2 ? 'gr' : 'ye'})`} /></g>)}
    {/* istana */}
    {tow(1150, 860, 130, 560, 'wd', 're', 0)}{tow(1710, 860, 130, 600, 'wd', 'bl', 0.5)}{tow(1370, 860, 250, 500, 'dk', undefined)}{tow(1430, 380, 120, 120, 'wd', 're', 0.3)}
    <rect x={1240} y={560} width={500} height={300} fill="url(#wd)" />{arr(7, (i) => <rect key={i} x={1240 + i * 74} y={524} width={46} height={44} fill="url(#wd)" />)}{[620, 680, 740].map((y, j) => arr(6, (i) => <path key={j + '-' + i} d={`M${1252 + i * 84 + (j % 2) * 30} ${y}h44`} stroke="#8a5a30" strokeWidth={5} opacity={0.4} strokeLinecap="round" />))}
    <path d="M1270 860V700A120 120 0 0 1 1510 700V860Z" fill="#3a2414" />
    {/* parit */}
    <rect x={-20} y={910} width={1960} height={190} fill="url(#bl)" />{arr(3, (j) => <path key={j} d={'M-120 ' + (930 + j * 46) + arr(18, () => 'q30 -22 60 0t60 0').join('')} transform={`translate(${mod(t * (j + 1)) * 120 * (j % 2 ? -1 : 1)} 0)`} stroke="#9fd0ec" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />)}
    <path d="M-20 870H860V960Q840 1000 860 1100H-20Z" fill="url(#gr)" /><path d="M-20 858H870V886H-20Z" fill="url(#wd)" /><path d="M1232 858H1940V1100H1252Q1230 1000 1246 940Z" fill="url(#dk)" />
    {/* basikal (melintas ketika jambatan turun) */}
    {arr(3, (i) => { const st = 0.02 + i * 0.13, q = (t - st) / 0.46; if (q <= 0 || q >= 1) return null; const x = lerp(-180, 1390, q); return <g key={i} opacity={1}><Bike x={x} y={862} s={0.86} a={((x + 180) / 86) * 57.3} k={((x + 180) / 86) * 24} n={10} deep={12} c={{f: ['#d1473a', '#3b76b5', '#f0b93a'][i], tire: '#4a2b18', rim: '#f3dcae', sp: '#8a5a30', seat: '#4a2b18', bar: '#4a2b18', metal: '#d9a866'}} /></g>; })}
    <path d="M1510 860V700A120 120 0 0 0 1270 700V860H1240V560H1740V860Z" fill="url(#wd)" /><path d="M1270 860V700A120 120 0 0 1 1510 700V860" stroke="#8a5a30" strokeWidth={14} fill="none" />{arr(9, (i) => { const a = Math.PI + (i / 8) * Math.PI; return <path key={i} d={`M${1390 + 130 * Math.cos(a)} ${700 + 130 * Math.sin(a)}l${26 * Math.cos(a)} ${26 * Math.sin(a)}`} stroke="#8a5a30" strokeWidth={7} />; })}
    {/* jambatan angkat + rantai */}
    <g transform={`translate(1262 872) rotate(${-ang})`}><path d="M0 -12H-404V14H0Z" fill="url(#dk)" />{arr(9, (i) => <path key={i} d={`M${-30 - i * 44} -12V14`} stroke="#6b4322" strokeWidth={5} />)}<circle r={17} fill="url(#ye)" /></g>
    {(() => { const a = (-ang * Math.PI) / 180, x = 1262 - 390 * Math.cos(a), y = 872 - 390 * Math.sin(a); return <path d={`M1286 610L${x} ${y}`} stroke="#4a2b18" strokeWidth={9} strokeDasharray="14 9" strokeLinecap="round" />; })()}
  </S>;
};
