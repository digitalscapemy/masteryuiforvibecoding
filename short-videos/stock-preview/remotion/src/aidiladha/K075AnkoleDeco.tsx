import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Poster deco Afrika: lembu Ankole bertanduk gergasi simetri, matahari naik di antara tanduk, sinar jalur berputar. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
/** Muka depan haiwan, simetri x=0, dahi ~y -150, muncung ~y 150. e = gerak telinga, j = kunyah. */
const mir = (p: Pt[]): Pt[] => [...p, ...[...p].reverse().map(([x, y]): Pt => [-x, y])];
const flipP = (p: Pt[], s: number): Pt[] => p.map(([x, y]) => [x * s, y]);
const face = (k: 'ram' | 'goat' | 'cow' | 'buffalo' | 'camel', o: {e?: number; j?: number} = {}) => {
  const {e = 0, j = 0} = o, out: {n: string; d: string; s?: number}[] = [];
  const two = (n: string, f: (s: number) => string) => [-1, 1].forEach((s) => out.push({n, d: f(s), s}));
  const jx = j * 9;
  const head: Record<string, Pt[]> = {
    ram: [[24, -150], [66, -122], [80, -62], [66, 10], [50, 80], [44, 124], [22, 148]],
    goat: [[20, -146], [58, -120], [72, -66], [58, 6], [42, 80], [38, 120], [18, 142]],
    cow: [[30, -156], [84, -132], [94, -66], [72, 20], [60, 80], [74, 122], [52, 156], [20, 166]],
    buffalo: [[40, -148], [96, -120], [98, -56], [74, 24], [64, 80], [80, 122], [58, 156], [22, 166]],
    camel: [[18, -120], [52, -104], [66, -52], [54, 0], [56, 50], [64, 96], [44, 130], [14, 142]],
  };
  if (k === 'ram') two('horn', (s) => tube(flipP(Array.from({length: 15}, (_, i): Pt => { const a = -2.35 + i * 0.44, r = 92 - i * 4.4; return [118 + Math.cos(a) * r, -76 + Math.sin(a) * r]; }), s), Array.from({length: 15}, (_, i) => 54 - i * 3.4)));
  if (k === 'goat') two('horn', (s) => tube(flipP([[24, -132], [40, -200], [76, -262], [130, -300]], s), [32, 27, 18, 4]));
  if (k === 'cow') two('horn', (s) => tube(flipP([[62, -138], [116, -168], [150, -218], [146, -272]], s), [34, 30, 20, 4]));
  if (k === 'buffalo') two('horn', (s) => tube(flipP([[56, -128], [130, -124], [206, -150], [250, -216], [236, -280]], s), [48, 48, 38, 24, 4]));
  const E: Record<string, [Pt[], number[]]> = {
    ram: [[[66, -84], [112, -66 + e * 10], [160, -30 + e * 22]], [22, 40, 6]], goat: [[[60, -92], [112, -78 + e * 12], [166, -38 + e * 28]], [22, 44, 6]],
    cow: [[[80, -112], [138, -100 + e * 12], [198, -62 + e * 30]], [26, 56, 7]], buffalo: [[[84, -84], [140, -66 + e * 12], [196, -30 + e * 26]], [24, 52, 7]],
    camel: [[[40, -106], [62, -132 - e * 6], [72, -166 - e * 10]], [20, 30, 6]],
  };
  two('ear', (s) => tube(flipP(E[k][0], s), E[k][1]));
  two('inner', (s) => tube(flipP(E[k][0].map(([x, y]): Pt => [x + 6, y + 3]), s), E[k][1].map((v) => v * 0.5)));
  if (k === 'goat') out.push({n: 'beard', d: curve(mir([[2, 226 + j * 6], [18, 190 + j * 5], [30, 138]]))});
  out.push({n: 'jaw', d: curve(mir(head[k].slice(-3).map(([x, y]): Pt => [x * 0.8, y + 10 + j * 7])).map(([x, y]): Pt => [x + jx, y]))});
  out.push({n: 'head', d: curve(mir(head[k]))});
  const my = k === 'camel' ? 92 : 116, mw = k === 'cow' || k === 'buffalo' ? 68 : k === 'camel' ? 56 : 38, mh = k === 'cow' || k === 'buffalo' ? 44 : 32;
  out.push({n: 'muzzle', d: curve(mir([[mw * 0.5, my - mh], [mw, my - 4], [mw * 0.72, my + mh * 0.75], [mw * 0.2, my + mh]]))});
  two('nostril', (s) => tube(flipP([[mw * 0.34, my - 6], [mw * 0.52, my - 14]], s), [9, 12]));
  const ex = k === 'cow' ? 66 : k === 'buffalo' ? 72 : k === 'camel' ? 48 : 52, ey = k === 'camel' ? -58 : -62;
  two('eye', (s) => `M${s * ex - 13} ${ey}a13 12 0 1 0 26 0a13 12 0 1 0 -26 0Z`);
  two('glint', (s) => `M${s * ex - 1} ${ey - 4}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z`);
  return out;
};
const DG = '#143d33', MG = '#1f5a48', GD = '#e9b23c', CR = '#fbeecb', OR = '#e0702a', BR = '#7a3a1c';
const HN = (s: number, k = 1): string => tube([[s * 54, -140], [s * 150, -170], [s * 270, -270], [s * 326, -430], [s * 290, -590], [s * 214, -690]].map(([x, y]): Pt => [x, y]), [74, 86, 82, 62, 36, 6].map((w) => w * k));
export const K075AnkoleDeco: React.FC = () => {
  const t = useT(), n = 24, rot = (t * 360 * 2) / n * 2, sy = 330 + wave(t, 1, 0.25) * 34, bl = 1 - 0.94 * Math.max(pulse(t, 0.24, 0.011), pulse(t, 0.68, 0.011));
  const FCOL: Record<string, string> = {head: BR, jaw: '#5a2812', muzzle: '#e6a884', ear: '#8f4a26', inner: '#e6a884', nostril: '#3a160a', eye: '#170a05', glint: CR};
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="hn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f3dfb4" /><stop offset=".7" stopColor="#d9b678" /><stop offset="1" stopColor="#5a4028" /></linearGradient><linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd45c" /><stop offset="1" stopColor={OR} /></linearGradient><clipPath id="hL"><path d={HN(1)} /></clipPath><pattern id="gn" width="260" height="260" patternUnits="userSpaceOnUse">{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i * 73) % 260} cy={(i * 119) % 260} r={0.7 + (i % 4) * 0.45} fill={i % 2 ? CR : '#0a1f1a'} opacity={i % 2 ? 0.3 : 0.2} />)}</pattern></defs>
        <rect width={W} height={H} fill={DG} />
        <g transform={`translate(960 ${sy}) rotate(${rot})`}>{Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, w = TAU / n / 4; const p = (r: number, q: number) => `${f1(Math.cos(q) * r)} ${f1(Math.sin(q) * r)}`; return <g key={i}><path d={`M${p(150, a - w * 0.5)}L${p(1500, a - w)}L${p(1500, a + w)}L${p(150, a + w * 0.5)}Z`} fill={i % 2 ? MG : GD} opacity={i % 2 ? 1 : 0.8} /></g>; })}</g>
        {[330, 300].map((r, i) => <circle key={r} cx={960} cy={sy} r={r} fill={i ? DG : GD} />)}{Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, l = Math.max(0, wave(t, 2, -i / 20)); return <circle key={i} cx={960 + Math.cos(a) * 270} cy={sy + Math.sin(a) * 270} r={6 + l * 6} fill={CR} />; })}
        <circle cx={960} cy={sy} r={232} fill="url(#sn)" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={720} y={sy + 40 + i * 32 + wave(t, 1, i * 0.1) * 3} width={480} height={5 + i * 3.4} fill={DG} />)}
        {/* savana berlapis */}
        <path d="M0 800C300 730 620 760 960 770S1620 730 1920 800V1080H0Z" fill={OR} /><path d="M0 860C360 800 700 830 960 836S1560 800 1920 860V1080H0Z" fill="#a8461c" />
        {[[150, 1.25], [380, 0.8], [1540, 0.8], [1770, 1.25]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${822 - (s as number) * 8}) scale(${s})`}><path d="M-9 0C-6 -70 -16 -110 -46 -150L-36 -158C-14 -126 -2 -110 2 -84C6 -116 26 -140 52 -160L60 -150C32 -124 14 -80 12 0Z" fill={DG} /><path d={`M-150 -146C-140 -196 -70 -214 0 -210C80 -216 150 -196 156 -146C90 -128 -80 -126 -150 -146Z`} fill={MG} transform={`translate(${wave(t, 1, i * 0.2) * 5} 0)`} /><path d="M-120 -168C-60 -196 40 -198 110 -178" stroke={GD} strokeWidth={6} fill="none" opacity={0.7} /></g>)}
        {/* badan */}
        <path d="M730 720C610 780 540 920 520 1100H1400C1380 920 1310 780 1190 720Z" fill={BR} /><path d="M960 700V1100H1400C1380 920 1310 780 1190 720Z" fill="#5a2812" opacity={0.6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${880 + i * 8} ${860 + i * 46}Q960 ${910 + i * 50} ${1040 - i * 8} ${860 + i * 46}`} stroke="#4a1f0c" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />)}<path d="M640 800C600 860 580 950 570 1080M1280 800C1320 860 1340 950 1350 1080" stroke={GD} strokeWidth={7} fill="none" opacity={0.8} />
        <g transform={`translate(960 ${742 + wave(t, 2) * 3}) rotate(${wave(t, 1) * 1.3})`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d={HN(1)} fill="#0a1f1a" opacity={0.35} transform="translate(12 14)" /><path d={HN(1)} fill="url(#hn)" stroke="#33190c" strokeWidth={6} /><g clipPath="url(#hL)">{Array.from({length: 26}, (_, i) => { const y = -160 - i * 21, sh = pulse(t, 0.1 + i * 0.03, 0.05); return <path key={i} d={`M40 ${y + 18}Q200 ${y - 26} 400 ${y + 30}`} stroke={sh > 0.3 ? '#fff8dc' : '#a8834e'} strokeWidth={5 + sh * 6} fill="none" opacity={0.62} />; })}</g></g>)}
          <g transform="scale(1.32)">{face('cow', {e: wave(t, 3) + pulse(t, 0.45, 0.02) * 2.5, j: 0.5 + 0.5 * wave(t, 5)}).filter((p) => p.n !== 'horn').map((p, i) => <path key={i} d={p.d} fill={FCOL[p.n]} transform={p.n === 'eye' || p.n === 'glint' ? `translate(0 ${-62 * (1 - bl)}) scale(1 ${bl})` : undefined} />)}
            <path d="M0 -154C44 -152 90 -128 92 -64C84 0 62 60 68 100C40 70 20 40 0 40Z" fill="#33140a" opacity={0.32} /><path d="M0 -130L26 -70L0 40L-26 -70Z" fill={GD} /><path d="M0 -104L14 -68L0 0L-14 -68Z" fill={DG} />{[-1, 1].map((s) => <path key={s} d={`M${s * 46} -96Q${s * 66} -108 ${s * 90} -92`} stroke="#33140a" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>
        </g>
        {/* rumput tajam */}
        {Array.from({length: 66}, (_, i) => { const x = i * 30 - 10, h = 110 + ((i * 53) % 90) - Math.max(0, 1 - Math.abs(x - 960) / 420) * 70, s = wave(t, 2, -x / 1100) * 16; return <path key={i} d={`M${x - 11} 1090L${f1(x + s)} ${1086 - h}L${x + 11} 1090Z`} fill={[DG, MG, GD][i % 5 === 0 ? 2 : i % 2]} />; })}
        <rect width={W} height={H} fill="url(#gn)" /><rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={GD} strokeWidth={8} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={CR} strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
