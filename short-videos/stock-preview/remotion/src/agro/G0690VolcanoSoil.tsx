import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Poster pelancongan: kepul asap bergulung naik, lava berdenyut, petak ladang, abu halus turun. */
const r = mulberry32(90), AS = R(110, () => ({x: r() * W, p: r(), s: 2 + r() * 4, k: 1 + Math.floor(r() * 2)})), PK: number[][][] = R(7, (j) => R(13, (i) => [i, j, r()]));
const L0 = (y: number) => 960 - 90 - (y - 330) ** 1.16 * 0.62, R0 = (y: number) => 960 + 90 + (y - 330) ** 1.16 * 0.62;
export const G0690VolcanoSoil: React.FC = () => {
  const t = useT();
  const gl = 0.5 + 0.5 * wave(t, 3);
  return (
    <Sv bg="#f3c98b">
      <defs><G id="sk" c={['#1f5f6b', '#4f9a94 1 .3', '#f3cf92 1 .66', '#f29a5a']} /><G id="mt" h c={['#7a3a34', '#5a2830 1 .46', '#33191f 1 .54', '#2a141a']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={1500} cy={440} r={110} fill="#ffe9b8" />{R(4, (i) => <rect key={i} x={1340 + (i % 2) * 30} y={410 + i * 34} width={320} height={8 + i * 3} fill="#f3b878" />)}
      {/* kepul asap */}
      {R(24, (i) => { const u = fr(t + i / 24), x = 960 + 250 * u ** 1.3 + 46 * Math.sin(u * 8 + i * 1.9), y = 330 - 330 * u ** 0.8, s = 46 + 130 * u; return {u, el: <g key={i} opacity={Math.min(1, u * 9) * (1 - ss(0.72, 1, u))}><circle cx={x} cy={y} r={s} fill={['#f6e6cf', '#e3cdb9', '#cdb4a8'][i % 3]} /><circle cx={x - s * 0.24} cy={y - s * 0.26} r={s * 0.62} fill="#fff6e6" opacity={0.6} /></g>}; }).sort((a, b) => b.u - a.u).map((o) => o.el)}
      <path d="M0 760L260 640L520 740L800 690L1160 700L1440 660L1700 740L1920 670V900H0Z" fill="#3f7f78" />
      {/* gunung */}
      <path d={pa([...R(20, (i) => [L0(330 + i * 30), 330 + i * 30]), [L0(900), 960], [R0(900), 960], ...R(20, (i) => [R0(900 - i * 30), 900 - i * 30])])} fill="url(#mt)" /><path d="M870 330Q900 352 930 338T990 340T1050 330L1030 322Q960 306 890 322Z" fill="#ff7a2e" /><ellipse cx={960} cy={326} rx={84} ry={13} fill="#ffcf5a" opacity={0.6 + 0.4 * gl} />
      {['M940 336C930 400 960 430 944 500C930 560 950 600 930 680', 'M990 336C1000 400 1030 450 1040 520C1060 590 1080 620 1100 690', 'M900 332C880 380 860 420 836 470'].map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#c8331c" strokeWidth={26 - i * 5} /><path d={d} stroke="#ff8a2e" strokeWidth={14 - i * 3} /><path d={d} stroke="#ffe08a" strokeWidth={6} strokeDasharray="26 44" strokeDashoffset={-t * 70 * (2 + i)} /></g>)}
      {R(9, (i) => { const u = fr(t * 3 + i * 0.381), a = -Math.PI / 2 + (i / 8 - 0.5) * 1.5; return <circle key={i} cx={960 + Math.cos(a) * 190 * u} cy={326 + Math.sin(a) * 210 * u + 200 * u * u} r={9 * (1 - u) + 2} fill={i % 2 ? '#ffcf5a' : '#ff7a2e'} opacity={1 - u} />; })}
      {[[-1], [1]].map(([s], i) => R(9, (k) => <path key={`${i}${k}`} d={`M${960 + s * (70 + k * 22)} ${390 + k * 26}Q${960 + s * (90 + k * 40)} ${480 + k * 30} ${960 + s * (100 + k * 62)} ${640 + k * 20}`} stroke={s > 0 ? '#1c0d12' : '#9a5248'} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.45} />))}
      {/* petak ladang melengkung atas cerun */}
      <clipPath id="f"><path d={wl(-10, W + 10, 80, (x) => 760 - 130 * Math.exp(-(((x - 960) / 560) ** 2)) + 12 * Math.sin(x / 120)) + 'V1090H-10Z'} /></clipPath><g clipPath="url(#f)"><rect y={600} width={W} height={500} fill="#2f6b3a" />{PK.flat().map(([i, j, q], n) => { const y0 = 640 + j * 62, x0 = i * 168 - 130 + (j % 2) * 84, bend = (x: number) => -130 * Math.exp(-(((x - 960) / 560) ** 2)) + 120; const a = [[x0, y0], [x0 + 162, y0], [x0 + 176, y0 + 57], [x0 + 8, y0 + 57]].map(([x, y]) => [x, y + bend(x)]); return <g key={n}><path d={pa(a)} fill={['#7fb548', '#4f943c', '#b7cf5a', '#e0b84c', '#3a7f3c', '#8a4a2c'][Math.floor(q * 6)]} />{R(4, (k) => { const u = (k + 0.5) / 4; return <path key={k} d={`M${mix(a[0][0], a[1][0], u)} ${mix(a[0][1], a[1][1], u) + 5}L${mix(a[3][0], a[2][0], u)} ${mix(a[3][1], a[2][1], u) - 5}`} stroke={q > 0.5 ? '#2f6b3a' : '#e3ef9a'} strokeWidth={7} strokeDasharray="5 9" strokeLinecap="round" opacity={0.65} strokeDashoffset={2 * wave(t, 1, n * 0.07)} />; })}</g>; })}</g>
      {/* rumah kampung */}
      {[[420, 800, 1], [520, 830, 0.8], [1390, 810, 1.05], [1500, 850, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-34} y={-44} width={68} height={48} fill="#fbeed6" /><path d="M-48 -40L0 -84L48 -40Z" fill="#c8412c" /><path d="M0 -84L48 -40H10Z" fill="#8f2a20" /><rect x={-9} y={-22} width={18} height={26} fill="#5a2830" /><rect x={-28} y={-32} width={12} height={12} fill="#f5b84a" opacity={0.7 + 0.3 * wave(t, 2, i * 0.3)} /></g>)}
      {[[110, 1080, 1.3], [1800, 1080, 1.4], [260, 1090, 0.9], [1660, 1090, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 1, i * 0.25)})`} fill="#173a30"><path d="M-10 0C-4 -90 -12 -170 6 -260H20C10 -170 12 -90 12 0Z" />{[-176, -150, -118, -82, -44, -10].map((a, k) => <path key={k} transform={`translate(13 -260) rotate(${a + 4 * wave(t, 2, k * 0.12 + i * 0.2)})`} d="M0 -6Q76 -46 152 26Q76 -2 0 9Z" />)}</g>)}
      {AS.map((a, i) => { const u = fr(t * a.k + a.p); return <circle key={i} cx={a.x + 30 * Math.sin(u * 7 + i)} cy={-20 + 1120 * u} r={a.s} fill="#f6e6cf" opacity={0.6} />; })}
      <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke="#fbeed6" strokeWidth={18} />
    </Sv>
  );
};
