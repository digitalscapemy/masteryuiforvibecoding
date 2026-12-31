import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art: hos terlipat menahan tekanan paket; di hujungnya cuma titis kecil keluar. */
const B = '#1f3fae';
const IN: [number, number][] = [[-60, 880], [120, 880], [250, 860], [330, 760], [330, 620], [420, 500], [570, 480], [700, 540], [780, 640]];
const OUT: [number, number][] = [[850, 660], [890, 760], [960, 850], [1080, 870], [1190, 800], [1240, 680], [1330, 600], [1450, 590]];
const spl = (p: [number, number][], u: number): [number, number] => { const n = p.length - 1, q = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(q), f = q - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)) as [number, number]; };

export const Y167KinkedHose: React.FC = () => {
  const t = useT();
  const press = 0.5 + 0.5 * wave(t, 3);
  const tube = (p: [number, number][], w: (u: number) => number) => { const n = 90, L: string[] = [], R: string[] = []; for (let i = 0; i <= n; i++) { const u = i / n, a = spl(p, Math.max(0, u - 0.004)), b = spl(p, Math.min(1, u + 0.004)), c = spl(p, u), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, k = w(u); L.push(`${(c[0] + nx * k).toFixed(1)} ${(c[1] + ny * k).toFixed(1)}`); R.push(`${(c[0] - nx * k).toFixed(1)} ${(c[1] - ny * k).toFixed(1)}`); } return {f: 'M' + L.join('L') + 'L' + R.reverse().join('L') + 'Z', a: 'M' + L.join('L'), b: 'M' + R.join('L')}; };
  const w1 = (u: number) => { let k = 34 + u * u * (16 + press * 13); for (let i = 0; i < 4; i++) { const c = (i / 4 + t) % 1; k += 15 * Math.exp(-(((u - c) / 0.035) ** 2)) * Math.min(1, (1 - c) * 8, c * 8); } return u > 0.9 ? k * (1 - ((u - 0.9) / 0.1) ** 2 * 0.72) : k; };
  const w2 = (u: number) => (u < 0.1 ? 9 + (u / 0.1) * 15 : 24) + 2 * Math.sin(TAU * (u * 5 - t * 2));
  const A = tube(IN, w1), Z = tube(OUT, w2);
  const wob = wave(t, 3, 0.1) * 5;
  return (
    <AbsoluteFill style={{background: '#fbf5e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".6" cy=".35" r=".85"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#f1e6cb" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M0 950C300 930 700 960 1000 944C1300 930 1600 952 1920 940" stroke={B} strokeWidth={6} fill="none" strokeLinecap="round" />{Array.from({length: 44}, (_, i) => { const x = i * 45 + 10, s = wave(t, 2, -i * 0.05) * 6; return i % 5 === 3 ? null : <path key={i} d={`M${x} 946q${s * 0.4} -18 ${s} ${-26 - (i % 4) * 9}M${x + 9} 946q${s * 0.4 + 4} -14 ${s + 9} ${-18 - (i % 3) * 8}`} stroke={B} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.75} />; })}
        <circle cx={1560} cy={230} r={92} fill="none" stroke={B} strokeWidth={6} /><g transform={`rotate(${t * 45} 1560 230)`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5} 1560 230)`} d={`M1560 ${i % 2 ? 112 : 118}V${i % 2 ? 84 : 66}`} stroke={B} strokeWidth={6} strokeLinecap="round" />)}</g>
        {/* hos: isi pucat, garis dan paket */}
        <path d={A.f} fill="#dfe8ff" /><path d={Z.f} fill="#dfe8ff" />
        {Array.from({length: 22}, (_, i) => { const u0 = (i / 22 + t) % 1, u = 1 - (1 - u0) ** 1.6, [x, y] = spl(IN, u * 0.9), s = 13 + (i % 3) * 3.4, o = Math.min(1, u0 * 14, (1 - u0) * 12); return <g key={i} transform={`translate(${x + Math.sin(i * 7) * 13 * u} ${y + Math.cos(i * 5) * 13 * u}) rotate(${i * 40 + t * 360 * (i % 2 ? 1 : -1)})`} opacity={o}><rect x={-s} y={-s} width={2 * s} height={2 * s} rx={4} fill={i % 4 ? '#7fa2ff' : '#ff9f43'} stroke={B} strokeWidth={4.5} /></g>; })}
        {[0, 1].map((i) => { const u = (t * 2 + i / 2) % 1, [x, y] = spl(OUT, u); return <rect key={i} x={x - 9} y={y - 9} width={18} height={18} rx={3} fill="#7fa2ff" stroke={B} strokeWidth={4} opacity={Math.min(1, u * 9, (1 - u) * 9)} />; })}
        {[A.a, A.b, Z.a, Z.b].map((d, i) => <path key={i} d={d} fill="none" stroke={B} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />)}
        {/* lipatan */}
        <g transform={`translate(${wob * 0.3} ${wob * 0.4})`}><path d="M752 612C790 600 846 620 872 652C880 672 860 690 838 684C806 676 768 660 752 640C744 630 744 618 752 612Z" fill="#fbf5e6" stroke={B} strokeWidth={8} /><path d="M776 628L846 668M800 616L824 676M826 624L812 668" stroke={B} strokeWidth={5} strokeLinecap="round" /></g>
        {[-150, -110, -70, -30].map((a, i) => <path key={a} d={`M${815 + Math.cos((a * Math.PI) / 180) * (96 + press * 14)} ${600 + Math.sin((a * Math.PI) / 180) * (80 + press * 14)}L${815 + Math.cos((a * Math.PI) / 180) * (134 + press * 30)} ${600 + Math.sin((a * Math.PI) / 180) * (118 + press * 30)}`} stroke="#ff7a2e" strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.65 * press} />)}
        {/* muncung */}
        <g transform="translate(1450 590) rotate(4)"><path d="M-20 -36H54V36H-20Z" fill="#ffcf5a" stroke={B} strokeWidth={8} strokeLinejoin="round" /><path d="M54 -26L150 -16V16L54 26Z" fill="#fff" stroke={B} strokeWidth={8} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M${0 + i * 18} -24V24`} stroke={B} strokeWidth={5} />)}</g>
        {[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1, g = Math.min(1, u / 0.35), f = Math.max(0, u - 0.35) / 0.65; return <path key={i} transform={`translate(${1606 + f * 16} ${612 + g * 14 + f * f * 280}) scale(${g * (u > 0.96 ? (1 - u) * 25 : 1)})`} d="M0 -26C16 -4 19 6 0 16C-19 6 -16 -4 0 -26Z" fill="#7fa2ff" stroke={B} strokeWidth={5} strokeLinejoin="round" />; })}
        {[0, 1].map((i) => { const u = (t * 3 + i / 2) % 1; return <ellipse key={i} cx={1622} cy={932} rx={14 + u * 66} ry={3 + u * 11} fill="none" stroke={B} strokeWidth={5 * (1 - u)} />; })}
        {/* bunga layu */}
        <g transform={`translate(1770 944) rotate(${wave(t, 1) * 2})`} stroke={B} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M0 0C-6 -90 -4 -170 ${-34 + wave(t, 1, 0.2) * 6} -214C-60 -246 -96 -232 -98 -196`} /><path d="M-3 -80C40 -100 70 -80 76 -44C40 -40 10 -52 -3 -80Z" fill="#dfe8ff" /><g transform={`translate(-98 -186) rotate(${160 + wave(t, 2, 0.1) * 6})`}>{[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-16 -20 -16 -46 0 -58C16 -46 16 -20 0 0Z" fill="#ffd9b8" />)}<circle r={13} fill="#ff9f43" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
