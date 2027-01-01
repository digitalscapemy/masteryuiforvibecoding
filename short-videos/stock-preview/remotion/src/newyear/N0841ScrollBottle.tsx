import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** botol hanyut dengan gulungan 2028: botol berlambung, kilau. */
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
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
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
const Y = yr(0, -44, 62, 92, 22, 1.9);

export const N0841ScrollBottle: React.FC = () => {
  const t = useT();
const wy = (x: number) => 400 + 22 * Math.sin(TAU * (x / 960 - t * 2)) + 10 * Math.sin(TAU * (x / 480 + t)), by = wy(960), tl = 7 * Math.cos(TAU * (1 - t * 2)) - 4, sf = (a: number) => 'M0 1080V' + wy(0) + rep(49, (i) => `L${i * 40} ${(wy(i * 40) + a).toFixed(1)}`).join('') + 'V1080Z';
const fish = (x: number, y: number, s: number, c: string, k: number, d: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s * d} ${s})`}><path d="M-60 0C-30 -34 30 -34 62 0C30 34 -30 34 -60 0Z" fill={c} /><path d="M-52 0L-96 -28L-84 0L-96 28Z" fill={lit(c, -0.15)} transform={`scale(${1 + 0.16 * wave(t, 8, k * 0.2)} 1)`} /><path d="M-10 -24C-2 -46 20 -44 26 -22Z" fill={lit(c, -0.15)} /><path d="M10 -24C18 -8 18 8 10 24M-14 -26C-6 -8 -6 8 -14 26" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} /><circle cx={38} cy={-7} r={6} fill="#1c2f3a" /></g>;
  return (
    <AbsoluteFill style={{background: '#bfe3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#9fd6e6 #ffeccb" u={[0, 0, 0, 430]} /><LG id="w" s="#5fd0c9 #2b93ab:0.35 #145a80:0.75 #0c3558" u={[0, 380, 0, 1080]} /><LG id="g" s="#dff5e6@0.75 #9fd8b8@0.3:0.35 #7fbf9f@0.28:0.7 #e8fff2@0.65" a={90} /><LG id="k" s="#d9a566 #a8703a" a={90} /><LG id="p" s="#fff6dc #f2dcae:0.5 #d9ba80" a={90} /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={1560} cy={190} r={84} fill="#fff6d6" />
{[0, 1, 2].map((i) => <path key={i} transform={`translate(${md(i / 3 + t) * 2500 - 300} ${110 + i * 56})`} d="M-120 24C-150 -6 -110 -36 -76 -24C-60 -60 10 -62 26 -24C70 -44 120 -10 96 24Z" fill="#fff" opacity={0.85} />)}<path d="M0 420L90 380L200 400L300 350L420 412L520 440H0Z" fill="#7fb5b0" />
<path d={sf(-16)} fill="#8fe3da" opacity={0.6} /><path d={sf(0)} fill="url(#w)" />{rep(6, (i) => <path key={i} d={`M${140 + i * 320} 420L${250 + i * 320} 420L${60 + i * 320} 1080H${-180 + i * 320}Z`} fill="#dffff6" opacity={0.07 + 0.05 * wave(t, 2, i * 0.27)} />)}
<path d="M0 960C300 900 500 1000 860 960S1500 900 1920 980V1080H0Z" fill="#e0c48f" /><path d="M0 1000C400 950 700 1030 1100 1000S1700 970 1920 1020V1080H0Z" fill="#c9a870" />
{[[170, 980, '#e8603f'], [420, 990, '#f2a0b0'], [1500, 960, '#f2b04a'], [1740, 985, '#e8603f']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`} stroke={c as string} strokeWidth={22} strokeLinecap="round" fill="none"><path d="M0 0V-90M0 -40C-50 -50 -56 -90 -56 -120M0 -60C50 -70 56 -110 56 -140M-56 -90C-84 -94 -90 -120 -90 -130" /></g>)}{rep(11, (i) => { const x = 40 + i * 184, h = 150 + (i * 53) % 150, b = (q: number) => 26 * wave(t, 2, i * 0.13 - q * 0.3) * q; return <path key={i} d={`M${x} 1010C${x + b(0.4) - 14} ${1010 - h * 0.4} ${x + b(0.7) + 14} ${1010 - h * 0.7} ${x + b(1)} ${1010 - h}`} stroke={i % 2 ? '#2f8a6a' : '#4fb07a'} strokeWidth={17} strokeLinecap="round" fill="none" />; })}
{[0, 1, 2, 3, 4].map((i) => { const d = i % 2 ? -1 : 1, k = md(t + i * 0.23), x = d > 0 ? k * 2200 - 140 : 2060 - k * 2200; return fish(x, 660 + i * 52 + 18 * wave(t, 2, i * 0.3), 0.7 + (i % 3) * 0.22, ['#ffb52e', '#ff7a5a', '#f2e27a', '#ff9ab0', '#8fd0ff'][i], i, d); })}{rep(16, (i) => { const k = md(t * (1 + (i % 2)) + i * 0.137); return <circle key={i} cx={[300, 1420, 760, 1690][i % 4] + 16 * wave(t, 3, i * 0.2)} cy={980 - k * 520} r={5 + (i % 4) * 3} fill="none" stroke="#dffff6" strokeWidth={3} opacity={0.8 * Math.sin(Math.PI * k)} />; })}
<g transform={`translate(960 ${by + 40}) rotate(${tl})`}><rect x={-340} y={-112} width={620} height={224} rx={92} fill="#e8fff2" opacity={0.28} /><g><rect x={-262} y={-76} width={480} height={152} rx={16} fill="url(#p)" /><ellipse cx={-262} rx={22} ry={80} fill="#c9a468" /><ellipse cx={-262} rx={11} ry={48} fill="#8a6434" /><ellipse cx={218} rx={22} ry={80} fill="#e6cb94" /><path d="M172 -76C186 -30 186 30 172 76" stroke="#d2382c" strokeWidth={17} fill="none" /><circle cx={182} cy={0} r={22} fill="#b3261e" /><g transform="translate(-34 0)"><path d={dp(Y.flat())} fill="none" stroke="#6b3a1c" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g></g><path d="M-250 -112H190C250 -112 262 -52 330 -48H400V48H330C262 52 250 112 190 112H-250A96 112 0 0 1 -250 -112Z" fill="url(#g)" stroke="#eafff4" strokeWidth={6} /><rect x={386} y={-60} width={34} height={120} rx={12} fill="#b9e6cc" /><path d="M392 -40H470A10 10 0 0 1 480 -30V30A10 10 0 0 1 470 40H392Z" fill="url(#k)" /><path d="M-236 -84H170" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.75} /><path d="M-300 -30C-304 10 -296 40 -280 62" stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" /></g>
<path d={sf(44)} fill="#2b93ab" opacity={0.2} /><path d={sf(0).replace(/V1080Z$/, '').replace(/^M0 1080V(\S+?)L/, 'M0 $1L')} stroke="#f2fffb" strokeWidth={9} fill="none" opacity={0.85} strokeLinejoin="round" />{rep(3, (i) => <path key={i} d={`M${560 - i * 40} ${by + 30 + i * 22}q40 -13 80 0M${1390 + i * 30} ${by + 30 + i * 22}q40 -13 80 0`} stroke="#f2fffb" strokeWidth={6} fill="none" opacity={0.6 - i * 0.15} strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
