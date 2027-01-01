import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** terowong sarang semut membentuk 2028 di bawah bukit: semut berjalan dalam terowong, rumput bergoyang. */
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
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const len = (l: Pt[]) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
/** Jarak ke garis terdekat. */
const near = (ls: Pt[][], x: number, y: number) => {
  let m = 1e9;
  for (const l of ls) for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], dx = l[i][0] - ax, dy = l[i][1] - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const q = (x - ax - k * dx) ** 2 + (y - ay - k * dy) ** 2; if (q < m) m = q;
  }
  return Math.sqrt(m);
};
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 560, 210, 340, 120, 1.9), L = Y.flat();
const LINK = ['M960 372C950 420 940 450 930 480C900 520 760 510 640 540C560 560 480 590 420 610', 'M930 480C920 510 840 530 775 560', 'M960 372C975 430 1010 470 1040 500C1080 530 1110 560 1150 600', 'M1040 500C1120 510 1320 520 1464 560'];
const PB = rnd(21, 190, 5);

export const N0803AntNestYear: React.FC = () => {
  const t = useT();
const ant = (x: number, y: number, a: number, s: number, p: number, food: boolean) => <g key={p} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI}) scale(${s})`}><g stroke="#2a130c" strokeWidth={3.4} strokeLinecap="round">{[-9, 0, 9].map((q, i) => { const w = 7 * wave(t, 16, p + i * 0.33); return <path key={q} d={`M${q} 0L${q + w} 16M${q} 0L${q - w} -16`} fill="none" />; })}<path d="M22 -3L36 -12M22 3L36 12" fill="none" /></g><ellipse cx={-20} rx={14} ry={9.5} fill="#5b2414" /><ellipse cx={0} rx={8} ry={6} fill="#4a1c10" /><circle cx={17} r={8.5} fill="#5b2414" /><ellipse cx={-23} cy={-3} rx={5} ry={2.6} fill="#a8603f" />{food && <path d="M28 -14C40 -24 56 -16 52 0C50 14 34 16 28 6Z" fill={['#8fc46a', '#f2c14e', '#e8735f'][Math.floor(p * 30) % 3]} />}</g>;
  return (
    <AbsoluteFill style={{background: '#bfe3f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#9fd6ee #e6f4ee" /><LG id="d" s="#8a5a34 #6b4024:0.35 #4a2a17" /><LG id="g" s="#8fc454 #5f9a35" /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={1640} cy={120} r={70} fill="#fff3c0" />{[0, 1].map((i) => <path key={i} d="M0 0c-10 -30 30 -44 50 -24c20 -34 80 -30 88 4c30 -6 46 20 24 32H10Z" fill="#fff" transform={`translate(${md(i * 0.5 + t) * 2300 - 260} ${70 + i * 66}) scale(1.4)`} />)}
<path d="M0 360C300 340 600 372 800 350C860 340 880 300 900 262C920 232 1000 232 1020 262C1040 300 1060 340 1120 350C1400 372 1700 340 1920 358V1080H0Z" fill="url(#d)" /><path d="M0 470C400 440 800 500 1200 460S1700 470 1920 450V500C1600 520 1200 510 900 530S300 500 0 520Z" fill="#7a4c2b" opacity={0.6} /><path d="M0 930C500 900 1100 970 1920 920V1080H0Z" fill="#38200f" />
{PB.map((s, i) => { const x = s[0] * W, y = 400 + s[1] * 670; return near(L, x, y) > 64 && <ellipse key={i} cx={x} cy={y} rx={5 + s[2] * 17} ry={4 + s[3] * 10} fill={['#a87a52', '#5b3820', '#c29a70', '#3f2513'][i % 4]} transform={`rotate(${s[4] * 180} ${x} ${y})`} opacity={0.8} />; })}
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{[['#2f190c', 62, 30], ['#e0b27a', 50, 21]].map(([c, w, v], k) => <g key={k} stroke={c as string}>{LINK.map((l, i) => <path key={i} d={l} strokeWidth={v as number} />)}<path d="M960 262V380" strokeWidth={(v as number) + 4} />{Y.map((g, i) => <path key={i} d={dp(g)} strokeWidth={w as number} />)}</g>)}<path d={dp(L)} stroke="#f0cd9c" strokeWidth={26} opacity={0.6} /></g>
<path d="M0 362C300 342 600 374 800 352L790 376C600 396 300 366 0 388ZM1120 352C1400 374 1700 342 1920 360V386C1700 368 1400 398 1130 376Z" fill="url(#g)" />{rep(150, (i) => { const x = (i * 12.9) % 1920, sk = x > 790 && x < 1130; return !sk && <path key={i} d={`M${x} 366q${3 + 4 * wave(t, 2, x / 900)} -${18 + (i % 4) * 5} ${6 + 9 * wave(t, 2, x / 900)} -${34 + (i % 5) * 7}`} stroke={i % 3 ? '#5f9a35' : '#8fc454'} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
{[[420, 0], [1490, 0.4]].map(([x, p], i) => <g key={i} transform={`translate(${x} 364) rotate(${3 * wave(t, 1, p)})`}><path d="M0 0C4 -50 -4 -100 0 -140" stroke="#4f8a30" strokeWidth={9} fill="none" /><path d="M0 -50C34 -80 74 -74 90 -54C60 -36 24 -34 0 -50ZM0 -76C-34 -106 -74 -100 -90 -80C-60 -62 -24 -60 0 -76Z" fill="#6fae40" />{rep(8, (q) => <ellipse key={q} cy={-22} rx={9} ry={19} transform={`translate(0 -150) rotate(${q * 45})`} fill={i ? '#ff8a5a' : '#f2669a'} />)}<circle cy={-150} r={11} fill="#ffe08a" /></g>)}
{L.flatMap((l, j) => { const T = len(l), n = j % 2 ? 4 : 5; return rep(n, (i) => { const d = md(i / n + t * (j % 2 ? 1 : 2) * (j === 1 ? -1 : 1)) * T, q = along(l, 1e9, d)[0]; if (!q) return null; const o = Math.sin(Math.PI * cl(d / T)), op = j === 0 || j === 2 ? Math.min(1, o * 5) : 1; return <g key={`${j}${i}`} opacity={op}>{ant(q[0] - Math.sin(q[2]) * (i % 2 ? 9 : -7), q[1] + Math.cos(q[2]) * (i % 2 ? 9 : -7), q[2] + (j === 1 ? Math.PI : 0), 0.95, 0.13 * i + j * 0.07, i % 2 === 0)}</g>; }); })}
      </svg>
    </AbsoluteFill>
  );
};
