// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** meja makan interaktif | riak cahaya dari pinggan dan cawan | restoran | atas | canvas riak | navy, emas | sudut */
export const U0423RippleTable: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#0a1230'; c.fillRect(0, 0, W, H);
    const S = [[1230, 420, 190, 0], [1560, 760, 120, 0.4], [820, 800, 100, 0.7], [1640, 300, 76, 0.2]];
    const img = [];
    for (let y = 10; y < H; y += 20) for (let x = 10; x < W; x += 20) { let v = 0; for (const [sx, sy, r, ph] of S) { const d = Math.hypot(x - sx, y - sy) - r; if (d < 0) { v = -1; break; } v += Math.sin(TAU * (d / 150 - t * 3 + ph)) * Math.exp(-d / 420); } if (v > 0.05) { const a = Math.min(1, v * 0.9); c.fillStyle = `rgba(${Math.round(190 + 65 * a)},${Math.round(140 + 80 * a)},${Math.round(70 + 90 * a)},${a})`; c.beginPath(); c.arc(x, y, 1.5 + 5 * a, 0, TAU); c.fill(); } }
  });
  return (
    <AbsoluteFill style={{background: '#0a1230'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="pl" cx="0.4" cy="0.35" r="0.8" c="#ffffff,#ece7dc,#b9b2a2" /><RG id="pi" cx="0.5" cy="0.5" r="0.6" c="#f4efe4,#dcd5c6" /><RG id="cf" cx="0.4" cy="0.35" r="0.8" c="#a7673a,#5b2f16,#3a1c0c" /><RG id="vg" cx="0.6" cy="0.5" r="0.8" c="#0a123000,#0a123000,#050920cc" /></defs>
        <rect width={W} height={H} fill="url(#vg)" />
        <Sh x={1250} y={450} rx={250} ry={240} o={0.7} /><circle cx={1230} cy={420} r={186} fill="url(#pl)" /><circle cx={1230} cy={420} r={130} fill="url(#pi)" stroke="#c9c1b0" strokeWidth={3} /><circle cx={1230} cy={420} r={178} fill="none" stroke="#d5a446" strokeWidth={4} />
        <g transform="translate(1230 420)">{A(6, (i) => <path key={i} d="M0 0C-34 -30 -26 -88 0 -104C26 -88 34 -30 0 0Z" fill={i % 2 ? '#4f9a58' : '#77bd6a'} transform={`rotate(${i * 60 + 20})`} />)}{A(7, (i) => <circle key={i} cx={58 * Math.cos(i * 0.9)} cy={58 * Math.sin(i * 0.9)} r={17} fill={i % 2 ? '#e4573d' : '#f6c453'} />)}<circle r={26} fill="#f9f3e3" /><circle r={12} fill="#f6b23c" /></g>
        <g><Sh x={1575} y={785} rx={165} ry={158} o={0.7} /><circle cx={1560} cy={760} r={116} fill="url(#pl)" /><rect x={1630} y={744} width={80} height={32} rx={16} fill="#e3ddcf" transform="rotate(-35 1560 760)" /><circle cx={1560} cy={760} r={74} fill="#f8f4ea" stroke="#bdb5a3" strokeWidth={3} /><circle cx={1560} cy={760} r={62} fill="url(#cf)" /><path d={'M' + A(60, (i) => { const a = i * 0.22 + TAU * t, r = 4 + i * 0.85; return `${1560 + r * Math.cos(a)} ${760 + r * Math.sin(a)}`; }).join('L')} fill="none" stroke="#f1dcb9" strokeWidth={7} strokeLinecap="round" opacity={0.75} /></g>
        <g><Sh x={835} y={822} rx={145} ry={138} o={0.7} /><circle cx={820} cy={800} r={97} fill="url(#pl)" /><circle cx={820} cy={800} r={66} fill="url(#pi)" />{[[-20, -14, '#e98a9b'], [24, -8, '#8cc7b5'], [0, 26, '#f6c453']].map(([x, y, f], i) => <g key={i}><circle cx={820 + x} cy={800 + y} r={27} fill={f} /><circle cx={812 + x} cy={792 + y} r={9} fill="#fff" opacity={0.5} /></g>)}</g>
        <g><Sh x={1652} y={318} rx={112} ry={106} o={0.7} /><circle cx={1640} cy={300} r={72} fill="#bfe3ee" opacity={0.35} stroke="#eafaff" strokeWidth={6} /><circle cx={1640} cy={300} r={52} fill="#8fd0e6" opacity={0.5} /><rect x={1612} y={276} width={34} height={34} rx={7} fill="#fff" opacity={0.6} transform={`rotate(${20 + 10 * wave(t, 1)} 1640 300)`} /></g>
        <g fill="#d9dce6" stroke="#8e94a8" strokeWidth={2}><path d="M1000 250h10v110q0 22 -12 28v210q0 12 -11 12t-11 -12v-210q-12 -6 -12 -28v-110h10v88h8v-88h10v88h8Z" /><path d="M1470 250q26 60 12 190h-10v158q0 12 -10 12t-10 -12V260q0 -14 18 -10Z" /></g>
      </svg>
    </AbsoluteFill>
  );
};
