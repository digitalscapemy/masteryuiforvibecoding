import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: sampan sarat peti bil hampir tenggelam, gelombang kertas berlapis bergerak berlawanan. */
const r = mulberry32(91);
const waveP = (y: number, a: number, L: number, o: number) => { let d = `M${-L + o} ${y}`; for (let x = -L; x < W + L; x += L) d += `c${L * 0.25} ${-a} ${L * 0.36} ${-a} ${L * 0.5} ${-a * 0.25}s${L * 0.3} ${a * 0.8} ${L * 0.5} ${a * 0.25}`; return d + `V1120H${-L}Z`; };
const Wv: React.FC<{y: number; a: number; L: number; o: number; c: string}> = ({y, a, L, o, c}) => { const d = waveP(y, a, L, o); return <g><path d={d} fill="#06283f" opacity={0.28} transform="translate(0 -11)" /><path d={d} fill={c} /></g>; };
const FISH = Array.from({length: 5}, (_, i) => ({y: 900 + (i % 3) * 56, p: i / 5, s: 0.7 + r() * 0.5, d: i % 2 ? 1 : -1}));
const Crate: React.FC<{x: number; y: number; w: number; h: number; c: string[]; k: number}> = ({x, y, w, h, c, k}) => (
  <g><rect x={x + 9} y={y + 9} width={w} height={h} fill="#06283f" opacity={0.3} /><rect x={x} y={y} width={w} height={h} fill={c[0]} /><rect x={x} y={y} width={w} height={15} fill={c[1]} /><rect x={x} y={y + h - 15} width={w} height={15} fill={c[1]} /><rect x={x} y={y} width={15} height={h} fill={c[1]} /><rect x={x + w - 15} y={y} width={15} height={h} fill={c[1]} />
    <g transform={`translate(${x + w / 2} ${y + h / 2})`} fill="#fff4de">{k === 0 ? <path d="M-26 22V-4L0 -26L26 -4V22H8V4H-8V22Z" /> : k === 1 ? <path d="M7 -28L-17 5H-1L-7 28L17 -7H1Z" /> : k === 2 ? <path d="M-30 -20H30V20H-30ZM-30 -10H30" fillRule="evenodd" stroke={c[1]} strokeWidth={7} /> : <path d="M0 -28C14 -8 21 2 21 12A21 21 0 0 1 -21 12C-21 2 -14 -8 0 -28Z" />}</g></g>
);

export const W123OverloadedRowboat: React.FC = () => {
  const t = useT(), X = 760, bob = wave(t, 2) * 13, ro = wave(t, 1, 0.1) * 3.4 + wave(t, 2, 0.3) * 1.6, Y = 700 + bob, lean = wave(t, 1, 0.02) * 2.4;
  return (
    <AbsoluteFill style={{background: '#fbd9a5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb66b" /><stop offset=".6" stopColor="#ffe6b8" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[270, 205, 145].map((q, i) => <g key={q}><circle cx={330} cy={360} r={q + 5} fill="#a34b12" opacity={0.1} /><circle cx={330} cy={360} r={q} fill={['#ffd394', '#ff9f55', '#f4662f'][i]} /></g>)}
        {[[950, 150, 0.9, 0], [1500, 260, 1.15, 0.4], [1260, 96, 0.6, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 38} ${y}) scale(${s})`}><path d="M-160 36C-196 6 -150 -26 -112 -14C-92 -70 -12 -74 8 -28C54 -56 118 -30 110 6C152 8 150 36 124 36Z" fill="#a34b12" opacity={0.16} transform="translate(8 12)" /><path d="M-160 36C-196 6 -150 -26 -112 -14C-92 -70 -12 -74 8 -28C54 -56 118 -30 110 6C152 8 150 36 124 36Z" fill="#fff6e4" /></g>)}
        <path d="M0 640L160 520L300 610L470 470L640 630L820 540L1000 640V760H0Z" fill="#e98a5a" opacity={0.75} /><path d="M1000 650L1180 540L1330 620L1520 480L1720 620L1920 530V760H1000Z" fill="#e98a5a" opacity={0.6} />
        <Wv y={640} a={42} L={320} o={(t * 320) % 320} c="#7cc7d4" /><Wv y={690} a={48} L={384} o={384 - ((t * 384) % 384)} c="#4fa9c2" />
        <g transform={`translate(${X} ${Y}) rotate(${ro})`}>
          {/* peti */}
          <g transform={`rotate(${lean * 0.6})`}><Crate x={-230} y={-212} w={150} h={140} c={['#d9683a', '#a8431c']} k={0} /><Crate x={-74} y={-232} w={168} h={160} c={['#e9a23b', '#b87316']} k={2} /><Crate x={100} y={-196} w={136} h={124} c={['#4d8f7a', '#2f6654']} k={1} />
            <g transform={`rotate(${lean} -40 -232)`}><Crate x={-168} y={-338} w={136} h={122} c={['#4d8f7a', '#2f6654']} k={3} /><Crate x={-22} y={-352} w={144} h={118} c={['#d9683a', '#a8431c']} k={1} />
              <g transform={`rotate(${lean * 1.8} -20 -350)`}><Crate x={-90} y={-452} w={128} h={112} c={['#e9a23b', '#b87316']} k={0} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-26 + i * 6} ${-466 - i * 17}) rotate(${-6 + i * 7 + lean * i})`}><rect x={-52} y={-9} width={104} height={20} fill="#06283f" opacity={0.25} transform="translate(5 6)" /><rect x={-52} y={-9} width={104} height={18} fill={['#fff4de', '#f7c9b2', '#fff4de'][i]} /></g>)}</g></g></g>
          {/* dayung */}
          <g transform={`rotate(${28 + wave(t, 2, 0.2) * 7} 210 -70)`}><rect x={200} y={-210} width={17} height={330} fill="#7a3d18" /><path d="M190 110H227L238 220Q208 250 180 220Z" fill="#a05a28" /></g>
          <path d="M-390 -96C-330 -70 -230 -62 0 -62S330 -70 400 -104C392 -10 330 74 240 84H-230C-320 74 -380 -10 -390 -96Z" fill="#06283f" opacity={0.3} transform="translate(8 14)" /><path d="M-390 -96C-330 -70 -230 -62 0 -62S330 -70 400 -104C392 -10 330 74 240 84H-230C-320 74 -380 -10 -390 -96Z" fill="#b2592a" /><path d="M-390 -96C-330 -70 -230 -62 0 -62S330 -70 400 -104L396 -76C330 -44 230 -36 0 -36S-330 -44 -386 -70Z" fill="#f0b27a" /><path d="M-374 -34C-250 -4 250 -4 384 -40M-346 20C-240 44 240 44 350 16" stroke="#7d3a17" strokeWidth={6} fill="none" />{[-300, -150, 0, 150, 300].map((x) => <circle key={x} cx={x} cy={-50 - Math.abs(x) * 0.03} r={6} fill="#7d3a17" />)}
          {/* percikan masuk */}
          {Array.from({length: 12}, (_, i) => { const u = (t * 4 + i / 12) % 1, d = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${d * (380 + u * 90 + (i % 3) * 16)} ${-30 - Math.sin(Math.PI * u) * (90 + (i % 4) * 22) + u * 40}) scale(${Math.sin(Math.PI * u) * 1.3})`} d="M0 -14C7 -4 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -4 0 -14Z" fill="#eefaf8" />; })}
        </g>
        <Wv y={738} a={54} L={480} o={(t * 480) % 480} c="#2b88a8" /><Wv y={812} a={50} L={384} o={384 - ((t * 384) % 384)} c="#1c6a8b" />
        {FISH.map((f, i) => { const u = (t + f.p) % 1, x = f.d > 0 ? -120 + u * (W + 240) : W + 120 - u * (W + 240); return <g key={i} transform={`translate(${x} ${f.y + wave(t, 3, f.p) * 9}) scale(${f.d * f.s} ${f.s})`}><path d="M-52 0C-30 -30 20 -30 48 0C20 30 -30 30 -52 0Z" fill="#ffa35c" /><path d={`M-46 0L-84 ${-24 + wave(t, 10, f.p) * 7}L-76 0L-84 ${24 + wave(t, 10, f.p) * 7}Z`} fill="#f4662f" /><circle cx={26} cy={-5} r={5} fill="#0c3a57" /><path d="M-4 -16V16M10 -14V14" stroke="#f4662f" strokeWidth={5} /></g>; })}
        <Wv y={900} a={46} L={640} o={(t * 640) % 640} c="#114f70" /><Wv y={990} a={40} L={480} o={480 - ((t * 480) % 480)} c="#0b3a57" /><circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
