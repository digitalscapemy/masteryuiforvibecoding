import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kandang moden satu titik perspektif: dua barisan lembu makan di lorong, robot penolak suapan bergerak, kipas siling berputar. */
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
const V = {x: 960, y: 430}, F = 620;
const pj = (x: number, y: number, z: number): Pt => { const k = F / (F + z); return [V.x + x * k, V.y + y * k]; };
const quad = (p: [number, number, number][]) => 'M' + p.map((q) => pj(...q).map(f1).join(' ')).join('L') + 'Z';
const PAL = [{head: '#fbf6ee', jaw: '#dcd3c6', muzzle: '#f3b8a8', ear: '#e3dace', inner: '#f3b8a8', horn: '#b09a7c', nostril: '#8a4a3e', eye: '#1f1a1c', glint: '#fff'}, {head: '#2f2c33', jaw: '#1f1d22', muzzle: '#d9c3bc', ear: '#3d3942', inner: '#b98f8a', horn: '#c9b48f', nostril: '#4a2f2c', eye: '#0f0d10', glint: '#fff'}, {head: '#a5633c', jaw: '#7f4827', muzzle: '#f0d2b4', ear: '#8f5430', inner: '#e6a890', horn: '#e6d3ae', nostril: '#5a2f1c', eye: '#170d08', glint: '#fff'}] as Record<string, string>[];
export const K082FeedAlley: React.FC = () => {
  const t = useT(), ZN = 9, dz = 330, near = 20;
  const cow = (s: number, i: number) => { const z = near + i * dz, eat = Math.max(0, 0.5 + 0.9 * wave(t, 2, i * 0.37 + (s > 0 ? 0.2 : 0))) ** 0.7, k = F / (F + z), [x, y] = pj(s * (560 - eat * 34), 175 + eat * 118, z), P = PAL[(i * 2 + (s > 0 ? 1 : 0)) % 3]; return <g key={s + '-' + i}><g transform={`translate(${f1(x)} ${f1(y)}) scale(${(k * 0.78).toFixed(3)})`}><path d={`M${s * 40} -60C${s * 190} -150 ${s * 420} -170 ${s * 520} -150V220H${s * 300}C${s * 200} 200 ${s * 110} 130 ${s * 60} 70Z`} fill={P.head} /><path d={`M${s * 60} 70C${s * 110} 130 ${s * 200} 200 ${s * 300} 220H${s * 520}V120C${s * 340} 130 ${s * 180} 90 ${s * 60} 70Z`} fill={P.jaw} /><g transform={`rotate(${s * (-9 + eat * 16)}) skewY(${s * 5})`}>{face('cow', {e: wave(t, 3, i * 0.21 + s * 0.1), j: wave(t, 10, i * 0.3) * (0.3 + eat * 0.7)}).map((p, q) => <path key={q} d={p.d} fill={P[p.n]} />)}{(i + (s > 0 ? 1 : 0)) % 3 === 0 && <path d="M0 -150L20 -70L10 40H-10L-20 -70Z" fill={P.head === '#fbf6ee' ? '#2f2c33' : '#fbf6ee'} />}<rect x={s * 128 - 15} y={-100} width={30} height={34} rx={6} fill="#ffc93c" /></g></g></g>; };
  const robotZ = 950 + 760 * Math.cos(TAU * t), [rx, ry] = pj(0, 480, robotZ), rk = F / (F + robotZ), dir = -Math.sin(TAU * t) > 0 ? 1 : -1;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="fg" gradientUnits="userSpaceOnUse" cx={V.x} cy={V.y} r={420}><stop offset="0" stopColor="#f4fbff" stopOpacity=".96" /><stop offset=".3" stopColor="#dff1fa" stopOpacity=".6" /><stop offset="1" stopColor="#dff1fa" stopOpacity="0" /></radialGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe6ec" /><stop offset="1" stopColor="#a9bcc7" /></linearGradient><linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff8a5a" /><stop offset=".5" stopColor="#f0592c" /><stop offset="1" stopColor="#b8381a" /></linearGradient></defs>
        <rect width={W} height={H} fill="#cfe6f2" />
        {/* bumbung */}
        {[-1, 1].map((s) => <g key={s}><path d={quad([[0, -690, 0], [0, -690, 4000], [s * 1500, -330, 4000], [s * 1500, -330, -300]])} fill={s < 0 ? '#e9f3f8' : '#c4d8e3'} />{Array.from({length: 11}, (_, i) => { const z = i * 330; return <path key={i} d={quad([[0, -690, z], [0, -690, z + 60], [s * 1500, -330, z + 60], [s * 1500, -330, z]])} fill={s < 0 ? '#9fbccb' : '#86a6b8'} />; })}{Array.from({length: 6}, (_, i) => <path key={'l' + i} d={quad([[s * 420, -590, i * 660 + 160], [s * 420, -590, i * 660 + 440], [s * 700, -522, i * 660 + 440], [s * 700, -522, i * 660 + 160]])} fill="#fffdf0" opacity={0.9 + 0.1 * wave(t, 1, i * 0.15)} />)}</g>)}
        <path d={quad([[-26, -700, -200], [26, -700, -200], [26, -700, 4000], [-26, -700, 4000]])} fill="#7f9fb2" />
        {/* dinding sisi terbuka: ladang hijau */}
        {[-1, 1].map((s) => <g key={s}><path d={quad([[s * 1500, -330, -300], [s * 1500, -330, 4000], [s * 1500, 120, 4000], [s * 1500, 120, -300]])} fill="#b9e0c4" /><path d={quad([[s * 1500, -60, -300], [s * 1500, -60, 4000], [s * 1500, 480, 4000], [s * 1500, 480, -300]])} fill="#8fcf8a" /></g>)}
        <path d={quad([[-1500, 480, -330], [1500, 480, -330], [1500, 480, 4000], [-1500, 480, 4000]])} fill="url(#fl)" />
        {[-1, 1].map((s) => <path key={s} d={quad([[s * 640, 480, -330], [s * 1500, 480, -330], [s * 1500, 480, 4000], [s * 640, 480, 4000]])} fill="#e6d2a0" />)}
        {[-1, 1].map((s) => <g key={s}>{Array.from({length: 11}, (_, i) => { const z = (10 - i) * 330 - 60; return <path key={i} d={quad([[s * 1100, -430, z], [s * 1100 + 34, -430, z], [s * 1100 + 34, 480, z], [s * 1100, 480, z]])} fill="#7f9fb2" />; })}</g>)}
        {/* lembu dari jauh ke dekat, palang di depan */}
        {Array.from({length: ZN}, (_, q) => ZN - 1 - q).map((i) => <g key={i}>{cow(-1, i)}{cow(1, i)}{[-1, 1].map((s) => <path key={s} d={quad([[s * 628, 10, i * dz - 150], [s * 650, 10, i * dz - 150], [s * 650, 480, i * dz - 150], [s * 628, 480, i * dz - 150]])} fill="#4f86a8" />)}</g>)}
        {[-1, 1].map((s) => <g key={s}><path d={quad([[s * 622, 60, -330], [s * 622, 60, 3300], [s * 622, 96, 3300], [s * 622, 96, -330]])} fill="#5f9cc0" /><path d={quad([[s * 612, 372, -330], [s * 612, 372, 3300], [s * 612, 482, 3300], [s * 612, 482, -330]])} fill="#8ea6b3" /><path d={quad([[s * 612, 372, -330], [s * 612, 372, 3300], [s * 640, 372, 3300], [s * 640, 372, -330]])} fill="#c4d4dc" />
          {/* suapan hijau */}<path d={quad([[s * 330, 480, -330], [s * 330, 480, 3300], [s * 606, 480, 3300], [s * 606, 480, -330]])} fill="#7fa83f" />{Array.from({length: 230}, (_, i) => { const z = 3200 * ((i * 0.618) % 1) ** 1.6 - 250, x = s * (336 + ((i * 47) % 262)), [a, b] = pj(x, 474, z), k = F / (F + z), an = i * 1.7; return <path key={i} d={`M${f1(a)} ${f1(b)}l${f1(Math.cos(an) * 44 * k)} ${f1(-Math.abs(Math.sin(an)) * 34 * k)}`} stroke={['#a9cf5a', '#5f8a2c', '#d9e08a', '#89b545'][i % 4]} strokeWidth={Math.max(1.4, 9 * k)} strokeLinecap="round" />; })}</g>)}
        {Array.from({length: 9}, (_, i) => { const z = i * 380 - 200; return <path key={i} d={quad([[-9, 479, z], [9, 479, z], [9, 479, z + 170], [-9, 479, z + 170]])} fill="#ffc93c" />; })}
        <rect width={W} height={H} fill="url(#fg)" />
        {/* robot */}
        <g transform={`translate(${f1(rx)} ${f1(ry)}) scale(${(rk * 1.12).toFixed(3)})`}><ellipse cy={6} rx={176} ry={34} fill="#33485a" opacity={0.35} /><path d="M-160 -10C-170 -150 -120 -230 0 -230S170 -150 160 -10C110 16 -110 16 -160 -10Z" fill="url(#rb)" /><path d="M-160 -10C-162 -46 -160 -70 -156 -92C-80 -70 80 -70 156 -92C160 -70 162 -46 160 -10C110 16 -110 16 -160 -10Z" fill="#33485a" /><path d="M-120 -140C-104 -196 -60 -214 -24 -216" stroke="#ffd0b4" strokeWidth={13} fill="none" strokeLinecap="round" /><rect x={-66} y={-162} width={132} height={52} rx={26} fill="#1f2d3a" />{[-28, 28].map((q) => <circle key={q} cx={q + dir * 4} cy={-136} r={12} fill="#7fe6ff" opacity={0.75 + 0.25 * wave(t, 6)} />)}<path d="M0 -230V-262" stroke="#33485a" strokeWidth={8} /><circle cy={-270} r={15} fill="#ffc93c" opacity={wave(t, 10) > 0 ? 1 : 0.4} />{Array.from({length: 9}, (_, i) => { const u = ((i / 9 + t * 8) % 1) * 2 - 1; return <path key={i} d={`M${f1(u * 158)} ${-78 + (1 - u * u) * 12}v52`} stroke="#5f7d92" strokeWidth={8} opacity={1 - Math.abs(u) * 0.6} />; })}</g>
        {/* kipas siling besar */}
        {[2300, 1300, 420].map((z, i) => { const [x, y] = pj(0, -540, z), k = F / (F + z), [, y0] = pj(0, -690, z); return <g key={z}><path d={`M${x} ${y0}V${y}`} stroke="#5f7d92" strokeWidth={26 * k} /><g transform={`translate(${x} ${y}) scale(${k} ${k * 0.26}) rotate(${t * 360 * 3 + i * 20})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M30 -20L420 -44Q440 0 420 34L30 20Z" fill="#f7fbfd" stroke="#8ea6b3" strokeWidth={9} />)}<circle r={62} fill="#5f7d92" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
