import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** arang, kain tartan dan biskut mentega bercop 2028 di ambang: salji jatuh, tanglung berkelip. */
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
const Y = yr(0, -26, 34, 56, 14, 2.3);
const ST = rep(9 * 16, (i) => { const r = Math.floor(i / 16), k = ((i * 7919) % 97) / 97; return {x: (i % 16) * 130 - (r % 2) * 60 - 30, y: r * 92 - 10, w: 118 + k * 10, c: mix('#4f5558', '#747a78', k)}; });

export const N0863FirstFootGifts: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2b2622'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="d" s="#7a1f2a #4a1018" /><RG id="l" s="#ffdf9a@0.75 #ffb347@0.25:0.4 #ffb347@0" /><LG id="s" s="#aeb6b8 #6f7779" /><LG id="k" s="#f2cf8f #c98f45" /><pattern id="p" width={96} height={96} patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect width={96} height={96} fill="#1d5a3c" /><path d="M0 0H36V96H0ZM0 0V36H96V0Z" fill="#14324e" opacity={0.72} /><path d="M62 0H68V96H62ZM0 62H96V68H0Z" fill="#e0b83a" /><path d="M78 0H84V96H78ZM0 78H96V84H0Z" fill="#c8362c" /></pattern></defs>
<rect {...R(W, H)} fill="#343a3c" />{ST.map((s, i) => <g key={i}><rect x={s.x} y={s.y} width={s.w} height={84} rx={12} fill={s.c} /><path d={`M${s.x + 10} ${s.y + 7}h${s.w - 26}`} stroke="#9aa19e" strokeWidth={5} strokeLinecap="round" opacity={0.4} /></g>)}
<path d="M620 870V140A290 130 0 0 1 1180 140V870Z" fill="#8b9391" /><path d="M668 870V160A240 100 0 0 1 1132 160V870Z" fill="url(#d)" />{[760, 850, 940, 1040].map((x) => <path key={x} d={`M${x} 90V870`} stroke="#34090f" strokeWidth={6} />)}<path d="M680 330H900M680 640H900" stroke="#1b1a1c" strokeWidth={17} strokeLinecap="round" /><circle cx={1080} cy={520} r={21} fill="#d9a441" /><g transform={`translate(900 350) rotate(${6 * pulse(t * 2, 0.3, 0.05)})`}><path d="M-28 0a28 34 0 1 0 56 0" stroke="#d9a441" strokeWidth={13} fill="none" /><circle r={17} fill="#d9a441" /></g>
<g transform={`translate(1310 330)`}><path d="M-60 -130H-10V-90" stroke="#1b1a1c" strokeWidth={12} fill="none" /><circle r={330} fill="url(#l)" opacity={0.85 + 0.15 * wave(t, 7) * wave(t, 3)} /><path d="M-44 -70H24L36 50H-56Z" fill="#ffe9ae" stroke="#1b1a1c" strokeWidth={10} /><path d="M-60 -70H40L-10 -112Z" fill="#1b1a1c" /><path d="M-10 -70V50" stroke="#1b1a1c" strokeWidth={6} /><path d="M-10 40C-26 16 -16 2 -10 -24C-4 2 8 16 -10 40Z" fill="#ff9a2f" transform={`translate(${2 * wave(t, 9)} 0)`} /></g>
<path d="M480 860H1320V930H480Z" fill="url(#s)" /><path d="M380 930H1420V1080H380Z" fill="#8b9391" /><path d="M0 980C200 940 320 950 380 960V1080H0ZM1420 960C1560 930 1760 940 1920 970V1080H1420Z" fill="#dfe8ec" /><path d="M380 926q130 -22 260 0t260 -4t260 6t260 -4v20H380Z" fill="#eef4f6" />
<g transform="translate(590 920)"><path d="M-170 30C-190 -40 -120 -90 -20 -84C90 -90 190 -50 180 30C90 54 -90 54 -170 30Z" fill="url(#p)" stroke="#0e2a1c" strokeWidth={5} /><path d="M-150 0C-60 -30 70 -36 170 6" stroke="#0e2a1c" strokeWidth={5} fill="none" opacity={0.6} />{rep(20, (i) => <path key={i} d={`M${-164 + i * 18} ${36 + 6 * Math.sin(i * 0.3)}l${-3 + 3 * wave(t, 2, i * 0.1)} 34`} stroke={['#1d5a3c', '#e0b83a', '#c8362c'][i % 3]} strokeWidth={5} />)}</g>
<g transform="translate(900 850)"><Sh x={0} y={84} rx={210} ry={22} o={0.6} /><ellipse cy={70} rx={196} ry={30} fill="#eef1ee" /><ellipse cy={62} rx={160} ry={20} fill="#cfd8d6" />{[[-94, 20, -8], [94, 20, 8], [0, 26, 0]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-62} y={-34} width={124} height={70} rx={10} fill="url(#k)" />{rep(6, (q) => <circle key={q} cx={-48 + q * 19} cy={18} r={3.6} fill="#a36c2c" />)}</g>)}<g transform="translate(0 -54)"><rect x={-118} y={-58} width={236} height={118} rx={14} fill="url(#k)" stroke="#b67c36" strokeWidth={5} /><path d={dp(Y.flat())} stroke="#8f5a20" strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />{rep(11, (q) => <g key={q}><circle cx={-102 + q * 20.4} cy={-44} r={3.6} fill="#a36c2c" /><circle cx={-102 + q * 20.4} cy={46} r={3.6} fill="#a36c2c" /></g>)}</g></g>
<g transform="translate(1200 900)"><Sh x={0} y={38} rx={150} ry={18} o={0.6} />{[[-64, 6, 60], [44, 8, 66], [-6, -34, 56], [92, 20, 34], [-112, 24, 30]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={`M${-r} ${r * 0.3}L${-r * 0.7} ${-r * 0.6}L${r * 0.1} ${-r * 0.8}L${r * 0.9} ${-r * 0.3}L${r * 0.8} ${r * 0.5}L0 ${r * 0.62}Z`} fill="#1f2126" /><path d={`M${-r * 0.7} ${-r * 0.6}L${r * 0.1} ${-r * 0.8}L${r * 0.2} ${-r * 0.1}L${-r * 0.5} 0Z`} fill="#4b5059" /><path d={`M${r * 0.2} ${-r * 0.1}L${r * 0.9} ${-r * 0.3}L${r * 0.8} ${r * 0.5}Z`} fill="#31353c" /></g>)}</g>
{rnd(8, 110, 4).map((s, i) => { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 34 * wave(t, 1, s[3])} cy={-20 + q * 1120} r={2.5 + s[2] * 6} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
