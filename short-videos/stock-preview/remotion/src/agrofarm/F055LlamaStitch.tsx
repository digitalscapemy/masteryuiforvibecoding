import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Llama berhias jumbai, seluruhnya jahitan satin pada linen. Setiap bentuk diisi benang sebenar (scanline poligon). */
type P = [number, number];
const curve = (p: number[][], k = 8): P[] => {
  const n = p.length, out: P[] = [];
  for (let i = 0; i < n; i++) { const [a, b, c, d] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    for (let j = 0; j < k; j++) { const u = j / k, f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3); out.push([f(0), f(1)]); } }
  return out;
};
const rnd = mulberry32(55);
/** Isi poligon dengan jahitan pada sudut `ang`; pulang 3 path (gelap, sederhana, terang). */
const stitch = (poly: P[], ang: number, gap = 6, len = 46): string[] => {
  const c = Math.cos(-ang), s = Math.sin(-ang), q = poly.map(([x, y]): P => [x * c - y * s, x * s + y * c]), ys = q.map((v) => v[1]), out = ['', '', ''];
  const back = (x: number, y: number) => `${(x * c + y * s).toFixed(1)} ${(-x * s + y * c).toFixed(1)}`;
  for (let y = Math.min(...ys) + gap / 2; y < Math.max(...ys); y += gap) {
    const xs: number[] = [];
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if (a[1] <= y !== b[1] <= y) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) { let x = xs[i] - 2; const e = xs[i + 1] + 2; let first = true;
      while (x < e) { const l = first ? len * (0.4 + rnd() * 0.6) : len * (0.8 + rnd() * 0.4), x2 = Math.min(e, x + l); out[Math.floor(rnd() * 3)] += `M${back(x, y)}L${back(x2, y + (rnd() - 0.5) * 2)}`; x = x2 + 1.5; first = false; } }
  }
  return out;
};
const shade = (hex: string, k: number) => '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
const Thread: React.FC<{s: string[]; c: string; w?: number}> = ({s, c, w = 5.6}) => <g fill="none" strokeLinecap="round"><path d={s.join('')} stroke={shade(c, 0.55)} strokeWidth={w + 1.6} transform="translate(1.5 2.5)" />{s.map((d, i) => <path key={i} d={d} stroke={shade(c, [0.84, 1, 1.13][i])} strokeWidth={w} />)}<path d={s[2]} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.4} transform="translate(-0.8 -1)" /></g>;

const NECK = stitch(curve([[560, 560], [600, 470], [622, 400], [700, 372], [778, 410], [800, 520], [838, 660], [930, 790], [1000, 960], [980, 1130], [480, 1130], [500, 960], [560, 780]]), 1.35, 7, 60);
const FACE = stitch(curve([[566, 398], [560, 320], [600, 258], [680, 236], [752, 268], [776, 340], [764, 420], [700, 462], [610, 456]]), 0.5, 6, 40);
const MUZ = stitch(curve([[596, 330], [540, 336], [474, 356], [446, 394], [462, 432], [520, 448], [590, 446], [630, 400]]), 0.15, 6, 34);
const EAR = stitch(curve([[0, 0], [-22, -60], [-18, -130], [14, -176], [36, -120], [38, -50], [30, 4]]), 1.45, 6, 40), EARIN = stitch(curve([[8, -14], [-6, -64], [-2, -116], [14, -146], [24, -106], [24, -50], [20, -10]]), 1.5, 5, 26);
const TOPK = stitch(curve([[600, 280], [612, 214], [660, 178], [716, 186], [752, 236], [740, 290], [680, 268], [630, 292]]), 2.1, 6, 34);
const POM = stitch(curve(Array.from({length: 9}, (_, i) => { const a = (i / 9) * TAU; return [Math.cos(a) * 30, Math.sin(a) * 30]; })), 0.8, 5, 22);
const TAS = stitch(curve([[-12, 26], [12, 26], [24, 120], [0, 128], [-24, 120]]), 1.57, 5, 40);
const BLK = [0, 1, 2, 3].map((i) => stitch(curve([[486 - i * 8, 860 + i * 66], [700, 890 + i * 66], [930 + i * 14, 850 + i * 66], [950 + i * 10, 906 + i * 66], [700, 950 + i * 66], [476 - i * 6, 918 + i * 66]]), i % 2 ? 1.57 : 0.05, 6, 44));
const LEAF = stitch(curve([[0, 0], [26, -26], [34, -70], [0, -120], [-34, -70], [-26, -26]]), 0.9, 6, 30), PET = stitch(curve([[0, 0], [22, -30], [18, -66], [0, -78], [-18, -66], [-22, -30]]), 1.57, 5, 34);
const CLOTH = Array.from({length: 700}, () => ({x: rnd() * W, y: rnd() * H, l: 10 + rnd() * 50, v: rnd() > 0.5, o: 0.05 + rnd() * 0.12}));
const COL = ['#e2447c', '#1ea7a1', '#f5a623', '#7a4fb5', '#ef6b3a'];

const Flower: React.FC<{x: number; y: number; s: number; c: string; t: number; ph: number}> = ({x, y, s, c, t, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, ph) * 9})`}>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`rotate(${i * 60})`}><Thread s={PET} c={c} w={4.6} /></g>)}<g transform="scale(0.62)"><Thread s={POM} c="#f7c948" /></g></g>
);

export const F055LlamaStitch: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 2.2 + wave(t, 2, 0.1) * 0.8, ear = wave(t, 3) * 5;
  const tassel = (x: number, y: number, c: string, i: number, s = 1) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.09) * 15}) scale(${s})`}><path d="M0 -20V14" stroke={shade(c, 0.7)} strokeWidth={7} /><g transform="translate(0 18)"><Thread s={TAS} c={c} w={4.6} /><Thread s={POM} c={COL[(i + 2) % 5]} w={4.6} /></g></g>;
  return (
    <AbsoluteFill style={{background: '#e9dcc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="lin" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e8dbc3" /><path d="M0 3H12M0 9H12" stroke="#d2c1a2" strokeWidth={2.6} strokeDasharray="6 6" /><path d="M3 0V12M9 0V12" stroke="#f6ecd8" strokeWidth={2.6} strokeDasharray="6 6" strokeDashoffset="6" /><path d="M0 6H12M6 0V12" stroke="#b9a684" strokeWidth={0.8} opacity={0.6} /></pattern>
          <radialGradient id="lit" cx="0.72" cy="0.3" r="0.95"><stop offset="0" stopColor="#fffaf0" stopOpacity="0.55" /><stop offset="0.55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5b4327" stopOpacity="0.4" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#lin)" />
        {CLOTH.map((c, i) => <path key={i} d={c.v ? `M${c.x} ${c.y}v${c.l}` : `M${c.x} ${c.y}h${c.l}`} stroke={i % 2 ? '#8b7550' : '#fff'} strokeWidth={2} opacity={c.o} />)}
        {/* bingkai jahitan bergerak: 1 period dash setiap langkah */}
        {[[46, '#e2447c', 1], [70, '#1ea7a1', -1]].map(([m, c, d]) => <g key={m as number}><rect x={(m as number) + 2} y={(m as number) + 3} width={W - 2 * (m as number)} height={H - 2 * (m as number)} rx={26} fill="none" stroke="#6b5535" strokeOpacity={0.4} strokeWidth={9} strokeDasharray="30 18" strokeDashoffset={-(d as number) * t * 48 * 10} strokeLinecap="round" /><rect x={m as number} y={m as number} width={W - 2 * (m as number)} height={H - 2 * (m as number)} rx={26} fill="none" stroke={c as string} strokeWidth={8} strokeDasharray="30 18" strokeDashoffset={-(d as number) * t * 48 * 10} strokeLinecap="round" /></g>)}
        {([[250, 900, -24], [300, 960, 20], [205, 840, -50], [1090, 960, -16], [1150, 990, 34], [1050, 1010, -52]] as const).map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.15) * 6}) scale(1.05)`}><Thread s={LEAF} c={i % 2 ? '#4f9a5b' : '#2f7f63'} w={4.6} /></g>)}
        <path d="M260 1000C250 860 220 780 250 690M1110 1010C1120 900 1160 860 1180 790" stroke="#2f7f63" strokeWidth={9} strokeDasharray="20 5" fill="none" strokeLinecap="round" />
        <Flower x={252} y={670} s={1.15} c="#e2447c" t={t} ph={0} /><Flower x={1184} y={770} s={0.95} c="#f5a623" t={t} ph={0.3} /><Flower x={336} y={850} s={0.8} c="#7a4fb5" t={t} ph={0.6} />
        <g transform={`rotate(${nod * 0.4} 740 1080)`}>
          <Thread s={NECK} c="#f7efe0" w={6.4} />
          {BLK.map((b, i) => <Thread key={i} s={b} c={COL[i]} />)}
          {Array.from({length: 9}, (_, i) => { const x = 500 + i * 54, y = 846 + Math.sin(((x - 486) / 450) * Math.PI) * 34; return tassel(x, y, COL[i % 5], i, 0.72); })}
          <path d="M486 846Q710 920 934 838" stroke="#7a4fb5" strokeWidth={12} strokeDasharray="16 4" fill="none" />
          <g transform={`rotate(${nod} 690 480)`}>
            <g transform={`translate(726 262) rotate(${24 + ear})`}><Thread s={EAR} c="#e3d3b8" /><Thread s={EARIN} c="#e99b94" w={4.4} /></g>
            <Thread s={FACE} c="#f3e8d4" /><Thread s={MUZ} c="#fbf4e6" />
            <g transform={`translate(632 252) rotate(${-10 - ear * 0.7})`}><Thread s={EAR} c="#f3e8d4" /><Thread s={EARIN} c="#ee9f98" w={4.4} /></g>
            <Thread s={TOPK} c="#fffaf0" />
            <path d="M456 382q14 -10 26 2M462 424Q500 434 548 418" stroke="#5b3b2e" strokeWidth={8} fill="none" strokeLinecap="round" />
            <g transform="translate(626 340)"><path d="M-22 4Q0 -26 26 2" stroke="#3a241d" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform={`scale(1 ${1 - Math.pow(Math.max(0, wave(t, 2, 0.2)), 40) * 0.88})`}><ellipse rx={18} ry={19} fill="#2a1814" /><circle cx={-6} cy={-7} r={6} fill="#fff" /></g><path d="M-24 0l-14 -10M-18 -10l-10 -14M-6 -16l-4 -16" stroke="#3a241d" strokeWidth={5} strokeLinecap="round" /></g>
            <path d="M556 336C580 380 576 420 560 452M560 344C640 300 700 300 770 340" stroke="#e2447c" strokeWidth={13} strokeDasharray="17 4" fill="none" strokeLinecap="round" />
            {tassel(764, 352, '#1ea7a1', 1, 0.9)}{tassel(744, 420, '#f5a623', 2, 0.86)}{tassel(562, 460, '#ef6b3a', 3, 0.74)}
          </g>
        </g>
        {/* jarum + benang di ruang kosong */}
        <g transform={`translate(1560 ${330 + wave(t, 1) * 10}) rotate(${-28 + wave(t, 1, 0.25) * 3})`}><path d={`M8 -6C-120 ${40 + wave(t, 2) * 16} -220 ${-50 + wave(t, 2, 0.3) * 20} -330 60`} stroke="#8c2850" strokeOpacity={0.35} strokeWidth={8} fill="none" transform="translate(6 14)" /><path d={`M8 -6C-120 ${40 + wave(t, 2) * 16} -220 ${-50 + wave(t, 2, 0.3) * 20} -330 60`} stroke="#e2447c" strokeWidth={7} fill="none" /><path d="M-4 -7Q120 -10 250 0Q120 10 -4 7Q-16 0 -4 -7Z" fill="#6b5535" opacity={0.35} transform="translate(8 16)" /><path d="M-4 -7Q120 -10 250 0Q120 10 -4 7Q-16 0 -4 -7Z" fill="#c9ced4" /><path d="M0 -4Q120 -6 240 0" stroke="#fff" strokeWidth={2.5} fill="none" /><ellipse cx={14} rx={13} ry={2.6} fill="#5a5148" /></g>
        <rect width={W} height={H} fill="url(#lit)" />
      </svg>
    </AbsoluteFill>
  );
};
