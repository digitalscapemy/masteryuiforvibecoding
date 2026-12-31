import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kolam renang villa kering dilihat dari atas: retak, daun berpusar di dasar, bayang palma bergerak dan air tinggal lopak. */
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const TL = 46, CK = (seed: number, x: number, y: number, a: number, n: number) => { const r = mulberry32(seed), p = [[x, y]]; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 62; y += Math.sin(a) * 62; p.push([x, y]); } return pth(p, false); };
const CKS = [CK(3, 1010, 420, 0.4, 9), CK(5, 1240, 560, 1.7, 5), CK(8, 1240, 540, -1.1, 5), CK(12, 1500, 640, 0.9, 4), CK(17, 1060, 700, 2.6, 4)];
const LV = many(6, 46, (r) => ({a: r() * TAU, r: 40 + r() * 250, s: 0.6 + r() * 0.8, c: ['#c9853a', '#a9602a', '#e0ae52', '#8a7a3a'][Math.floor(r() * 4)], k: r() > 0.4 ? 1 : 2, q: r() * 360}));
const GL = many(9, 70, (r) => ({x: r() * W, y: r() * H, a: r() * 360, s: 0.5 + r() * 0.7, c: ['#c9853a', '#a9602a', '#8a7a3a'][Math.floor(r() * 3)]}));
const PV = many(4, 15 * 9, (r) => r()), GRS = many(14, 40, (r) => ({x: r() * W, y: r() * H, a: r() * 360}));
const LF = 'M-24 0Q0 -17 24 0Q0 17 -24 0ZM-34 0H24';

export const W293DrainedPool: React.FC = () => {
  const t = useT();
  const PO = 'M760 210Q760 160 810 160H1700Q1760 160 1760 220V860Q1760 920 1700 920H1180Q1120 920 1120 860V790Q1120 740 1070 740H810Q760 740 760 690Z', pu = 1 + 0.05 * wave(t, 1);
  const Palm = ({x, y, s, p}: {x: number; y: number; s: number; p: number}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{seq(9).map((i) => { const a = i * 40 + wave(t, 1, p + i * 0.07) * 5; return <g key={i} transform={`rotate(${a})`}><path d="M0 -7Q190 -46 370 10Q190 12 0 7Z" fill="#14343a" />{seq(13).map((q) => <path key={q} d={`M${40 + q * 25} ${-14 + q * 1.4}l${44 - q} ${-52 + q * 2.4}M${40 + q * 25} ${-8 + q * 1.4}l${44 - q} ${50 - q * 2.2}`} stroke="#14343a" strokeWidth={12 - q * 0.4} strokeLinecap="round" />)}</g>; })}</g>;
  return (
    <AbsoluteFill style={{background: '#d9c6a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('fl', 2, '#a9d3cc', '#86b8b6 .5', '#6a9da0')}{L('dp', 2, '#7fb0b0 0 0', '#3f7078 1 .75')}{G('pd', '#5fc0c4', '#4aa9b0 .7 .9', '#4aa9b0 1 .4')}<clipPath id="pc"><path d={PO} /></clipPath>{G('vg', '#3a2a14 .6 0', '#3a2a14 1 .45')}
        </defs>
        <rect width={W} height={H} fill="#cdb78c" />{seq(9).map((j) => seq(15).map((i) => <rect key={`${i}-${j}`} x={i * 130 + 3 - (j % 2) * 65} y={j * 122 + 3} width={124} height={116} rx={3} fill={mix('#d9c6a0', '#f0e2c4', PV[(i + j * 15) % 135])} />))}{GRS.map((g, i) => <path key={i} transform={`translate(${Math.round(g.x / 130) * 130} ${g.y}) rotate(${g.a * 0.1 - 18})`} d="M0 0q-4 -14 -12 -20M0 0q0 -16 2 -26M0 0q5 -12 13 -18" stroke="#7a8a44" strokeWidth={4} fill="none" strokeLinecap="round" />)}
        <path d={PO} fill="none" stroke="#3a2a14" strokeWidth={76} opacity={0.18} transform="translate(8 12)" /><path d={PO} fill="none" stroke="#efe6d2" strokeWidth={66} strokeLinejoin="round" /><path d={PO} fill="none" stroke="#bfae8c" strokeWidth={66} strokeDasharray="3 64" />
        <path d={PO} fill="url(#fl)" />
        <g clipPath="url(#pc)"><path d={seq(24).map((i) => `M${740 + i * TL} 140V940`).join('') + seq(18).map((i) => `M740 ${150 + i * TL}H1780`).join('')} stroke="#d9f0ea" strokeWidth={2.6} opacity={0.4} />{seq(60).map((i) => <rect key={i} x={740 + ((i * 7) % 23) * TL + 2} y={150 + ((i * 11) % 17) * TL + 2} width={TL - 4} height={TL - 4} fill={i % 3 ? '#4f868c' : '#c4e6de'} opacity={0.22} />)}
          <path d="M740 140H1780V940H740Z" fill="url(#dp)" /><path d="M1260 140V940" stroke="#3f7078" strokeWidth={7} opacity={0.5} /><path d={PO} fill="none" stroke="#2a5058" strokeWidth={52} opacity={0.42} transform="translate(20 24)" /><path d="M760 210Q760 160 810 160H1700Q1760 160 1760 220" fill="none" stroke="#2a5058" strokeWidth={62} opacity={0.35} />
          {[0, 1].map((i) => <path key={i} d={`M${1360 + i * 170} 180V900`} stroke="#2f6470" strokeWidth={22} opacity={0.6} />)}
          <g transform={`translate(1500 742) scale(${pu} ${2 - pu})`}><path d="M-190 10Q-210 -70 -90 -78Q0 -110 90 -66Q210 -50 180 30Q150 100 20 92Q-160 100 -190 10Z" fill="url(#pd)" /><path d="M-130 -20q50 -20 110 -4M-40 40q60 14 130 -6" stroke="#dff8f6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />{seq(3).map((i) => { const u = fr(t * 2 + i / 3); return <ellipse key={i} cx={20} cy={-6} rx={u * 130} ry={u * 58} fill="none" stroke="#dff8f6" strokeWidth={4} opacity={(1 - u) * 0.6} />; })}</g>
          {CKS.map((d, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke="#dff0ea" strokeWidth={12 - i} opacity={0.5} transform="translate(-3 -4)" /><path d={d} stroke="#1c383e" strokeWidth={10 - i} /></g>)}<circle cx={1290} cy={500} r={30} fill="#2a5058" /><circle cx={1290} cy={500} r={24} fill="#1c383e" />{seq(6).map((i) => <path key={i} d="M1290 482V518" stroke="#86b8b6" strokeWidth={4} transform={`rotate(${i * 30} 1290 500)`} />)}
          {LV.map((l, i) => { const a = l.a + t * TAU * l.k, R = l.r * (1 + 0.12 * wave(t, 2, l.q / 360)); return <g key={i} transform={`translate(${1290 + Math.cos(a) * R * 1.25} ${500 + Math.sin(a) * R}) rotate(${l.q + t * 720}) scale(${l.s})`}><path d={LF} fill="#1c383e" opacity={0.35} transform="translate(6 9)" /><path d={LF} fill={l.c} stroke="#6b3a18" strokeWidth={2.4} /></g>; })}</g>
        <g transform="translate(930 128)">{[0, 70].map((x) => <g key={x}><path d={`M${x + 6} 10v110`} stroke="#3a2a14" strokeWidth={13} opacity={0.3} strokeLinecap="round" /><path d={`M${x} 0v106`} stroke="#e3e8ea" strokeWidth={13} strokeLinecap="round" /><path d={`M${x - 3} 4v98`} stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>)}{[36, 66, 96].map((y) => <path key={y} d={`M0 ${y}h70`} stroke="#b8c2c6" strokeWidth={10} />)}</g>
        <g transform="translate(330 760) rotate(-24)"><rect x={-70} y={-180} width={160} height={370} rx={12} fill="#3a2a14" opacity={0.28} transform="translate(12 18)" /><rect x={-80} y={-190} width={160} height={370} rx={12} fill="#f3efe4" />{seq(9).map((i) => <rect key={i} x={-72} y={-180 + i * 39} width={144} height={30} rx={5} fill={i < 3 ? '#e08a6a' : i % 2 ? '#e9a184' : '#e08a6a'} opacity={i === 6 ? 0.25 : 1} />)}</g><g transform="translate(560 300)"><circle cx={12} cy={16} r={92} fill="#3a2a14" opacity={0.25} /><circle r={90} fill="#e9a184" />{seq(8).map((i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 0L${90 * Math.cos(0.39)} ${-90 * Math.sin(0.39)}A90 90 0 0 1 ${90 * Math.cos(0.39)} ${90 * Math.sin(0.39)}Z`} fill={i % 2 ? '#fff6e6' : '#e08a6a'} />)}<circle r={9} fill="#8a5a3a" /></g>
        {GL.map((g, i) => (g.x > 700 && g.y > 120 && g.y < 960) ? null : <path key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.a}) scale(${g.s})`} d={LF} fill={g.c} stroke="#6b3a18" strokeWidth={2} />)}
        <g opacity={0.2}><Palm x={-20 + wave(t, 1) * 12} y={90} s={1.5} p={0} /><Palm x={1840 + wave(t, 1, 0.3) * 12} y={1000} s={1.25} p={0.4} /></g><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
