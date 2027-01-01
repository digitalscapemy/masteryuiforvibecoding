import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, L, mod, P2, rnd, S} from './kit1720';

/** Line art: jambatan gantung di atas kabus dengan aliran basikal. */
const RED = '#b5442f', INK = '#33454f', TX = [470, 1450], DY = 690;
const cab = (x: number) => { const [a, b] = TX; if (x < a) { const k = (x + 320) / (a + 320); return DY - 20 - 460 * k ** 1.7; } if (x > b) { const k = (2240 - x) / (2240 - b); return DY - 20 - 460 * k ** 1.7; } const k = (x - (a + b) / 2) / ((b - a) / 2); return DY - 50 - 430 * k * k; };
export const P0813BridgeStream: React.FC = () => {
  const t = useT(), vib = (x: number) => 1.6 * wave(t, 6, x / 500);
  const pts = (d: number): P2[] => arr(121, (i) => { const x = i * 16; return [x, cab(x) + d + vib(x)]; });
  return <S bg="#f4f1ea">
    <defs><G id="s" s={[[0, '#dfe9ec'], [0.6, '#f6efe2'], [1, '#f2e3d2']]} /><G id="f" s={[[0, '#f6f2ea', 0], [0.5, '#f6f2ea', 0.95], [1, '#f6f2ea', 0.5]]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />
    <circle cx={960} cy={360} r={120} fill="none" stroke={RED} strokeWidth={3} />{arr(7, (i) => <path key={i} d={`M${960 - Math.sqrt(Math.max(0, 14400 - (i * 17 + 4) ** 2))} ${364 + i * 17}H${960 + Math.sqrt(Math.max(0, 14400 - (i * 17 + 4) ** 2))}`} stroke={RED} strokeWidth={2} opacity={0.6} />)}
    {[0, 1, 2].map((j) => <path key={j} d={L(arr(61, (i) => [i * 32, 640 - j * 26 - 90 * Math.abs(Math.sin(i * 0.11 + j * 1.7)) - 26 * Math.sin(i * 0.43 + j)]))} fill="none" stroke={INK} strokeWidth={2} opacity={0.22 + j * 0.05} />)}
    {/* air */}
    {rnd(5, 70, (r, i) => { const y = 830 + (i / 70) * 250, w = 40 + r() * 200; return <path key={i} d={`M${mod(r() + t * (i % 2 ? 1 : -1)) * 2300 - 200} ${y}q${w / 4} -7 ${w / 2} 0t${w / 2} 0`} fill="none" stroke={INK} strokeWidth={2} opacity={0.35} />; })}
    {/* kabel dan penyangkut */}
    {arr(75, (i) => { const x = 20 + i * 26; return Math.abs(x - TX[0]) < 22 || Math.abs(x - TX[1]) < 22 ? null : <path key={i} d={`M${x} ${cab(x) + vib(x)}V${DY}`} stroke={RED} strokeWidth={1.8} opacity={0.75} />; })}
    <path d={L(pts(0))} fill="none" stroke={RED} strokeWidth={7} /><path d={L(pts(-10))} fill="none" stroke={INK} strokeWidth={2} />
    {TX.map((x) => <g key={x} stroke={RED} fill="none" strokeWidth={5}><path d={`M${x - 26} 960V190M${x + 26} 960V190`} /><path d={`M${x - 16} 960V200M${x + 16} 960V200`} strokeWidth={2} /><path d={`M${x - 34} 190H${x + 34}V172H${x - 34}Z`} fill="#f4f1ea" />{[250, 350, 450, 560].map((y, k) => <path key={k} d={`M${x - 26} ${y}H${x + 26}M${x - 26} ${y + 14}H${x + 26}M${x - 26} ${y + 14}L${x + 26} ${y + (k < 3 ? 100 : 110)}M${x + 26} ${y + 14}L${x - 26} ${y + (k < 3 ? 100 : 110)}`} strokeWidth={2.5} />)}<path d={`M${x - 60} 1000V950H${x + 60}V1000`} fill="#f4f1ea" stroke={INK} strokeWidth={4} /><circle cx={x} cy={160} r={6} fill={wave(t, 2) > 0 ? RED : '#f4f1ea'} stroke={RED} strokeWidth={3} /></g>)}
    {/* dek */}
    <path d={`M0 ${DY}H1920M0 ${DY + 46}H1920`} stroke={RED} strokeWidth={6} /><path d={L(arr(75, (i) => [i * 26, i % 2 ? DY + 4 : DY + 43]))} stroke={RED} strokeWidth={2.5} fill="none" />
    {/* basikal dua arah */}
    {arr(11, (i) => <Bike key={i} x={mod(i * 200 + t * 2200 + 26 * wave(t, 1, i * 0.3) , 2200) - 140} y={DY - 3} s={0.4} a={(t * 2200 / 40) * 57.2958 * 0 + t * 360 * 9} k={t * 360 * 4 + i * 61} n={10} c={{f: i % 3 ? INK : RED, tire: INK, rim: '#f4f1ea', sp: INK, seat: INK, bar: INK, metal: INK}} />)}
    <g transform={`translate(${60 * wave(t, 1)} 0)`}><path d="M-100 800C200 740 460 830 800 780S1500 740 2020 800V980H-100Z" fill="url(#f)" /></g><g transform={`translate(${-80 * wave(t, 1, 0.2)} 0)`}><path d="M-140 900C300 850 660 930 1100 880S1700 850 2060 900V1090H-140Z" fill="url(#f)" /></g>
    {rnd(19, 6, (r, i) => { const x = mod(r() + t) * 2100 - 90, y = 250 + r() * 190, f = 11 * wave(t, 6, r()); return <path key={i} d={`M${x - 20} ${y - f}Q${x - 8} ${y - 8} ${x} ${y}Q${x + 8} ${y - 8} ${x + 20} ${y - f}`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />; })}
  </S>;
};
