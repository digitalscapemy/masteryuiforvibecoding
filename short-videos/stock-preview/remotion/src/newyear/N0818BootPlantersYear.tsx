import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** empat but getah bernombor 2-0-2-8 ditanam bunga: tumbuhan menari, lebah singgah. */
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
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = ['2', '0', '2', '8'].map((d) => dp(dig(d, 70, 118, 2.4, 0.46).map((l) => l.map(([x, y]) => [x - 35, y] as Pt))));
const BC = ['#3f9a6a', '#ffc93c', '#f2665a', '#3f8fc4'];

export const N0818BootPlantersYear: React.FC = () => {
  const t = useT();
const sw = (i: number, k = 2) => wave(t, k, i * 0.17);
const pl = [
  <g key="a">{[-3, -2, -1, 0, 1, 2, 3].map((q) => <g key={q} transform={`rotate(${q * 13 + 4 * sw(q + 1)})`}><path d={`M0 0C${q - 6} -100 ${q * 4} -170 0 ${-230 + Math.abs(q) * 24}`} stroke="#4f9a4a" strokeWidth={9} fill="none" /><g transform={`translate(0 ${-236 + Math.abs(q) * 24})`}>{rep(9, (r) => <ellipse key={r} cy={-21} rx={9} ry={20} transform={`rotate(${r * 40})`} fill={q % 2 ? '#fff' : '#ffe9a8'} />)}<circle r={13} fill="#f2a62a" /></g></g>)}</g>,
  <g key="b">{[-2, -1, 0, 1, 2].map((q) => <g key={q} transform={`rotate(${q * 17 + 3 * sw(q + 2)})`}><path d={`M0 0V${-240 + Math.abs(q) * 34}`} stroke="#3f8a4a" strokeWidth={10} /><path d="M-26 -60C-64 -90 -70 -150 -56 -180C-30 -150 -16 -110 -4 -40" fill="#5fae5a" /><g transform={`translate(0 ${-244 + Math.abs(q) * 34})`}><path d="M-38 10C-46 -40 -30 -66 -22 -72L0 -44L22 -72C30 -66 46 -40 38 10C20 34 -20 34 -38 10Z" fill={q % 2 ? '#f2665a' : '#ff8fa6'} /><path d="M-16 20C-24 -20 -10 -50 0 -60C10 -50 24 -20 16 20Z" fill={q % 2 ? '#ff8a7a' : '#ffb3c2'} /></g></g>)}</g>,
  <g key="c">{rep(11, (q) => <g key={q} transform={`rotate(${(q - 5) * 11 + 4 * sw(q)})`}><path d={`M0 0V${-170 - (q % 3) * 40}`} stroke="#5f8a4a" strokeWidth={7} />{rep(8, (r) => <ellipse key={r} cx={r % 2 ? 9 : -9} cy={-130 - (q % 3) * 40 - r * 13} rx={10} ry={8} fill={r % 3 ? '#8a68c8' : '#b39ae6'} />)}</g>)}</g>,
  <g key="d" transform={`rotate(${3 * sw(0)})`}><path d="M-6 0C-14 -120 10 -200 0 -300" stroke="#4f8a3c" strokeWidth={17} fill="none" />{[-60, -110, -160, -205].map((y, q) => <path key={q} d="M0 0C40 -50 110 -50 140 -14C100 30 40 30 0 0Z" transform={`translate(-2 ${y}) rotate(${(q % 2 ? 200 : -20) + 4 * sw(q)})`} fill={q % 2 ? '#5fae4a' : '#4f9a42'} />)}<g transform={`translate(0 -330) rotate(${6 * sw(1, 1)})`}>{rep(18, (r) => <path key={r} d="M0 -46C-17 -66 -13 -104 0 -118C13 -104 17 -66 0 -46Z" transform={`rotate(${r * 20})`} fill={r % 2 ? '#ffc93c' : '#f2a62a'} />)}<circle r={54} fill="#6b3f22" />{rep(30, (r) => <circle key={r} cx={Math.cos(r * 2.4) * 8.6 * Math.sqrt(r)} cy={Math.sin(r * 2.4) * 8.6 * Math.sqrt(r)} r={4.4} fill="#a8703a" />)}</g></g>];
  return (
    <AbsoluteFill style={{background: '#ffd6bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#ffdcc6 #ffc9ab" /></defs><rect {...R(W, H)} fill="url(#w)" />{rep(14, (i) => <circle key={i} cx={(i * 367) % 1900} cy={60 + (i * 131) % 520} r={34 + (i % 3) * 20} fill="#fff" opacity={0.18} />)}
<path d="M0 800H1920V880H0Z" fill="#d98f62" /><path d="M0 880H1920V960H0Z" fill="#b86f46" /><path d="M0 960H1920V1080H0Z" fill="#e6a478" /><path d="M0 800H1920V816H0Z" fill="#f4bd94" /><path d="M0 960H1920V976H0Z" fill="#f4bd94" />
{[330, 750, 1170, 1590].map((x, i) => { const c = BC[i], hop = Math.max(0, wave(t, 2, -i * 0.13)) ** 3 * 17; return <g key={i}><Sh x={x + 20} y={840} rx={190} ry={22} o={0.35} c="#5b2a14" /><g transform={`translate(${x} ${836 - hop})`}><g transform="translate(0 -268)">{pl[i]}</g>
<path d="M-84 -280H84L88 -90C100 -76 170 -74 184 -40C192 -18 190 0 186 0H-88C-96 -60 -92 -200 -84 -280Z" fill={c} /><path d="M40 -280H84L88 -90C100 -76 170 -74 184 -40L186 -16H60C50 -100 44 -200 40 -280Z" fill={lit(c, -0.14)} /><ellipse cy={-280} rx={88} ry={22} fill={lit(c, 0.25)} /><ellipse cy={-280} rx={72} ry={15} fill="#5b3a24" /><path d="M-90 -16H190V6A10 10 0 0 1 180 16H-82A10 10 0 0 1 -92 6Z" fill={lit(c, -0.35)} />{rep(8, (q) => <path key={q} d={`M${-76 + q * 33} 2v14`} stroke={lit(c, -0.55)} strokeWidth={7} />)}<path d="M-72 -240C-80 -170 -80 -110 -76 -50" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} /><path d={Y[i]} transform="translate(-4 -214)" fill="none" stroke="#fff" strokeWidth={25} strokeLinejoin="round" strokeLinecap="round" /></g></g>; })}
{[0, 1].map((i) => { const a = TAU * (t * (i ? -1 : 1) + i * 0.4), x = 960 + Math.cos(a) * 720, y = 250 + Math.sin(a * 2) * 90 + i * 90, d = -Math.sin(a) * (i ? -1 : 1) > 0 ? 1 : -1; return <g key={i} transform={`translate(${x} ${y}) scale(${d} 1)`}>{[-24, 8].map((r) => <ellipse key={r} cx={-4} cy={-30} rx={15} ry={28} transform={`rotate(${r + 15 * Math.sin(TAU * t * 60)})`} fill="#fff" opacity={0.75} />)}<ellipse rx={32} ry={21} fill="#ffc93c" /><path d="M-12 -19V19M6 -20V20" stroke="#3a2418" strokeWidth={9} /><circle cx={28} cy={-4} r={14} fill="#3a2418" /><circle cx={33} cy={-8} r={4} fill="#fff" /><path d="M-32 0l-11 -3l0 8z" fill="#3a2418" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
