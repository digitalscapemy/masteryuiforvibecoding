import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Ragum bengkel menghimpit blok carta hijau hingga merah dan nipis, kemudian dilepaskan. */
const r = mulberry32(31);
const GR = Array.from({length: 34}, () => ({x: r() * W, w: 100 + r() * 500, y: 860 + r() * 215, o: 0.1 + r() * 0.25, s: 2 + r() * 4}));
const PEG = Array.from({length: 12 * 5}, (_, i) => ({x: 90 + (i % 12) * 158, y: 60 + Math.floor(i / 12) * 130}));
export const W022ViseSqueeze: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), q = u * u * (3 - 2 * u), gap = 420 - 250 * q, L = 640, X = L + gap, turn = q * 1080, jit = q > 0.8 ? wave(t, 60) * 3 * (q - 0.8) * 5 : 0;
  const w = gap, h = 250 + 130 * q, cy = 470, mix = (a: number, b: number) => Math.round(a + (b - a) * q), col = `rgb(${mix(46, 226)},${mix(184, 62)},${mix(132, 54)})`, dk = `rgb(${mix(18, 140)},${mix(110, 20)},${mix(78, 24)})`;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#596a72 0%, #42525a 60%, #2f3c43 79%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w22s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa6b8" /><stop offset=".12" stopColor="#4f6e8a" /><stop offset=".7" stopColor="#2c4a66" /><stop offset="1" stopColor="#1a2f44" /></linearGradient>
          <linearGradient id="w22m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f7a80" /><stop offset=".25" stopColor="#f2f5f6" /><stop offset=".55" stopColor="#9aa6ac" /><stop offset="1" stopColor="#424c52" /></linearGradient>
          <linearGradient id="w22j" x1="0" x2="1"><stop offset="0" stopColor="#d5dde1" /><stop offset=".5" stopColor="#a3afb5" /><stop offset="1" stopColor="#6c777d" /></linearGradient>
          <linearGradient id="w22w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c08a55" /><stop offset=".12" stopColor="#a06f40" /><stop offset="1" stopColor="#5f3c20" /></linearGradient>
          <radialGradient id="w22l" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffe9bd" stopOpacity=".4" /><stop offset="1" stopColor="#ffe9bd" stopOpacity="0" /></radialGradient>
          <radialGradient id="w22h"><stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        {PEG.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={8} fill="#25313a" opacity={0.5} />)}
        <ellipse cx={900} cy={330} rx={1100} ry={640} fill="url(#w22l)" />
        <rect y={845} width={W} height={240} fill="url(#w22w)" /><rect y={845} width={W} height={9} fill="#e0b27c" />
        {GR.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.w / 2} ${6} ${g.w} 0`} stroke="#3b2210" strokeWidth={g.s} opacity={g.o} fill="none" />)}
        <ellipse cx={800} cy={872} rx={560} ry={34} fill="url(#w22h)" />
        <g transform={`translate(${jit} 0)`}>
          <rect x={L - 30} y={690} width={860} height={62} rx={8} fill="url(#w22m)" />
          <path d={`M${L - 330} 860V800q0 -46 60 -56l70 -14V360q0 -62 60 -62h110q28 0 28 28V700h170q60 0 90 50l52 110Z`} fill="url(#w22s)" /><path d={`M${L - 200} 730V366q0 -56 58 -56h108`} fill="none" stroke="#c6d8e6" strokeWidth={5} opacity={0.6} />
          {[-270, 200].map((x) => <g key={x}><circle cx={L + x} cy={822} r={22} fill="url(#w22m)" /><path d={`M${L + x - 10} 812l20 20M${L + x + 10} 812l-20 20`} stroke="#3a444a" strokeWidth={5} /></g>)}
          <rect x={L - 40} y={322} width={40} height={300} rx={5} fill="url(#w22j)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${L - 40} ${340 + i * 24}l40 -12`} stroke="#59646a" strokeWidth={4} />)}
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${L - 170} ${420 + i * 38}h90`} stroke="#122434" strokeWidth={7} strokeLinecap="round" opacity={0.35} />)}
        </g>
        <g transform={`translate(${L + w / 2} ${cy}) `}>
          <rect x={-10} y={-h / 2 - 82 - 24 * q} width={20} height={h + 164 + 48 * q} rx={6} fill={dk} />
          <path d={`M${-w / 2} ${-h / 2 + 20 * q}Q0 ${-h / 2 - 46 * q} ${w / 2} ${-h / 2 + 20 * q}V${h / 2 - 20 * q}Q0 ${h / 2 + 46 * q} ${-w / 2} ${h / 2 - 20 * q}Z`} fill={col} stroke={dk} strokeWidth={6} />
          <path d={`M${-w / 2 + 18} ${-h / 2 + 24 + 14 * q}Q0 ${-h / 2 + 22 - 40 * q} ${w / 2 - 18} ${-h / 2 + 24 + 14 * q}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.45} />
          {[-1, 0, 1].map((k) => <path key={k} d={`M${k * w * 0.26} ${-h * 0.36}q${22 * (k || 0.6)} ${h * 0.2} ${-6 * k} ${h * 0.36}t${10 * k} ${h * 0.34}`} stroke={dk} strokeWidth={6} fill="none" opacity={Math.max(0, q - 0.45) * 1.6} strokeLinecap="round" />)}
        </g>
        <g transform={`translate(${X + jit} 0)`}>
          <rect x={0} y={322} width={40} height={300} rx={5} fill="url(#w22j)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${328 + i * 24}l40 12`} stroke="#59646a" strokeWidth={4} />)}
          <path d="M36 326q0 -28 28 -28h70q62 0 62 62V716q0 62 -62 62H64q-28 0 -28 -28Z" fill="url(#w22s)" /><path d="M66 310h66q54 0 54 54" fill="none" stroke="#c6d8e6" strokeWidth={5} opacity={0.6} />
          <rect x={190} y={690} width={150} height={52} fill="url(#w22m)" />{Array.from({length: 9}, (_, i) => { const k = (i * 18 + (turn / 360) * 18) % 162; return <path key={i} d={`M${194 + k * 0.86} 690l10 52`} stroke="#3d474c" strokeWidth={5} />; })}
          <circle cx={352} cy={716} r={46} fill="url(#w22s)" /><g transform={`translate(352 716)`}>{(() => { const c = Math.cos((turn * Math.PI) / 180 + 0.5), y = 190 * c; return <g><path d={`M0 ${-y}L0 ${y}`} stroke="#7d8a91" strokeWidth={22} strokeLinecap="round" /><path d={`M-4 ${-y}L-4 ${y}`} stroke="#eef3f5" strokeWidth={6} strokeLinecap="round" opacity={0.7} /><circle cy={-y} r={21 + 5 * Math.sin((turn * Math.PI) / 180 + 0.5)} fill="#b8473a" /><circle cy={y} r={21 - 5 * Math.sin((turn * Math.PI) / 180 + 0.5)} fill="#b8473a" /></g>; })()}<circle r={20} fill="#c9d3d8" /></g>
        </g>
        {Array.from({length: 14}, (_, i) => { const k = pulse(t, 0.44 + (i % 5) * 0.03, 0.035), a = (i / 14) * TAU, d = 150 + 170 * (1 - k); return <path key={i} d={`M${L + w / 2 + Math.cos(a) * d * 0.8} ${cy + Math.sin(a) * d * 1.3}l${Math.cos(a) * 44} ${Math.sin(a) * 44}`} stroke="#ffd28a" strokeWidth={8} strokeLinecap="round" opacity={k * 0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
