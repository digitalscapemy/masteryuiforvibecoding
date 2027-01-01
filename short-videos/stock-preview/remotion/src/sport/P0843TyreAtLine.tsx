import React from 'react';
import {useT, wave} from '../lib';
import {al, arr, G, mod, rnd, S, sm} from './kit1720';

/** Makro: hujung tayar menghampiri tepat garisan penamat, sinar laser memerah. */
const R = 660;
export const P0843TyreAtLine: React.FC = () => {
  const t = useT(), q = mod(t), e = q < 0.55 ? 1 - sm(0, 0.5, q) : sm(0.62, 0.98, q), x0 = 1420 - R, x = x0 - 250 * e, hit = 1 - sm(0, 0.05, e), a = (-(250 * e) / R) * 57.3, LX = 1424;
  return <S bg="#14161a">
    <defs><G id="s" s={[[0, '#22262d'], [1, '#565d68']]} /><G id="r" s={[[0, '#33373e'], [1, '#15171b']]} /><G id="t" r s={[[0.8, '#07080a'], [0.9, '#2a2e35'], [0.955, '#3b4049'], [1, '#101216']]} v={[0, 0, R]} u /><G id="ri" r s={[[0.66, '#1b1e24'], [0.72, '#cfd5dd'], [0.77, '#6b727d'], [0.8, '#23262c']]} v={[0, 0, R]} u /><G id="la" s={[[0, '#ff2a3c', 0], [0.5, '#ff2a3c', 1], [1, '#ff2a3c', 0]]} v={[0, 0, 1, 0]} /><G id="w" s={[[0, '#ffffff'], [1, '#c6ccd4']]} /></defs>
    <rect width={1920} height={850} fill="url(#s)" />
    {rnd(3, 16, (r, i) => <circle key={i} cx={r() * 1920 + 30 * wave(t, 1, r())} cy={120 + r() * 560} r={30 + r() * 80} fill={i % 4 ? '#ffffff' : '#ff5a4a'} opacity={0.05 + 0.04 * wave(t, 1, r())} />)}
    <rect y={846} width={1920} height={240} fill="url(#r)" />
    {/* garisan putih dan petak */}
    <path d="M1424 846H1680L1790 1080H1440Z" fill="url(#w)" />{arr(4, (i) => arr(3, (j) => { const y0 = 846 + [0, 46, 120, 234][j], y1 = 846 + [0, 46, 120, 234][j + 1], X = (u: number, y: number) => { const k = (y - 846) / 234; return 1424 + 16 * k + u * (256 + 94 * k); }; return (i + j) % 2 ? <path key={i + '-' + j} d={`M${X(i / 4, y0)} ${y0}H${X((i + 1) / 4, y0)}L${X((i + 1) / 4, y1)} ${y1}H${X(i / 4, y1)}Z`} fill="#16181d" /> : null; }))}
    {rnd(9, 420, (r, i) => { const y = 850 + r() * 230; return <ellipse key={i} cx={r() * 1920} cy={y} rx={2 + ((y - 846) / 234) * 6} ry={1 + ((y - 846) / 234) * 3} fill={i % 3 ? '#4b5059' : '#0c0d10'} opacity={0.7} />; })}
    {/* laser */}
    <rect x={LX - 46} y={0} width={92} height={900} fill="url(#la)" opacity={0.35 + 0.55 * hit} /><rect x={LX - 3} y={0} width={6} height={900} fill={hit > 0.4 ? '#ffffff' : '#ff6b76'} />
    <ellipse cx={x} cy={852} rx={300} ry={18} fill="#000" opacity={0.65} />
    {/* roda */}
    <g transform={`translate(${x} ${850 - R})`}><circle r={R * 0.9} fill="none" stroke="url(#t)" strokeWidth={R * 0.2} /><circle r={R * 0.735} fill="none" stroke="url(#ri)" strokeWidth={R * 0.13} /><g transform={`rotate(${a})`}>{arr(150, (i) => <g key={i} transform={`rotate(${i * 2.4})`}><path d={`M-7 ${-R + 1}L0 ${-R + 30}L7 ${-R + 1}`} stroke="#050608" strokeWidth={4} fill="none" /><path d={`M${-9} ${-R + 52}L3 ${-R + 84}`} stroke="#050608" strokeWidth={4.5} /></g>)}{arr(24, (i) => <g key={i} transform={`rotate(${i * 15 + 4})`}><path d={`M0 0V${-R * 0.67}`} stroke="#dfe4ea" strokeWidth={6} /><path d={`M0 ${-R * 0.64}V${-R * 0.7}`} stroke="#ff5a4a" strokeWidth={13} /></g>)}{[0, 120, 240].map((q2) => <path key={q2} d={`M${-R * 0.735 * Math.sin(0.34)} ${-R * 0.735 * Math.cos(0.34)}A${R * 0.735} ${R * 0.735} 0 0 1 ${R * 0.735 * Math.sin(0.34)} ${-R * 0.735 * Math.cos(0.34)}`} stroke="#e5383b" strokeWidth={34} fill="none" transform={`rotate(${q2})`} />)}</g><path d={`M${R * 0.94 * Math.cos(-0.9)} ${R * 0.94 * Math.sin(-0.9)}A${R * 0.94} ${R * 0.94} 0 0 1 ${R * 0.94 * Math.cos(-0.1)} ${R * 0.94 * Math.sin(-0.1)}`} stroke="#8c95a3" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.6} /><path d={`M${R * 0.97 * Math.cos(-0.5)} ${R * 0.97 * Math.sin(-0.5)}A${R * 0.97} ${R * 0.97} 0 0 1 ${R * 0.97 * Math.cos(0.7)} ${R * 0.97 * Math.sin(0.7)}`} stroke="#ff4a58" strokeWidth={9} fill="none" opacity={0.25 + 0.75 * hit} /></g>
    {/* ukuran jarak */}
    <g opacity={0.95}><path d={`M${Math.min(x + R + 4, LX - 2)} 560H${LX}`} stroke="#fff" strokeWidth={5} />{arr(12, (i) => <rect key={i} x={1500 + i * 27} y={546} width={18} height={28} rx={3} fill={i < 12 * (1 - e) ? (hit > 0.5 ? '#ff4a58' : '#fff') : '#ffffff2a'} />)}</g>
    {[0, 1, 2].map((i) => { const k = mod(t * 3 + i / 3); return <circle key={i} cx={LX} cy={850 - R} r={10 + k * 190} fill="none" stroke={al('#ff6b76', 1 - k)} strokeWidth={5} opacity={hit} />; })}<circle cx={LX} cy={850 - R} r={12} fill="#fff" opacity={0.4 + 0.6 * hit} />
  </S>;
};
