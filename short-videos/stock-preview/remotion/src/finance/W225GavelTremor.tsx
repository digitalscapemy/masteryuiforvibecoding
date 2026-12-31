import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Tukul mahkamah menghentam blok; gegaran merebak, debu naik dan bank mini di sebelahnya melompat. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const SP = many(6, 26, (r) => ({a: -Math.PI * r(), v: 90 + r() * 260, s: 4 + r() * 10}));
const GN = many(16, 34, (r) => ({y: 800 + r() * 280, x: r() * W, l: 200 + r() * 700, o: 0.1 + r() * 0.3}));
const HIT = [0.2, 0.36, 0.52];

export const W225GavelTremor: React.FC = () => {
  const t = useT();
  const lift = 1 - HIT.reduce((a, c) => a + Math.exp(-(((t - c) / (t < c ? 0.026 : 0.045)) ** 2)), 0), pre = ss(0.0, 0.1, t) * 1 - ss(0.62, 0.85, t), ang = Math.max(0, lift) * (10 + 26 * pre), sh = HIT.reduce((a, c) => a + (t > c ? Math.exp(-(t - c) / 0.035) : 0), 0);
  const jy = -Math.abs(Math.sin(HIT.reduce((a, c) => a + (t > c ? (t - c) * 90 : 0), 0) * 0.6)) * 34 * Math.min(1, sh), jr = Math.sin(t * 260) * 3.2 * Math.min(1, sh);
  return (
    <AbsoluteFill style={{background: '#1a3a30'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#2f6a56', '#183c32 .55', '#0b1f1a')}{L('tb', 1, '#9a4f2c', '#5a2816 .3', '#2c120a')}{L('hd', 1, '#d07a44', '#8a3f1f .45', '#4a1d0e')}{L('hn', 1, '#c06a3a', '#6a2e17')}{L('gd', 1, '#ffe9a0', '#d19a3a .5', '#7a4f14')}{L('bl', 1, '#b4623a', '#5a2614')}{G('lt', '#ffe9b0 0 .45', '#ffe9b0 1 0')}{G('ds', '#f3d2a8 0 .6', '#f3d2a8 1 0')}{G('sd', '#0a0402 0 .75', '#0a0402 1 0')}{L('mr', 0, '#fff6e6', '#cbb79f')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(7).map((i) => <g key={i}><rect x={60 + i * 270} y={-20} width={230} height={740} rx={6} fill="#0b1f1a" opacity={0.22} /><rect x={84 + i * 270} y={-20} width={182} height={712} rx={4} fill="none" stroke="#5f9a84" strokeWidth={3} opacity={0.25} /></g>)}
        <ellipse cx={820} cy={300} rx={1000} ry={620} fill="url(#lt)" />
        <rect y={770} width={W} height={320} fill="url(#tb)" /><rect y={770} width={W} height={9} fill="#e0986a" opacity={0.7} />{GN.map((g, i) => <path key={i} d={`M${g.x - 200} ${g.y}q${g.l / 2} ${i % 2 ? 10 : -8} ${g.l} 0`} stroke="#22100a" strokeWidth={3} fill="none" opacity={g.o} />)}
        <ellipse cx={1590} cy={884} rx={280} ry={34} fill="url(#sd)" /><ellipse cx={620} cy={880} rx={400} ry={44} fill="url(#sd)" />
        <g transform={`translate(1590 ${876 + jy}) rotate(${jr})`}>
          {[0, 1, 2].map((i) => <rect key={i} x={-200 + i * 14} y={-18 - i * 16} width={400 - i * 28} height={18} fill={i % 2 ? '#d9c6ac' : '#f3e6d0'} />)}<rect x={-150} y={-230} width={300} height={178} fill="#5a4a48" />{[-160, -92, -24, 44, 112].map((x) => <rect key={x} x={x} y={-232} width={46} height={182} rx={5} fill="url(#mr)" />)}<rect x={-184} y={-262} width={368} height={34} fill="#f3e6d0" /><rect x={-184} y={-238} width={368} height={10} fill="#bfa98c" /><path d="M-206 -262L0 -372L206 -262Z" fill="#fff6e6" /><path d="M-140 -274L0 -350L140 -274Z" fill="#cbb79f" /><circle cy={-302} r={18} fill="url(#gd)" />
        </g>
        <g><path d="M270 880V842Q270 826 290 826H820Q840 826 840 842V880Z" fill="url(#bl)" /><path d="M310 826V802Q310 790 326 790H784Q800 790 800 802V826Z" fill="url(#hd)" /><rect x={310} y={806} width={490} height={9} fill="url(#gd)" /><path d="M326 792H784" stroke="#ffd0a0" strokeWidth={4} opacity={0.6} /></g>
        {HIT.map((c, k) => { const u = (t - c) / 0.14; return u > 0 && u < 1 ? <g key={k}>{[0, 1].map((q) => <ellipse key={q} cx={555} cy={800} rx={250 + (u + q * 0.18) * 420} ry={20 + u * 60} fill="none" stroke="#ffe9b0" strokeWidth={9 * (1 - u)} opacity={(1 - u) * 0.7} />)}{[-1, 1].map((s) => <ellipse key={s} cx={555 + s * (250 + u * 170)} cy={800 - u * 50} rx={70 + u * 130} ry={26 + u * 60} fill="url(#ds)" opacity={(1 - u) * 0.8} />)}{SP.map((p, i) => <circle key={i} cx={555 + Math.sign(Math.cos(p.a)) * 190 + Math.cos(p.a) * p.v * u} cy={790 + Math.sin(p.a) * p.v * u + 200 * u * u} r={p.s * (1 - u)} fill="#ffd98a" />)}</g> : null; })}
        <g transform={`rotate(${ang} 1250 760)`}>
          <rect x={650} y={676} width={630} height={40} rx={20} fill="url(#hn)" /><rect x={1180} y={666} width={110} height={60} rx={28} fill="url(#hd)" /><rect x={1150} y={664} width={24} height={64} rx={8} fill="url(#gd)" /><path d="M760 684H1140" stroke="#ffc79a" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          <g transform="translate(555 696)"><rect x={-86} y={-150} width={236} height={244} rx={16} fill="url(#hd)" transform="translate(-32 0)" /><rect x={-140} y={-172} width={280} height={52} rx={20} fill="url(#hn)" /><rect x={-140} y={44} width={280} height={50} rx={20} fill="url(#hn)" /><rect x={-122} y={-112} width={244} height={22} fill="url(#gd)" /><rect x={-122} y={14} width={244} height={22} fill="url(#gd)" /><path d="M-96 -160V84" stroke="#ffd3ae" strokeWidth={13} strokeLinecap="round" opacity={0.4} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
