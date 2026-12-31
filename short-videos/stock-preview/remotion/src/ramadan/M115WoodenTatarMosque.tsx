import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Masjid kayu hijau Tatar di hutan luruh Poland, gaya gouache buku cerita: daun berpusar, asap cerobong, pagar kayu. */
const r = mulberry32(27);
const LC = ['#e8872e', '#d4552a', '#f3b63f', '#b93a26', '#f6d06a'];
type Tr = {x: number; y: number; s: number; blobs: {x: number; y: number; r: number; c: string; p: number}[]; birch: boolean};
const tree = (x: number, y: number, s: number, pal: string[], birch: boolean): Tr => ({x, y, s, birch, blobs: Array.from({length: 34}, (_, i) => { const a = r() * TAU, d = Math.sqrt(r()), v = i / 34; return {x: Math.cos(a) * d * 130, y: -330 + Math.sin(a) * d * 130 - v * 20, r: 26 + r() * 40, c: pal[Math.min(pal.length - 1, Math.floor(v * pal.length))], p: r()}; })});
const FARC = ['#a8763a', '#c48a3e', '#d9a550'], A = ['#8f2f1f', '#c04a26', '#e27a2c', '#f2a63c'], B = ['#a86a1c', '#d99526', '#f1bd44', '#fbdc7c'], G = ['#3f5a34', '#5b7a3c', '#84983f', '#b9ae4a'];
const FAR = Array.from({length: 13}, (_, i) => tree(40 + i * 160 + r() * 40, 790 + r() * 20, 0.75 + r() * 0.35, FARC, false));
const NEAR = [tree(150, 900, 1.35, A, true), tree(420, 860, 1.05, B, true), tree(1690, 880, 1.25, B, true), tree(1880, 930, 1.5, A, false), tree(1330, 830, 0.85, G, false)];
const LEAF = Array.from({length: 44}, (_, i) => ({x: r() * (W + 400) - 100, p: r(), k: 1 + (i % 2), a: 50 + r() * 110, c: LC[i % 5], s: 0.7 + r() * 0.9, q: 1 + Math.floor(r() * 3)}));
const GROUND = Array.from({length: 300}, () => { const y = 890 + r() ** 0.8 * 190; return {x: r() * W, y, s: 0.35 + ((y - 890) / 190) * 0.75, a: r() * 360, c: LC[Math.floor(r() * 5)]}; });
const LP = 'M0 0C-16 -8 -20 -28 0 -44C20 -28 16 -8 0 0Z';
const strokes = Array.from({length: 120}, () => ({x: r() * W, y: r() * 700, w: 90 + r() * 240, o: 0.05 + r() * 0.1, c: r() > 0.5 ? '#fff2d2' : '#d9a37a'}));
const Tree: React.FC<{o: Tr; t: number}> = ({o, t}) => (
  <g transform={`translate(${o.x} ${o.y}) scale(${o.s})`}>
    <path d="M-15 0C-9 -110 -14 -200 -8 -330H8C12 -200 10 -110 16 0Z" fill={o.birch ? '#f0e6d2' : '#5b3a28'} /><path d="M2 -330H8C12 -200 10 -110 16 0H4Z" fill="#3b2418" opacity={0.3} />
    {o.birch && [30, 74, 110, 160, 200, 246].map((y, i) => <path key={y} d={`M${i % 2 ? -12 : 0} ${-y}q8 -5 ${12} 0`} stroke="#4a3a30" strokeWidth={5} fill="none" />)}
    <path d="M0 -200C-24 -240 -50 -262 -78 -280M2 -230C30 -262 50 -290 70 -300" stroke={o.birch ? '#d9ccb4' : '#5b3a28'} strokeWidth={8} fill="none" />
    <g transform={`rotate(${wave(t, 1, o.x / 1900) * 1.1} 0 -200)`}>{o.blobs.map((b, i) => <path key={i} d={`M${b.x - b.r} ${b.y}q${b.r * 0.2} ${-b.r * 1.1} ${b.r} ${-b.r}t${b.r} ${b.r * 0.8}q${-b.r * 0.3} ${b.r} ${-b.r * 1.1} ${b.r * 0.8}t${-b.r * 0.9} ${-b.r * 0.6}Z`} transform={`translate(${wave(t, 2, b.p) * 4} ${wave(t, 2, b.p + 0.2) * 3})`} fill={b.c} opacity={0.94} />)}</g>
  </g>
);
const planks = (x: number, y: number, w: number, h: number, s: number) => Array.from({length: Math.floor(h / s)}, (_, i) => `M${x} ${y + i * s}H${x + w}`).join('');
const Dome: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26 0V-24H26V0Z" fill="#3f7a4e" /><path d="M-32 -24C-52 -62 -16 -78 0 -116C16 -78 52 -62 32 -24Z" fill="#37484a" /><path d="M-26 -30C-40 -58 -12 -74 -3 -100C-6 -72 -16 -52 -14 -28Z" fill="#8fa6a0" opacity={0.7} /><path d="M-36 -20H36V-27H-36Z" fill="#e9e2c8" /><path d="M-1.5 -114V-140H1.5V-114Z" stroke="#d9a63e" strokeWidth={3} /><path d="M11 -158A13 13 0 1 1 -8 -160A11 11 0 1 0 11 -158Z" fill="#f0c052" /></g>;

export const M115WoodenTatarMosque: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f4d9ab'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fc0bd" /><stop offset="0.45" stopColor="#efdcb4" /><stop offset="1" stopColor="#f7c98a" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a24a" /><stop offset="1" stopColor="#6d6a2c" /></linearGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#fffaf0" stopOpacity="0.8" /><stop offset="1" stopColor="#fffaf0" stopOpacity="0" /></radialGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6fae74" /><stop offset="1" stopColor="#4b8a5c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {strokes.map((s, i) => <path key={i} d={`M${s.x} ${s.y}q${s.w / 2} ${-10 + (i % 5) * 4} ${s.w} 0`} stroke={s.c} strokeWidth={16} strokeLinecap="round" fill="none" opacity={s.o} />)}
        <path d="M0 760Q300 690 640 740T1240 720T1920 750V900H0Z" fill="#c99a58" />
        {FAR.map((o, i) => <g key={i} opacity={0.62}><Tree o={o} t={t} /></g>)}
        <path d="M0 830Q500 780 960 816T1920 820V1080H0Z" fill="url(#gd)" />
        {Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 137) % W} ${850 + ((i * 71) % 210)}q60 -12 130 0`} stroke={i % 2 ? '#d6bb5c' : '#565722'} strokeWidth={9} strokeLinecap="round" opacity={0.3} fill="none" />)}
        <Tree o={NEAR[4]} t={t} /><Tree o={NEAR[1]} t={t} />
        {/* asap */}
        {Array.from({length: 9}, (_, i) => { const p = (t * 2 + i / 9) % 1; return <ellipse key={i} cx={1090 + p * 90 + Math.sin(p * 7) * 22} cy={400 - p * 250} rx={20 + p * 70} ry={16 + p * 44} fill="url(#sm)" opacity={Math.sin(p * Math.PI) * 0.9} />; })}
        {/* masjid */}
        <g>
          <ellipse cx={960} cy={882} rx={430} ry={30} fill="#3b3a18" opacity={0.42} />
          <rect x={1072} y={400} width={36} height={90} fill="#a85a3a" /><rect x={1066} y={392} width={48} height={14} fill="#d98a5c" />
          <path d="M800 870V600H1190V870Z" fill="url(#wl)" /><path d={planks(800, 612, 390, 250, 16)} stroke="#2f6344" strokeWidth={2.4} opacity={0.6} /><path d="M760 610L850 460H1146L1232 610Z" fill="#59605a" /><path d={Array.from({length: 9}, (_, i) => `M${772 + i * 6} ${596 - i * 16}H${1222 - i * 9}`).join('')} stroke="#2e3633" strokeWidth={3} opacity={0.55} /><path d="M850 460H1146L1152 470H844Z" fill="#a9b3a4" />
          <path d="M752 610H1240V624H752Z" fill="#e9e2c8" />
          {[880, 1000, 1118].map((x, i) => <g key={x}><path d={`M${x - 34} 790V690L${x} 660L${x + 34} 690V790Z`} fill="#efe7cc" /><path d={`M${x - 24} 782V696L${x} 674L${x + 24} 696V782Z`} fill="#ffcf73" opacity={0.86 + 0.14 * wave(t, 2, i / 3)} /><path d={`M${x} 674V782M${x - 24} 730H${x + 24}`} stroke="#efe7cc" strokeWidth={5} /></g>)}
          <rect x={792} y={846} width={404} height={28} fill="#8d8878" /><path d="M800 860H1190M860 848V872M940 848V872M1020 848V872M1100 848V872" stroke="#5c584c" strokeWidth={3} />
          {/* dua menara depan */}
          {[688, 832].map((x) => <g key={x}><path d={`M${x} 872V470H${x + 96}V872Z`} fill="url(#wl)" /><path d={planks(x, 482, 96, 380, 16)} stroke="#2f6344" strokeWidth={2.4} opacity={0.6} /><path d={`M${x} 470V872M${x + 96} 470V872`} stroke="#e9e2c8" strokeWidth={7} /><path d={`M${x - 14} 474H${x + 110}L${x + 84} 430H${x + 12}Z`} fill="#59605a" /><path d={`M${x + 14} 432V360H${x + 82}V432Z`} fill="#5c9a66" /><path d={`M${x + 34} 424V388q14 -18 28 0V424Z`} fill="#2f4a3a" /><path d={`M${x + 6} 364H${x + 90}L${x + 72} 336H${x + 24}Z`} fill="#59605a" /><Dome x={x + 48} y={340} s={1.05} />
            <path d={`M${x + 26} 620V566L${x + 48} 544L${x + 70} 566V620Z`} fill="#efe7cc" /><path d={`M${x + 34} 612V570L${x + 48} 556L${x + 62} 570V612Z`} fill="#ffcf73" /></g>)}
          <path d="M784 872V640L808 604L832 640V872Z" fill="#7ab87c" /><path d="M740 872V700H876V872Z" fill="#5c9a66" /><path d="M724 706L808 634L892 706Z" fill="#59605a" /><path d="M736 700L808 640L880 700" stroke="#e9e2c8" strokeWidth={6} fill="none" /><path d="M774 872V760Q778 728 808 716Q838 728 842 760V872Z" fill="#6d3f22" /><path d="M808 716V872M784 790H832M784 830H832" stroke="#3d2010" strokeWidth={4} /><path d="M740 872H876V884H740Z" fill="#8d8878" />
          <Dome x={1000} y={466} s={0.9} />
        </g>
        <path d="M790 884Q770 960 560 1080H1010Q900 960 840 884Z" fill="#d9b77a" /><path d="M790 900q-10 40 -60 90M850 930q30 60 80 120" stroke="#b08c50" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />
        <Tree o={NEAR[0]} t={t} /><Tree o={NEAR[2]} t={t} />
        {/* pagar */}
        {[[0, 640], [980, 1920]].map(([a, b], k) => <g key={k}><path d={`M${a} 930H${b}M${a} 968H${b}`} stroke="#7a5638" strokeWidth={11} /><path d={`M${a} 927H${b}M${a} 965H${b}`} stroke="#c79a68" strokeWidth={3.5} />{Array.from({length: Math.floor((b - a) / 74) + 1}, (_, i) => <path key={i} d={`M${a + i * 74} 1000V${904 + (i % 3) * 5}l10 -14l10 14V1000Z`} fill={i % 2 ? '#8d6442' : '#9c7350'} stroke="#5b3d26" strokeWidth={2} />)}</g>)}
        {GROUND.map((g, i) => <path key={i} d={LP} fill={g.c} transform={`translate(${g.x} ${g.y}) rotate(${g.a}) scale(${g.s} ${g.s * 0.55})`} />)}
        <Tree o={NEAR[3]} t={t} />
        {LEAF.map((l, i) => { const p = (t * l.k + l.p) % 1, x = l.x - p * 300 + Math.sin(p * TAU * l.q + i) * l.a, y = -40 + p * 1160; return <path key={i} d={LP} fill={l.c} transform={`translate(${x} ${y}) rotate(${p * 360 * l.q + i * 50}) scale(${l.s * (0.35 + 0.65 * Math.abs(Math.sin(p * TAU * l.q + i)))} ${l.s})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
