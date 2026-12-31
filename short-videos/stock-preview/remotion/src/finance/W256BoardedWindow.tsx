import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tingkap dipaku papan: cahaya ambar dalam rumah berkelip di celah papan, satu papan longgar berayun ditiup angin. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const SID = 9, WGR = many(4, 170, (r) => ({x: r() * W, b: Math.floor(r() * SID), y: r(), l: 80 + r() * 380, o: 0.05 + r() * 0.2, k: r()}));
const CHIP = many(8, 70, (r) => ({x: r() * W, y: r() * H, s: 8 + r() * 26, n: r()}));
const PLK = [{y: 236, a: -3, c: '#a9845c', s: 3}, {y: 392, a: 4, c: '#8f6d4a', s: 5}, {y: 560, a: -2, c: '#b8946a', s: 7}, {y: 726, a: 3, c: '#97734d', s: 9}];
const GRN = PLK.map((p) => many(p.s, 11, (r) => ({y: -44 + r() * 88, d: r() * 14 - 7, w: 1.6 + r() * 2.6, o: 0.2 + r() * 0.4})));
const DU = many(14, 34, (r) => ({x: 300 + r() * 640, y: 180 + r() * 660, p: r(), s: 1.5 + r() * 3}));
const Plank: React.FC<{i: number}> = ({i}) => { const p = PLK[i]; return <g><path d="M-420 -50L-300 -53L410 -48L424 -10L414 50L-60 53L-418 47L-428 10Z" fill="#0c0f12" opacity={0.4} transform="translate(8 16)" /><path d="M-420 -50L-300 -53L410 -48L424 -10L414 50L-60 53L-418 47L-428 10Z" fill={p.c} /><path d="M-420 -50L-300 -53L410 -48L412 -40L-300 -44L-422 -41Z" fill="#fff0d0" opacity={0.35} />{GRN[i].map((g, q) => <path key={q} d={`M-414 ${g.y}Q-100 ${g.y + g.d} 60 ${g.y}T410 ${g.y + g.d * 0.4}`} stroke="#4a3320" strokeWidth={g.w} fill="none" opacity={g.o} />)}<ellipse cx={-120 + i * 90} cy={6} rx={26} ry={13} fill="#5f4228" opacity={0.7} /><ellipse cx={-120 + i * 90} cy={6} rx={14} ry={6} fill="#3a2614" /></g>; };
const Nail: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><path d="M-3 8L4 62" stroke="#7a3a1c" strokeWidth={7} opacity={0.35} /><circle cx={2} cy={4} r={13} fill="#1a1410" opacity={0.6} /><circle r={11} fill="#8a939a" /><circle cx={-3} cy={-3} r={5} fill="#dfe6ea" /></g>;

export const W256BoardedWindow: React.FC = () => {
  const t = useT();
  const fk = 0.62 + 0.2 * wave(t, 3) + 0.12 * wave(t, 11) - (Math.sin(t * 330) > 0.55 && t > 0.4 && t < 0.52 ? 0.45 : 0), sw = 9 + 7 * wave(t, 2) + 2.4 * wave(t, 5);
  return (
    <AbsoluteFill style={{background: '#5f7480'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sd', 1, '#8fa5af', '#6b828d .75', '#465a64 .94', '#2c3a42')}{L('gl', 1, '#ffce7a', '#e88a2a')}{G('am', '#ffb84a 0 .75', '#ffb84a 1 0')}{L('fr', 0, '#e9ecea', '#b9c2c2')}{G('vg', '#10181c .45 0', '#10181c 1 .7')}
        </defs>
        <rect width={W} height={H} fill="#5f7480" />{seq(SID).map((i) => <g key={i}><rect y={i * 122} width={W} height={122} fill="url(#sd)" /><rect y={i * 122 + 118} width={W} height={6} fill="#1c272d" /></g>)}
        {WGR.map((g, i) => <path key={i} d={`M${g.x - 100} ${g.b * 122 + 8 + g.y * 100}q${g.l / 2} ${g.k * 6 - 3} ${g.l} 0`} stroke={g.k > 0.5 ? '#c9d6db' : '#2c3a42'} strokeWidth={2.4} fill="none" opacity={g.o} />)}
        {CHIP.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y})`} d={`M0 0L${c.s} ${-c.s * 0.3}L${c.s * 1.5} ${c.s * 0.3}L${c.s * 0.6} ${c.s * 0.5}Z`} fill={c.n > 0.5 ? '#a9bcc4' : '#3f3a34'} opacity={0.5} />)}
        <ellipse cx={640} cy={520} rx={820} ry={680} fill="url(#am)" opacity={fk * 0.45} />
        <rect x={228} y={112} width={824} height={796} fill="#1c272d" opacity={0.5} transform="translate(12 18)" /><rect x={228} y={112} width={824} height={796} fill="url(#fr)" /><rect x={200} y={890} width={880} height={50} fill="url(#fr)" /><rect x={200} y={928} width={880} height={12} fill="#7f8b8d" /><rect x={286} y={168} width={708} height={690} fill="#1a100a" />
        <rect x={286} y={168} width={708} height={690} fill="url(#gl)" opacity={Math.max(0.1, fk)} /><circle cx={660} cy={420} r={320} fill="url(#am)" opacity={fk} />
        <path d={`M286 168H470Q${440 + wave(t, 1) * 12} 480 ${360 + wave(t, 1) * 18} 858H286Z`} fill="#7a3a1c" opacity={0.7} /><path d={`M994 168H850Q${880 - wave(t, 1) * 10} 480 ${930 - wave(t, 1) * 12} 858H994Z`} fill="#7a3a1c" opacity={0.7} />
        <path d="M640 168V858M286 500H994" stroke="#d9dedc" strokeWidth={24} /><path d="M640 168V858M286 500H994" stroke="#8a9698" strokeWidth={5} transform="translate(10 10)" />
        <path d="M640 500L720 640L760 620L820 858H640Z" fill="#0c0f12" opacity={0.8} /><path d="M720 640L780 500M720 640L690 740" stroke="#fff" strokeWidth={3} opacity={0.5} />
        {DU.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 30} cy={d.y + wave(t, 1, d.p + 0.25) * 24} r={d.s} fill="#ffe6b0" opacity={fk * (0.4 + 0.4 * wave(t, 2, d.p))} />)}
        {[0, 1, 3].map((i) => <g key={i} transform={`translate(640 ${PLK[i].y}) rotate(${PLK[i].a})`}><Plank i={i} /><Nail x={-374} y={0} /><Nail x={374} y={2} /></g>)}
        <g transform={`translate(266 552) rotate(${sw})`}><g transform="translate(374 0)"><Plank i={2} /><circle cx={374} cy={0} r={8} fill="#1a100a" /></g><Nail x={0} y={0} /></g>
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
