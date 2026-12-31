import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat (hijau + oren) bertitik: ibu lembu menjilat kepala anak yang berbaring di jerami. */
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
const G = '#0f7a5a', O = '#ff6b35', P = '#fff4e0', D = '#0a4a3a';
export const K088CowLicksCalf: React.FC = () => {
  const t = useT(), k = 4, lick = 0.5 - 0.5 * Math.cos(TAU * t * k), ly = -lick * 62, lx = -lick * 16, rt = -lick * 7, cx = wave(t, k, -0.22) * 5, blink = 1 - 0.0 * t, e1 = wave(t, 3) * 9 + pulse(t, 0.4, 0.03) * 22;
  const head = (f: string, f2: string, st?: string) => <g transform={`translate(${f1(905 + lx)} ${f1(420 + ly)}) rotate(${f1(38 + rt)})`}>
    <g transform={`rotate(${f1(-168 + e1 * 0.5)} -40 -50)`}><path d="M-40 -50C0 -92 84 -96 122 -58C92 -14 14 -12 -40 -50Z" fill={f} stroke={st} strokeWidth={5} /></g>
    <path d="M-10 -104C-14 -160 14 -206 66 -222C52 -176 50 -138 44 -100Z" fill={P} stroke={D} strokeWidth={5} />
    <path d={curve([[-96, -70], [-20, -118], [60, -104], [150, -50], [250, -18], [300, 14], [304, 62], [262, 92], [180, 88], [80, 84], [-20, 74], [-90, 30]])} fill={f} stroke={st} strokeWidth={5} />
    <path d={curve([[212, -30], [260, -14], [302, 14], [306, 62], [262, 94], [206, 88], [196, 30]])} fill={f2} /><path d="M286 26q-16 -4 -20 12" stroke={D} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M298 66C260 76 222 70 196 58" stroke={D} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  const body = 'M-60 1120C-90 860 -40 560 120 430C260 330 470 300 640 300C740 296 800 270 860 300C960 350 960 470 880 540C800 600 740 700 700 1120Z';
  const calfB = 'M880 1120C860 960 960 860 1100 830C1300 800 1560 830 1680 940C1740 1000 1760 1060 1760 1120Z';
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[['h1', G, 5.4, 16, 20], ['h2', G, 3.2, 16, 20], ['h3', O, 5, 16, 65], ['h4', O, 3, 16, 65], ['h5', D, 4.4, 16, 20]].map(([id, c, r, s, a]) => <pattern key={id} id={id as string} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={8} cy={8} r={r} fill={c as string} /></pattern>)}
          <clipPath id="cb"><path d={body} /></clipPath><clipPath id="cc"><path d={calfB} /></clipPath></defs>
        <rect width={W} height={H} fill={P} />
        {/* matahari + sinar */}
        <circle cx={1500} cy={330} r={250 + wave(t, 1) * 8} fill={O} /><circle cx={1500} cy={330} r={330 + wave(t, 1, 0.2) * 12} fill="url(#h4)" /><circle cx={1500} cy={330} r={250} fill={O} opacity={0.35} />
        <path d="M0 640C300 560 620 600 900 640C1240 560 1600 580 1920 650V1100H0Z" fill="url(#h2)" /><path d="M0 760C400 700 900 740 1200 760C1500 710 1700 720 1920 760V1100H0Z" fill="url(#h1)" />
        {/* pagar jauh */}{[1180, 1390, 1600, 1810].map((x) => <rect key={x} x={x} y={560} width={24} height={210} fill={D} />)}<path d="M1100 610H1940M1100 690H1940" stroke={D} strokeWidth={14} />
        {/* ibu */}
        <path d={body} fill={P} /><g clipPath="url(#cb)"><path d={body} fill="url(#h4)" /><path d={curve([[-60, 620], [120, 440], [320, 380], [360, 520], [260, 680], [80, 760], [-60, 800]])} fill={G} /><path d={curve([[480, 290], [660, 290], [720, 380], [640, 480], [520, 460], [460, 380]])} fill={G} /><path d={curve([[330, 760], [500, 700], [590, 800], [540, 960], [380, 980], [300, 880]])} fill={G} /><path d={curve([[-60, 1120], [0, 900], [240, 940], [420, 1020], [720, 860], [760, 1120]])} fill="url(#h5)" /></g><path d={body} fill="none" stroke={D} strokeWidth={7} transform="translate(5 4)" />
        {/* anak: badan */}
        <path d={calfB} fill={O} /><g clipPath="url(#cc)"><path d={curve([[1220, 800], [1420, 800], [1480, 900], [1360, 990], [1230, 930]])} fill={P} /><path d={curve([[880, 1120], [1000, 1000], [1300, 1050], [1600, 1010], [1780, 1120]])} fill="url(#h1)" /></g><path d={calfB} fill="none" stroke={D} strokeWidth={7} transform="translate(4 4)" />
        <path d={curve([[1690, 970], [1770 + wave(t, 2) * 14, 930], [1830 + wave(t, 2) * 30, 980], [1842 + wave(t, 2) * 40, 1050]], false)} stroke={O} strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={1842 + wave(t, 2) * 40} cy={1056} r={26} fill={D} />
        {/* anak: kepala menghadap atas, mata tertutup senang */}
        <g transform={`translate(${f1(1130 + cx)} ${f1(796 + lick * 5)}) rotate(${f1(-9 + wave(t, k, -0.2) * 2.4)})`}><path d={curve([[-40, 190], [-60, 60], [40, 20], [150, 60], [200, 170], [90, 260]])} fill={O} />
          <g transform={`translate(-86 -30) rotate(${f1(188 - e1)})`}><path d="M0 -22C40 -58 112 -54 142 -14C108 30 40 32 0 20Z" fill={O} stroke={D} strokeWidth={6} /><path d="M26 -8C56 -26 92 -24 110 -10C86 8 54 12 26 6Z" fill={P} /></g>
          <path d={curve([[-104, -40], [-70, -110], [20, -128], [100, -100], [150, -30], [230, 20], [262, 70], [236, 118], [150, 126], [40, 112], [-70, 80], [-108, 20]])} fill={O} stroke={D} strokeWidth={7} /><path d={curve([[-10, -126], [50, -118], [80, -40], [130, 10], [90, 40], [30, 0], [0, -60]])} fill={P} /><path d={curve([[180, 0], [236, 24], [264, 70], [238, 120], [176, 124], [158, 60]])} fill={P} /><path d="M238 58q-15 -3 -18 11M236 100Q206 116 172 104" stroke={D} strokeWidth={8} fill="none" strokeLinecap="round" />
          <g transform={`translate(36 -34) scale(${blink})`}><path d="M-28 -4Q0 26 30 0M-22 6l-9 12M0 14v14M22 8l8 12" stroke={D} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
          <g transform={`translate(-40 -60) rotate(${f1(-32 + e1 * 0.8)})`}><path d="M0 -22C40 -58 104 -54 130 -14C100 30 40 32 0 20Z" transform="scale(-1 1)" fill={O} stroke={D} strokeWidth={6} /><path d="M-24 -8C-50 -26 -84 -24 -100 -10C-80 8 -50 12 -24 6Z" fill="#ffb08a" /></g>
          <path d={`M-20 -124Q-8 ${-156 - lick * 14} 10 ${-152 - lick * 20}M6 -126Q20 ${-158 - lick * 14} 38 ${-150 - lick * 20}`} stroke={D} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        {/* lidah + kepala ibu */}
        <g transform={`translate(${f1(905 + lx)} ${f1(420 + ly)}) rotate(${f1(38 + rt)})`}><path d={`M240 78C${262 + lick * 12} 116 ${280 + lick * 34} ${150 - lick * 8} ${318 + lick * 34} ${142 - lick * 40}C${330 + lick * 20} ${112 - lick * 30} 300 90 286 72Z`} fill={O} stroke={D} strokeWidth={6} /></g>
        {head(G, P, D)}
        <g transform={`translate(${f1(905 + lx)} ${f1(420 + ly)}) rotate(${f1(38 + rt)})`}><path d={curve([[-60, -80], [20, -104], [60, -60], [20, 10], [-60, 10]])} fill="url(#h5)" /><path d="M66 -42Q92 -12 122 -30M74 -28l-6 16M94 -20v16M112 -24l8 14" stroke={P} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <g transform={`translate(${f1(905 + lx)} ${f1(420 + ly)}) rotate(${f1(20 + rt + e1)})`}><path d="M-70 -34C-110 -80 -196 -84 -236 -40C-200 10 -116 16 -70 -4Z" fill={G} stroke={D} strokeWidth={6} /><path d="M-98 -30C-130 -56 -176 -58 -202 -38C-174 -14 -130 -10 -98 -18Z" fill={O} /></g>
        {/* hati kecil */}
        {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} transform={`translate(${f1(1290 + i * 46 + Math.sin(u * TAU + i) * 20)} ${f1(660 - u * 330)}) scale(${(Math.sin(Math.PI * u) * (1 + (i % 2) * 0.35)).toFixed(3)})`} d="M0 26C-44 -6 -30 -38 -6 -28L0 -20L6 -28C30 -38 44 -6 0 26Z" fill={i % 2 ? P : O} stroke={D} strokeWidth={5} />; })}
        {/* jerami */}
        {Array.from({length: 130}, (_, i) => { const x = (i * 149) % 1980 - 30, y = 1010 + ((i * 61) % 90), a = -62 + ((i * 47) % 124), l = 60 + ((i * 29) % 70), s = wave(t, 2, i * 0.13) * 1.6; return <path key={i} transform={`translate(${x} ${y}) rotate(${f1(a + s)})`} d={`M0 0Q6 ${-l / 2} 0 ${-l}`} stroke={[O, P, D, '#ffb08a', G][i % 5]} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
