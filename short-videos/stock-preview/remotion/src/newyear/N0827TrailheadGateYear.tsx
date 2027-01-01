import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** gerbang kayu permulaan denai bertanda 2028: papan berayun, kabus dan pokok paralaks. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -62, 92, 124, 36, 2.6, 0.46);

export const N0827TrailheadGateYear: React.FC = () => {
  const t = useT();
const par = (k: number) => 26 * k * wave(t, 1);
const pine = (x: number, y: number, h: number, c: string, k: string) => <path key={k} d={`M${x} ${y - h}l${h * 0.13} ${h * 0.27}h${-h * 0.04}l${h * 0.13} ${h * 0.28}h${-h * 0.05}l${h * 0.15} ${h * 0.34}h${-h * 0.64}l${h * 0.15} ${-h * 0.34}h${-h * 0.05}l${h * 0.13} ${-h * 0.28}h${-h * 0.04}z`} fill={c} />;
  return (
    <AbsoluteFill style={{background: '#e6ecd9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#cfe3df #f2f0d8 #ffe6b8" /><LG id="m" s="#ffffff@0 #ffffff@0.75:0.5 #ffffff@0" /><LG id="w" s="#b5773f #7a4722" /><LG id="p" s="#a8693a #6b3d1c" a={0} /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={1330} cy={260} r={110} fill="#fff6d6" />
<g transform={`translate(${par(0.3)} 0)`}><path d="M-60 560L180 380L330 460L560 230L760 430L900 350L1100 470L1360 300L1560 440L1760 340L2000 500V700H-60Z" fill="#a9c2b8" /><path d="M560 230L640 320L590 340L545 310L490 330ZM1360 300L1430 356L1380 372L1330 350L1300 358Z" fill="#fff" /></g><rect y={470 + 10 * wave(t, 1)} width={W} height={150} fill="url(#m)" />
<g transform={`translate(${par(0.7)} 0)`}>{rep(46, (i) => pine(-60 + i * 46, 660 + (i % 3) * 8, 120 + (i * 37) % 80, i % 2 ? '#7fa394' : '#8fb0a0', 'a' + i))}<path d="M-60 640H2000V800H-60Z" fill="#7fa394" /></g><rect y={590 + 10 * wave(t, 1, 0.4)} width={W} height={140} fill="url(#m)" />
<g transform={`translate(${par(1.2)} 0)`}>{rep(26, (i) => { const x = -80 + i * 82; return (x < 560 || x > 1340) && pine(x, 780 + (i % 4) * 9, 230 + (i * 53) % 130, i % 2 ? '#3f6b58' : '#4f7d68', 'b' + i); })}</g><path d="M0 760C400 730 800 770 1200 744S1700 740 1920 764V1080H0Z" fill="#8fae5f" /><path d="M0 860C500 820 1300 830 1920 860V1080H0Z" fill="#6f9148" />
<path d="M930 752C900 790 1010 810 980 850C930 910 820 960 760 1080H1240C1200 960 1090 910 1050 850C1020 806 1000 780 984 752Z" fill="#e0bf86" /><path d="M960 760C956 800 1016 820 1010 856C1000 920 990 980 1000 1080" stroke="#f6e2b6" strokeWidth={9} fill="none" strokeDasharray="22 22" strokeDashoffset={44 * md(t * 3)} strokeLinecap="round" />
<g><path d="M520 900H600V330H520ZM1320 900H1400V330H1320Z" fill="#3a200e" opacity={0.3} transform="translate(18 10)" /><rect x={516} y={320} width={84} height={590} rx={10} fill="url(#p)" /><rect x={1320} y={320} width={84} height={590} rx={10} fill="url(#p)" />{[558, 1362].map((x) => <g key={x}><path d={`M${x - 18} 350V890M${x + 14} 370V860`} stroke="#4a2812" strokeWidth={5} opacity={0.5} /><path d={`M${x - 90} 910C${x - 70} 850 ${x + 70} 850 ${x + 90} 910Z`} fill="#8f9488" /><circle cx={x - 40} cy={896} r={28} fill="#a8ada0" /><circle cx={x + 36} cy={894} r={32} fill="#7d8277" /></g>)}<rect x={430} y={300} width={1060} height={60} rx={28} fill="url(#w)" /><path d="M456 316H1464" stroke="#e0a868" strokeWidth={6} opacity={0.7} strokeLinecap="round" /><path d="M420 290L960 180L1500 290V312L960 204L420 312Z" fill="#5f7a3f" /><path d="M420 290L960 180L1500 290" stroke="#8fae5f" strokeWidth={8} fill="none" /></g>
<g transform={`translate(960 350) rotate(${2.6 * wave(t, 2)})`}><path d="M-300 0V60M300 0V60" stroke="#2f2a24" strokeWidth={9} strokeDasharray="13 5" /><rect x={-390} y={56} width={780} height={236} rx={26} fill="#3a200e" opacity={0.3} transform="translate(12 16)" /><rect x={-390} y={56} width={780} height={236} rx={26} fill="url(#w)" stroke="#5b3216" strokeWidth={7} />{[100, 150, 205, 250].map((y, i) => <path key={y} d={`M-370 ${y}C-180 ${y - 16 + i * 7} 160 ${y + 20 - i * 8} 370 ${y}`} stroke="#5b3216" strokeWidth={4} fill="none" opacity={0.45} />)}<g transform="translate(0 174)" fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={dp(Y.flat())} stroke="#4a2410" strokeWidth={38} transform="translate(3 5)" /><path d={dp(Y.flat())} stroke="#fff3d6" strokeWidth={32} /></g>{[[-350, 90], [350, 90], [-350, 258], [350, 258]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#2f2a24" />)}<path d="M-330 174l30 -30v18h22v24h-22v18zM330 174l-30 -30v18h-22v24h22v18z" fill="#f2c14e" /></g>
{rep(30, (i) => { const x = (i * 67) % 1920, y = 950 + (i * 41) % 110; return (x < 700 || x > 1260) && <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, x / 900)})`}>{[-22, -7, 8, 22].map((r) => <path key={r} d="M-5 0L0 -54L5 0Z" transform={`rotate(${r})`} fill={i % 2 ? '#4f7033' : '#8fb05a'} />)}{i % 4 === 0 && <circle cy={-60} r={11} fill={i % 8 ? '#fff' : '#f2a63a'} />}</g>; })}
{[0, 1, 2].map((i) => { const k = md(t + i / 3), x = -80 + k * 2080, y = 200 + i * 60 + 26 * wave(t, 2, i * 0.3), f = wave(t, 9, i * 0.2); return <path key={i} d={`M${x - 30} ${y - 15 - f * 13}Q${x - 12} ${y - 10} ${x} ${y}Q${x + 12} ${y - 10} ${x + 30} ${y - 15 - f * 13}`} stroke="#4f6b60" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
