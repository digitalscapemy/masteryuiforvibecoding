import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** buah bulat Filipina disusun piramid: buah bergolek mengambil tempat. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const FR: [number, number, number][] = [[-195, 0, 0], [-65, 0, 1], [65, 0, 2], [195, 0, 3], [-130, -112, 4], [0, -112, 5], [130, -112, 0], [-65, -224, 2], [65, -224, 1], [0, -336, 3], [-330, 0, 5], [330, 0, 4]];
const fruit = (k: number) => [
  <><circle r={66} fill="url(#o)" />{rep(16, (i) => <circle key={i} cx={Math.cos(i * 2.4) * 15 * Math.sqrt(i)} cy={Math.sin(i * 2.4) * 15 * Math.sqrt(i)} r={2.4} fill="#c65a0d" opacity={0.5} />)}<path d="M0 -60C20 -96 60 -92 70 -76C50 -60 20 -56 0 -60Z" fill="#3f8a3f" /></>,
  <><circle r={66} fill="url(#p)" /><path d="M0 -62C-8 -78 0 -88 8 -94" stroke="#5b3a22" strokeWidth={7} fill="none" /><circle cy={58} r={7} fill="#5b2a3a" opacity={0.6} /></>,
  <><circle r={66} fill="url(#m)" />{[-44, -24, 0, 24, 44].map((x) => <path key={x} d={`M${x * 0.3} -64Q${x * 1.9} 0 ${x * 0.3} 64`} stroke="#4f8f2f" strokeWidth={6} fill="none" opacity={0.7} />)}<path d="M0 -64V-82H16" stroke="#6b7a3a" strokeWidth={9} fill="none" /></>,
  <><circle r={66} fill="url(#a)" /><path d="M-22 -54Q0 -38 22 -54" stroke="#7a1218" strokeWidth={6} fill="none" /><path d="M0 -50C-2 -72 6 -84 14 -92" stroke="#5b3a22" strokeWidth={8} fill="none" /><path d="M8 -74C30 -98 60 -92 66 -80C48 -66 26 -64 8 -74Z" fill="#5aa044" /></>,
  <><circle r={66} fill="url(#l)" />{rep(30, (i) => <circle key={i} cx={Math.cos(i * 2.4) * 11.4 * Math.sqrt(i)} cy={Math.sin(i * 2.4) * 11.4 * Math.sqrt(i)} r={4.5} fill="none" stroke="#9c3040" strokeWidth={2.4} opacity={0.6} />)}<path d="M0 -62V-84" stroke="#5b3a22" strokeWidth={8} /></>,
  <><circle r={66} fill="url(#g)" /><path d="M-30 -52C-50 -78 -20 -88 0 -62C20 -88 50 -78 30 -52C14 -44 -14 -44 -30 -52Z" fill="#6f9a3f" stroke="#4b7028" strokeWidth={4} /></>][k];

export const N0872RoundFruitTower: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f6f0ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="o" s="#ffd27a #ff9a2a:0.45 #dd680f" cx={0.36} cy={0.3} r={0.8} /><RG id="p" s="#ffe0a8 #f7a05a:0.4 #d1566a" cx={0.36} cy={0.3} r={0.8} /><RG id="m" s="#e6f5b0 #a9d468:0.5 #6fa53a" cx={0.36} cy={0.3} r={0.8} /><RG id="a" s="#ff9a8a #e2333a:0.45 #8f1420" cx={0.36} cy={0.3} r={0.8} /><RG id="l" s="#ffb0b4 #d9566a:0.5 #8f2a3c" cx={0.36} cy={0.3} r={0.8} /><RG id="g" s="#b58ad0 #6b3a8f:0.5 #371650" cx={0.36} cy={0.3} r={0.8} /></defs>
<rect {...R(W, H)} fill="#ff5f8f" />{rep(17 * 8, (i) => { const x = (i % 17) * 124 + (Math.floor(i / 17) % 2) * 62, y = Math.floor(i / 17) * 108 + 24; return y < 780 && <circle key={i} cx={x} cy={y} r={30 + 5 * wave(t, 2, x / 1900 + y / 1400)} fill={['#ffd23f', '#ffffff', '#ff86ab'][(i + Math.floor(i / 17)) % 3]} opacity={0.85} />; })}
<path d="M0 800H1920V1080H0Z" fill="#3b2a8f" />{rep(16 * 3, (i) => <circle key={i} cx={(i % 16) * 130 + (Math.floor(i / 16) % 2) * 65} cy={850 + Math.floor(i / 16) * 88} r={26} fill={i % 2 ? '#ffd23f' : '#2fc9c4'} opacity={0.9} />)}<path d="M0 794H1920V808H0Z" fill="#ffffff" />
<Sh x={790} y={902} rx={520} ry={40} o={0.55} c="#140a40" /><ellipse cx={780} cy={880} rx={500} ry={52} fill="#e9f0f4" /><ellipse cx={780} cy={868} rx={500} ry={50} fill="#ffffff" /><ellipse cx={780} cy={866} rx={440} ry={36} fill="#d9e6ee" />
{FR.map(([x, y, k], i) => { const a = env(t + 0.5, 0.02 + i * 0.032, 0.09, 0.8 + (11 - i) * 0.01, 0.06), d = x < 0 || i % 2 ? -1 : 1, far = 1 - a, X = 780 + x + d * far * (y === 0 ? 1100 : 260), Y = 800 + y - (y === 0 ? 0 : far * far * 900) - 26 * Math.abs(Math.sin(a * 6.3)) * far, r = (d * -far * (y === 0 ? 1000 : 300)); return <g key={i} transform={`translate(${X} ${Y}) rotate(${r})`}>{fruit(k)}<ellipse cx={-22} cy={-28} rx={15} ry={9} fill="#fff" opacity={0.6} transform={`rotate(${-r - 36} -22 -28)`} /></g>; })}
{[[1540, 300, 120, '#ffd23f'], [1700, 520, 76, '#2fc9c4'], [1420, 560, 54, '#ffffff']].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={(y as number) + 26 * wave(t, 1, i * 0.3)} r={r as number} fill={c as string} />)}
      </svg>
    </AbsoluteFill>
  );
};
