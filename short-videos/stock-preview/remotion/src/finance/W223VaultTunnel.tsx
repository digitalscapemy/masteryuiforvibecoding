import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Terowong pintu kebal: kamera meluncur melalui pintu bulat bergigi satu demi satu ke dalam bumi. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const N = 9, F = 620;
const PAL = [['#1f7f86', '#0e4a55'], ['#d9824a', '#8a4522'], ['#2f9ca0', '#125a64'], ['#e8a56a', '#9c5530']];
const ring = (R: number, r: number) => `M${R} 0A${R} ${R} 0 1 0 ${-R} 0A${R} ${R} 0 1 0 ${R} 0ZM${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`;

export const W223VaultTunnel: React.FC = () => {
  const t = useT();
  const mv = fr(t * 4);
  return (
    <AbsoluteFill style={{background: '#041a20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('gl', '#ffe9b8', '#ffb35a .25 .85', '#e8743a .6 .3', '#e8743a 1 0')}{G('vg', '#021014 .55 0', '#021014 1 .85')}
        </defs>
        <rect width={W} height={H} fill="#062730" />
        {seq(N).map((k) => N - 1 - k).map((i) => {
          const step = Math.floor(t * 4), z = 1 - mv + i, id = (i + step) % 4, s = F / (z * 360 + 60), f = Math.min(1, Math.exp(-(z - 0.6) * 0.3)), [a, b] = PAL[id], sp = (id % 2 ? 1 : -1) * (t * 90) + id * 20, fo = '#e8874a', o = ss(N, N - 1.4, z);
          return <g key={(i + step)} transform={`translate(${960 + wave(t, 1, 0.1) * 26 * (1 - f)} ${540 + wave(t, 1, 0.35) * 18 * (1 - f)}) scale(${s})`} opacity={o}>
            <path d={ring(2600, 470)} fill={mix(fo, '#07323c', f)} fillRule="evenodd" />
            {seq(12).map((q) => <path key={q} transform={`rotate(${q * 30 + id * 15})`} d="M560 -8H1500V8H560Z" fill={mix(fo, '#0c4652', f)} />)}
            <path d={ring(500, 392)} fill={mix(fo, b, f)} fillRule="evenodd" /><path d={ring(480, 404)} fill={mix(fo, a, f)} fillRule="evenodd" /><path d="M-404 -260A480 480 0 0 1 260 -404" fill="none" stroke="#fff" strokeWidth={10} opacity={0.35 * f} />
            {seq(16).map((q) => <circle key={q} cx={Math.cos(q * TAU / 16) * 442} cy={Math.sin(q * TAU / 16) * 442} r={15} fill={mix(fo, '#f7dcae', f)} />)}
            <g transform={`rotate(${sp})`}><path d={ring(398, 350)} fill={mix(fo, '#0b3640', f)} fillRule="evenodd" />{seq(12).map((q) => <path key={q} transform={`rotate(${q * 30})`} d="M362 -34L300 -24V24L362 34Z" fill={mix(fo, a, f)} />)}{seq(12).map((q) => <path key={q} transform={`rotate(${q * 30})`} d="M362 -34L300 -24V-14L362 -20Z" fill="#fff" opacity={0.3 * f} />)}</g>
            <path d={ring(352, 336)} fill={mix(fo, '#f0b878', f)} fillRule="evenodd" />
          </g>;
        })}
        <circle cx={960} cy={540} r={250 + wave(t, 4) * 10} fill="url(#gl)" opacity={0.95} />
        {seq(40).map((i) => { const u = fr(i * 0.618 + t * 4), a = i * 2.4, r = 40 + u * u * 1150; return <path key={i} d={`M${960 + Math.cos(a) * r} ${540 + Math.sin(a) * r}L${960 + Math.cos(a) * (r + u * 90)} ${540 + Math.sin(a) * (r + u * 90)}`} stroke="#ffe3b0" strokeWidth={1 + u * 5} opacity={u * (1 - u) * 1.8} strokeLinecap="round" />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
