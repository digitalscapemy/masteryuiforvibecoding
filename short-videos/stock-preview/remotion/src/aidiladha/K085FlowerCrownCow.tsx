import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Seni folk Eropah timur atas hitam: lembu bermahkota bunga besar, reben beralun, burung dan sulur simetri tumbuh. */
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
const X = 1260, RD = '#e23b34', PK = '#ff8fa0', GN = '#3fa35a', LG = '#a9d65a', YL = '#ffc93c', BL = '#3f8fd9', CR = '#fff6e0';
const BG = (() => { const r = mulberry32(12); return Array.from({length: 60}, () => [r() * 1920, r() * 1080]); })();
const dots = (n: number, r: number, s: number, c: string) => Array.from({length: n}, (_, i) => <circle key={c + i} cx={Math.cos((i / n) * TAU) * r} cy={Math.sin((i / n) * TAU) * r} r={s} fill={c} />);
const Rose: React.FC<{s: number; a: number; c?: string; d?: string; o?: number}> = ({s, a, c = RD, d = '#a8202c', o = 1}) => <g transform={`rotate(${f1(a)}) scale(${(s * o).toFixed(3)})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -20C40 -40 46 -88 0 -104C-46 -88 -40 -40 0 -20Z" fill={i % 2 ? c : d} />)}{Array.from({length: 8}, (_, i) => <path key={'l' + i} transform={`rotate(${i * 45})`} d="M0 -46Q12 -70 0 -92Q-12 -70 0 -46Z" fill={CR} opacity={0.85} />)}<circle r={40} fill={d} /><circle r={32} fill={YL} />{dots(9, 20, 5, d)}<circle r={8} fill={d} /></g>;
const Daisy: React.FC<{s: number; a: number; c: string; m?: string}> = ({s, a, c, m = YL}) => <g transform={`rotate(${f1(a)}) scale(${s})`}>{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -14C15 -28 15 -56 0 -66C-15 -56 -15 -28 0 -14Z" fill={c} />)}<circle r={19} fill={m} />{dots(5, 10, 3, RD)}</g>;
const Leaf: React.FC<{x: number; y: number; a: number; l: number; c?: string}> = ({x, y, a, l, c = GN}) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${l / 100})`}><path d="M0 0C26 -34 74 -32 100 0C74 32 26 34 0 0Z" fill={c} /><path d="M8 0H86M26 0l14 -13M26 0l14 13M46 0l14 -12M46 0l14 12" stroke={CR} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
export const K085FlowerCrownCow: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 2.4, br = wave(t, 2) * 5, bl = 1 - 0.94 * Math.max(pulse(t, 0.2, 0.011), pulse(t, 0.66, 0.011)), FC: Record<string, string> = {head: CR, jaw: '#e6d5b4', muzzle: PK, ear: '#a5532c', inner: PK, horn: '#e6c48f', nostril: '#a8202c', eye: '#1a1014', glint: '#fff'};
  const CROWN = [[-196, -150, 0.52, 0], [-150, -196, 0.66, 1], [-92, -236, 0.72, 2], [0, -262, 1, 3], [92, -236, 0.72, 2], [150, -196, 0.66, 1], [196, -150, 0.52, 0]];
  const vine = <g>{[[[40, 1060], [120, 900], [90, 740], [180, 600], [150, 440], [230, 320]], [[120, 900], [230, 840], [320, 860], [380, 780]], [[180, 600], [290, 590], [370, 520], [470, 540]]].map((p, i) => <path key={i} d={curve(p as Pt[], false)} stroke={GN} strokeWidth={13} fill="none" strokeLinecap="round" />)}
    {[[96, 960, 200, 90], [118, 880, -20, 96], [92, 770, 190, 84], [120, 700, -40, 92], [176, 620, 200, 84], [170, 520, 190, 90], [152, 460, -20, 86], [280, 844, -100, 80], [340, 838, 60, 76], [270, 592, 80, 80], [350, 540, -120, 84], [420, 528, 60, 70]].map(([x, y, a, l], i) => <Leaf key={i} x={x} y={y} a={a + wave(t, 2, i * 0.11) * 6} l={l} c={i % 3 ? GN : LG} />)}
    <g transform="translate(238 280)"><Rose s={0.92} a={wave(t, 1, 0.1) * 14} /></g><g transform="translate(400 760)"><Daisy s={0.98} a={t * 72} c={BL} /></g><g transform="translate(496 536)"><Daisy s={0.86} a={-t * 72} c={PK} /></g><g transform="translate(56 660)"><Daisy s={0.62} a={t * 72} c={CR} m={RD} /></g></g>;
  const bird = (x: number, y: number, s: number, f: number, p: number) => <g transform={`translate(${x} ${y + wave(t, 2, p) * 8}) scale(${s * f} ${s}) rotate(${wave(t, 2, p) * 4})`}><path d="M-150 -10C-190 -40 -240 -30 -250 -4C-230 0 -236 16 -222 24C-200 40 -160 30 -130 14Z" fill={BL} /><path d="M-160 0C-110 60 10 70 60 10C80 -20 110 -40 130 -44C100 -70 50 -66 30 -40C-20 -50 -110 -50 -160 0Z" fill={RD} /><path d="M126 -50L164 -38L128 -30Z" fill={YL} /><circle cx={92} cy={-44} r={9} fill={CR} /><circle cx={94} cy={-44} r={4.4} fill="#111" /><g transform={`rotate(${wave(t, 4, p) * 13} 0 -10)`}><path d="M10 -20C-20 -60 -90 -70 -130 -50C-100 -10 -50 14 0 10Z" fill={YL} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-10 - i * 24} ${-30 - i * 4}q-10 18 -2 34`} stroke={RD} strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>{[0, 1, 2, 3].map((i) => <circle key={i} cx={-60 + i * 30} cy={32 - Math.abs(i - 1.4) * 5} r={7} fill={CR} />)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".62" cy=".5" r=".8"><stop offset="0" stopColor="#22222c" /><stop offset="1" stopColor="#0c0c12" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={f1(BG[i][0])} cy={f1(BG[i][1])} r={3 + (i % 3) * 1.6} fill={[CR, YL, PK, LG][i % 4]} opacity={0.25 + 0.3 * Math.abs(wave(t, 1, i * 0.13))} />)}
        {vine}<g transform={`translate(${W + 30} 0) scale(-.96 1)`}>{vine}</g>
        {bird(700, 190, 0.86, 1, 0.1)}{bird(1770, 150, 0.6, -1, 0.5)}
        {/* badan & kolar */}
        <g transform={`translate(${X} ${br})`}><path d="M-160 690C-300 740 -370 880 -390 1100H390C370 880 300 740 160 690Z" fill="#a5532c" /><path d="M-160 690C-300 740 -370 880 -390 1100H-290C-270 900 -210 780 -90 720Z" fill="#c26a3c" />{[[-210, 960], [220, 930], [-120, 1040], [130, 1030]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Daisy s={0.7} a={wave(t, 1, i * 0.2) * 20} c={i % 2 ? YL : CR} m={RD} /></g>)}<path d="M-214 742Q0 900 214 742L240 800Q0 980 -240 800Z" fill={BL} /><path d="M-214 742Q0 900 214 742M-240 800Q0 980 240 800" stroke={YL} strokeWidth={10} fill="none" />{Array.from({length: 11}, (_, i) => { const u = (i - 5) / 5.4; return <g key={i} transform={`translate(${u * 222} ${784 + (1 - u * u) * 92})`}><path d="M0 -21L18 0L0 21L-18 0Z" fill={i % 2 ? CR : RD} /></g>; })}
          <g transform={`translate(0 908) rotate(${wave(t, 3) * 11})`}><path d="M-46 84C-44 20 -34 4 0 4C34 4 44 20 46 84Z" fill={YL} /><path d="M-54 84H54" stroke="#d99a1c" strokeWidth={15} strokeLinecap="round" /><circle cy={100} r={14} fill={RD} /><path d="M-34 52H34" stroke={RD} strokeWidth={9} /></g></g>
        {/* reben */}
        {[-1, 1].map((s) => [0, 1, 2].map((k) => { const p = Array.from({length: 9}, (_, i): Pt => { const u = i / 8; return [X + s * (196 + k * 24 + u * 120) + wave(t, 2, -u * 0.5 + k * 0.13 + (s > 0 ? 0.3 : 0)) * 30 * u, 330 + br + u * (420 - k * 40)]; }); return <g key={s + '-' + k}><path d={tube(p, Array.from({length: 9}, (_, i) => 26 + i * 1.6))} fill={[RD, YL, BL][k]} /><path d={curve(p, false)} stroke={CR} strokeWidth={4} strokeDasharray="3 13" strokeLinecap="round" fill="none" /></g>; }))}
        <g transform={`translate(${X} ${500 + br}) rotate(${nod} 0 220) scale(1.5)`}>{face('cow', {e: wave(t, 3) + pulse(t, 0.42, 0.02) * 2.4, j: 0.5 + 0.5 * wave(t, 6)}).map((p, i) => <path key={i} d={p.d} fill={FC[p.n]} transform={p.n === 'eye' || p.n === 'glint' ? `translate(0 ${-62 * (1 - bl)}) scale(1 ${bl})` : undefined} />)}
          <path d="M-84 -132C-96 -70 -76 -20 -62 40C-40 0 -36 -70 -44 -146ZM84 -132C96 -70 76 -20 62 40C40 0 36 -70 44 -146Z" fill="#a5532c" />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 66} -62)`}><g transform={`scale(1 ${bl})`}><circle r={15} fill="#1a1014" /><circle cx={-4} cy={-5} r={5} fill="#fff" /></g><path d={`M${s * -18} -10Q0 -26 ${s * 24} -8M${s * 14} -17l${s * 9} -9M${s * 21} -11l${s * 10} -6`} stroke="#1a1014" strokeWidth={4.4} fill="none" strokeLinecap="round" /></g>)}
          <g transform="translate(0 -30)"><path d="M0 -44C14 -26 14 -8 0 6C-14 -8 -14 -26 0 -44Z" fill={RD} />{[-1, 1].map((s) => <path key={s} d={`M0 10C${s * 10} 22 ${s * 26} 20 ${s * 28} 6M0 26C${s * 9} 38 ${s * 22} 38 ${s * 24} 28`} stroke={GN} strokeWidth={5} fill="none" strokeLinecap="round" />)}<circle cy={52} r={5} fill={YL} /><circle cy={66} r={4} fill={RD} /></g><path d="M-26 146Q0 160 26 146" stroke="#a8202c" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        {/* mahkota bunga */}
        <g transform={`translate(${X} ${500 + br}) rotate(${nod} 0 220)`}>{Array.from({length: 17}, (_, i) => { const u = (i - 8) / 8, a = -90 + u * 88; return <Leaf key={i} x={u * 200} y={-256 + u * u * 110} a={a + wave(t, 2, i * 0.07) * 6} l={104 + (i % 3) * 16} c={i % 2 ? GN : LG} />; })}{CROWN.map(([x, y, s, k], i) => <g key={i} transform={`translate(${x} ${y})`}>{k === 3 ? <Rose s={s} a={t * 90} /> : k === 2 ? <Rose s={s} a={(i < 3 ? 1 : -1) * t * 90} c="#ff8a3c" d="#d9541c" /> : k === 1 ? <Daisy s={s * 1.7} a={(i < 3 ? 1 : -1) * t * 36} c={PK} m={YL} /> : <Daisy s={s * 1.8} a={t * 36} c={CR} m={BL} />}</g>)}{Array.from({length: 9}, (_, i) => { const u = (i - 4) / 4; return <circle key={i} cx={u * 172 + 22} cy={-180 + u * u * 66} r={12} fill={[YL, RD, BL][i % 3]} />; })}</g>
        {Array.from({length: 14}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <path key={i} transform={`translate(${f1(((i * 233) % 1900) + Math.sin(u * TAU + i) * 44)} ${f1(-30 + u * 1140)}) rotate(${f1(u * 420 + i * 40)})`} d="M0 -17C16 -8 16 9 0 19C-16 9 -16 -8 0 -17Z" fill={[RD, PK, YL, CR][i % 4]} opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
