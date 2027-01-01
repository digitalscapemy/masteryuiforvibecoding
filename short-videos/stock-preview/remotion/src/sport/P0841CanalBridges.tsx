import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, L, mod, P2, rnd, S} from './kit1720';

/** Line art berwarna: basikal menyeberangi jambatan lengkung terusan, pantulan bergetar. */
const IK = '#27323c', HC = ['#c65b41', '#e9dcc0', '#3f7d7a', '#d98e4f', '#8f3f35', '#f2ead6', '#547a95'];
const HS = rnd(6, 13, (r, i) => ({x: -20 + i * 152, h: 330 + r() * 130, c: HC[i % 7], g: i % 3, k: r()}));
const by = (x: number) => 690 - 118 * Math.max(0, 1 - ((x - 960) / 700) ** 2);
export const P0841CanalBridges: React.FC = () => {
  const t = useT();
  const houses = HS.map((h, i) => { const y = 640 - h.h, w = 148; return <g key={i} stroke={IK} strokeWidth={4} strokeLinejoin="round"><path d={`M${h.x} 640V${y}H${h.x + w}V640Z`} fill={h.c} />{h.g === 0 ? <path d={L([[h.x, y], [h.x, y - 26], [h.x + 24, y - 26], [h.x + 24, y - 52], [h.x + 48, y - 52], [h.x + 48, y - 78], [h.x + 100, y - 78], [h.x + 100, y - 52], [h.x + 124, y - 52], [h.x + 124, y - 26], [h.x + w, y - 26], [h.x + w, y]], true)} fill={h.c} /> : h.g === 1 ? <path d={`M${h.x} ${y}C${h.x + 20} ${y - 10} ${h.x + 24} ${y - 50} ${h.x + 44} ${y - 60}Q${h.x + 74} ${y - 110} ${h.x + 104} ${y - 60}C${h.x + 124} ${y - 50} ${h.x + 128} ${y - 10} ${h.x + w} ${y}Z`} fill={h.c} /> : <path d={`M${h.x - 6} ${y}L${h.x + w / 2} ${y - 84}L${h.x + w + 6} ${y}Z`} fill="#6b4038" />}
    {arr(3, (r) => arr(3, (q) => <g key={r + '-' + q}><rect x={h.x + 16 + q * 42} y={y + 26 + r * 84} width={32} height={54} fill={(r * 3 + q + i) % 4 === 0 ? '#ffe3a1' : '#cfe3e6'} strokeWidth={3} /><path d={`M${h.x + 32 + q * 42} ${y + 26 + r * 84}v54M${h.x + 16 + q * 42} ${y + 48 + r * 84}h32`} strokeWidth={2.5} /></g>))}<path d={`M${h.x + 54} 640V576H${h.x + 94}V640`} fill={IK} /></g>; });
  return <S bg="#f4ecd9">
    <circle cx={1560} cy={130} r={66} fill="#f2c14e" /><g stroke={IK} strokeWidth={3} fill="#fff">{arr(3, (i) => <path key={i} d="M-110 24C-120 -6 -80 -18 -60 -4C-50 -40 10 -40 20 -8C50 -24 90 -4 80 24Z" transform={`translate(${mod(i / 3 + t) * 2300 - 190} ${70 + i * 38}) scale(${0.7 + i * 0.2})`} />)}</g>
    {houses}
    <g><g transform="translate(0 1330) scale(1 -1)" opacity={0.5}>{houses}</g><rect y={690} width={1920} height={400} fill="#4f9a98" opacity={0.55} />
      {rnd(4, 84, (r, i) => { const y = 700 + (i / 84) * 372, w = 50 + r() * 190; return <path key={i} d={`M${r() * 1950 - 60 + 46 * wave(t, 1 + (i % 2), r())} ${y}q${w / 4} ${-6 - (i / 84) * 5} ${w / 2} 0t${w / 2} 0`} stroke={i % 3 ? '#e9f3ec' : IK} strokeWidth={i % 3 ? 5 : 3} fill="none" strokeLinecap="round" opacity={0.75} />; })}</g>
    <path d="M-20 636H1940V694H-20Z" fill="#c9b18b" stroke={IK} strokeWidth={4} />{arr(33, (i) => <path key={i} d={`M${i * 60} ${i % 2 ? 636 : 664}v28`} stroke={IK} strokeWidth={2.5} />)}<path d="M-20 664H1940" stroke={IK} strokeWidth={2.5} />
    {/* bot di belakang jambatan */}
    <g transform={`translate(${1000 - 0 + 620 * wave(t, 1)} ${862 + 5 * wave(t, 3)})`} stroke={IK} strokeWidth={4}><path d="M-190 0H200Q180 56 130 56H-140Q-184 50 -190 0Z" fill="#c65b41" /><path d="M-110 0V-52H70V0Z" fill="#f2ead6" />{arr(4, (i) => <rect key={i} x={-98 + i * 42} y={-40} width={28} height={24} fill="#cfe3e6" strokeWidth={3} />)}<path d="M-124 -52H84V-64H-124Z" fill="#3f7d7a" />{arr(5, (i) => <circle key={i} cx={90 + i * 20} cy={-8} r={11} fill={i % 2 ? '#e7798c' : '#7fae5e'} strokeWidth={2.5} />)}</g>
    {/* jambatan */}
    <path d={C(arr(21, (i) => [200 + i * 76, by(200 + i * 76)] as P2)) + `L1720 760V1010H1560C1500 800 1300 760 1260 1010H1190C1160 720 760 720 730 1010H660C620 760 420 800 360 1010H200Z`} fill="#b9654a" stroke={IK} strokeWidth={5} strokeLinejoin="round" />
    {[[960, 790, 232], [1410, 870, 152], [510, 870, 152]].map(([x, y, r], k) => <g key={k} stroke={IK} strokeWidth={3}>{arr(13, (i) => { const a = Math.PI + (i / 12) * Math.PI; const q = (r as number); return <path key={i} d={`M${(x as number) + q * Math.cos(a)} ${(y as number) + 176 * (k ? 0.7 : 1.06) * Math.sin(a) + (k ? 70 : 168)}l${26 * Math.cos(a)} ${26 * Math.sin(a)}`} />; })}</g>)}
    <path d={C(arr(21, (i) => [180 + i * 78, by(180 + i * 78) + 10] as P2))} stroke="#f2ead6" strokeWidth={20} fill="none" /><path d={C(arr(21, (i) => [180 + i * 78, by(180 + i * 78)] as P2))} stroke={IK} strokeWidth={5} fill="none" /><path d={C(arr(21, (i) => [180 + i * 78, by(180 + i * 78) + 21] as P2))} stroke={IK} strokeWidth={4} fill="none" />
    {arr(5, (i) => { const q = mod(i / 5 + t), x = -180 + q * 2280, r = Math.atan2(by(x + 20) - by(x - 20), 40) * 57.3; return <Bike key={i} x={x} y={by(x) + 2} s={0.84} rot={r} kind={i % 2 ? 'city' : 'road'} fender={i % 2 ? IK : undefined} a={q * 360 * 4} k={q * 360 * 2 + i * 50} n={12} c={{f: ['#f2c14e', '#3f7d7a', '#f2ead6', '#c65b41', '#547a95'][i], tire: IK, rim: '#f2ead6', sp: IK, seat: '#6b4038', bar: IK}} />; })}
    {/* pagar jambatan */}
    <path d={C(arr(21, (i) => [180 + i * 78, by(180 + i * 78) - 62] as P2))} stroke={IK} strokeWidth={7} fill="none" />{arr(27, (i) => <path key={i} d={`M${190 + i * 60} ${by(190 + i * 60)}v-62`} stroke={IK} strokeWidth={4} />)}{[420, 1500].map((x, k) => <g key={k} stroke={IK} strokeWidth={4}><path d={`M${x} ${by(x)}V${by(x) - 210}`} strokeWidth={9} /><path d={`M${x - 22} ${by(x) - 210}h44l-8 -52h-28z`} fill="#ffe3a1" /><path d={`M${x - 24} ${by(x) - 262}l24 -24l24 24z`} fill={IK} /></g>)}
    {arr(7, (i) => <circle key={i} cx={830 + i * 44} cy={by(830 + i * 44) - 30 + 3 * wave(t, 2, i * 0.15)} r={17} fill={['#e7798c', '#7fae5e', '#f2c14e'][i % 3]} stroke={IK} strokeWidth={3} />)}
  </S>;
};
