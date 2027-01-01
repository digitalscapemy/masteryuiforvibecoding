import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** bendera kertas tebuk Mexico dengan 2028: bendera berkibar dua baris. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const CL = ['#ff3f8f', '#ffc21f', '#7a3fd0', '#ff6a2a', '#1fb86a', '#ffffff'];
const Y = ['2', '0', '2', '8'].map((d) => dp(dig(d, 104, 150, 2.1, 0.46).map((l) => l.map(([x, y]) => [x - 52, y + 92] as Pt))));
const flo = (x: number, y: number, s: number) => rep(6, (i) => <path key={`${x}${y}${i}`} d="M0 -7C-9 -16 -8 -30 0 -36C8 -30 9 -16 0 -7Z" transform={`translate(${x} ${y}) rotate(${i * 60}) scale(${s})`} fill="#000" />);
const FL = 'M-120 0H120V270' + rep(8, () => 'a15 22 0 0 1 -30 0').join('') + 'Z';

export const N0900PapelPicadoYear: React.FC = () => {
  const t = useT();
const row = (y: number, n: number, s: number, dig0: boolean, p: number) => { const sp = W / (n - 1), line = (x: number) => y + 70 * s * (1 - ((x - 960) / 1100) ** 2); return <g><path d={`M-20 ${line(-20)}Q960 ${y + 145 * s} 1940 ${line(1940)}`} stroke="#3a2a22" strokeWidth={5 * s} fill="none" />{rep(n, (i) => { const x = i * sp, c = CL[(i + (dig0 ? 0 : 3)) % 6], k = dig0 && i >= 2 && i <= 5 ? i - 2 : -1, w = wave(t, 2, -i * 0.11 + p), w2 = wave(t, 3, -i * 0.13 + p); return <g key={i} transform={`translate(${x} ${line(x) + 2}) scale(${s})`}><g transform={`skewX(${w * 9}) scale(1 ${1 - 0.07 * (0.5 + 0.5 * w2)})`}><path d={FL} fill={lit(c, -0.35)} opacity={0.35} transform="translate(10 13)" mask={`url(#m${k >= 0 ? k : 4})`} /><path d={FL} fill={c} mask={`url(#m${k >= 0 ? k : 4})`} /><path d={FL} fill="#fff" opacity={0.1 + 0.1 * w} mask={`url(#m${k >= 0 ? k : 4})`} /></g></g>; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#2fa8d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#1f8fc8 #6fcbe6 #ffe3a8" />{[0, 1, 2, 3, 4].map((k) => <mask key={k} id={`m${k}`} maskUnits="userSpaceOnUse" x={-150} y={-20} width={320} height={360}><rect x={-150} y={-20} width={320} height={360} fill="#fff" />{k < 4 ? <><path d={Y[k]} stroke="#000" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />{flo(-88, 44, 0.66)}{flo(88, 44, 0.66)}</> : <>{flo(0, 128, 1.9)}{flo(-76, 70, 0.9)}{flo(76, 70, 0.9)}{flo(-76, 206, 0.9)}{flo(76, 206, 0.9)}{[0, 90, 180, 270].map((r) => <path key={r} d="M0 -12L13 0L0 12L-13 0Z" transform={`translate(0 128) rotate(${r}) translate(0 -86)`} fill="#000" />)}</>}{rep(11, (i) => <circle key={i} cx={-100 + i * 20} cy={20} r={5.5} fill="#000" />)}{rep(7, (i) => <path key={i} d="M0 -11L9 0L0 11L-9 0Z" transform={`translate(${-96 + i * 32} 258)`} fill="#000" />)}</mask>)}</defs>
<rect {...R(W, H)} fill="url(#s)" />{[0, 1, 2].map((i) => <path key={i} d="M0 0c-10 -34 34 -50 56 -27c22 -38 90 -34 98 4c34 -6 52 22 28 36H12Z" fill="#fff" opacity={0.8} transform={`translate(${md(i * 0.37 + t) * 2400 - 300} ${420 + i * 90}) scale(1.5)`} />)}
<path d="M0 1080V620H190V560H330V650H450V1080ZM1470 1080V640H1600V570H1750V620H1920V1080Z" fill="#e8663a" /><path d="M0 620H190V640H0ZM190 560H330V582H190ZM330 650H450V670H330ZM1470 640H1600V660H1470ZM1600 570H1750V592H1600ZM1750 620H1920V640H1750Z" fill="#fff2d6" />{[[50, 720], [230, 680], [360, 760], [1510, 750], [1650, 690], [1800, 740]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={64} height={110} fill="#1f5f8a" stroke="#fff2d6" strokeWidth={9} /><path d={`M${x - 12} ${y + 116}h88v16h-88z`} fill="#fff2d6" /></g>)}{[[140, 1080], [1690, 1080]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-32 0V-150A32 32 0 0 1 32 -150V0ZM-32 -60H-66V-120M32 -80H70V-140" stroke="#1f8a4f" strokeWidth={24} fill="#1f8a4f" strokeLinecap="round" /><circle cx={0} cy={-190} r={13} fill="#ff3f8f" /></g>)}
{row(6, 11, 0.62, false, 0.3)}{row(212, 8, 1.06, true, 0)}
      </svg>
    </AbsoluteFill>
  );
};
