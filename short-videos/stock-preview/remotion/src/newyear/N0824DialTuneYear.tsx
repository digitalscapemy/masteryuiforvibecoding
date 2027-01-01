import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** jarum radio lama meluncur ke 2028 pada skala: tombol berputar, jarum bergerak. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -38, 42, 74, 15, 2.2);

export const N0824DialTuneYear: React.FC = () => {
  const t = useT();
const k = ss(0.06, 0.4, md(t + 0.5)) * (1 - ss(0.84, 0.99, md(t + 0.5))), jig = k > 0.96 ? 5 * wave(t, 6) * Math.exp(-Math.abs(md(t + 0.5) - 0.42) * 14) : 0, nx = 250 + 1060 * k + jig, on = ss(0.94, 1, k);
  return (
    <AbsoluteFill style={{background: '#2a1810'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#8a4f2a #5b3018:0.5 #3f2010" /><LG id="p" s="#ffe2a0 #f2b04a" /><LG id="k" s="#f6e2b8 #b98a4a:0.5 #6b4420" a={60} /><RG id="g" s="#fff3c8@0.95 #ffcf73@0.4:0.5 #ffcf73@0" /><pattern id="c" width={26} height={26} patternUnits="userSpaceOnUse"><rect width={26} height={26} fill="#c9a26a" /><path d="M0 0H13V13H0ZM13 13H26V26H13Z" fill="#a87f4a" /><path d="M0 6H13M13 19H26" stroke="#8a6434" strokeWidth={3} /></pattern></defs>
<rect {...R(W, H)} fill="#3a2a2f" />{rep(13, (i) => <path key={i} d={`M${i * 160} 0V200`} stroke="#4a363b" strokeWidth={60} />)}
<path d="M60 250A150 150 0 0 1 210 100H1710A150 150 0 0 1 1860 250V1120H60Z" fill="#160c07" opacity={0.6} transform="translate(16 20)" /><path d="M60 250A150 150 0 0 1 210 100H1710A150 150 0 0 1 1860 250V1120H60Z" fill="url(#w)" />{rep(11, (i) => <path key={i} d={`M80 ${190 + i * 86}C600 ${150 + i * 90 + (i % 3) * 22} 1200 ${240 + i * 84 - (i % 4) * 20} 1840 ${190 + i * 86}`} stroke="#2f170b" strokeWidth={i % 2 ? 4 : 8} fill="none" opacity={0.35} />)}<path d="M90 250A120 120 0 0 1 210 130H1710A120 120 0 0 1 1830 250" stroke="#c98a55" strokeWidth={7} fill="none" opacity={0.6} />
<rect x={150} y={200} width={1620} height={360} rx={40} fill="#1b0f08" /><rect x={170} y={220} width={1580} height={320} rx={28} fill="url(#p)" opacity={0.9 + 0.1 * wave(t, 3)} /><ellipse cx={960} cy={380} rx={760} ry={170} fill="url(#g)" opacity={0.65} />
<g stroke="#5b2f12">{rep(61, (i) => <path key={i} d={`M${240 + i * 24} 300V${i % 5 ? 322 : 346}`} strokeWidth={i % 5 ? 3 : 6} />)}<path d="M230 300H1690" strokeWidth={5} /><path d="M230 470H1690" strokeWidth={4} /></g>{rep(41, (i) => <circle key={i} cx={240 + i * 36} cy={488} r={i % 4 ? 4 : 8} fill={i % 4 ? '#5b2f12' : '#b3361e'} />)}{rep(5, (i) => <path key={i} d={`M${300 + i * 200} 400h${[70, 46, 84, 54, 66][i]}M${300 + i * 200} 424h${[44, 64, 40, 70, 38][i]}`} stroke="#5b2f12" strokeWidth={10} strokeLinecap="round" opacity={0.75} />)}
<g transform="translate(1310 400)"><rect x={-142} y={-66} width={284} height={132} rx={20} fill={mix('#f2c26a', '#fff8dc', on)} stroke="#b3361e" strokeWidth={6} /><Gw x={0} y={0} r={260} c="#fff3c0" o={0.75 * on} /><path d={dp(Y.flat())} fill="none" stroke={mix('#7a3f1a', '#c22a12', on)} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /></g>
<g><rect x={nx - 5} y={214} width={10} height={332} fill="#c22a12" /><rect x={nx + 5} y={222} width={9} height={320} fill="#5b2f12" opacity={0.3} /><path d={`M${nx - 17} 214h34l-17 34z`} fill="#c22a12" /><path d={`M${nx - 2} 220V540`} stroke="#ff9a7a" strokeWidth={2.5} /></g><path d="M170 250A28 28 0 0 1 198 220H1722A28 28 0 0 1 1750 250V320C1300 250 620 250 170 320Z" fill="#fff" opacity={0.28} />
<rect x={500} y={620} width={920} height={500} rx={30} fill="#1b0f08" /><rect x={518} y={638} width={884} height={500} rx={20} fill="url(#c)" />{rep(5, (i) => <rect key={i} x={518} y={700 + i * 82} width={884} height={17} fill="url(#k)" />)}
{[[310, 800, 1060 * k * 0.75], [1610, 800, 24 * wave(t, 1)]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={150} fill="#160c07" opacity={0.5} cx={9} cy={14} /><circle r={146} fill="#1b0f08" /><circle r={134} fill="url(#k)" /><g transform={`rotate(${r})`}>{rep(36, (q) => <path key={q} d="M0 -133V-114" transform={`rotate(${q * 10})`} stroke="#5b3a18" strokeWidth={7} />)}<circle r={98} fill="#3f2414" /><circle r={90} fill="url(#k)" /><path d="M0 -84V-40" stroke="#b3361e" strokeWidth={13} strokeLinecap="round" /></g><ellipse cx={-28} cy={-38} rx={34} ry={17} fill="#fff" opacity={0.4} transform="rotate(-36 -28 -38)" /></g>)}{[200, 310, 420].map((x, i) => <rect key={x} x={x - 38} y={1000} width={76} height={60} rx={9} fill={i === 1 ? '#b3361e' : '#f2e2c0'} />)}{[1500, 1610, 1720].map((x) => <rect key={x} x={x - 38} y={1000} width={76} height={60} rx={9} fill="#f2e2c0" />)}
      </svg>
    </AbsoluteFill>
  );
};
