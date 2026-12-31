import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon retrowave: kaki langit yang bangunannya rak pelayan; lebuh cahaya meluncur ke arah penonton. */
const r0 = mulberry32(189), HZ = 660;
const mk = (n: number, h0: number, h1: number, w0: number) => { const o: {x: number; w: number; h: number; c: string}[] = []; let x = -30; for (let i = 0; i < n; i++) { const w = w0 * (0.8 + r0() * 0.6), m = 1 - Math.abs(x + w / 2 - W / 2) / (W * 0.62); o.push({x, w, h: (h0 + r0() * (h1 - h0)) * (0.45 + 0.75 * Math.max(0, m)), c: ['#ff3fb4', '#33e6ff', '#a45bff'][Math.floor(r0() * 3)]}); x += w + 8; } return o.filter((b) => b.x < W + 20); };
const B1 = mk(40, 150, 330, 74), B2 = mk(26, 200, 460, 106);
const ST = Array.from({length: 110}, () => ({x: r0() * W, y: r0() * 420, s: 0.7 + r0() * 1.7, p: r0(), k: 1 + Math.floor(r0() * 3)}));

export const Y189RackSkyline: React.FC = () => {
  const t = useT();
  const px = (x: number, z: number): [number, number] => [W / 2 + (x * 520) / z, HZ + 420 / z];
  return (
    <AbsoluteFill style={{background: '#12052b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0322" /><stop offset=".6" stopColor="#3a0f63" /><stop offset="1" stopColor="#b02a86" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1070" /><stop offset=".25" stopColor="#1a0740" /><stop offset="1" stopColor="#090218" /></linearGradient><radialGradient id="hg"><stop offset="0" stopColor="#ff62c2" stopOpacity=".75" /><stop offset="1" stopColor="#ff62c2" stopOpacity="0" /></radialGradient>
          <linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b0b42" /><stop offset="1" stopColor="#0b0424" /></linearGradient><linearGradient id="tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33e6ff" stopOpacity="0" /><stop offset="1" stopColor="#d9fbff" /></linearGradient>
        </defs>
        <rect width={W} height={HZ + 2} fill="url(#sk)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={0.5 + 0.4 * wave(t, s.k, s.p)} />)}
        <ellipse cx={960} cy={HZ} rx={1100} ry={340} fill="url(#hg)" />
        {/* rasuk carian dan denyut antara menara */}
        {[-1, 1].map((d) => <path key={d} transform={`rotate(${d * (18 + wave(t, 1, d * 0.2) * 12)} ${960 + d * 330} ${HZ})`} d={`M${960 + d * 330 - 5} ${HZ}L${960 + d * 330 - 70} -260H${960 + d * 330 + 70}L${960 + d * 330 + 5} ${HZ}Z`} fill="#33e6ff" opacity={0.1} />)}
        <g opacity={0.75}>{B1.map((b, i) => <g key={i}><rect x={b.x} y={HZ - b.h} width={b.w} height={b.h} fill="#2b0f58" />{Array.from({length: Math.floor((b.h - 12) / 20)}, (_, k) => <rect key={k} x={b.x + 9} y={HZ - b.h + 11 + k * 20} width={b.w - 18} height={5} rx={2} fill={b.c} opacity={0.2 + 0.45 * Math.max(0, wave(t, 2, i * 0.17 - k * 0.06))} />)}</g>)}</g>
        {B2.map((b, i) => { const n = Math.floor((b.h - 24) / 36); return <g key={i}><rect x={b.x} y={HZ - b.h} width={b.w} height={b.h} fill="url(#b2)" /><path d={`M${b.x} ${HZ}V${HZ - b.h}H${b.x + b.w}V${HZ}`} fill="none" stroke={b.c} strokeWidth={12} opacity={0.18} /><path d={`M${b.x} ${HZ}V${HZ - b.h}H${b.x + b.w}V${HZ}`} fill="none" stroke={b.c} strokeWidth={3.4} />
          {Array.from({length: n}, (_, k) => { const y = HZ - b.h + 16 + k * 36, up = Math.max(0, wave(t, 3, i * 0.21 + k * 0.05)); return <g key={k}><rect x={b.x + 11} y={y} width={b.w - 22} height={25} rx={4} fill="#0a0322" stroke={b.c} strokeWidth={1.6} strokeOpacity={0.6} /><rect x={b.x + 18} y={y + 9} width={(b.w - 60) * (0.35 + 0.65 * up)} height={7} rx={3} fill={b.c} opacity={0.8} />{[0, 1].map((q) => <circle key={q} cx={b.x + b.w - 32 + q * 12} cy={y + 12.5} r={3.6} fill={(i + k + q) % 5 ? '#33e6ff' : '#ffe14d'} opacity={0.25 + 0.75 * Math.max(0, wave(t, 4 + ((k + q) % 4), i * 0.3 + k * 0.17))} />)}</g>; })}
          {i % 3 === 1 && <g><path d={`M${b.x + b.w / 2} ${HZ - b.h}v-58`} stroke={b.c} strokeWidth={4} /><circle cx={b.x + b.w / 2} cy={HZ - b.h - 62} r={7} fill="#ff4d6d" opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, i * 0.2))} /></g>}</g>; })}
        {/* lantai */}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#fl)" /><path d={`M0 ${HZ}H${W}`} stroke="#ffb3e6" strokeWidth={5} />
        {Array.from({length: 27}, (_, i) => { const x = (i - 13) * 0.62; return <path key={i} d={`M${px(x, 30).join(' ')}L${px(x, 0.8).join(' ')}`} stroke="#a45bff" strokeWidth={2.4} opacity={0.55} />; })}{Array.from({length: 18}, (_, i) => { const z = 0.8 + ((((i - t * 12) % 18) + 18) % 18) * 0.62, y = HZ + 420 / z; return y < H + 20 ? <path key={i} d={`M0 ${y}H${W}`} stroke="#ff3fb4" strokeWidth={Math.min(5, 4.4 / z + 0.8)} opacity={Math.min(0.85, 2.2 / z)} /> : null; })}
        {/* jejak kereta cahaya */}
        <path d={`M${px(-0.98, 30).join(' ')}L${px(-0.98, 0.8).join(' ')}L${px(0.98, 0.8).join(' ')}L${px(0.98, 30).join(' ')}Z`} fill="#0b0424" opacity={0.8} />
        {Array.from({length: 12}, (_, i) => { const ln = [-0.7, -0.25, 0.25, 0.7][i % 4], u = (t * (2 + (i % 2)) + i * 0.618) % 1, away = ln > 0, v = away ? 1 - u : u, z = 0.7 / (0.024 + v * v * 0.98), z2 = z * 1.5, a = px(ln, z), b = px(ln, z2), c = away ? '#ff3fb4' : '#33e6ff', w = 22 / z; return <g key={i} opacity={Math.min(1, u * 8, (1 - u) * 8)}><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={w * 2.6} opacity={0.2} strokeLinecap="round" /><path d={`M${a.join(' ')}L${b.join(' ')}`} stroke={c} strokeWidth={w} strokeLinecap="round" /><circle cx={a[0]} cy={a[1]} r={w * 0.62} fill="#fff" /></g>; })}
        {[-0.98, 0.98].map((x) => <path key={x} d={`M${px(x, 30).join(' ')}L${px(x, 0.8).join(' ')}`} stroke="#33e6ff" strokeWidth={5} />)}
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1, x = 220 + ((i * 397) % 1500); return <path key={i} d={`M${x} ${HZ - 120 - u * 460}v-60`} stroke="url(#tc)" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(TAU * u / 2) * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
