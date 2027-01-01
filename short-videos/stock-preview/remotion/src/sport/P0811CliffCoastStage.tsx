import React from 'react';
import {useT, wave} from '../lib';
import {along, arr, Bike, C, G, lerp, mod, P2, rnd, S, sh, spl} from './kit1720';

/** Cat air: jalan tebing laut, ombak pecah, basikal menyusuri tebing. */
const RD = spl([[2040, 300], [1780, 330], [1560, 400], [1420, 500], [1500, 590], [1700, 640], [1760, 720], [1620, 810], [1400, 880], [1290, 980], [1330, 1120]], 12);
const wd = (y: number) => 16 + ((y - 300) / 780) * 74;
const wash = (seed: number, n: number, cx: number, cy: number, rx: number, ry: number) => rnd(seed, n, (r, i) => { const a = (i / n) * 6.283, k = 0.82 + r() * 0.3; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k] as P2; });
export const P0811CliffCoastStage: React.FC = () => {
  const t = useT(), off = (s: number) => RD.map((p, i) => { const q = RD[Math.min(i + 1, RD.length - 1)], o = RD[Math.max(0, i - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]); return [p[0] + Math.sin(a) * wd(p[1]) * 0.5 * s, p[1] - Math.cos(a) * wd(p[1]) * 0.34 * s] as P2; });
  const shore = (k: number, ph: number): P2[] => arr(15, (i) => { const y = 330 + i * 56, b = lerp(1500, 940, (i / 14) ** 0.9) + 70 * Math.sin(i * 1.3) + 36 * Math.sin(i * 2.7); return [b - k - 22 * wave(t, 2, ph + i * 0.09), y] as P2; });
  const shape = (p: P2[]) => C([...p, [2050, 1160], [2050, 250], [1560, 300]], true);
  return <S bg="#f7f1e3">
    <defs><G id="s" s={[[0, '#bfe0ea'], [0.6, '#f3e6cf'], [1, '#f9efdd']]} /><G id="w" s={[[0, '#8fd0cf'], [0.35, '#3aa6ad'], [1, '#12707f']]} v={[0, 0, 0.3, 1]} /><G id="c" s={[[0, '#9fb878'], [0.5, '#7d9c5b'], [1, '#55773f']]} /><G id="r" s={[[0, '#e2c49a'], [1, '#a87a54']]} v={[0, 0, 1, 0.2]} /><G id="sun" r s={[[0, '#fff6d6'], [0.5, '#ffe7ae', 0.6], [1, '#ffe7ae', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" /><circle cx={520} cy={190} r={240} fill="url(#sun)" />
    {rnd(3, 12, (r, i) => <path key={i} d={C(wash(20 + i, 10, 120 + r() * 1700 + 50 * wave(t, 1, r()), 70 + r() * 150, 150 + r() * 200, 20 + r() * 34), true)} fill={i % 2 ? '#ffffff' : '#9cc9d8'} opacity={0.3} />)}
    <path d="M0 312C200 268 320 296 460 262C600 240 700 290 840 312Z" fill="#8db3bb" opacity={0.7} /><path d="M420 312C560 286 700 300 1000 312Z" fill="#6f9ca8" opacity={0.6} />
    <rect y={308} width={1920} height={780} fill="url(#w)" />
    {rnd(8, 34, (r, i) => { const y = 325 + (i / 34) ** 1.5 * 740, s = 0.3 + (y - 320) / 500; return <path key={i} d={C(wash(60 + i, 9, r() * 1300 + 40 * wave(t, 1, r()), y, 150 * s + r() * 110, 5 + 9 * s), true)} fill={i % 3 ? '#c8eee6' : '#0b5f70'} opacity={0.24} />; })}
    {/* buih */}
    {[150, 96, 44].map((k, j) => <path key={j} d={shape(shore(k + 24 * wave(t, 2, j * 0.3), j * 0.33))} fill={['#7fd0c6', '#b9ebe0', '#ffffff'][j]} opacity={[0.45, 0.6, 0.9][j]} />)}
    <path d={shape(shore(0, 0).map((p) => [p[0] + 20 * 1, p[1]] as P2).map((p, i) => [p[0] + 22 * wave(t, 2, i * 0.09), p[1]] as P2))} fill="url(#r)" />
    {rnd(15, 40, (r, i) => { const y = 380 + r() * 680, x = lerp(1560, 1010, ((y - 330) / 784) ** 0.9) + r() * 110; return <path key={i} d={`M${x} ${y}l${14 + r() * 26} ${34 + r() * 60}`} stroke={i % 2 ? '#7c5436' : '#f3ddb8'} strokeWidth={4 + r() * 8} strokeLinecap="round" opacity={0.4} />; })}
    <path d={C([...shore(0, 0).map((p, i) => [p[0] + 96 + 22 * wave(t, 2, i * 0.09) + 24 * Math.sin(i * 2.1), p[1] - 34] as P2), [2050, 1160], [2050, 190], [1640, 262]], true)} fill="url(#c)" />
    {rnd(4, 60, (r, i) => { const y = 330 + r() * 720, x = 1560 + r() * 400 - (y - 330) * 0.34; return <path key={i} d={C(wash(200 + i, 8, x, y, 34 + r() * 60, 12 + r() * 20), true)} fill={['#48692f', '#b9cf86', '#d9c271'][i % 3]} opacity={0.35} />; })}
    <path d={C(off(1.25)) + 'L' + off(-1.25).reverse().map((p) => p.join(' ')).join('L') + 'Z'} fill="#efe3c6" /><path d={C(off(1)) + 'L' + off(-1).reverse().map((p) => p.join(' ')).join('L') + 'Z'} fill="#8b8790" /><path d={C(RD)} fill="none" stroke="#fff8e4" strokeWidth={4} strokeDasharray="22 20" opacity={0.8} />
    {/* rumah api */}
    <g transform="translate(1830 250)"><path d="M-30 60L-20 -100H20L30 60Z" fill="#fffaf0" /><path d="M-26 10H26L23 -30H-23Z" fill="#d1574b" /><rect x={-16} y={-132} width={32} height={34} fill="#f7c95c" opacity={0.7 + 0.3 * wave(t, 2)} /><path d="M-22 -132L0 -158L22 -132Z" fill="#d1574b" /><path d="M0 60H30L20 -100H6Z" fill="#8a7a80" opacity={0.25} /></g>
    {arr(9, (i) => { const q = mod(-t + i / 9), [x, y, a] = along(RD, q), s = wd(y) / 190; return {i, q, x, y, a, s}; }).sort((a, b) => a.y - b.y).map((b) => { const left = -Math.cos(b.a) < 0; return <g key={b.i}><ellipse cx={b.x + 8} cy={b.y + 6} rx={150 * b.s} ry={10 * b.s} fill="#3a3540" opacity={0.3} /><Bike x={b.x} y={b.y + 6} s={b.s} flip={left} rot={Math.max(-22, Math.min(22, (left ? -1 : 1) * Math.atan(Math.tan(b.a)) * 40))} a={t * 360 * 16} k={t * 360 * 6 + b.i * 40} n={8} c={{f: ['#d1574b', '#f2b84b', '#2f7f93', '#fffaf0'][b.i % 4], tire: '#2f2a33', rim: '#5a5560', seat: '#5a3a2a', bar: '#3a3540'}} /></g>; })}
    {rnd(90, 7, (r, i) => { const x = 260 + i * 120 + 60 * wave(t, 1, r()), y = 210 + r() * 150 + 18 * wave(t, 1, r()), f = 12 * wave(t, 5, r()); return <path key={i} d={`M${x - 26} ${y - f}Q${x - 10} ${y - 12} ${x} ${y}Q${x + 10} ${y - 12} ${x + 26} ${y - f}`} stroke="#3f5560" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
    {rnd(33, 90, (r, i) => <circle key={i} cx={r() * 1920} cy={r() * 1080} r={1 + r() * 4} fill={sh('#8a7f6a', r() * 0.5)} opacity={0.16} />)}
  </S>;
};
