import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster perjalanan vintaj: kereta api wap membawa gerabak lembu melintas jambatan kekuda tinggi; asap bergulung, lembah bergeser. */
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
const Y = 610, P = 1920, FC = [{head: '#fff1d6', jaw: '#e0c9a0', muzzle: '#f0b49c', ear: '#e0c9a0', inner: '#f0b49c', horn: '#8a6a4a', nostril: '#6b3a30', eye: '#1c1412', glint: '#fff'}, {head: '#a85a30', jaw: '#7f4020', muzzle: '#f3d9b4', ear: '#8f4a26', inner: '#f0b49c', horn: '#f3e3c0', nostril: '#5a2a1c', eye: '#1c1412', glint: '#fff'}, {head: '#3a3038', jaw: '#2a222a', muzzle: '#c9b8b0', ear: '#4a3e48', inner: '#a88a88', horn: '#e0c9a0', nostril: '#1c1412', eye: '#f7d27c', glint: '#1c1412'}] as Record<string, string>[];
export const K062CattleTrain: React.FC = () => {
  const t = useT(), R = 40, jig = wave(t, 20) * 1.4;
  const rep = (k: number, el: React.ReactNode) => [0, 1].map((i) => <g key={i} transform={`translate(${f1(i * P - ((t * k) % 1) * P)} 0)`}>{el}</g>);
  const wheel = (x: number, r = R) => <g key={x} transform={`translate(${x} ${Y - r}) rotate(${t * Math.round((P * 2) / (TAU * r)) * 360})`}><circle r={r} fill="#22303a" /><circle r={r - 9} fill="none" stroke="#e9dcc0" strokeWidth={4} />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d={`M${-r + 8} 0H${r - 8}`} stroke="#e9dcc0" strokeWidth={5} />)}<circle r={8} fill="#d8542f" /></g>;
  const wagon = (x: number, i: number) => <g key={i} transform={`translate(${x} ${jig * (i % 2 ? 1 : -1)})`}><rect x={-170} y={Y - 92} width={340} height={22} fill="#22303a" /><rect x={-164} y={Y - 268} width={328} height={178} fill={['#c8462b', '#e0862f', '#2f7f78'][i % 3]} />{[-98, 0, 98].map((q, k) => <g key={q} transform={`translate(${q} ${Y - 196 + wave(t, 2, i * 0.3 + k * 0.23) * 5}) scale(.36)`}>{face('cow', {e: wave(t, 3, i * 0.2 + k * 0.3), j: 0.5 + 0.5 * wave(t, 7, k * 0.3 + i * 0.2)}).map((p, j) => <path key={j} d={p.d} fill={FC[(i + k) % 3][p.n]} />)}</g>)}
    {[0, 1, 2].map((q) => <rect key={q} x={-164} y={[Y - 268, Y - 168, Y - 116][q]} width={328} height={[24, 26, 26][q]} fill={['#c8462b', '#e0862f', '#2f7f78'][i % 3]} stroke="#22303a" strokeWidth={3} />)}{[-164, -56, 42, 150].map((q) => <rect key={q} x={q} y={Y - 268} width={14} height={178} fill="#22303a" opacity={0.75} />)}<path d={`M-184 ${Y - 266}Q0 ${Y - 326} 184 ${Y - 266}Z`} fill="#22303a" /><path d={`M-150 ${Y - 276}Q0 ${Y - 312} 150 ${Y - 276}`} stroke="#5f7680" strokeWidth={6} fill="none" />{wheel(-112)}{wheel(112)}<rect x={166} y={Y - 88} width={40} height={11} fill="#22303a" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6f78" /><stop offset=".45" stopColor="#8fc4ad" /><stop offset=".75" stopColor="#f7dca0" /></linearGradient><pattern id="gn" width="240" height="240" patternUnits="userSpaceOnUse">{Array.from({length: 120}, (_, i) => <circle key={i} cx={(i * 71) % 240} cy={(i * 109) % 240} r={0.7 + (i % 3) * 0.5} fill={i % 2 ? '#fff' : '#22303a'} opacity={i % 2 ? 0.3 : 0.14} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1450} cy={330} r={190 + 5 * wave(t, 1)} fill="#ffe9b4" /><circle cx={1450} cy={330} r={140} fill="#fff6dc" />
        {rep(1, <><path d="M0 560L170 380L280 470L460 250L640 450L760 370L960 560L1150 330L1330 480L1500 400L1700 520L1920 560V900H0Z" fill="#4f8f94" /><path d="M460 250L640 450L560 420L500 460L440 380L392 402ZM1150 330L1330 480L1230 440L1160 470L1110 390L1080 412Z" fill="#fdf3dc" /></>)}
        {rep(1, <path d="M0 660C200 560 340 600 520 640C760 540 900 600 1100 650C1320 570 1540 560 1920 660V1080H0Z" fill="#e08a3c" />)}
        {rep(1, <><path d="M0 780C260 690 460 720 700 770C980 690 1260 720 1500 780C1660 740 1800 750 1920 780V1080H0Z" fill="#a8522f" />{Array.from({length: 22}, (_, i) => <path key={i} transform={`translate(${i * 87 + 20} ${786 - Math.sin((i * 87) / 260) * 20}) scale(${0.7 + (i % 3) * 0.2})`} d="M0 0L-26 0L-8 -34H-20L-4 -66H-13L0 -96L13 -66H4L20 -34H8L26 0Z" fill="#2f5f58" />)}</>)}
        {/* sungai */}
        <path d="M0 960C400 920 900 990 1920 940V1080H0Z" fill="#2f7f86" />{Array.from({length: 22}, (_, i) => { const u = (((i * 0.137 - t * 2) % 1) + 1) % 1; return <path key={i} d={`M${f1(u * 2200 - 200)} ${976 + (i * 31) % 90}q40 -8 80 0t80 0`} stroke="#bfe3d2" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
        {/* jambatan */}
        {rep(2, <>{Array.from({length: 8}, (_, i) => { const x = i * 240; return <g key={i}><path d={`M${x} ${Y + 22}V${Y + 120}M${x} ${Y + 120}L${x + 120} ${Y + 22}L${x + 240} ${Y + 120}`} stroke="#22303a" strokeWidth={13} fill="none" />{i % 4 === 0 && <g><path d={`M${x - 34} ${Y + 120}L${x - 66} 1090M${x + 34} ${Y + 120}L${x + 66} 1090`} stroke="#22303a" strokeWidth={20} />{[0, 1, 2].map((k) => <path key={k} d={`M${x - 40 - k * 8} ${Y + 170 + k * 110}L${x + 48 + k * 8} ${Y + 270 + k * 110}M${x + 40 + k * 8} ${Y + 170 + k * 110}L${x - 48 - k * 8} ${Y + 270 + k * 110}`} stroke="#22303a" strokeWidth={8} />)}</g>}</g>; })}</>)}
        <rect y={Y + 112} width={W} height={18} fill="#22303a" /><rect y={Y} width={W} height={26} fill="#3a4f5a" /><rect y={Y} width={W} height={7} fill="#e9dcc0" />
        {rep(2, <>{Array.from({length: 48}, (_, i) => <rect key={i} x={i * 40} y={Y + 9} width={20} height={17} fill="#22303a" />)}</>)}
        {/* asap */}
        {Array.from({length: 17}, (_, i) => { const u = (t * 2 + i / 17) % 1, x = 1652 - u * 1500, y = Y - 330 - Math.sqrt(u) * 190 + wave(t, 1, u) * 14, r = 26 + u * 92; return <g key={i} opacity={Math.min(1, (1 - u) * 2.4)}><circle cx={f1(x)} cy={f1(y)} r={f1(r)} fill="#fdf3dc" /><path d={`M${f1(x - r * 0.62)} ${f1(y + r * 0.2)}A${f1(r * 0.66)} ${f1(r * 0.66)} 0 0 1 ${f1(x + r * 0.3)} ${f1(y - r * 0.56)}`} stroke="#e9cf9c" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
        {wagon(180, 0)}{wagon(556, 1)}{wagon(932, 2)}
        {/* lokomotif */}
        <g transform={`translate(1440 ${jig * 0.7})`}><rect x={-316} y={Y - 88} width={120} height={11} fill="#22303a" /><rect x={-250} y={Y - 210} width={120} height={130} fill="#22303a" /><path d="M-246 -8C-220 -34 -170 -34 -134 -8Z" fill="#0f181f" transform={`translate(0 ${Y - 202})`} /><rect x={-110} y={Y - 300} width={150} height={222} fill="#c8462b" /><rect x={-132} y={Y - 322} width={194} height={26} rx={8} fill="#22303a" /><rect x={-86} y={Y - 270} width={100} height={72} fill="#ffd98a" /><path d={`M-36 ${Y - 270}v72`} stroke="#22303a" strokeWidth={8} /><rect x={36} y={Y - 232} width={232} height={128} rx={20} fill="#1f6f78" />{[90, 160, 226].map((q) => <rect key={q} x={q} y={Y - 232} width={12} height={128} fill="#e0a03c" />)}<path d={`M52 ${Y - 214}H250`} stroke="#8fc4ad" strokeWidth={9} strokeLinecap="round" /><path d={`M186 ${Y - 232}L178 ${Y - 312}H238L230 ${Y - 232}Z`} fill="#22303a" /><path d={`M166 ${Y - 312}H250L240 ${Y - 334}H176Z`} fill="#c8462b" /><path d={`M96 ${Y - 232}A32 32 0 0 1 160 ${Y - 232}Z`} fill="#e0a03c" /><circle cx={270} cy={Y - 168} r={44} fill="#22303a" /><circle cx={278} cy={Y - 168} r={22} fill="#fff6dc" /><path d={`M280 ${Y - 190}L640 ${Y - 262}V${Y - 74}Z`} fill="#fff1c4" opacity={0.3 + 0.05 * wave(t, 6)} /><rect x={-120} y={Y - 104} width={420} height={28} fill="#22303a" /><path d={`M270 ${Y - 84}L356 ${Y - 6}H262Z`} fill="#c8462b" />{wheel(-60, 60)}{wheel(76, 60)}{wheel(210, 40)}
          {(() => { const a = (t * Math.round((P * 2) / (TAU * 60)) * TAU), dx = Math.cos(a) * 34, dy = Math.sin(a) * 34; return <path d={`M${f1(-60 + dx)} ${f1(Y - 60 + dy)}H${f1(76 + dx)}L${f1(196 + dx * 0.5)} ${Y - 88}`} stroke="#e9dcc0" strokeWidth={13} fill="none" strokeLinecap="round" />; })()}</g>
        {rep(3, <>{[260, 900, 1500].map((x, i) => <path key={i} transform={`translate(${x} 1090) scale(${1.5 + i * 0.2})`} d="M0 0L-60 0L-22 -80H-48L-12 -156H-32L0 -226L32 -156H12L48 -80H22L60 0Z" fill="#173a3a" />)}</>)}
        <rect width={W} height={H} fill="url(#gn)" />
      </svg>
    </AbsoluteFill>
  );
};
