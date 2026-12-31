import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Parlor susu berputar, isometrik: 16 petak, pentas maju 2 petak setiap loop, lembu masuk dari lorong depan kiri dan undur keluar. */
const N = 16, R = 330, RO = 440, CX = 1190, CY = 560;
type P3 = [number, number, number];
const pr = ([x, y, z]: P3): [number, number] => [CX + (x - y) * 0.866, CY + (x + y) * 0.5 - z];
const pt = (p: P3) => pr(p).map((v) => v.toFixed(1)).join(' ');
const poly = (ps: P3[]) => 'M' + ps.map(pt).join('L') + 'Z';
const ring = (r: number, z: number, n = 72): P3[] => Array.from({length: n}, (_, i) => [r * Math.cos((i / n) * TAU), r * Math.sin((i / n) * TAU), z]);
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const TH = (s: number) => (s / N) * TAU + TAU * 0.27; // sudut petak s

/** Lembu kapsul: paksi kepala ikut arah h. */
const Cow: React.FC<{x: number; y: number; z: number; h: number; s: number; brown: boolean; milk: boolean; walk: number}> = ({x, y, z, h, s, brown, milk, walk}) => {
  const c = Math.cos(h), n = Math.sin(h);
  const L = (f: number, sd: number, up: number): P3 => [x + f * c - sd * n, y + f * n + sd * c, z + up];
  const a = brown ? ['#8c4a22', '#b96a35', '#d98b52', '#f6e4cd'] : ['#b8bfc4', '#e9ecec', '#ffffff', '#2c2f36'];
  const ln = (p: P3, q: P3, w: number, col: string, k?: string) => <path key={k} d={`M${pt(p)}L${pt(q)}`} stroke={col} strokeWidth={w} strokeLinecap="round" />;
  const g = (i: number) => Math.sin(TAU * (s * 3 + i * 0.5)) * 9 * walk;
  const front = c + n > 0; // kepala menghala penonton
  const head = <g key="h">{ln(L(50, 0, 66), L(74, 0, 74), 26, a[0])}{ln(L(50, 0, 69), L(74, 0, 78), 21, a[1])}
    {ln(L(80, -15, 86), L(80, 15, 86), 8, a[3])}{ln(L(78, 0, 78), L(98, 0, 66), 22, a[1])}{ln(L(78, 0, 81), L(94, 0, 71), 13, brown ? a[2] : '#fff')}{ln(L(99, 0, 64), L(103, 0, 62), 17, '#e8a596')}</g>;
  const body = <g key="b">{ln(L(-42, 0, 54), L(40, 0, 54), 54, a[0])}{ln(L(-42, 0, 59), L(40, 0, 59), 45, a[1])}{ln(L(-38, 0, 68), L(36, 0, 68), 22, a[2])}
    {ln(L(-26, 6, 66), L(-12, 2, 68), 25, a[3])}{ln(L(16, -7, 68), L(23, -7, 69), 21, a[3])}{ln(L(-48, 10, 52), L(-47, 10, 50), 17, a[3])}</g>;
  return (
    <g fill="none">
      <path d={poly(ring(1, 0, 20).map(([u, v]) => L(u * 66, v * 34, 0.5)))} fill="#123236" opacity={0.24} />
      {[[-40, -14, 0], [-40, 14, 1], [36, -14, 1], [36, 14, 0]].map(([f, d, p], i) => <g key={i}>{ln(L(f, d, 44), L(f + g(p), d, 7), 13, i % 2 ? a[1] : a[0])}{ln(L(f + g(p), d, 6), L(f + g(p), d, 4), 14, '#4b3a35')}</g>)}
      {milk ? <g>{ln(L(-22, 0, 30), L(-22, 0, 26), 24, '#f0a9a0')}{ln(L(-22, 4, 22), L(-22, 4, 8), 9, '#3a5660')}{ln(L(-26, -6, 22), L(-26, -6, 8), 9, '#3a5660')}</g> : null}
      {front ? [body, head] : [head, body]}
      {ln(L(-62, 0, 62), L(-72, 5 * Math.sin(TAU * s * 2), 28), 5, a[1])}
    </g>
  );
};

export const F002MilkingCarousel: React.FC = () => {
  const t = useT(), s0 = 2 * t;
  const items: {k: number; el: React.ReactNode}[] = [];
  const key = (x: number, y: number) => x + y;
  // petak + paip + lembu
  for (let j = 0; j < N; j++) {
    const s = j + s0, th = TH(s), c = Math.cos(th), n = Math.sin(th), th2 = TH(s + 0.5), c2 = Math.cos(th2), n2 = Math.sin(th2);
    const q = (r: number, z: number): P3 => [r * c2, r * n2, z];
    items.push({k: key(R * c2, R * n2) + 4, el: <g key={'d' + j} fill="none" strokeLinecap="round">
      <path d={`M${pt(q(246, 24))}L${pt(q(246, 100))}L${pt(q(424, 78))}L${pt(q(424, 24))}M${pt(q(246, 62))}L${pt(q(424, 52))}`} stroke="#5b7f86" strokeWidth={9} />
      <path d={`M${pt(q(246, 26))}L${pt(q(246, 102))}L${pt(q(424, 80))}L${pt(q(424, 26))}M${pt(q(246, 64))}L${pt(q(424, 54))}`} stroke="#dff0ee" strokeWidth={4} /></g>});
    // tiub susu dari petak ke tangki tengah
    const a: P3 = [250 * c, 250 * n, 30], b: P3 = [170 * c, 170 * n, 118], d: P3 = [92 * c, 92 * n, 118];
    const path = `M${pt(a)}Q${pt([205 * c, 205 * n, 128])} ${pt(b)}L${pt(d)}`;
    items.push({k: key(170 * c, 170 * n), el: <g key={'p' + j} fill="none"><path d={path} stroke="#9cc6c8" strokeWidth={13} strokeLinecap="round" /><path d={path} stroke="#e9f7f5" strokeWidth={8} /><path d={path} stroke="#fff" strokeWidth={7} pathLength={100} strokeDasharray="12 13" strokeDashoffset={-100 * t} /></g>});
  }
  for (let j = -7; j < 22; j++) {
    const s = j + s0; // s: -7..0 lorong masuk, 1..13 menaiki, 13..14.4 undur, kemudian keluar
    let x: number, y: number, h: number, z = 24, walk = 0;
    if (s < 1) { const th = TH(1), r = R + (1 - s) * 168; x = r * Math.cos(th); y = r * Math.sin(th); h = th + Math.PI; walk = 1; z = 24 * (1 - sm(RO, RO + 60, r)); }
    else if (s < 13) { const th = TH(s); x = R * Math.cos(th); y = R * Math.sin(th); h = th + Math.PI; }
    else { const th = TH(13), r = R + (s - 13) * 190; x = r * Math.cos(th); y = r * Math.sin(th); h = th + Math.PI + sm(14.2, 15.4, s) * Math.PI; walk = 1; z = 24 * (1 - sm(RO, RO + 60, r)); }
    if (s > 20 || s < -7) continue;
    items.push({k: key(x, y), el: <Cow key={'c' + j} x={x} y={y} z={z} h={h} s={s} brown={((j % 2) + 2) % 2 === 0} milk={s > 2.6 && s < 12.2} walk={walk} />});
  }
  items.push({k: 0, el: <g key="tank">
    <path d={poly(ring(96, 24, 40))} fill="#4e7a80" />
    <path d={`M${pr([0, 0, 24])[0] - 112} ${CY - 24}V${CY - 190}A112 62 0 0 0 ${CX + 112} ${CY - 190}V${CY - 24}A112 62 0 0 1 ${CX - 112} ${CY - 24}Z`} fill="url(#f2steel)" />
    <path d={`M${CX - 112} ${CY - 122}A112 62 0 0 0 ${CX + 112} ${CY - 122}v-26A112 62 0 0 1 ${CX - 112} ${CY - 148}Z`} fill="#f0b54a" />
    <ellipse cx={CX} cy={CY - 190} rx={112} ry={62} fill="#cfe3e4" /><ellipse cx={CX} cy={CY - 192} rx={92} ry={50} fill="#87a9ae" />
    <ellipse cx={CX} cy={CY - 178 - 4 * wave(t, 2)} rx={84} ry={42} fill="#fffdf6" />
    {[0, 0.5].map((p) => { const k = (2 * t + p) % 1; return <ellipse key={p} cx={CX} cy={CY - 178} rx={84 * k} ry={42 * k} fill="none" stroke="#cfe0de" strokeWidth={5 * (1 - k)} />; })}
  </g>});
  items.sort((a, b) => a.k - b.k);
  const lane = (th: number, from: number, to: number, w: number, z = 0): P3[] => { const c = Math.cos(th), n = Math.sin(th); return [[from * c - w * n, from * n + w * c, z], [to * c - w * n, to * n + w * c, z], [to * c + w * n, to * n - w * c, z], [from * c + w * n, from * n - w * c, z]]; };
  const rail = (th: number, sd: number) => { const c = Math.cos(th), n = Math.sin(th), q = (r: number, z: number): P3 => [r * c - sd * n, r * n + sd * c, z];
    const ps = Array.from({length: 13}, (_, i) => 480 + i * 100);
    return <g stroke="#f7fbf9" strokeWidth={6} strokeLinecap="round" fill="none">{ps.map((r) => <path key={r} d={`M${pt(q(r, 0))}L${pt(q(r, 66))}`} />)}<path d={`M${pt(q(480, 64))}L${pt(q(1680, 64))}M${pt(q(480, 34))}L${pt(q(1680, 34))}`} /></g>; };
  return (
    <AbsoluteFill style={{background: '#a9d6cd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f2bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9ebe0" /><stop offset="1" stopColor="#84bdb8" /></linearGradient>
          <linearGradient id="f2steel"><stop offset="0" stopColor="#6d969c" /><stop offset="0.35" stopColor="#eef8f7" /><stop offset="0.6" stopColor="#b8d3d4" /><stop offset="1" stopColor="#557c84" /></linearGradient>
          <linearGradient id="f2side"><stop offset="0" stopColor="#3f7480" /><stop offset="0.4" stopColor="#7fb0b5" /><stop offset="1" stopColor="#2d5a66" /></linearGradient>
          <radialGradient id="f2sh"><stop offset="0.7" stopColor="#1d4a50" stopOpacity="0.4" /><stop offset="1" stopColor="#1d4a50" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f2bg)" />
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M${pt([-1500 + i * 120, -1600, 0])}L${pt([-1500 + i * 120, 1900, 0])}M${pt([-1600, -1500 + i * 120, 0])}L${pt([1900, -1500 + i * 120, 0])}`} stroke="#fff" strokeWidth={2} opacity={0.2} />)}
        <path d={poly(lane(TH(1), 430, 1700, 76))} fill="#e8d8b4" /><path d={poly(lane(TH(13), 430, 1700, 76))} fill="#e8d8b4" />
        <ellipse cx={CX + 20} cy={CY + 40} rx={660} ry={380} fill="url(#f2sh)" />
        {/* parit + pentas */}
        <path d={poly(ring(RO + 36, 0))} fill="#6ea7a8" /><path d={poly(ring(RO + 14, 0))} fill="#39656e" />
        <path d={`M${CX - RO * 1.2247} ${CY - 24}v20A${RO * 1.2247} ${RO * 0.7071} 0 0 0 ${CX + RO * 1.2247} ${CY - 4}v-20Z`} fill="url(#f2side)" />
        <path d={poly(ring(RO, 24))} fill="#dcefe9" /><path d={poly(ring(RO - 14, 24))} fill="#b7d8d3" /><path d={poly(ring(236, 24))} fill="#8dbdbb" /><path d={poly(ring(222, 24))} fill="#cfe6e0" />
        {Array.from({length: N * 2}, (_, i) => { const a = TH(i / 2 + s0); return <path key={i} d={`M${pt([(RO - 10) * Math.cos(a), (RO - 10) * Math.sin(a), 24])}L${pt([(RO + 1) * Math.cos(a), (RO + 1) * Math.sin(a), 24])}`} stroke={i % 2 ? '#f0b54a' : '#2f6670'} strokeWidth={10} />; })}
        {rail(TH(1), 84)}{rail(TH(13), 84)}
        {items.map((i) => i.el)}
        {rail(TH(1), -84)}{rail(TH(13), -84)}
      </svg>
    </AbsoluteFill>
  );
};
