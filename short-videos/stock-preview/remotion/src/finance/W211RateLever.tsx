import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Panel bank pusat retro: tuil kadar ditolak naik turun, tiga tolok bergetar dan deretan lampu mengikut. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const SC = many(5, 60, (r) => ({x: r() * W, y: r() * H, l: 20 + r() * 120, o: r() * 0.1, a: r() * 20 - 10}));
const Gauge: React.FC<{x: number; y: number; r: number; v: number}> = ({x, y, r, v}) => <g transform={`translate(${x} ${y})`}>
  <circle cx={8} cy={14} r={r + 20} fill="#1a2219" opacity={0.45} /><circle r={r + 20} fill="url(#rim)" /><circle r={r + 6} fill="#22291f" /><circle r={r} fill="url(#face)" />
  {seq(25).map((i) => { const a = -210 + i * 10; return <path key={i} transform={`rotate(${a})`} d={`M${r - (i % 4 ? 26 : 40)} 0H${r - 12}`} stroke={i > 17 ? '#c0392b' : '#33402f'} strokeWidth={i % 4 ? 4 : 8} />; })}
  <path d={`M${(r - 54) * Math.cos(-0.7)} ${(r - 54) * Math.sin(-0.7)}A${r - 54} ${r - 54} 0 0 1 ${(r - 54) * Math.cos(0.52)} ${(r - 54) * Math.sin(0.52)}`} stroke="#c0392b" strokeWidth={14} fill="none" />
  <g transform={`rotate(${-210 + 240 * v})`}><path d={`M${-r * 0.22} -7L${r - 22} -2V2L${-r * 0.22} 7Z`} fill="#000" opacity={0.25} transform="translate(5 9)" /><path d={`M${-r * 0.22} -7L${r - 22} -2V2L${-r * 0.22} 7Z`} fill="#b03024" /></g>
  <circle r={18} fill="#22291f" /><circle r={9} fill="#9aa58c" /><path d={`M${-r * 0.8} ${-r * 0.35}A${r * 0.88} ${r * 0.88} 0 0 1 ${r * 0.2} ${-r * 0.86}Q${-r * 0.35} ${-r * 0.55} ${-r * 0.8} ${-r * 0.35}Z`} fill="#fff" opacity={0.4} />
</g>;
const LMP = ['#7fd15f', '#7fd15f', '#ffd24a', '#ffd24a', '#ff5a45', '#ff5a45'];

export const W211RateLever: React.FC = () => {
  const t = useT();
  const v = ss(0.05, 0.12, t) * 0.34 + ss(0.2, 0.27, t) * 0.33 + ss(0.36, 0.43, t) * 0.33 - ss(0.62, 0.86, t), j = (k: number, p: number) => wave(t, k, p) * 0.012 * (0.4 + v * 2.4);
  const a = 34 - v * 68, hx1 = 620 + Math.sin(a * Math.PI / 180) * 0, ly = 610 + a * 6.2;
  return (
    <AbsoluteFill style={{background: '#5c6b52'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('pn', 2, '#8b9a78', '#6d7c5d .5', '#4a5740')}{L('rim', 2, '#f2f0df', '#8d937e .45', '#4b5144')}{G('face', '#fffbe9', '#f3e9c6 .8', '#d6c795')}{L('slot', 0, '#0f140e', '#2b3428')}
          {L('arm', 0, '#7d8378', '#f0f2ea .4', '#5b6157')}{G('ball', '#ff9b82', '#d63a28 .45', '#7a130b')}{G('vg', '#1c2418 .55 0', '#1c2418 1 .6')}
        </defs>
        <rect width={W} height={H} fill="url(#pn)" />
        {SC.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M0 0h${s.l}`} stroke={i % 2 ? '#fff' : '#20281b'} strokeWidth={2} opacity={s.o * 2} />)}
        <rect x={34} y={34} width={W - 68} height={H - 68} rx={26} fill="none" stroke="#38432f" strokeWidth={6} /><rect x={38} y={40} width={W - 76} height={H - 78} rx={24} fill="none" stroke="#b5c2a1" strokeWidth={2.5} opacity={0.6} />
        {[[66, 66], [1854, 66], [66, 1014], [1854, 1014], [960, 66], [960, 1014]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={14} fill="url(#rim)" /><path d="M-9 0H9" transform={`translate(${x} ${y}) rotate(${i * 37})`} stroke="#38432f" strokeWidth={4} /></g>)}
        <Gauge x={310} y={330} r={170} v={0.1 + v * 0.8 + j(9, 0)} /><Gauge x={310} y={780} r={170} v={0.86 - v * 0.7 + j(7, 0.3)} />
        <rect x={560} y={130} width={330} height={820} rx={30} fill="#1a2219" opacity={0.4} transform="translate(10 14)" /><rect x={560} y={130} width={330} height={820} rx={30} fill="#d9d2b0" /><rect x={574} y={144} width={302} height={792} rx={22} fill="#5d6a50" stroke="#38432f" strokeWidth={4} />
        {seq(13).map((i) => <path key={i} d={`M${i % 3 ? 800 : 776} ${280 + i * 55}H838`} stroke={i < 4 ? '#ff6a50' : i < 8 ? '#ffd24a' : '#e9e6cf'} strokeWidth={i % 3 ? 6 : 11} />)}
        <rect x={664} y={250} width={84} height={690 - 0} rx={42} fill="url(#slot)" stroke="#2b3428" strokeWidth={7} transform="translate(0 -5)" />
        <g transform={`translate(0 ${ly - 610})`}><ellipse cx={722} cy={640} rx={96} ry={62} fill="#0c110a" opacity={0.45} /><path d={`M690 610L684 ${640 - a * 1.5}H728L722 610Z`} fill="url(#arm)" /><rect x={612} y={566} width={188} height={84} rx={36} fill="#7a130b" /><rect x={612} y={556} width={188} height={84} rx={36} fill="url(#ball)" /><rect x={634} y={566} width={128} height={18} rx={9} fill="#fff" opacity={0.4} /></g>
        <rect x={968} y={150} width={860} height={140} rx={20} fill="#2b3428" stroke="#b5c2a1" strokeWidth={3} />
        {LMP.map((c, i) => { const on = ss(i / 6 - 0.02, i / 6 + 0.1, v * 1.02 - 0.01) * (i > 3 ? 0.7 + 0.3 * wave(t, 12) : 1); return <g key={i} transform={`translate(${1050 + i * 140} 220)`}><circle r={74} fill={c} opacity={on * 0.2} /><circle r={42} fill="#12170f" /><circle r={33} fill={mix('#3a4433', c, 0.12 + on * 0.88)} /><ellipse cx={-10} cy={-13} rx={11} ry={7} fill="#fff" opacity={0.35 + on * 0.4} /></g>; })}
        <rect x={968} y={350} width={860} height={560} rx={24} fill="#66755a" /><rect x={968} y={350} width={860} height={560} rx={24} fill="none" stroke="#38432f" strokeWidth={4} /><path d="M984 366H1812" stroke="#a9b795" strokeWidth={3} />
        {seq(4).map((i) => <circle key={i} cx={[996, 1800, 996, 1800][i]} cy={[378, 378, 882, 882][i]} r={8} fill="#38432f" />)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
