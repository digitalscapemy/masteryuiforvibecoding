import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pelan lantai rumah pada kertas biru dilukis garis demi garis, kemudian pemadam menghapuskan separuh rumah. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
type Ln = {d: string; w: number; a: number};
const LNS: Ln[] = [['M240 190H1120V900H240Z', 11], ['M254 204H1106V886H254Z', 3], ['M640 190V520M640 640V900', 9], ['M240 560H470M590 560H640', 9], ['M640 520H820M940 520H1120', 9], ['M860 520V640M860 760V900', 9], ['M470 560A120 120 0 0 1 590 680M590 560V680', 3], ['M820 520A120 120 0 0 0 940 400M940 520V400', 3], ['M860 640A120 120 0 0 1 740 760M860 760H740', 3], ['M640 520A120 120 0 0 0 520 640M640 640H520', 3], ['M330 184V204M560 184V204M330 196H560', 7], ['M760 184V204M1000 184V204M760 196H1000', 7], ['M234 640V820M248 640V820', 6], ['M1112 600V800M1126 600V800', 6], ['M290 240H500V420H290ZM290 300H500M310 254H380V290H310ZM410 254H480V290H410Z', 3], ['M700 240H780V460H700ZM720 270a20 20 0 1 0 .1 0M720 360a20 20 0 1 0 .1 0', 3], ['M880 280H1060V400H880ZM900 250H940V280M1000 250H1040V280M900 430H940V400M1000 430H1040V400', 3], ['M290 720H420V860H290ZM450 760H560V840H450Z', 3], ['M900 570H1080V650H900ZM920 700H1060V850H920ZM950 730H1030V820H950Z', 3], ['M680 700H780V880H680ZM690 720H770M690 740H770M690 760H770M690 780H770M690 800H770M690 820H770M690 840H770M690 860H770', 2.4]].map(([d, w], i) => ({d: String(d), w: +w, a: i * 0.014}));
const DIM: Ln[] = [['M240 130H1120M240 110V150M640 110V150M1120 110V150', 2.4], ['M170 190V900M150 190H190M150 560H190M150 900H190', 2.4]].map(([d, w], i) => ({d: String(d), w: +w, a: 0.24 + i * 0.03}));
const CR = many(7, 80, (r) => ({x: r(), y: r(), s: 3 + r() * 8, a: r() * 360, p: r()}));

export const W269ErasedBlueprint: React.FC = () => {
  const t = useT();
  const T0 = fr(t + 0.42), dr = (a: number) => ss(a, a + 0.12, T0), u = ss(0.5, 0.86, T0), sw = 6, px = 250 + 0, k = u * sw, row = Math.min(sw - 1, Math.floor(k)), f = Math.min(1, k - row), ex = row % 2 ? 1150 - f * 620 : 530 + f * 620, ey = 130 + row * 155 + 40, on = ss(0.46, 0.5, T0) - ss(0.87, 0.92, T0), all = 1 - ss(0.93, 0.995, T0);
  let mk = ''; for (let i = 0; i <= row && u > 0; i++) { const y = 170 + i * 155, a = i < row ? 1 : f; mk += i % 2 ? `M1180 ${y}H${1150 - a * 620}` : `M500 ${y}H${530 + a * 620}`; if (i < row) mk += `M${i % 2 ? 530 : 1150} ${y}V${y + 155}`; }
  return (
    <AbsoluteFill style={{background: '#1a5490'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#2a6fb4', '#1a5490 .6', '#103a68')}<pattern id="g1" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#a9d4ff" strokeWidth={1.4} fill="none" opacity={0.28} /></pattern><mask id="er" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}><rect width={W} height={H} fill="#fff" />{mk && <path d={mk} stroke="#000" strokeWidth={172} strokeLinecap="round" strokeLinejoin="round" fill="none" />}</mask>{L('pk', 1, '#ffb3bd', '#e0707f')}{L('bl', 1, '#4a6fd0', '#2a4590')}{L('wd', 1, '#ffe08a', '#e8a93a .5', '#b87a1e')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><path d="M0 0H1920V1080H0Z" fill="none" stroke="#d9ecff" strokeWidth={0} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke="#d9ecff" strokeWidth={4} opacity={0.7} />
        {mk && <path d={mk} stroke="#7fb4e6" strokeWidth={150} strokeLinecap="round" fill="none" opacity={0.13 * all} />}
        <g opacity={0.16 * all}>{u > 0 && LNS.map((l, i) => <path key={i} d={l.d} stroke="#fff" strokeWidth={l.w} fill="none" />)}</g>
        <g mask={mk ? 'url(#er)' : undefined} opacity={all}><path d="M254 204H1106V886H254Z" fill="#fff" opacity={0.07 * dr(0.24)} />{[...LNS, ...DIM].map((l, i) => { const p = dr(l.a); return p > 0.003 ? <path key={i} d={l.d} pathLength={1} strokeDasharray="1 1.001" strokeDashoffset={1 - p} stroke="#f0f8ff" strokeWidth={l.w} fill="none" strokeLinejoin="round" /> : null; })}</g>
        <g transform={`translate(${ex} ${ey + wave(t, 40) * 0}) rotate(${-24 + wave(t, 24) * 4})`} opacity={on}><rect x={-60} y={-46} width={250} height={104} rx={16} fill="#06203c" opacity={0.35} transform="translate(14 24)" /><rect x={-60} y={-46} width={250} height={104} rx={18} fill="url(#pk)" /><path d="M60 -46H172Q190 -46 190 -28V40Q190 58 172 58H60Z" fill="url(#bl)" /><path d="M-46 -34H176" stroke="#fff" strokeWidth={8} opacity={0.45} strokeLinecap="round" /><path d="M56 -46V58" stroke="#fff" strokeWidth={6} /></g>
        {on > 0.5 && CR.map((c, i) => { const v = fr(c.p + t * 7); return <path key={i} transform={`translate(${ex - 40 + (c.x - 0.5) * 130 + (row % 2 ? 1 : -1) * v * 60} ${ey + 40 + c.y * 40 + v * v * 90}) rotate(${c.a + v * 200}) scale(${(1 - v)})`} d={`M${-c.s} 0Q0 ${-c.s * 0.7} ${c.s} 0Q0 ${c.s * 0.7} ${-c.s} 0Z`} fill="#ffc2ca" />; })}
        <g transform="translate(1400 800) rotate(-32)"><rect x={-6} y={8} width={420} height={36} rx={6} fill="#06203c" opacity={0.35} transform="translate(8 22)" /><rect x={40} y={0} width={360} height={38} fill="url(#wd)" /><path d="M40 0L-30 19L40 38Z" fill="#f3d9b0" /><path d="M-10 13L-30 19L-10 25Z" fill="#2a2a33" /><rect x={400} y={0} width={34} height={38} fill="#b8c2ca" /><rect x={434} y={0} width={36} height={38} rx={9} fill="#e0707f" /></g>
        <g transform="translate(1500 210)" stroke="#d9ecff" fill="none" strokeWidth={3} opacity={0.85}><circle r={96} /><circle r={70} strokeDasharray="6 8" /><path d="M0 -120V120M-120 0H120" strokeWidth={2} /><path d="M0 -92L18 0L0 92L-18 0Z" fill="#d9ecff" fillOpacity={0.25} transform={`rotate(${wave(t, 1) * 8})`} /></g>
      </svg>
    </AbsoluteFill>
  );
};
