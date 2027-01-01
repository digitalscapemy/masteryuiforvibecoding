import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** bas laluan 2028 tiba di hentian kosong awal pagi: bas masuk, berhenti, berlalu. */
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
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -25, 26, 50, 11, 2);

export const N0843BusStopDawn: React.FC = () => {
  const t = useT();
const k = md(t + 0.5), x = k < 0.4 ? 2300 - 1560 * ss(0, 1, k / 0.4) ** 0.8 : k < 0.62 ? 740 : 740 - 1900 * ss(0.62, 1, k) ** 1.5, mv = k < 0.38 || k > 0.64, bob = mv ? 2.5 * wave(t, 20) : 0, wh = -x * 0.9, door = ss(0.43, 0.48, k) * (1 - ss(0.56, 0.61, k));
  return (
    <AbsoluteFill style={{background: '#d4dfd2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#a9c3b8 #d9e2cf:0.5 #ffdfc4" /><LG id="g" s="#d8f0ee@0.95 #9fc6c4@0.85" a={60} /><LG id="l" s="#fff2b8@0.7 #fff2b8@0" a={180} /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={1380} cy={500} r={120} fill="#fff3dc" opacity={0.85} />
<g fill="#9db8ac">{rep(15, (i) => <rect key={i} x={i * 136 - 30} y={420 + (i * 83) % 170} width={120} height={460} />)}</g><g fill="#ffeccb">{rep(40, (i) => <rect key={i} x={10 + (i * 136) % 2040 + (i % 3) * 28} y={600 + (i * 47) % 130} width={13} height={19} opacity={0.2 + 0.7 * pulse(t, i * 0.137, 0.16)} />)}</g>{[0, 1, 2].map((i) => <path key={i} transform={`translate(${md(i / 3 + t) * 2500 - 300} ${120 + i * 70})`} d="M-130 20H120A20 20 0 0 0 120 -20H60A40 40 0 0 0 -20 -40A34 34 0 0 0 -80 -20H-130A20 20 0 0 0 -130 20Z" fill="#fff" opacity={0.5} />)}
{[200, 560, 1180, 1560, 1850].map((q, i) => <g key={i} transform={`translate(${q} 800)`}><path d="M-9 0V-150H9V0Z" fill="#6b6a58" /><g transform={`rotate(${1.5 * wave(t, 2, i * 0.2)})`}><circle cy={-210} r={86} fill="#7f9f86" /><circle cx={-48} cy={-160} r={56} fill="#729278" /><circle cx={46} cy={-170} r={60} fill="#8dac92" /></g></g>)}
<rect y={790} width={W} height={290} fill="#8f9f97" /><rect y={790} width={W} height={56} fill="#c9d0c2" /><rect y={842} width={W} height={11} fill="#a9b3a6" />{rep(11, (i) => <path key={i} d={`M${i * 190 - 20} 1010h110l-12 15h-110z`} fill="#eef0e4" />)}
<g transform="translate(1420 790)"><path d="M-220 0V-330H-204V0ZM204 0V-330H220V0Z" fill="#4f6b60" /><path d="M-250 -350H260L230 -322H-250Z" fill="#b8402f" /><path d="M-204 -310H204V-40H-204Z" fill="#dff0ea" opacity={0.5} /><path d="M-150 -310L-204 -230V-180L-116 -310Z" fill="#fff" opacity={0.6} /><path d="M-160 -76H120V-58H-160ZM-140 -58V0H-126V-58ZM90 -58V0H104V-58Z" fill="#8a5a3c" /><rect x={-160} y={-130} width={280} height={15} fill="#a86f4a" /></g><g transform="translate(1120 790)"><path d="M-7 0V-330H7V0Z" fill="#4f6b60" /><circle cy={-350} r={44} fill="#b8402f" /><path d="M-23 -366H23V-340H-23ZM-17 -337a6 6 0 1 0 .1 0M17 -337a6 6 0 1 0 .1 0" fill="#fff" /></g>
<g transform={`translate(${x} ${bob})`}><Sh x={0} y={966} rx={480} ry={22} o={0.5} /><path d="M-470 640L-1010 760V960H-470Z" fill="url(#l)" opacity={0.5} /><path d="M-470 520A46 46 0 0 1 -424 474H430A40 40 0 0 1 470 514V920H-470Z" fill="#b8402f" /><path d="M-470 770H470V800H-470Z" fill="#f4ead6" /><path d="M-470 800H470V920H-470Z" fill="#9a3325" /><path d="M-430 474H434V488H-450Z" fill="#d9604c" />
<path d="M-456 600H-366V760H-470V640Z" fill="url(#g)" /><path d="M-440 612L-400 612L-456 720V650Z" fill="#fff" opacity={0.5} /><g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-190 + i * 158} 0)`}><rect x={0} y={600} width={138} height={140} rx={13} fill="url(#g)" /><path d="M20 612H62L24 728H8V650Z" fill="#fff" opacity={0.45} /><path d="M24 740V706A16 16 0 0 1 40 690H64A16 16 0 0 1 80 706V740Z" fill="#4f6b60" /></g>)}</g>
<rect x={-346} y={592} width={130} height={322} rx={9} fill="#5b1f16" /><rect x={-340} y={600} width={118} height={306} fill="#ffe6b0" opacity={door} /><g><rect x={-342 - 50 * door} y={598} width={60} height={312} rx={7} fill="url(#g)" stroke="#7a2a1e" strokeWidth={7} /><rect x={-280 + 50 * door} y={598} width={60} height={312} rx={7} fill="url(#g)" stroke="#7a2a1e" strokeWidth={7} /></g>
<rect x={-200} y={496} width={420} height={88} rx={13} fill="#1f2a26" /><g transform="translate(10 540) scale(1.16)"><path d={dp(Y.flat())} fill="none" stroke="#ffc24a" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g><path d="M-174 540l22 -17v10h26v14h-26v10z" fill="#ffc24a" opacity={0.5 + 0.5 * wave(t, 6)} /><circle cx={-446} cy={846} r={19} fill="#fff2b8" /><rect x={450} y={830} width={20} height={44} rx={6} fill="#ffb09a" />
{[-280, 290].map((w, i) => <g key={i} transform={`translate(${w} 920)`}><path d="M-84 0A84 84 0 0 1 84 0Z" fill="#5b1f16" /><circle r={64} fill="#22302b" /><circle r={33} fill="#c9d0c2" /><g transform={`rotate(${wh})`}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={Math.cos(r * Math.PI / 180) * 19} cy={Math.sin(r * Math.PI / 180) * 19} r={5.5} fill="#4f6b60" />)}</g></g>)}</g>
{mv && rep(5, (i) => { const q = md(t * 8 + i / 5); return <ellipse key={i} cx={x + 480 + q * 170} cy={940 - q * 36} rx={17 + q * 34} ry={13 + q * 20} fill="#fff" opacity={0.3 * (1 - q)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
