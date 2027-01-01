import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** batu denai bercat tanda 2028 di hutan: bintik cahaya daun bergerak, kumbang melintas. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(975, 385, 118, 200, 40, 2.6);

export const N0838TrailBlazeYear: React.FC = () => {
  const t = useT();
const sw = (k: number) => 9 * wave(t, 1, k), ray = (i: number) => 0.14 + 0.12 * wave(t, 1, i * 0.27);
  return (
    <AbsoluteFill style={{background: '#2f4a34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#cfe2b0 #86a86a:0.5 #3f6242" /><LG id="k" s="#8b8f86 #5f655e:0.5 #3a403c" a={60} /><LG id="p" s="#ff9a3c #e8641c" /><LG id="y" s="#fff8c9@0.9 #fff8c9@0" /></defs><rect {...R(W, H)} fill="url(#s)" />
{rep(15, (i) => { const x = i * 140 - 20, w = 34 + (i * 13) % 26; return <path key={i} d={`M${x} 0H${x + w}L${x + w + 9} 760H${x - 9}Z`} fill={i % 2 ? '#7a9a68' : '#6b8c5e'} opacity={0.75} />; })}{rep(4, (i) => <path key={i} d={`M${260 + i * 420} -20H${400 + i * 420}L${60 + i * 420} 980H${-230 + i * 420}Z`} fill="url(#y)" opacity={ray(i)} />)}
{[[60, 130], [360, 90], [1560, 110], [1790, 150]].map(([x, w], i) => <g key={i}><path d={`M${x} -10H${x + w}C${x + w - 6} 400 ${x + w + 6} 700 ${x + w + 60} 860H${x - 60}C${x - 6} 700 ${x + 8} 400 ${x} -10Z`} fill={i % 2 ? '#3f4a36' : '#37422f'} />{rep(5, (q) => <path key={q} d={`M${x + 13 + q * w * 0.18} ${30 + q * 40}C${x + 20 + q * w * 0.17} 300 ${x + 6 + q * w * 0.19} 560 ${x + 13 + q * w * 0.18} 800`} stroke="#55624a" strokeWidth={5} fill="none" opacity={0.7} />)}</g>)}
<path d="M0 800C400 760 800 790 1200 770S1700 760 1920 800V1080H0Z" fill="#3a5a34" /><path d="M820 1080C880 960 700 920 560 860C480 820 620 800 700 786H800C760 810 720 820 800 850C1000 900 1180 960 1240 1080Z" fill="#a98a5a" />
<ellipse cx={990} cy={850} rx={640} ry={54} fill="#16241a" opacity={0.6} /><path d="M420 840C380 720 430 520 560 410C640 320 800 270 960 284C1140 250 1340 300 1430 410C1540 520 1570 700 1530 836C1300 880 660 884 420 840Z" fill="url(#k)" /><path d="M560 410C640 320 800 270 960 284C1140 250 1340 300 1430 410C1300 350 1100 340 960 352C800 340 660 360 560 410Z" fill="#a9ada2" opacity={0.6} /><path d="M1430 410C1540 520 1570 700 1530 836C1460 850 1400 856 1340 860C1440 720 1470 560 1430 410Z" fill="#2a302c" opacity={0.5} />{rnd(23, 90).map((s, i) => <ellipse key={i} cx={480 + s[0] * 1000} cy={400 + s[1] * 430} rx={3 + s[2] * 10} ry={2 + s[3] * 5} fill={i % 2 ? '#a9ada2' : '#3a403c'} opacity={0.3} />)}<path d="M640 800L720 700L700 610M1330 800L1290 740L1380 660" stroke="#2f3531" strokeWidth={7} fill="none" />
<g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dp(Y.flat())} stroke="#b84a10" strokeWidth={46} transform="translate(4 5)" opacity={0.7} /><path d={dp(Y.flat())} stroke="url(#p)" strokeWidth={44} /><path d={dp(Y.flat())} stroke="#ffc98a" strokeWidth={6} transform="translate(-9 -10)" opacity={0.7} /></g>{rep(9, (i) => <path key={i} d={`M${710 + i * 72} 610v${18 + (i * 23) % 44}`} stroke="#e8641c" strokeWidth={9} strokeLinecap="round" opacity={0.9} />)}<g fill="none" stroke="#ff9a3c" strokeLinecap="round" strokeWidth={26} strokeLinejoin="round"><path d="M850 750H1110M1040 700L1110 750L1040 800" /></g>
{rep(60, (i) => { const u = i / 60, x = 440 + u * 1090, y = i % 3 ? 410 - 120 * Math.sin(Math.PI * u) ** 0.8 + 6 : 836 + (i % 5) * 5, r = 20 + (i * 17) % 26; return (i % 3 === 0 || u < 0.34 || u > 0.72) && <g key={i}><ellipse cx={x} cy={y} rx={r * 1.5} ry={r * 0.8} fill={['#6f9a3c', '#8cb84a', '#557f30'][i % 3]} /><ellipse cx={x - 6} cy={y - 6} rx={r} ry={r * 0.4} fill="#a9d05f" opacity={0.6} /></g>; })}
{[[330, 900, 1.2], [1620, 900, 1.35], [180, 1010, 1.6], [1400, 1000, 1], [1780, 1030, 1.5], [600, 1030, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{rep(7, (q) => { const r = -72 + q * 24 + 3.5 * wave(t, 2, i * 0.2 + q * 0.05); return <g key={q} transform={`rotate(${r})`}><path d="M0 0C4 -60 2 -110 0 -160" stroke="#4f7f34" strokeWidth={5} fill="none" />{rep(8, (n) => <path key={n} d={`M0 ${-26 - n * 17}C${-30 + n * 2.4} ${-34 - n * 17} ${-36 + n * 3.6} ${-20 - n * 17} ${-44 + n * 4.6} ${-34 - n * 18}M0 ${-26 - n * 17}C${30 - n * 2.4} ${-34 - n * 17} ${36 - n * 3.6} ${-20 - n * 17} ${44 - n * 4.6} ${-34 - n * 18}`} stroke={q % 2 ? '#7fb04a' : '#639a3c'} strokeWidth={9} strokeLinecap="round" fill="none" />)}</g>; })}</g>)}
{rep(26, (i) => { const k = md(t + i * 0.137), x = 300 + (i * 211) % 1400 + sw(i * 0.1) * 5; return <circle key={i} cx={x} cy={900 - k * 800} r={3 + (i % 3) * 2} fill="#fff8c9" opacity={0.7 * Math.sin(Math.PI * k)} />; })}{[0, 1].map((i) => { const k = md(t + i * 0.5), x = 200 + k * 1560, y = 250 + 90 * wave(t, 2, i * 0.3) + i * 60, f = Math.abs(wave(t, 7, i * 0.2)); return <g key={i} transform={`translate(${x} ${y}) rotate(20)`} opacity={ss(0, 0.06, k) * (1 - ss(0.94, 1, k))}><path d="M0 0C-20 -40 -56 -40 -50 -8C-46 14 -14 14 0 0ZM0 0C20 -40 56 -40 50 -8C46 14 14 14 0 0Z" transform={`scale(${0.25 + 0.75 * f} 1)`} fill={i ? '#ffd24a' : '#fff'} /><path d="M0 -14V18" stroke="#2f2a20" strokeWidth={6} strokeLinecap="round" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
