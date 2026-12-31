import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet kota berkabus: dua terminal laser di bumbung bertukar data, kabus lalu melemahkan rasuk. */
const mk = (sd: number, n: number, h0: number, h1: number, w0: number) => { const q = mulberry32(sd), o: {x: number; w: number; h: number; top: number}[] = []; let x = -60; for (let i = 0; i < n && x < W + 60; i++) { const w = w0 * (0.7 + q() * 0.8); o.push({x, w, h: h0 + q() * (h1 - h0), top: Math.floor(q() * 4)}); x += w * (0.96 + q() * 0.16); } return o; };
const L1 = mk(3, 40, 300, 560, 90), L2 = mk(8, 30, 240, 470, 130), L3 = mk(21, 24, 130, 330, 170);
const r0 = mulberry32(187), WIN = Array.from({length: 130}, () => ({b: Math.floor(r0() * 16), a: r0(), y: r0(), p: r0(), k: 1 + Math.floor(r0() * 2)}));
const FOG = Array.from({length: 14}, (_, i) => ({x: r0() * 2900, y: 380 + (i % 7) * 84, rx: 340 + r0() * 380, ry: 46 + r0() * 74, d: i % 2 ? 1 : -1, l: i % 3}));

export const Y187LaserRooftops: React.FC = () => {
  const t = useT();
  const A: [number, number] = [352, 352], B: [number, number] = [1560, 432];
  const row = (b: typeof L1, y: number, c: string) => <g fill={c}>{b.map((q, i) => <g key={i}><rect x={q.x} y={y - q.h} width={q.w + 1} height={q.h + 500} />{q.top === 0 && <path d={`M${q.x + q.w * 0.3} ${y - q.h}V${y - q.h - 36}H${q.x + q.w * 0.7}V${y - q.h}Z`} />}{q.top === 1 && <path d={`M${q.x + q.w * 0.5 - 3} ${y - q.h}V${y - q.h - 80}H${q.x + q.w * 0.5 + 3}V${y - q.h}Z`} />}{q.top === 2 && <path d={`M${q.x} ${y - q.h}L${q.x + q.w} ${y - q.h - 40}V${y - q.h}Z`} />}{q.top === 3 && <g><path d={`M${q.x + q.w * 0.24} ${y - q.h - 20}h${q.w * 0.4}v-36l${-q.w * 0.2} -18l${-q.w * 0.2} 18Z`} /><path d={`M${q.x + q.w * 0.28} ${y - q.h}v-24M${q.x + q.w * 0.6} ${y - q.h}v-24`} stroke={c} strokeWidth={5} /></g>}</g>)}</g>;
  const fog = (l: number, o: number) => FOG.filter((f) => f.l === l).map((f, i) => { const LL = 2900, x = ((f.x + f.d * t * LL) % LL + LL) % LL - 500; return <ellipse key={i} cx={x} cy={f.y + wave(t, 1, i * 0.2) * 10} rx={f.rx} ry={f.ry} fill="url(#fg)" opacity={o} />; });
  const dim = 0.72 + 0.28 * wave(t, 2, 0.1) * wave(t, 3), dx = B[0] - A[0], dy = B[1] - A[1], ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const Unit: React.FC<{p: [number, number]; f: number; h: number}> = ({p, f, h}) => <g transform={`translate(${p[0]} ${p[1]})`}><path d={`M${-9} 24V${h}H9V24ZM${-46} ${h}H46V${h + 14}H${-46}Z`} fill="#0c2226" /><g transform={`rotate(${f > 0 ? ang : ang + 180}) rotate(${wave(t, 1, 0.2) * 0.35})`}><path d="M-86 -36H26L52 -27V27L26 36H-86Q-100 36 -100 20V-20Q-100 -36 -86 -36Z" fill="#0c2226" /><path d="M-78 -26H20" stroke="#4f9a95" strokeWidth={5} strokeLinecap="round" /><ellipse cx={52} rx={10} ry={26} fill="#eafff8" /></g><circle cx={0} cy={-52} r={7} fill="#ff6b5a" opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, f * 0.2))} /><path d="M0 -36V-48" stroke="#0c2226" strokeWidth={6} /></g>;
  return (
    <AbsoluteFill style={{background: '#9fc2bf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f8f92" /><stop offset=".55" stopColor="#b4d0c9" /><stop offset="1" stopColor="#dbe6da" /></linearGradient><radialGradient id="fg"><stop offset="0" stopColor="#e6f0ea" stopOpacity=".9" /><stop offset="1" stopColor="#e6f0ea" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#f2fff8" /><stop offset=".2" stopColor="#5dffc4" stopOpacity=".75" /><stop offset="1" stopColor="#2fe0a0" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1090} cy={250} r={108} fill="#eef4e6" opacity={0.7} />
        {row(L1, 900, '#8fb3b1')}{fog(0, 0.85)}{row(L2, 1010, '#5b8a8b')}{WIN.slice(0, 60).map((w, i) => { const b = L2[w.b % L2.length]; return <rect key={i} x={b.x + 12 + Math.floor(w.a * Math.max(1, (b.w - 30) / 20)) * 20} y={1010 - b.h + 20 + Math.floor(w.y * 14) * 24} width={9} height={13} fill="#e9f7c9" opacity={0.35 + 0.35 * wave(t, w.k, w.p)} />; })}{fog(1, 0.8)}
        {/* rasuk */}
        <g transform={`translate(${A.join(' ')}) rotate(${ang})`}>{[[58, 0.1], [30, 0.18], [12, 0.5], [4, 1]].map(([w, o]) => <rect key={w} x={52} y={-w / 2} width={Math.hypot(dx, dy) - 104} height={w} fill={w < 6 ? '#f4fff9' : '#3df5b0'} opacity={o * dim} />)}{Array.from({length: 7}, (_, i) => { const u = (t * 4 + i / 7) % 1, L = Math.hypot(dx, dy) - 120; return <rect key={i} x={56 + (i % 2 ? 1 - u : u) * L - 32} y={-6 + (i % 2 ? 5 : -5)} width={64} height={6} rx={3} fill="#fff" opacity={Math.sin(Math.PI * u) * 0.95} />; })}{Array.from({length: 40}, (_, i) => { const u = (i * 0.618) % 1, L = Math.hypot(dx, dy) - 120; return <circle key={`p${i}`} cx={56 + u * L + wave(t, 1, u) * 16} cy={Math.sin(TAU * (t * 2 + u * 7)) * 20} r={1.6 + (i % 3)} fill="#d9fff0" opacity={0.35 + 0.4 * wave(t, 3, u)} />; })}</g>
        {[[A, 1], [B, -1]].map(([p, f], i) => { const q = p as [number, number], a = (ang * Math.PI) / 180, s = +f; return <circle key={i} cx={q[0] + Math.cos(a) * 52 * s} cy={q[1] + Math.sin(a) * 52 * s} r={120 + 14 * wave(t, 6, i * 0.3)} fill="url(#gl)" opacity={dim} />; })}
        {fog(2, 0.62)}
        {row(L3, 1080, '#2c5a5e')}
        {/* dua menara utama */}
        <path d="M210 420H500V1100H210Z" fill="#163a3f" /><path d="M230 420V396H330V420ZM420 420V380H480V420Z" fill="#163a3f" /><path d="M1400 500H1740V1100H1400Z" fill="#163a3f" /><path d="M1620 500V456H1716V500ZM1430 500V480H1500V500Z" fill="#163a3f" /><path d="M210 420H500M1400 500H1740" stroke="#4f9a95" strokeWidth={5} />
        <Unit p={A} f={1} h={54} /><Unit p={B} f={-1} h={54} />
        {[[230, 460, 11], [1420, 540, 13]].map(([x, y, n], b) => Array.from({length: n * 11}, (_, i) => { const p = ((i * 0.618 + b * 0.3) % 1); return <rect key={`${b}${i}`} x={x + (i % n) * 23} y={y + Math.floor(i / n) * 50} width={13} height={23} fill={p > 0.55 ? '#d9f5c0' : '#0c2226'} opacity={p > 0.55 ? 0.45 + 0.4 * wave(t, 1 + (i % 2), p * 3) : 0.7} />; }))}
        {/* kabus paling depan + burung */}
        <g opacity={0.5}>{[0, 1, 2].map((i) => { const x = ((i * 960 - t * 2880) % 2880 + 2880) % 2880 - 480; return <ellipse key={i} cx={x} cy={1030} rx={680} ry={96} fill="url(#fg)" />; })}</g>
        {Array.from({length: 7}, (_, i) => { const L = W + 300, x = (((i * 46 + t * L) % L) + L) % L - 150, f = wave(t, 14, i * 0.13) * 11; return <path key={i} d={`M${x - 17} ${190 + Math.abs(i - 3) * 19 - f}Q${x - 6} ${184 + Math.abs(i - 3) * 19} ${x} ${194 + Math.abs(i - 3) * 19}Q${x + 6} ${184 + Math.abs(i - 3) * 19} ${x + 17} ${190 + Math.abs(i - 3) * 19 - f}`} stroke="#163a3f" strokeWidth={4.4} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
