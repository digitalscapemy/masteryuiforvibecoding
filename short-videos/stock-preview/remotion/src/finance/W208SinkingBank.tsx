import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bank tenggelam di laut dakwat gaya cat air: badan senget terumbang-ambing, ombak lapis dan buih. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const blot = (seed: number, n: number, rx: number, ry: number, j: number) => { const r = mulberry32(seed), p = seq(n).map((i) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * j; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; }); let s = ''; p.forEach((q, i) => { const w = p[(i + 1) % n], m = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; s += i ? `Q${q[0]} ${q[1]} ${m[0]} ${m[1]}` : `M${(p[n - 1][0] + q[0]) / 2} ${(p[n - 1][1] + q[1]) / 2}Q${q[0]} ${q[1]} ${m[0]} ${m[1]}`; }); return s + 'Z'; };
const CL = many(3, 13, (r, i) => ({x: r() * W, y: 60 + r() * 330, s: 0.6 + r() * 1.1, d: blot(i + 60, 14, 230, 80, 0.5), o: 0.1 + r() * 0.16, p: r()}));
const SPEC = many(8, 90, (r) => ({x: r() * W, y: r() * H, r: 0.8 + r() * 3, o: r() * 0.22}));
const BUB = many(17, 22, (r) => ({x: 420 + r() * 520, p: r(), k: 1 + Math.floor(r() * 2), s: 4 + r() * 13}));
const sea = (t: number, y: number, a: number, k: number, ph: number) => { let s = `M-20 1100V${y}`; for (let x = -20; x <= 1940; x += 40) s += `L${x} ${(y + Math.sin(TAU * (x / 960 * k - t * 1 + ph)) * a + Math.sin(TAU * (x / 1920 * 5 + t * 2 + ph)) * a * 0.3).toFixed(1)}`; return s + 'V1100Z'; };

export const W208SinkingBank: React.FC = () => {
  const t = useT();
  const bob = wave(t, 1) * 22, tilt = -15 + wave(t, 1, 0.2) * 3.4;
  return (
    <AbsoluteFill style={{background: '#efe9dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#b9bfc6', '#e9e2d2 .55', '#d9c9a6')}{L('s1', 1, '#6f8aa6 0 .75', '#2c4568 1 .95')}{L('s2', 1, '#46658c 0 .72', '#1d3154')}{L('s3', 1, '#2b4771 0 .8', '#101f3d')}
          {L('bk', 1, '#efe3c8', '#c4ab7f .6', '#7c86a0')}{G('ed', '#5b4a36 .8 0', '#5b4a36 1 .28')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {CL.map((c, i) => <g key={i} transform={`translate(${c.x + wave(t, 1, c.p) * 34} ${c.y}) scale(${c.s})`}><path d={c.d} fill="#5d6d84" opacity={c.o} /><path d={c.d} transform="scale(.8) translate(10 -8)" fill="#43536e" opacity={c.o * 0.8} /></g>)}
        <circle cx={1430} cy={330} r={92} fill="#e8b96a" opacity={0.35} /><circle cx={1430} cy={330} r={76} fill="#edc880" opacity={0.55} />
        <path d={sea(t, 640, 12, 2, 0.1)} fill="url(#s1)" opacity={0.75} /><path d={sea(t, 646, 12, 2, 0.1)} fill="none" stroke="#f4efe2" strokeWidth={3} opacity={0.5} />
        <g transform={`translate(700 ${730 + bob}) rotate(${tilt})`}>
          <path d="M-330 -330H330V330H-330Z" fill="#8f8f9a" opacity={0.28} transform="translate(14 8)" />
          <path d="M-318 -300L318 -304L322 320L-320 320Z" fill="#6d6b78" />
          {[-290, -176, -62, 52, 166, 256].map((x, i) => <g key={x}><path d={`M${x - 3} -298Q${x + 2} -100 ${x - 6} 320H${x + 52}Q${x + 44} -100 ${x + 48} -298Z`} fill="url(#bk)" stroke="#57482f" strokeWidth={2.6} /><path d={`M${x + 33} -290Q${x + 30} 0 ${x + 36} 300`} stroke="#7a6847" strokeWidth={9} opacity={0.32} fill="none" /><path d={`M${x + 12} -290Q${x + 10} 0 ${x + 9} 300`} stroke="#7a6847" strokeWidth={2} opacity={0.5} fill="none" /></g>)}
          <path d="M-350 -356Q0 -364 352 -354L350 -298Q0 -304 -348 -298Z" fill="#e8d9b8" stroke="#57482f" strokeWidth={3} /><path d="M-344 -314Q0 -322 344 -314" stroke="#7a6847" strokeWidth={5} fill="none" opacity={0.5} />
          <path d="M-374 -356Q-190 -450 -4 -522Q190 -446 376 -354Q0 -364 -374 -356Z" fill="#efe3c8" stroke="#57482f" strokeWidth={3.4} /><path d="M-280 -372Q-130 -446 -4 -488Q130 -440 284 -370Q0 -378 -280 -372Z" fill="#b99f73" opacity={0.7} /><path d={blot(7, 10, 60, 24, 0.5)} transform="translate(-60 -400)" fill="#8a7450" opacity={0.35} />
          <circle cy={-418} r={28} fill="#efe3c8" stroke="#57482f" strokeWidth={3} />
          <path d="M-4 -520V-640" stroke="#57482f" strokeWidth={6} /><path d={`M-2 -638q46 ${-20 + wave(t, 3) * 12} 92 2t60 ${wave(t, 3, 0.25) * 14}v52q-40 ${16 + wave(t, 3) * 8} -72 0t-80 2Z`} fill="#b4553f" opacity={0.85} />
        </g>
        <path d={sea(t, 742, 20, 2, 0.55)} fill="url(#s2)" /><path d={sea(t, 746, 20, 2, 0.55)} fill="none" stroke="#f4efe2" strokeWidth={5} opacity={0.65} />
        {seq(3).map((i) => { const u = fr(t * 2 + i / 3); return <ellipse key={i} cx={690} cy={800 + bob * 0.4} rx={330 + u * 210} ry={26 + u * 32} fill="none" stroke="#f4efe2" strokeWidth={4} opacity={Math.sin(u * Math.PI) * 0.55} />; })}
        {BUB.map((b, i) => { const u = fr(b.p + t * b.k); return <circle key={i} cx={b.x + wave(t, 2, b.p) * 14} cy={1070 - u * 270} r={b.s * Math.sin(u * Math.PI)} fill="#dfe9ee" opacity={0.42} />; })}
        <path d={sea(t, 880, 24, 1, 0.2)} fill="url(#s3)" opacity={0.92} /><path d={sea(t, 886, 24, 1, 0.2)} fill="none" stroke="#cfdbe2" strokeWidth={4} opacity={0.4} />
        {SPEC.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#3b3a4a" opacity={s.o} />)}
        <rect width={W} height={H} fill="url(#ed)" />
      </svg>
    </AbsoluteFill>
  );
};
