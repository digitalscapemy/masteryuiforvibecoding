import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, G, iso, L, mod, pulseSafe, rnd, S, sm} from './kit1720';

/** Isometrik: papan LED titik mengukur laju; bar melonjak setiap kali basikal melintas. */
const LI = '#b8ff3c';
export const P0828SpeedTrapBoard: React.FC = () => {
  const t = useT(), P = iso(940, 640, 0.9), N = 4, ph = (i: number) => mod(t + i / N), hit = pulseSafe(t, N), BX = 300, BY = -70, COLN = 26, ROWN = 12;
  const face = (u: number, v: number) => { const p = P(BX - 560 + u, BY, 100 + v); return p; };
  return <S bg="#1f2429">
    <defs><G id="b" r s={[[0, '#3a434b'], [1, '#171b1f']]} v={[0.5, 0.5, 0.7]} /><G id="g" r s={[[0, LI, 0.5], [1, LI, 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />
    {arr(25, (i) => <g key={i} stroke="#4a545d" strokeWidth={1.5} opacity={0.5}><path d={`M${P(-1100 + i * 100, -1100)}L${P(-1100 + i * 100, 1300)}`} /><path d={`M${P(-1100, -1100 + i * 100)}L${P(1300, -1100 + i * 100)}`} /></g>)}
    <path d={L([P(-1500, 60), P(1500, 60), P(1500, 400), P(-1500, 400)], true)} fill="#2c343b" /><path d={L([P(-1500, 70), P(1500, 70)])} stroke="#dfe6ea" strokeWidth={6} /><path d={L([P(-1500, 390), P(1500, 390)])} stroke="#dfe6ea" strokeWidth={6} />{arr(16, (i) => { const x = -1500 + i * 200; return <path key={i} d={L([P(x, 226), P(x + 100, 226), P(x + 100, 234), P(x, 234)], true)} fill="#dfe6ea" opacity={0.7} />; })}
    {/* gelung sensor */}
    {[0, 1].map((k) => <path key={k} d={L([P(-60 + k * 170, 90), P(40 + k * 170, 90), P(40 + k * 170, 370), P(-60 + k * 170, 370)], true)} fill={LI} fillOpacity={0.06 + 0.5 * hit} stroke={LI} strokeWidth={5} opacity={0.5 + 0.5 * hit} />)}
    {/* papan */}
    {[[-540, 0], [0, 0]].map(([x], i) => <path key={i} d={L([P(BX + x - 12, BY, 0), P(BX + x + 12, BY, 0), P(BX + x + 12, BY, 100), P(BX + x - 12, BY, 100)], true)} fill="#56626c" />)}
    <path d={L([P(BX - 590, BY - 50, 470), P(BX + 30, BY - 50, 470), P(BX + 30, BY, 470), P(BX - 590, BY, 470)], true)} fill="#6b7883" /><path d={L([P(BX + 30, BY - 50, 80), P(BX + 30, BY, 80), P(BX + 30, BY, 470), P(BX + 30, BY - 50, 470)], true)} fill="#2b333a" /><path d={L([P(BX - 590, BY, 80), P(BX + 30, BY, 80), P(BX + 30, BY, 470), P(BX - 590, BY, 470)], true)} fill="#0e1215" stroke="#4a545d" strokeWidth={4} />
    {arr(COLN, (i) => { const lv = 2 + (ROWN - 2) * (0.25 + 0.75 * hit) * Math.exp(-(((i - 17 + 9 * (1 - hit)) / 9) ** 2)) + 0.8 * wave(t, 3, i * 0.11); return arr(ROWN, (j) => { const [x, y] = face(16 + i * 21, 14 + j * 29), on = j < lv, c = j > 9 ? '#ff7a59' : j > 7 ? '#ffe066' : LI; return <ellipse key={i + '-' + j} cx={x} cy={y} rx={7.2} ry={8.4} fill={on ? c : '#262e34'} />; }); })}
    <ellipse cx={P(BX - 280, BY + 120)[0]} cy={P(BX - 280, BY + 120)[1]} rx={420} ry={150} fill="url(#g)" opacity={0.25 + 0.7 * hit} />
    {/* menara radar */}
    <g transform={`translate(${P(60, 480)})`}><path d="M-34 10L0 -120L34 10" stroke="#8a97a2" strokeWidth={8} fill="none" /><rect x={-34} y={-176} width={68} height={60} rx={8} fill="#56626c" /><circle cx={0} cy={-146} r={19} fill="#0e1215" /><circle cx={0} cy={-146} r={9} fill={LI} opacity={0.4 + 0.6 * hit} />{[0, 1, 2].map((k) => { const q = mod(t * N + k / 3); return <path key={k} d={`M${-40 - q * 130} ${-146 - 30 - q * 46}Q${-76 - q * 150} ${-158 - q * 20} ${-46 - q * 130} ${-120 + q * 20}`} stroke={LI} strokeWidth={5} fill="none" opacity={(1 - q) * 0.8} />; })}</g>
    {/* basikal isometrik condong */}
    {arr(N, (i) => { const q = ph(i), x = -1450 + q * 2900, [a, b] = P(x, 190 + (i % 2) * 90); return <g key={i} transform={`translate(${a} ${b}) matrix(0.866 0.5 0 1 0 0)`}><ellipse cx={20} cy={6} rx={170} ry={12} fill="#0b0e10" opacity={0.6} /><Bike s={0.86} a={q * 360 * 11} k={q * 360 * 5} n={12} deep={9} c={{f: ['#ff7a59', '#f5f7f8', LI, '#57c7ff'][i], tire: '#0b0e10', rim: '#7c8994', sp: '#cfd8de', seat: '#0b0e10', bar: '#dfe6ea'}} /></g>; })}
    {rnd(4, 9, (r, i) => { const k = sm(0, 1, r()), [x, y] = P(-900 + i * 230, 520 + k * 200); return <g key={i}><path d={`M${x - 20} ${y}L${x - 5} ${y - 62}H${x + 5}L${x + 20} ${y}Z`} fill="#ff7a59" /><path d={`M${x - 14} ${y - 22}L${x - 9} ${y - 42}H${x + 9}L${x + 14} ${y - 22}Z`} fill="#fff" /></g>; })}
  </S>;
};
