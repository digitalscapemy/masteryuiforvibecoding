import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, mod, P2, rnd, S} from './kit1720';

/** Lukisan garis hangat: basikal gerai kopi di garisan mula, kopi menitis dan wap berpintal. */
export const P0933CoffeeBike: React.FC = () => {
  const t = useT(), GY = 880, K = '#4a2c1e', T = '#2f8f88', CR = '#fff6e6', BR = '#b8794a';
  const ln = {stroke: K, strokeWidth: 6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const steam = (x: number, y: number, h: number, p: number, k: React.Key) => <g key={k}>{[-1, 0, 1].map((j) => { const pts = arr(13, (i) => [x + j * 20 + (6 + i * 2.4) * Math.sin(i * 0.72 - t * 6.2832 * 3 + j + p), y - (i / 12) * h] as P2); return <path key={j} d={C(pts)} stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="120 90" strokeDashoffset={-t * 210 * 2 - j * 60} opacity={0.5} />; })}</g>;
  const cup = (x: number, y: number, s: number, k: React.Key, c = CR) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 -70H34L26 0H-26Z" fill={c} {...ln} /><path d="M-31 -48H31L28 -20H-28Z" fill={BR} stroke={K} strokeWidth={4} /><path d="M-39 -82H39V-68H-39Z" fill={K} /></g>;
  return <S bg="#f9e7cd">
    <circle cx={1440} cy={420} r={190 + 4 * wave(t, 1)} fill="#ffcf8f" /><circle cx={1440} cy={420} r={246 + 8 * wave(t, 1, 0.2)} fill="none" stroke="#ffcf8f" strokeWidth={8} strokeDasharray="4 34.64" strokeLinecap="round" transform={`rotate(${t * 360} 1440 420)`} />
    {/* dataran */}
    <g stroke="#cfa37c" strokeWidth={5} fill="none" strokeLinejoin="round"><path d="M-10 760H130V520L210 440L290 520V760H380V580H560V760H620V470H780V760M1160 760V560H1340V760H1400V490L1490 420L1580 490V760H1680V600H1930" />{arr(5, (i) => <path key={i} d={`M${650 + (i % 3) * 42} ${510 + Math.floor(i / 3) * 90}v40h22v-40z`} />)}<path d="M184 760V660Q210 626 236 660V760M1462 760V650Q1490 616 1518 650V760" />{arr(4, (i) => <path key={i} d={`M${400 + i * 42} 620v44h22v-44zM${1190 + i * 38} 600v44h20v-44z`} />)}</g>
    <path d="M-10 760H1930V1090H-10Z" fill="#f0d3ae" /><path d="M-10 760H1930" {...ln} strokeWidth={5} />
    {arr(13, (i) => [0, 1].map((j) => (i + j) % 2 ? null : <path key={i + '-' + j} d={`M${120 + i * 130 - j * 24} ${952 + j * 54}h130l-26 54h-130z`} fill={K} opacity={0.85} />))}<path d="M96 1006L120 952H1830M46 1060H1760" stroke={K} strokeWidth={4} fill="none" />
    {/* gerbang mula */}
    <path d="M250 900V210M1690 900V210" {...ln} strokeWidth={20} stroke={T} /><path d={C([[250, 236], [600, 262 + 5 * wave(t, 2)], [960, 270 + 7 * wave(t, 2)], [1330, 262 + 5 * wave(t, 2)], [1690, 236]])} stroke={K} strokeWidth={5} fill="none" />{arr(19, (i) => { const x = 292 + i * 75, y = 240 + 32 * Math.sin(((x - 250) / 1440) * 3.14), w = 8 * wave(t, 4, i * 0.08); return <path key={i} d={`M${x - 30} ${y}H${x + 30}L${x + w} ${y + 66}Z`} fill={[T, CR, '#e2894f'][i % 3]} stroke={K} strokeWidth={4} strokeLinejoin="round" />; })}<path d="M214 210H286M1654 210H1726M226 900H274M1666 900H1714" {...ln} strokeWidth={13} />
    <ellipse cx={960} cy={GY + 10} rx={520} ry={16} fill="#d9ac7d" />
    <Bike x={760} y={GY} s={1.62} kind="city" a={2 * wave(t, 2)} k={34} n={18} fender={K} c={{f: T, tire: K, rim: CR, sp: '#a97b57', seat: BR, bar: BR, metal: '#a97b57'}} />
    {/* kotak kopi hadapan */}
    <g transform={`translate(0 ${GY})`}><path d="M1000 -210H1060L1090 -140H1330" {...ln} strokeWidth={15} fill="none" /><g transform="translate(1290 -106)"><circle r={99} fill="none" stroke={K} strokeWidth={14} /><circle r={86} fill="none" stroke={CR} strokeWidth={7} />{arr(16, (i) => <path key={i} d="M0 0V-84" stroke="#a97b57" strokeWidth={3} transform={`rotate(${i * 22.5})`} />)}<circle r={15} fill={K} /></g>
      <path d="M1070 -400H1520V-160H1070Z" fill={BR} {...ln} /><path d="M1040 -430H1550V-396H1040Z" fill={CR} {...ln} />{arr(5, (i) => <path key={i} d={`M${1160 + i * 90} -392V-164`} stroke={K} strokeWidth={3} opacity={0.5} />)}<g transform="translate(1295 -278)"><ellipse rx={54} ry={70} fill={K} transform="rotate(28)" /><path d="M-26 52Q-20 4 2 -4T28 -52" stroke={BR} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      {/* mesin dan dripper */}<path d="M1080 -430V-640Q1080 -664 1104 -664H1266Q1290 -664 1290 -640V-580H1150V-430Z" fill={T} {...ln} /><circle cx={1124} cy={-610} r={19} fill={CR} {...ln} strokeWidth={4} /><path d="M1124 -610L1135 -621" stroke={K} strokeWidth={4} transform={`rotate(${40 * wave(t, 2)} 1124 -610)`} /><path d="M1190 -580H1260V-556H1190ZM1210 -556V-540H1240V-556" fill="#a97b57" {...ln} strokeWidth={4} /><path d="M1076 -660Q1180 -690 1294 -660" {...ln} fill="none" />{cup(1225, -434, 0.86, 'm')}
      {arr(3, (i) => { const q = mod(t * 6 + i / 3); return <path key={i} d="M0 -9Q8 3 0 8Q-8 3 0 -9Z" fill={K} transform={`translate(1225 ${-534 + 34 * q * q}) scale(${q < 0.12 ? q / 0.12 : 1})`} />; })}
      <path d="M1352 -560H1492L1436 -496H1408Z" fill={CR} {...ln} /><path d="M1390 -490H1454L1478 -434H1366Z" fill="#e7c9a2" {...ln} /><path d={`M1376 -458H1468L1478 -434H1366Z`} fill={K} />{arr(2, (i) => { const q = mod(t * 7 + i / 2); return <circle key={i} cx={1422} cy={-494 + 34 * q * q} r={5} fill={K} />; })}
      {steam(1422, -575, 170, 1, 'a')}{steam(1180, -690, 190, 2, 'b')}</g>
    {cup(560, 948, 0.9, 'f1')}{cup(470, 968, 0.9, 'f2', T)}{steam(560, 850, 120, 0.5, 's1')}{steam(470, 870, 120, 1.7, 's2')}
    {rnd(7, 16, (r, i) => { const x = 340 + r() * 1240, y = 330 + r() * 90 + 16 * wave(t, 1, r()); return i > 8 ? null : <g key={i} transform={`translate(${x} ${y}) rotate(${360 * t * (i % 2 ? 1 : -1) + r() * 360})`}><ellipse rx={11} ry={16} fill={K} /><path d="M-2 12Q3 0 2 -12" stroke={BR} strokeWidth={3} fill="none" /></g>; })}
  </S>;
};
