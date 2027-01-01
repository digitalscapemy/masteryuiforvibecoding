import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, Bike, G, mod, P2, rnd, S} from './kit1720';

/** Karnival senja: roda ria besar dengan gondola berbentuk basikal kecil, lampu berkelip. */
export const P0928BikeFerris: React.FC = () => {
  const t = useT(), CX = 1230, CY = 500, R = 390, N = 10, a0 = (t * TAU) / 2, pt = (r: number, a: number): P2 => [CX + r * Math.cos(a), CY + r * Math.sin(a)], CO = ['#ff6b6b', '#ffd45c', '#5ce0c6', '#8fa8ff', '#ff9f5c'];
  const blink = (i: number, n: number) => (mod(i / n - t * 3) < 0.4 ? 1 : 0.35);
  return <S bg="#2a1a5e">
    <defs><G id="s" s={[[0, '#1d1450'], [0.5, '#6b2f86'], [0.82, '#f0746a'], [1, '#ffc07a']]} /><G id="h" r s={[[0, '#ffd45c', 0.5], [1, '#ffd45c', 0]]} /><G id="st" s={[[0, '#f7e3b8'], [1, '#b9853a']]} v={[0, 0, 1, 1]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />{rnd(3, 110, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 520} r={0.8 + r() * 2} fill="#fff" opacity={0.45 + 0.4 * wave(t, 2, r())} />)}<circle cx={CX} cy={CY} r={620} fill="url(#h)" opacity={0.55 + 0.08 * wave(t, 2)} />
    {rnd(5, 24, (r, i) => <rect key={i} x={i * 84 - 20} y={790 - r() * 110} width={70} height={240} fill="#45205f" opacity={0.7} />)}
    {/* khemah karnival */}
    {[[170, 1.1, '#e0487a'], [480, 0.85, '#3fa8b5'], [1780, 1, '#e0487a']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 930) scale(${s})`}><path d="M-170 0V-120H170V0Z" fill="#fff3dd" />{arr(4, (j) => <path key={j} d={`M${-170 + j * 97} 0V-120H${-121 + j * 97}V0Z`} fill={c as string} />)}<path d="M-200 -110L0 -280L200 -110Z" fill={c as string} />{[-120, 0, 120].map((a) => <path key={a} d={`M0 -280L${a - 34} -110H${a + 34}Z`} fill="#fff3dd" />)}<path d="M-40 0V-80Q0 -120 40 -80V0Z" fill="#2a1a5e" /><path d="M0 -280V-330" stroke="#fff3dd" strokeWidth={7} /><path d={`M0 -328q36 ${-10 + 10 * wave(t, 5, i * 0.3)} 70 ${6 * wave(t, 5, i * 0.3 + 0.2)}v30q-34 ${10 * wave(t, 5, i * 0.3)} -70 2z`} fill="#ffd45c" />{arr(8, (j) => <circle key={j} cx={-182 + j * 52} cy={-108} r={8} fill="#fff6d0" opacity={blink(j, 8)} />)}</g>)}
    {/* kaki roda ria */}
    <path d={`M${CX} ${CY}L${CX - 260} 950M${CX} ${CY}L${CX + 260} 950`} stroke="#7a4b9a" strokeWidth={38} strokeLinecap="round" /><path d={`M${CX} ${CY}L${CX - 260} 950M${CX} ${CY}L${CX + 260} 950`} stroke="#c99ae0" strokeWidth={11} strokeLinecap="round" /><path d={`M${CX - 176} 800H${CX + 176}`} stroke="#7a4b9a" strokeWidth={22} />
    {/* gelang dan jejari */}
    {arr(N, (i) => { const a = a0 + (i / N) * TAU, p = pt(R, a), q = pt(R, a + TAU / N), m = pt(R * 0.55, a + TAU / N / 2); return <g key={i} stroke="#f2d79a" fill="none"><path d={`M${CX} ${CY}L${p}`} strokeWidth={9} /><path d={`M${p}L${m}L${q}`} strokeWidth={4} opacity={0.8} /></g>; })}<circle cx={CX} cy={CY} r={R} stroke="url(#st)" strokeWidth={19} fill="none" /><circle cx={CX} cy={CY} r={R - 44} stroke="url(#st)" strokeWidth={8} fill="none" /><circle cx={CX} cy={CY} r={R * 0.55} stroke="#f2d79a" strokeWidth={6} fill="none" />
    {arr(60, (i) => { const p = pt(R, a0 + (i / 60) * TAU), c = CO[i % 5], o = blink(i, 10); return <g key={i}><circle cx={p[0]} cy={p[1]} r={17} fill={c} opacity={0.28 * o} /><circle cx={p[0]} cy={p[1]} r={7} fill={o > 0.5 ? '#fffbe8' : c} /></g>; })}{arr(N, (i) => arr(5, (j) => { const p = pt(70 + j * 62, a0 + (i / N) * TAU); return <circle key={i + '-' + j} cx={p[0]} cy={p[1]} r={6} fill={CO[(i + j) % 5]} opacity={blink(j + i * 2, 5)} />; }))}
    <circle cx={CX} cy={CY} r={62} fill="#e0487a" stroke="#f2d79a" strokeWidth={9} /><g transform={`translate(${CX} ${CY}) rotate(${(a0 * 360) / TAU})`}>{arr(8, (i) => <path key={i} d="M0 0L-13 -46H13Z" fill={i % 2 ? '#fff3dd' : '#ffd45c'} transform={`rotate(${i * 45})`} />)}<circle r={13} fill="#2a1a5e" /></g>
    {/* gondola basikal */}
    {arr(N, (i) => { const [x, y] = pt(R, a0 + (i / N) * TAU), sw = 6 * wave(t, 2, (i % 5) * 0.2), c = CO[i % 5]; return <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}><circle r={12} fill="#f2d79a" /><path d="M0 0L-42 52M0 0L42 52" stroke="#f2d79a" strokeWidth={5} /><g transform="translate(0 112)"><Bike s={0.56} a={t * 720} k={t * 360} n={10} deep={8} kind={(i % 5) % 2 ? 'city' : 'road'} c={{f: c, tire: '#1d1235', rim: '#fff3dd', sp: '#fff3dd', seat: '#1d1235', bar: '#fff3dd', metal: '#f2d79a'}} /></g></g>; })}
    <path d="M0 950H1920V1100H0Z" fill="#3a1d55" /><path d="M0 950H1920" stroke="#8a4f9a" strokeWidth={6} /><path d={`M${CX - 330} 950H${CX + 330}L${CX + 290} 900H${CX - 290}Z`} fill="#e0487a" />{arr(17, (i) => <circle key={i} cx={CX - 280 + i * 35} cy={926} r={8} fill="#fff6d0" opacity={blink(i, 8)} />)}
    {rnd(8, 26, (r, i) => <ellipse key={i} cx={r() * 1920} cy={976 + r() * 90} rx={30 + r() * 60} ry={5} fill="#ffb07a" opacity={0.14} />)}
  </S>;
};
