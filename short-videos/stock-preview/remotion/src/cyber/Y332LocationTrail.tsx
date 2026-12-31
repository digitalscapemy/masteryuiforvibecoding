import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Topografi potongan kertas: pin lokasi menyusur laluan, setiap persinggahan direkod sebagai titik merah. */
const LV = 9, C = ['#7d8f4e', '#91a35c', '#a6b56c', '#bcc681', '#cfd598', '#e0dfae', '#ece7c4', '#f4efd8', '#fbf8ea'];
const blob = (cx: number, cy: number, R: number, sq: number, s: number, l: number) => { const r = mulberry32(s), A = Array.from({length: 5}, () => [r(), r()]), n = 72; return 'M' + Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; let q = R; A.forEach(([k, ph], j) => { q += R * (0.14 / (j + 1)) * (0.6 + k) * Math.sin((j + 2) * a + ph * TAU + l * 0.12); }); return `${(cx + Math.cos(a) * q).toFixed(1)} ${(cy + Math.sin(a) * q * sq).toFixed(1)}`; }).join('L') + 'Z'; };
const LAYERS = Array.from({length: LV}, (_, l) => [blob(1420, 330, 900 - l * 98, 0.75, 7, l), blob(820, 900, 760 - l * 96, 0.62, 21, l), blob(240, 200, 520 - l * 76, 0.8, 33, l)]);
const PT: [number, number][] = [[560, 930], [700, 720], [900, 640], [1080, 760], [1290, 800], [1430, 620], [1380, 420], [1560, 300], [1750, 430], [1770, 700], [1600, 880], [1300, 960], [960, 940], [740, 1000]];
const path = (u: number): [number, number] => { const n = PT.length, x = (((u % 1) + 1) % 1) * n, i = Math.floor(x), f = x - i, g = (k: number) => PT[(i + k + n) % n], [a, b, c, d] = [g(-1), g(0), g(1), g(2)]; const cr = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f); return [cr(0), cr(1)]; };
const ROUTE = 'M' + Array.from({length: 200}, (_, i) => path(i / 200).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const PIN = 'M0 0C-22 -44 -62 -66 -62 -116A62 62 0 0 1 62 -116C62 -66 22 -44 0 0Z';
const TREES = (() => { const r = mulberry32(55); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() * 0.7, k: r()})).filter((q) => Array.from({length: 60}, (_, i) => path(i / 60)).every(([x, y]) => Math.hypot(x - q.x, y - q.y) > 80) && q.x > 640); })();

export const Y332LocationTrail: React.FC = () => {
  const t = useT(), [px, py] = path(t), hop = Math.abs(wave(t, 14)) * 16;
  return (
    <AbsoluteFill style={{background: '#6a7c40'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#6a7c40" />
        {LAYERS.map((g, l) => <g key={l}>{g.map((d, i) => <path key={i} d={d} fill="#2b3714" opacity={0.2} transform={`translate(${7 + 2 * wave(t, 1)} ${11 + 2 * wave(t, 1, 0.25)})`} />)}{g.map((d, i) => <path key={i} d={d} fill={C[l]} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />)}</g>)}
        {/* sungai kertas */}
        {[[30, '#2b3714', 0.18, 8, 12], [30, '#5aa3b0', 1, 0, 0], [12, '#86c3cb', 1, 0, 0]].map(([w, c, o, dx, dy], i) => <path key={i} d="M-40 640C200 560 330 700 480 600S640 380 860 420S1040 230 1010 -40" fill="none" stroke={c as string} strokeWidth={+w * 1.5} opacity={+o} transform={`translate(${dx} ${dy})`} strokeLinecap="round" />)}<path d="M-40 640C200 560 330 700 480 600S640 380 860 420S1040 230 1010 -40" fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="40 90" strokeDashoffset={t * 130 * 5} opacity={0.7} strokeLinecap="round" />
        {TREES.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s})`}><path d="M0 -44L24 4H-24Z" fill="#2b3714" opacity={0.25} transform="translate(6 9)" /><path d="M0 -44L24 4H-24Z" fill={q.k > 0.5 ? '#4f6b34' : '#3f5a30'} /><path d="M0 -44L0 4H-24Z" fill="#fff" opacity={0.13} /></g>)}
        {/* laluan */}
        <path d={ROUTE} fill="none" stroke="#2b3714" strokeWidth={24} opacity={0.22} transform="translate(4 8)" strokeLinejoin="round" /><path d={ROUTE} fill="none" stroke="#fffaf0" strokeWidth={22} strokeLinejoin="round" />
        {/* jejak merah: memudar di belakang */}
        {Array.from({length: 90}, (_, i) => { const a = i / 90 * 0.94, [x, y] = path(t - a), [x2, y2] = path(t - a - 0.0107); return <path key={i} d={`M${x} ${y}L${x2} ${y2}`} stroke="#d8372f" strokeWidth={12} strokeLinecap="round" opacity={(1 - a / 0.94) ** 0.7} />; })}
        {/* titik persinggahan direkod */}
        {PT.map(([x, y], i) => { const since = (((t - i / PT.length) % 1) + 1) % 1, on = Math.min(1, since * 30) * (1 - Math.max(0, (since - 0.86) / 0.14)), k = Math.min(1, since * 8); return <g key={i} transform={`translate(${x} ${y})`}><circle r={26 + 90 * k} fill="none" stroke="#d8372f" strokeWidth={8 * (1 - k)} opacity={1 - k} /><g transform={`scale(${on})`}><circle r={27} fill="#2b3714" opacity={0.25} cx={4} cy={8} /><circle r={27} fill="#fffaf0" /><circle r={17} fill="#d8372f" /></g></g>; })}
        {/* pin */}
        <ellipse cx={px + 10} cy={py + 6} rx={34 - hop * 0.6} ry={13 - hop * 0.2} fill="#2b3714" opacity={0.45} />
        <g transform={`translate(${px} ${py - hop - 4}) rotate(${5 * wave(t, 7)})`}><path d={PIN} fill="#2b3714" opacity={0.28} transform="translate(12 12)" /><path d={PIN} fill="#d8372f" /><path d="M0 0C-22 -44 -62 -66 -62 -116A62 62 0 0 1 0 -178C-40 -150 -44 -80 0 0Z" fill="#fff" opacity={0.16} /><circle cy={-116} r={29} fill="#fffaf0" /><circle cy={-116} r={12} fill="#2b3714" /></g>
        {/* kompas kertas */}
        <g transform="translate(210 860)"><circle r={124} fill="#2b3714" opacity={0.25} cx={8} cy={13} /><circle r={124} fill="#fbf8ea" /><circle r={104} fill="none" stroke="#7d8f4e" strokeWidth={6} strokeDasharray="4 23.2" /><g transform={`rotate(${16 * wave(t, 1) + 7 * wave(t, 3)})`}><path d="M0 -88L22 0L0 88L-22 0Z" fill="#2b3714" opacity={0.25} transform="translate(5 8)" /><path d="M0 -88L22 0H-22Z" fill="#d8372f" /><path d="M0 88L22 0H-22Z" fill="#5aa3b0" /><path d="M0 -88V88L-22 0Z" fill="#fff" opacity={0.2} /></g><circle r={11} fill="#fffaf0" stroke="#2b3714" strokeWidth={5} /></g>
      </svg>
    </AbsoluteFill>
  );
};
