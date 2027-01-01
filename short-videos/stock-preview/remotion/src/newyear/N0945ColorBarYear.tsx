import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** 2028 pada TV jalur warna: jalur beralih, statik. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(0, -130, 150, 250, 56, 3.2, 0.47);
const C = ['#e8e8e8', '#e8d81f', '#1fd0d8', '#26c43c', '#d72fc4', '#e0342c', '#2b3fd8'];
const SN = rnd(13, 240, 3);

export const N0945ColorBarYear: React.FC = () => {
  const t = useT();
const sh = Math.floor(t * 14), sf = md(t * 14), tz = pulse(t, 0.5, 0.05), j = tz * 40 * Math.sin(t * 700);
  return (
    <AbsoluteFill style={{background: '#3a2b22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#4a6a5a #2c4238" /><LG id="v" s="#8a5a34 #5b3517" /><RG id="g" s="#000@0 #000@0:0.6 #000@0.6" r={0.72} /><clipPath id="u"><path d="M-470 -290C-200 -320 200 -320 470 -290C500 -100 500 100 470 290C200 320 -200 320 -470 290C-500 100 -500 -100 -470 -290Z" /></clipPath><LG id="h" s="#fff@0.3 #fff@0.02:0.5 #fff@0" a={55} /></defs>
<rect {...R(W, H)} fill="url(#w)" />{rep(16 * 8, (i) => <path key={i} d="M0 -34C26 -14 26 14 0 34C-26 14 -26 -14 0 -34Z" transform={`translate(${(i % 16) * 126 + (Math.floor(i / 16) % 2) * 63} ${Math.floor(i / 16) * 110 + 40})`} fill="none" stroke="#6f9480" strokeWidth={4} opacity={0.35} />)}
<path d="M0 890H1920V1080H0Z" fill="#6b4022" /><path d="M0 890H1920V908H0Z" fill="#9a6338" />{rep(6, (i) => <path key={i} d={`M0 ${930 + i * 28}q480 ${8 - i * 3} 960 0t960 0`} stroke="#53301a" strokeWidth={3} fill="none" />)}
<path d={`M760 190L620 20M860 190L1030 10`} stroke="#c9ced2" strokeWidth={9} strokeLinecap="round" /><circle cx={620} cy={20} r={12} fill="#e9edf0" /><circle cx={1030} cy={10} r={12} fill="#e9edf0" />
<Sh x={810} y={900} rx={780} ry={50} o={0.7} /><path d="M250 860H330L310 905H230ZM1290 860H1370L1390 905H1310Z" fill="#3a2110" />
<rect x={130} y={170} width={1360} height={700} rx={46} fill="url(#v)" stroke="#3a2110" strokeWidth={8} />{rep(9, (i) => <path key={i} d={`M150 ${210 + i * 76}q400 ${14 - i * 4} 700 0t620 0`} stroke="#4a2b12" strokeWidth={3.5} fill="none" opacity={0.6} />)}<rect x={178} y={212} width={1046} height={616} rx={60} fill="#1b1512" />
<g transform="translate(701 520)"><g clipPath="url(#u)">{rep(8, (i) => <rect key={i} x={-500 + (i - sf) * 143 + j} y={-330} width={144} height={470} fill={C[md(i + sh, 7)]} />)}{rep(8, (i) => <rect key={i} x={-500 + (i - sf) * 143} y={140} width={144} height={60} fill={(i + sh) % 2 ? '#141414' : C[md(6 - i - sh, 7)]} />)}{rep(10, (i) => <rect key={i} x={-500 + i * 100} y={200} width={101} height={130} fill={mix('#0a0a0a', '#f4f4f4', i / 9)} />)}
<g fill="none" strokeLinejoin="round" strokeLinecap="round" transform={`translate(${-j} -10)`}><path d={dp(Y.flat())} stroke="#101014" strokeWidth={72} /><path d={dp(Y.flat())} stroke="#ffffff" strokeWidth={46} /></g>
{SN.map((s, i) => { const k = Math.floor(t * 60) * 7.13 + i * 3.7; return md(Math.sin(k) * 437.5) < 0.1 + tz * 0.8 && <rect key={i} x={-490 + s[0] * 980} y={-310 + s[1] * 620} width={6 + s[2] * 26} height={4} fill="#fff" opacity={0.65} />; })}
{rep(52, (i) => <rect key={i} x={-500} y={-320 + i * 12.4} width={1000} height={4.5} fill="#000" opacity={0.2} />)}<rect x={-500} y={-420 + 840 * md(t * 2)} width={1000} height={90} fill="#fff" opacity={0.08} /><rect x={-510} y={-330} width={1020} height={660} fill="url(#g)" /></g><path d="M-440 -270C-200 -296 200 -296 440 -270C300 -120 -100 60 -452 90C-470 -60 -462 -180 -440 -270Z" fill="url(#h)" opacity={0.7} /></g>
{[300, 450].map((y, i) => <g key={y} transform={`translate(1355 ${y})`}><circle r={62} fill="#2b1a0e" /><circle r={54} fill="#d9c9a8" /><circle r={38} fill="#8a7350" />{rep(12, (q) => <path key={q} d="M0 -74V-66" transform={`rotate(${q * 30})`} stroke="#e9dcc0" strokeWidth={4} />)}<path d="M-6 -36H6V36H-6Z" fill="#e9dcc0" transform={`rotate(${i ? 40 + 14 * wave(t, 1) : t * 360})`} /></g>)}
{rep(9, (i) => <rect key={i} x={1280} y={560 + i * 26} width={150} height={12} rx={6} fill="#2b1a0e" />)}
<g transform="translate(1720 890)"><path d="M-60 0L-46 -110H46L60 0Z" fill="#d9733f" /><path d="M-50 -80H50M-54 -40H54" stroke="#f4d9ae" strokeWidth={6} />{rep(7, (i) => <path key={i} d="M0 -110C-30 -200 -20 -290 0 -330C20 -290 30 -200 0 -110Z" transform={`rotate(${(i - 3) * 20 + 3 * wave(t, 1, i * 0.13)} 0 -110)`} fill={i % 2 ? '#3f8f5f' : '#57ab74'} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
