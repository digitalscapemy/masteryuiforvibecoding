import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kereta api kayu mengelilingi trek di permaidani, menembusi gerbang masjid blok. Kotak 3D isometrik disusun ikut kedalaman. */
type V = [number, number, number];
const OX = 1130, OY = 430;
const P = ([x, y, z]: V) => `${(OX + (x - y) * 0.866).toFixed(1)} ${(OY + (x + y) * 0.5 - z).toFixed(1)}`;
const pl = (v: V[]) => 'M' + v.map(P).join('L') + 'Z';
const shade = (c: number[], k: number) => `rgb(${c.map((v) => Math.round(Math.min(255, v * k))).join(' ')})`;
const RED = [226, 76, 60], BLU = [54, 124, 176], YEL = [248, 190, 66], GRN = [82, 160, 110], WOO = [232, 190, 138], CRM = [255, 240, 212], TEA = [44, 148, 140], DRK = [92, 58, 44];
/** Trek segi empat bulat: A×B, jejari r. */
const A = 520, B = 400, RR = 190, SEG = [2 * (A - RR), (Math.PI / 2) * RR, 2 * (B - RR), (Math.PI / 2) * RR], PER = 2 * (SEG[0] + SEG[1] + SEG[2] + SEG[3]);
const track = (s0: number): {p: [number, number]; a: number} => {
  let s = ((s0 % PER) + PER) % PER; const C: [number, number, number][] = [[A - RR, -B + RR, -90], [A - RR, B - RR, 0], [-A + RR, B - RR, 90], [-A + RR, -B + RR, 180]];
  for (let k = 0; k < 4; k++) {
    const L = k % 2 ? SEG[2] : SEG[0], a = k * (Math.PI / 2), d: [number, number] = [Math.cos(a), Math.sin(a)], c = C[k], e: [number, number] = [c[0] + Math.cos((c[2] * Math.PI) / 180) * RR, c[1] + Math.sin((c[2] * Math.PI) / 180) * RR];
    if (s < L) return {p: [e[0] - d[0] * (L - s), e[1] - d[1] * (L - s)], a}; s -= L;
    if (s < SEG[1]) { const q = s / RR, b = (c[2] * Math.PI) / 180 + q; return {p: [c[0] + Math.cos(b) * RR, c[1] + Math.sin(b) * RR], a: a + q}; } s -= SEG[1];
  }
  return {p: [0, 0], a: 0};
};
type Box = {k: string; x: number; y: number; a: number; l: number; w: number; z0: number; z1: number; c: number[]; dx?: number; dy?: number; bias?: number};
const corners = (b: Box, z: number): V[] => { const c = Math.cos(b.a), s = Math.sin(b.a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]): V => { const X = (b.dx ?? 0) + (u * b.l) / 2, Y = (b.dy ?? 0) + (v * b.w) / 2; return [b.x + X * c - Y * s, b.y + X * s + Y * c, z]; }); };
const BoxEl: React.FC<{b: Box}> = ({b}) => {
  const lo = corners(b, b.z0), hi = corners(b, b.z1);
  return <g strokeLinejoin="round">{[0, 1, 2, 3].map((i) => { const j = (i + 1) % 4, n = [lo[j][1] - lo[i][1], -(lo[j][0] - lo[i][0])], len = Math.hypot(n[0], n[1]) || 1; if (n[0] + n[1] <= 0.01) return null; const k = 0.62 + 0.3 * Math.max(0, (n[1] / len) * 0.95 - (n[0] / len) * 0.1); return <path key={i} d={pl([lo[i], lo[j], hi[j], hi[i]])} fill={shade(b.c, k)} stroke={shade(b.c, k)} strokeWidth={1} />; })}<path d={pl(hi)} fill={shade(b.c, 1.06)} stroke={shade(b.c, 1.2)} strokeWidth={1.4} /></g>;
};
const disc = (x: number, y: number, z: number, r: number, c: string, k: string) => <ellipse key={k} cx={OX + (x - y) * 0.866} cy={OY + (x + y) * 0.5 - z} rx={r * 1.2247} ry={r * 0.7071} fill={c} />;
const cyl = (x: number, y: number, z0: number, z1: number, r: number, c: number[], k: string) => { const X = OX + (x - y) * 0.866, Y = OY + (x + y) * 0.5, rx = r * 1.2247, ry = r * 0.7071; return <g key={k}><path d={`M${X - rx} ${Y - z1}V${Y - z0}A${rx} ${ry} 0 0 0 ${X + rx} ${Y - z0}V${Y - z1}Z`} fill={shade(c, 0.86)} /><path d={`M${X + rx * 0.2} ${Y - z1}V${Y - z0 + ry}A${rx} ${ry} 0 0 0 ${X + rx} ${Y - z0}V${Y - z1}Z`} fill={shade(c, 0.66)} /><ellipse cx={X} cy={Y - z1} rx={rx} ry={ry} fill={shade(c, 1.08)} /></g>; };
const dome = (x: number, y: number, z: number, r: number, c: number[], k: string) => { const X = OX + (x - y) * 0.866, Y = OY + (x + y) * 0.5 - z, q = r * 1.2247; return <g key={k} transform={`translate(${X} ${Y}) scale(${q / 60})`}><path d="M-60 0C-74 -58 -22 -72 0 -112C22 -72 74 -58 60 0A60 35 0 0 1 -60 0Z" fill={shade(c, 0.95)} /><path d="M14 33C40 -10 32 -64 0 -112C22 -72 74 -58 60 0A60 35 0 0 1 14 33Z" fill={shade(c, 0.7)} /><path d="M-40 -14C-46 -46 -22 -58 -10 -78" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} /><circle cy={-116} r={7} fill="#f8be42" /><path transform="translate(0 -138)" d="M5 -15A16 16 0 1 0 15 9A13 13 0 1 1 5 -15Z" fill="#f8be42" /></g>; };

export const M473ToyTrain: React.FC = () => {
  const t = useT(), items: {d: number; e: React.ReactNode}[] = [];
  const add = (d: number, e: React.ReactNode) => items.push({d, e});
  const bx = (b: Box) => add(b.x + b.y + (b.bias ?? 0), <BoxEl key={b.k} b={b} />);
  // blok masjid: gerbang di atas trek belakang (sisi atas kiri) + menara
  const gx = -A, gy = 0;
  bx({k: 'g1', x: gx, y: gy - 112, a: 0, l: 130, w: 74, z0: 0, z1: 190, c: CRM}); bx({k: 'g2', x: gx, y: gy + 112, a: 0, l: 130, w: 74, z0: 0, z1: 190, c: CRM, bias: -20}); 
  add(gx + gy + 118, <g key="gt"><BoxEl b={{k: 'gt', x: gx, y: gy, a: 0, l: 140, w: 310, z0: 190, z1: 236, c: WOO}} />{dome(gx, gy, 236, 66, TEA, 'dm')}</g>);
  [[gx, gy - 214], [gx, gy + 214]].forEach(([x, y], i) => add(x + y + 20, <g key={'m' + i}>{cyl(x, y, 0, 250, 32, CRM, 'c')}{cyl(x, y, 250, 270, 42, RED, 'r')}{cyl(x, y, 270, 320, 24, CRM, 'c2')}{dome(x, y, 320, 26, TEA, 'd')}</g>));
  // blok & hadiah di tengah
  bx({k: 'b1', x: -120, y: -60, a: 0.3, l: 120, w: 120, z0: 0, z1: 110, c: BLU}); add(-150, <g key="b1s">{dome(-120, -60, 110, 46, YEL, 'dd')}</g>);
  bx({k: 'b2', x: 150, y: 60, a: -0.25, l: 110, w: 110, z0: 0, z1: 96, c: RED}); bx({k: 'b3', x: 150, y: 60, a: 0.35, l: 84, w: 84, z0: 96, z1: 168, c: YEL, bias: 1}); bx({k: 'b4', x: 40, y: 190, a: 0.5, l: 150, w: 56, z0: 0, z1: 46, c: GRN});
  [[-60, 150, 34, RED], [240, -110, 40, TEA]].forEach(([x, y, r, c], i) => add((x as number) + (y as number), cyl(x as number, y as number, 0, 60 + i * 40, r as number, c as number[], 'cy' + i)));
  // pokok kayu
  [[-300, 180], [330, 230], [A + 170, -240], [170, B + 190], [-A + 60, B + 200]].forEach(([x, y], i) => add(x + y, <g key={'t' + i}>{cyl(x, y, 0, 34, 11, DRK, 'k')}{[[34, 60, 44], [74, 48, 40], [110, 34, 46]].map(([z, r, h], j) => { const X = OX + (x - y) * 0.866, Y = OY + (x + y) * 0.5 - z, rx = r * 1.1; return <g key={j}><path d={`M${X - rx} ${Y}Q${X} ${Y + r * 0.9} ${X + rx} ${Y}L${X} ${Y - h - 34}Z`} fill={shade(GRN, 0.95)} /><path d={`M${X + rx * 0.15} ${Y + r * 0.42}Q${X + rx * 0.7} ${Y + r * 0.3} ${X + rx} ${Y}L${X} ${Y - h - 34}Z`} fill={shade(GRN, 0.7)} /></g>; })}</g>));
  // kereta api
  const S0 = t * PER + 300, bob = (i: number) => 1.5 * wave(t, 20, i * 0.3);
  for (let i = 0; i < 5; i++) {
    const s = S0 - i * 158 - (i ? 16 : 0), {p, a} = track(s), z = 26 + bob(i), base = {x: p[0], y: p[1], a}, d = p[0] + p[1], L = i ? 128 : 150, els: React.ReactNode[] = [];
    const sub = (k: string, dx: number, dy: number, l: number, w: number, z0: number, z1: number, c: number[]) => els.push(<BoxEl key={k} b={{k, ...base, dx, dy, l, w, z0: z0 + bob(i), z1: z1 + bob(i), c}} />);
    [-1, 1].forEach((sd) => [-0.32, 0.32].forEach((f) => { const c = Math.cos(a), sn = Math.sin(a), X = f * L, Y = sd * 40; if (-X * 0 + (-sn * Y + c * Y) * 1 < 0) return; const wx = p[0] + X * c - Y * sn, wy = p[1] + X * sn + Y * c; els.push(disc(wx, wy, 22, 22, '#5c3a2c', `w${sd}${f}`)); }));
    sub('ch', 0, 0, L, 72, 22, 40, DRK);
    if (i === 0) {
      const front = Math.cos(a) + Math.sin(a) > 0;
      const cab = () => { sub('cab', -46, 0, 54, 72, 40, 128, RED); sub('rf', -46, 0, 70, 88, 128, 142, YEL); };
      const boil = () => { sub('bo', 30, 0, 86, 56, 40, 92, BLU); const c = Math.cos(a), sn = Math.sin(a); els.push(cyl(p[0] + 50 * c, p[1] + 50 * sn, 92 + bob(0), 132 + bob(0), 13, DRK, 'ch1'), cyl(p[0] + 50 * c, p[1] + 50 * sn, 132 + bob(0), 142 + bob(0), 20, YEL, 'ch2'), cyl(p[0] + 14 * c, p[1] + 14 * sn, 92 + bob(0), 108 + bob(0), 13, YEL, 'ch3')); };
      if (front) { cab(); boil(); } else { boil(); cab(); }
    } else {
      const cc = [RED, YEL, GRN, TEA][i - 1]; sub('bd', 0, 0, L - 6, 70, 40, 74, cc);
      if (i % 2) { sub('gf', 0, 0, 62, 50, 74, 124, [TEA, RED][(i - 1) / 2]); sub('rb', 0, 0, 14, 52, 74, 126, YEL); } else [-34, 0, 34].forEach((q, j) => { const c = Math.cos(a), sn = Math.sin(a), X = OX + (p[0] + q * c - (p[1] + q * sn)) * 0.866, Y = OY + (p[0] + q * c + p[1] + q * sn) * 0.5 - 86 - bob(i); els.push(<g key={'o' + j}><circle cx={X} cy={Y} r={24} fill={['#ffcf5a', '#ff8d6b', '#fff0d4'][(j + i) % 3]} /><circle cx={X - 7} cy={Y - 8} r={8} fill="#fff" opacity={0.6} /></g>); });
    }
    const st: V[] = corners({k: '', ...base, l: L + 6, w: 78, z0: 0, z1: 0, c: RED}, 0).map((v): V => [v[0] + 16, v[1] - 4, 0]);
    add(-9000 + i, <path key={'s' + i} d={pl(st)} fill="#4a2230" opacity={0.28} />);
    add(d + (Math.abs(p[0] + A) < 60 && Math.abs(p[1]) < 170 ? 6 : 0), <g key={'c' + i}>{els}</g>); void z;
  }
  // asap
  for (let k = 0; k < 9; k++) { const u = (t * 12 + k / 9) % 1, s = S0 - u * (PER / 12) + 40, {p} = track(s), z = 160 + u * 150; add(p[0] + p[1] + 40, <circle key={'sm' + k} cx={OX + (p[0] - p[1]) * 0.866 + 14 * Math.sin(u * 6 + k)} cy={OY + (p[0] + p[1]) * 0.5 - z} r={9 + 25 * u} fill="#fff" opacity={0.8 * (1 - u) * Math.min(1, u * 8)} />); }
  const tl = Array.from({length: 170}, (_, i) => track((i / 170) * PER)), rail = (o: number) => 'M' + tl.map(({p, a}) => P([p[0] - Math.sin(a) * o, p[1] + Math.cos(a) * o, 9])).join('L') + 'Z';
  const rug = (m: number): V[] => [[-A - 260 + m, -B - 250 + m, 0], [A + 260 - m, -B - 250 + m, 0], [A + 260 - m, B + 270 - m, 0], [-A - 260 + m, B + 270 - m, 0]];
  return (
    <AbsoluteFill style={{background: '#e9c79f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6ddb8" /><stop offset="1" stopColor="#d9ab7c" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#fl)" /><g stroke="#b98657" strokeWidth={2.5} opacity={0.35}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${-1300 + i * 180} ${H}L${-1300 + i * 180 + 1870} 0`} />)}</g>
        <g transform="translate(-60 150) scale(.92)">
          <path d={pl(rug(-10))} fill="#7a3b3b" opacity={0.22} transform="translate(14 18)" /><path d={pl(rug(0))} fill="#f3e3cc" /><path d={pl(rug(26))} fill="#3f8f88" /><path d={pl(rug(54))} fill="#f7ead2" /><path d={pl(rug(70))} fill="#f2c9a8" />
          <g fill="none" stroke="#fff6e4" strokeWidth={5} opacity={0.55}>{Array.from({length: 30}, (_, i) => { const x = -A - 60 + (i % 6) * 232, y = -B - 40 + Math.floor(i / 6) * 224; return <path key={i} d={pl(Array.from({length: 16}, (_, q): V => { const a = (q / 16) * TAU, r = q % 2 ? 62 : 84; return [x + Math.cos(a) * r, y + Math.sin(a) * r, 0]; }))} />; })}</g>
          <path d={rail(0)} fill="none" stroke="#7a4b30" strokeWidth={66} strokeLinejoin="round" opacity={0.18} transform="translate(8 16)" /><path d={rail(0)} fill="none" stroke="#d9a468" strokeWidth={64} strokeLinejoin="round" transform="translate(0 7)" /><path d={rail(0)} fill="none" stroke="#f2cd98" strokeWidth={62} strokeLinejoin="round" />
          <g stroke="#c08b52" strokeWidth={4}>{Array.from({length: 64}, (_, i) => { const {p, a} = track((i / 64) * PER); return <path key={i} d={`M${P([p[0] - Math.sin(a) * 36, p[1] + Math.cos(a) * 36, 9])}L${P([p[0] + Math.sin(a) * 36, p[1] - Math.cos(a) * 36, 9])}`} opacity={0.5} />; })}</g>
          <path d={rail(22)} fill="none" stroke="#a8713c" strokeWidth={7} /><path d={rail(-22)} fill="none" stroke="#a8713c" strokeWidth={7} />
          {items.sort((a, b) => a.d - b.d).map((i) => i.e)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
