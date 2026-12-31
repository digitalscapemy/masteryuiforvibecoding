import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Trem lama di jalan bukit, low-poly, perspektif satu titik; rumah dan tiang lampu lalu di kiri kanan. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const VX = 960, VY = 430, F = 900;
const pr = (x: number, y: number, z: number): [number, number] => [VX + (x * F) / z, VY + (y * F) / z];
const poly = (p: number[][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`; };
const FOG = '#e7a48a';
const r = mulberry32(354);
const UNIT = 340, CNT = 9;
const HOUSE = N(6, () => ({h: 420 + r() * 330, c: ['#e8b06a', '#c96a5a', '#8fa7b8', '#e4d2ae', '#a7788f', '#d98b5c'][Math.floor(r() * 6)], tr: r()}));
const COL = ['#e8b06a', '#c96a5a', '#7f9fb4', '#e4d2ae', '#a7788f', '#d98b5c'];

const Side: React.FC<{k: number; z: number; s: number; t: number}> = ({k, z, s, t}) => {
  const h = HOUSE[k], z0 = Math.max(120, z), z1 = z + UNIT - 26, X = 560 * s, XI = 1000 * s, G = 330, f = (z - 300) / 2700;
  if (z1 < 140) return null;
  const c = COL[(k + (s > 0 ? 3 : 0)) % 6], wall = mix(s > 0 ? c : mixHex(c, '#3a2a55', 0.38), FOG, f), top = G - h.h;
  const mid = (a: number, y: number) => pr(X, y, z0 + (z1 - z0) * a);
  return (
    <g>
      <polygon points={poly([pr(X, G, z0), pr(X, top, z0), pr(X, top, z1), pr(X, G, z1)])} fill={wall} />
      <polygon points={poly([pr(X, G, z0), pr(X, top, z0), pr(X, top, z1)])} fill="#ffffff" opacity={0.08} />
      <polygon points={poly([pr(X, top, z0), pr(XI, top, z0), pr(XI, G, z0), pr(X, G, z0)])} fill={mix(mixHex(c, '#2a2148', 0.45), FOG, f)} />
      <polygon points={poly([pr(X - 26 * s, top, z0), pr(X + 60 * s, top - 90, (z0 + z1) / 2), pr(X - 26 * s, top, z1)])} fill={mix('#8d3f3e', FOG, f)} /><polygon points={poly([pr(X - 26 * s, top, z0), pr(X + 60 * s, top - 90, (z0 + z1) / 2), pr(XI, top, z0)])} fill={mix('#6d2f3a', FOG, f)} />
      {[0, 1, 2].map((row) => [0.14, 0.44, 0.74].map((a, i) => {
        const y = top + 60 + row * 150; if (y > G - 130) return null;
        const o = 0.7 + 0.3 * wave(t, 1 + ((i + row) % 2), h.tr + i * 0.3);
        return <g key={row + '-' + i}><polygon points={poly([mid(a, y), mid(a + 0.09, y - 26), mid(a + 0.18, y), mid(a + 0.18, y + 78), mid(a, y + 78)])} fill={mix('#ffc766', FOG, f * 0.7)} opacity={o} /><polygon points={poly([mid(a + 0.09, y - 26), mid(a + 0.18, y), mid(a + 0.18, y + 78), mid(a + 0.09, y + 78)])} fill="#fff0b8" opacity={0.45 * o} /></g>;
      }))}
      <polygon points={poly([mid(0.1, G - 110), pr(X - 80 * s, G - 84, z0 + (z1 - z0) * 0.1), pr(X - 80 * s, G - 84, z0 + (z1 - z0) * 0.9), mid(0.9, G - 110)])} fill={mix(k % 2 ? '#d9534a' : '#2f7f83', FOG, f)} />
      <polygon points={poly([mid(0.3, G), mid(0.3, G - 80), mid(0.7, G - 80), mid(0.7, G)])} fill={mix('#ffb052', FOG, f)} opacity={0.85} />
    </g>
  );
};
function mixHex(a: string, b: string, k: number) { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }

export const M354HillTram: React.FC = () => {
  const t = useT();
  const travel = t * UNIT * 6; // 6 unit = satu ulangan rumah
  const segs = N(CNT + 1, (j) => { const z = j * UNIT - (travel % UNIT) + 60; const k = ((j + Math.floor(travel / UNIT)) % 6 + 6) % 6; return {z, k}; }).reverse();
  const jig = wave(t, 10) * 1.6, sw = wave(t, 3) * 1.0;
  const Q = (p: number[][], f: string, o = 1) => <polygon points={poly(p)} fill={f} opacity={o} />;
  return (
    <AbsoluteFill style={{background: '#e7a48a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f3d78" /><stop offset="0.55" stopColor="#b56a8a" /><stop offset="1" stopColor="#ffc48c" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#fff2bf" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd58a" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={480} fill="url(#s)" />
        {N(22, (i) => { const x = i * 92 - 30, y = 40 + (i % 5) * 60; return Q([[x, y], [x + 150, y + 30 + (i % 3) * 20], [x + 40, y + 120]], i % 2 ? '#ffffff' : '#2c2a66', 0.05); })}
        <path transform="translate(1010 150) rotate(-24) scale(0.55)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5L46 78L-30 46L-45 0L-30 -46L46 -78Z" fill="#fff1c9" />
        {/* masjid di hujung jalan */}
        <g transform="translate(960 432)">{Q([[-60, 10], [-60, -34], [60, -34], [60, 10]], '#c07a84')}{Q([[-48, -34], [-36, -66], [0, -92], [0, -34]], '#a9657c')}{Q([[48, -34], [36, -66], [0, -92], [0, -34]], '#d68e86')}{[-78, 78].map((x) => <g key={x}>{Q([[x - 7, 10], [x - 7, -104], [x + 7, -104], [x + 7, 10]], '#b06d80')}{Q([[x - 9, -104], [x, -140], [x + 9, -104]], '#8d4f70')}</g>)}</g>
        {Q([pr(-560, 330, 120), pr(-560, 330, 3200), pr(560, 330, 3200), pr(560, 330, 120)], '#6d5a72')}
        {N(18, (j) => { const z = j * 170 - (travel % 170) + 100, z2 = z + 85; if (z < 110) return null; return <g key={j}>{Q([pr(-560, 330, z), pr(-560, 330, z2), pr(560, 330, z2), pr(560, 330, z)], j % 2 === Math.floor(travel / 170) % 2 ? '#7d6880' : '#77617a', 0.55 * Math.min(1, 1.2 - z / 3000))}</g>; })}
        {[-560, 380].map((x) => <g key={x}>{Q([pr(x, 330, 110), pr(x, 312, 3200), pr(x + 180, 312, 3200), pr(x + 180, 330, 110)], '#b58f8c')}</g>)}
        {[-118, 118].map((x) => Q([pr(x - 7, 330, 110), pr(x - 7, 330, 3000), pr(x + 7, 330, 3000), pr(x + 7, 330, 110)], '#ffe0b4', 0.9)).map((e, i) => <g key={i}>{e}</g>)}
        {segs.map((s, i) => <g key={i}><Side k={s.k} z={s.z} s={-1} t={t} /><Side k={s.k} z={s.z} s={1} t={t} />
          {s.z > 170 && [-1, 1].map((q) => { const [x, y] = pr(410 * q, 318, s.z), [x2, y2] = pr(410 * q, -20, s.z), [x3, y3] = pr(340 * q, -20, s.z), w = 3600 / s.z; return <g key={q}><path d={`M${x} ${y}L${x2} ${y2}L${x3} ${y3}`} stroke={mix('#2a2148', FOG, s.z / 3400)} strokeWidth={w} fill="none" /><circle cx={x3} cy={y3 + w * 3} r={w * 14} fill="url(#g)" opacity={0.7} />{Q([[x3 - w * 2.4, y3], [x3 + w * 2.4, y3], [x3 + w * 1.6, y3 + w * 6], [x3 - w * 1.6, y3 + w * 6]], '#fff3c0')}</g>; })}
        </g>)}
        {/* kabel dan untaian lampu */}
        {[-70, 70].map((x) => <path key={x} d={`M${pr(x, -330, 3000).join(' ')}L${pr(x, -330, 180).join(' ')}`} stroke="#2a2148" strokeWidth={3} />)}
        {N(9, (j) => { const z = j * UNIT - (travel % UNIT) + 200; if (z < 150) return null; const a = pr(-560, -120, z), b = pr(560, -120, z); return <g key={j}>{N(13, (i) => { const u = i / 12, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (Math.sin(u * Math.PI) * 60 * F) / z; return i % 12 ? <circle key={i} cx={x} cy={y} r={2600 / z} fill={i % 2 ? '#fff0b8' : '#ff9a6a'} opacity={Math.min(1, z / 420 - 0.4)} /> : null; })}</g>; })}
        {/* trem */}
        <g transform={`translate(${960 + jig} ${985 + Math.abs(jig) * 0.6}) rotate(${sw * 0.6})`}>
          {Q([[-330, 20], [330, 20], [250, -20], [-250, -20]], '#241a3a', 0.7)}
          {Q([[-196, -470], [-236, -80], [-236, -40], [0, -28], [0, -470]], '#b8322f')}{Q([[196, -470], [236, -80], [236, -40], [0, -28], [0, -470]], '#d9453a')}
          {Q([[-236, -210], [0, -220], [0, -96], [-240, -90]], '#e8cfa0')}{Q([[236, -210], [0, -220], [0, -96], [240, -90]], '#fbe8c0')}
          {Q([[-214, -470], [-150, -520], [0, -536], [0, -470]], '#7d2430')}{Q([[214, -470], [150, -520], [0, -536], [0, -470]], '#a8322f')}{Q([[-90, -524], [-70, -556], [70, -556], [90, -524], [0, -536]], '#5c1c2c')}
          {Q([[-184, -440], [-206, -244], [-86, -250], [-84, -444]], '#ffd27a')}{Q([[-66, -446], [-68, -252], [68, -252], [66, -446]], '#ffe39c')}{Q([[184, -440], [206, -244], [86, -250], [84, -444]], '#ffc862')}
          {Q([[-184, -440], [-120, -442], [-190, -246], [-206, -244]], '#ffffff', 0.35)}{Q([[-40, -446], [30, -446], [-20, -252], [-68, -252]], '#ffffff', 0.3)}{Q([[120, -442], [150, -441], [120, -248], [86, -250]], '#ffffff', 0.35)}
          {Q([[-70, -506], [70, -506], [64, -474], [-64, -474]], '#fff3cf')}<path transform="translate(-4 -490) scale(0.12) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#2f7f83" />
          <circle cy={-158} r={150} fill="url(#g)" opacity={0.75 + 0.12 * wave(t, 5)} />{Q(N(8, (i) => [Math.cos((i + 0.5) * Math.PI / 4) * 44, -158 + Math.sin((i + 0.5) * Math.PI / 4) * 44]), '#6d2430')}{Q(N(8, (i) => [Math.cos((i + 0.5) * Math.PI / 4) * 32, -158 + Math.sin((i + 0.5) * Math.PI / 4) * 32]), '#fffbe0')}
          {[-160, 160].map((x) => Q([[x - 16, -152], [x, -170], [x + 16, -152], [x, -134]], '#ff8a4a')).map((e, i) => <g key={i}>{e}</g>)}
          {Q([[-250, -56], [250, -56], [226, -6], [-226, -6]], '#2c2142')}{Q([[-160, -40], [160, -40], [120, 14], [-120, 14]], '#4a3a5c')}{[-118, 118].map((x) => <g key={x}>{Q([[x - 26, -10], [x + 26, -10], [x + 20, 24], [x - 20, 24]], '#171028')}</g>)}
          <path d={`M0 -556L${-24 + jig * 2} -640L${24 + jig * 2} -640Z`} fill="none" stroke="#2a2148" strokeWidth={6} /><path d={`M-76 ${-641}H76`} stroke="#2a2148" strokeWidth={7} />
          {N(15, (i) => { const u = i / 14, x = -200 + u * 400, y = -462 + Math.sin(u * Math.PI * 3) ** 2 * 18; return <circle key={i} cx={x} cy={y} r={6} fill={['#fff4c8', '#7ee0d0', '#ff9a6a'][i % 3]} opacity={0.55 + 0.45 * wave(t, 4, -i / 5)} />; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
