import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** kulit majalah fiksyen sains lama dengan roket dan 2028: roket meluncur, planet berputar. */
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
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 120, 190, 250, 70, 4, 0.47);
const ST = rnd(14, 130, 4);

export const N0943PulpCoverYear: React.FC = () => {
  const t = useT();
const b = [16 * wave(t, 1), 12 * wave(t, 2, 0.2)];
  return (
    <AbsoluteFill style={{background: '#12153a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#0d1036 #2b1b63 #7b2a6b #e0653f" /><RG id="p" s="#ffd98a #f08a3c:0.5 #8f2d4f" cx={0.35} cy={0.3} r={0.8} /><RG id="q" s="#9fe6d2 #3aa39b:0.5 #124a63" cx={0.35} cy={0.3} r={0.8} /><LG id="r" s="#7d1620 #e43d35:0.3 #ff9a7a:0.45 #c22a2a:0.65 #5e0f1b" u={[0, -70, 0, 70]} /><LG id="f" s="#fff6c2 #ffb02e:0.4 #ff5a1f@0.7:0.7 #ff5a1f@0" a={180} /><LG id="g" s="#ffe96b #ff9f1c" /></defs>
<rect {...R(W, H)} fill="url(#s)" />{ST.map((s, i) => { const x = md(s[0] - t * (1 + Math.floor(s[2] * 3))) * (W + 200) - 100; return <path key={i} d={`M${x} ${s[1] * 900}h${6 + s[2] * 60}`} stroke="#fff" strokeWidth={1.5 + s[3] * 2.5} strokeLinecap="round" opacity={0.25 + s[3] * 0.6} />; })}
<g transform="translate(1560 760)"><circle r={270} fill="url(#p)" /><svg x={-270} y={-270} width={540} height={540} viewBox="-270 -270 540 540"><defs><clipPath id="u"><circle r={268} /></clipPath></defs><g clipPath="url(#u)">{rep(2, (k) => <g key={k} transform={`translate(${-540 * md(t) + k * 540} 0)`} opacity={0.5}><path d="M-270 -120C-120 -160 60 -80 270 -120V-70C60 -40 -120 -110 -270 -70ZM-270 40C-100 0 100 90 270 40V110C100 150 -100 60 -270 110Z" fill="#a83a4a" /><ellipse cx={-60} cy={-10} rx={56} ry={24} fill="#ffe2a8" /></g>)}</g></svg><path d="M-262 -70C-470 20 -480 100 -300 70C-60 30 300 -90 410 -190C470 -250 380 -240 250 -190" stroke="#ffd98a" strokeWidth={26} fill="none" opacity={0.9} /><path d="M-262 -70C-440 20 -450 80 -300 56" stroke="#b3573f" strokeWidth={6} fill="none" /></g>
<g transform={`translate(${250 + 14 * wave(t, 1)} ${560 + 12 * wave(t, 1, 0.3)})`}><circle r={70} fill="url(#q)" /></g>
<path d="M0 1080V960L140 900L230 950L330 830L420 930L560 880L700 980L900 940L1100 1010L1400 960L1920 1030V1080Z" fill="#2a0f3a" /><path d="M0 1080V1010L300 970L700 1030L1200 1020L1920 1060V1080Z" fill="#160822" />
<g transform={`translate(${800 + b[0]} ${640 + b[1]}) rotate(${-12 + 1.5 * wave(t, 1, 0.2)})`}>{rep(3, (i) => <path key={i} d={`M-330 ${-34 + i * 8}C${-520 - 50 * wave(t, 20 + i * 4, i * 0.3)} ${-60 + i * 20} -620 0 ${-700 - 60 * wave(t, 15 + i * 3, i * 0.2)} 0C-620 0 ${-520 - 40 * wave(t, 18, i * 0.4)} ${60 - i * 20} -330 ${34 - i * 8}Z`} fill="url(#f)" opacity={0.8} />)}
<path d="M-330 -60L-240 -190H-130L-120 -62ZM-330 60L-240 190H-130L-120 62Z" fill="#ffb02e" stroke="#3a0a16" strokeWidth={6} /><path d="M-330 -58C-120 -96 200 -92 420 0C200 92 -120 96 -330 58Z" fill="url(#r)" stroke="#3a0a16" strokeWidth={6} /><path d="M250 -58C320 -42 380 -20 420 0C380 20 320 42 250 58C270 20 270 -20 250 -58Z" fill="#ffb02e" stroke="#3a0a16" strokeWidth={5} /><path d="M420 0H540" stroke="#ffe2a8" strokeWidth={7} strokeLinecap="round" /><path d="M-330 -18L-180 -8L-60 0L-180 8L-330 18Z" fill="#ffb02e" stroke="#3a0a16" strokeWidth={4} />
{[150, 50, -50].map((x) => <g key={x}><circle cx={x} cy={-10} r={31} fill="#3a0a16" /><circle cx={x} cy={-10} r={22} fill="#9fe6d2" /><path d={`M${x - 12} -18a15 15 0 0 1 12 -10`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}<path d="M-340 -50V50" stroke="#3a0a16" strokeWidth={14} /></g>
<g fill="none" strokeLinejoin="round" strokeLinecap="round" transform="skewX(-10) translate(66 0)">{rep(10, (i) => <path key={i} d={dp(Y.flat())} stroke="#7a1428" strokeWidth={62} transform={`translate(${i * 2.2} ${i * 2.4})`} />)}<path d={dp(Y.flat())} stroke="#2a0614" strokeWidth={66} /><path d={dp(Y.flat())} stroke="url(#g)" strokeWidth={54} /><path d={dp(Y.flat())} stroke="#fffbe0" strokeWidth={6} transform="translate(-13 -15)" opacity={0.85} /></g>
<path d="M24 24H1896V1056H24Z" fill="none" stroke="#ffe2a8" strokeWidth={10} /><path d="M24 24H150V150H24Z" fill="#e43d35" stroke="#ffe2a8" strokeWidth={6} /><path d="M87 44L98 76H132L105 96L115 130L87 110L59 130L69 96L42 76H76Z" fill="#ffe96b" />
      </svg>
    </AbsoluteFill>
  );
};
