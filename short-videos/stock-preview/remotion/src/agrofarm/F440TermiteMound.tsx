import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan busut anai-anai di savana: udara panas naik di cerobong tengah, sejuk turun di tepi, anai-anai berarak di lorong. */
type P = [number, number];
const r = mulberry32(440);
const OUT = 'M860 800C900 700 930 640 948 540C958 470 990 440 1004 370C1012 320 1040 300 1052 240C1060 200 1090 196 1100 230C1112 262 1130 250 1146 180C1156 120 1190 96 1206 130C1222 170 1226 250 1252 290C1268 316 1290 300 1300 330C1318 390 1340 420 1356 490C1376 580 1440 640 1490 800C1560 900 1540 1010 1440 1060H900C800 1010 790 900 860 800Z';
const CORE = 'M930 806C960 710 990 640 1008 550C1020 480 1050 430 1064 370C1074 330 1090 316 1110 320C1140 316 1150 260 1172 210C1186 200 1196 260 1212 320C1240 380 1276 400 1290 460C1310 560 1360 660 1420 806C1470 900 1450 980 1380 1016H970C890 980 880 900 930 806Z';
const sm = (p: P[]) => { let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; } return d; };
const at = (p: P[], u: number): [number, number, number] => { const s = Math.max(0, Math.min(0.99999, u)) * (p.length - 1), i = Math.floor(s), f = s - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)], h = (k: 0 | 1) => { const m = (c[k] - a[k]) / 2, n = (e[k] - b[k]) / 2, q = f * f, w = q * f; return [(2 * w - 3 * q + 1) * b[k] + (w - 2 * q + f) * m + (-2 * w + 3 * q) * c[k] + (w - q) * n, (6 * q - 6 * f) * b[k] + (3 * q - 4 * f + 1) * m + (6 * f - 6 * q) * c[k] + (3 * q - 2 * f) * n]; }, x = h(0), y = h(1); return [x[0], y[0], Math.atan2(y[1], x[1])]; };
const CH: P[] = [[1170, 760], [1160, 660], [1180, 560], [1158, 460], [1176, 360], [1184, 250]];
const LS: P[] = [[1160, 380], [1090, 420], [1046, 520], [1016, 630], [968, 740], [944, 850], [1000, 960]], RS: P[] = [[1180, 380], [1250, 440], [1290, 540], [1330, 650], [1390, 760], [1420, 860], [1360, 960]];
const RUN: {p: P[]; n: number; d: number}[] = [{p: [[960, 770], [1050, 730], [1170, 742], [1290, 726], [1392, 776]], n: 11, d: 1}, {p: [[1020, 640], [1090, 610], [1170, 632], [1250, 604], [1326, 650]], n: 8, d: -1}, {p: [[1050, 520], [1110, 500], [1172, 520], [1236, 498], [1290, 546]], n: 6, d: 1}, {p: [[930, 880], [1000, 870], [1050, 910]], n: 5, d: -1}, {p: [[1420, 880], [1350, 872], [1300, 910]], n: 5, d: 1}, {p: [[780, 1040], [880, 1000], [960, 960], [1060, 990], [1200, 1030], [1420, 1020], [1700, 1050]], n: 20, d: 1}];
const COMB = [[1012, 800, 44], [1100, 812, 52], [1246, 812, 54], [1338, 804, 44], [1060, 890, 34], [1290, 892, 36], [1084, 672, 32], [1250, 664, 34]];
const pits = Array.from({length: 150}, () => ({x: 830 + r() * 700, y: 130 + r() * 900, s: 3 + r() * 9, k: r()}));
const grass = Array.from({length: 150}, () => ({x: r() * W, h: 40 + r() * 100, l: (r() - 0.5) * 40, p: r(), c: Math.floor(r() * 3)}));
const stones = Array.from({length: 46}, () => ({x: r() * W, y: 940 + r() * 130, s: 6 + r() * 18}));

const Mite: React.FC<{s: number; t: number; p: number; load: boolean}> = ({s, t, p, load}) => <g transform={`scale(${s})`}>{[-5, 0, 5].map((x, i) => { const q = 3 * wave(t, 40, p + i * 0.33); return <path key={x} d={`M${x} 0L${x + q} 9M${x} 0L${x - q} -9`} stroke="#6d3a1c" strokeWidth={1.8} strokeLinecap="round" />; })}<ellipse cx={-11} rx={10} ry={6.4} fill="#fbe9c8" /><path d="M-15 -5V5M-10 -6V6" stroke="#d9b483" strokeWidth={1.6} /><ellipse cx={1} rx={5} ry={4} fill="#e8b878" /><circle cx={9} r={5} fill="#c9772e" /><path d="M12 -3l7 -5M12 3l7 5" stroke="#8a4a1e" strokeWidth={1.5} strokeLinecap="round" />{load && <circle cx={19} r={4.4} fill="#7fb04a" />}</g>;

export const F440TermiteMound: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a7fb0" /><stop offset="0.5" stopColor="#a9cbd0" /><stop offset="0.8" stopColor="#f8dba4" /></linearGradient>
          <linearGradient id="mo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e08a54" /><stop offset="0.5" stopColor="#c0633a" /><stop offset="1" stopColor="#853a24" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a452a" /><stop offset="1" stopColor="#552618" /></linearGradient>
          <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8552f" /><stop offset="1" stopColor="#5a2918" /></linearGradient>
          <radialGradient id="cm" cx="0.4" cy="0.3"><stop offset="0" stopColor="#fff6da" /><stop offset="1" stopColor="#d2ac74" /></radialGradient>
          <radialGradient id="qg"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
          <clipPath id="ot"><path d={OUT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[250, 190, 1], [640, 320, 0.7], [1660, 210, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-120 20C-140 -10 -90 -28 -66 -14C-50 -56 20 -56 34 -20C60 -40 110 -24 104 6C140 4 140 26 110 26H-104Z" fill="#fff" opacity={0.75} />)}
        <path d="M0 720C200 690 420 706 640 690C900 676 1500 700 1920 680V860H0Z" fill="#d9a860" /><path d="M0 770C300 744 700 764 1100 748C1500 740 1700 760 1920 744V900H0Z" fill="#c98a42" />
        {[[210, 730, 1], [560, 712, 0.6], [1720, 726, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-8 20C-4 -50 -10 -90 -56 -136L-46 -142C-10 -112 0 -100 2 -78C14 -116 40 -130 76 -146L82 -138C36 -112 12 -80 12 20Z" fill="#5a3a2c" /><path d={`M${-166 + 3 * wave(t, 2, i * 0.3)} -132C-150 -170 -70 -184 -20 -168C10 -194 130 -188 170 -144C120 -128 40 -138 10 -132C-50 -124 -120 -120 -166 -132Z`} fill="#6d8a3c" /><path d="M-140 -146C-110 -168 -60 -174 -20 -160C10 -180 90 -180 136 -154" stroke="#a5bd5a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        <path d="M0 850C300 826 600 846 960 832C1300 826 1600 850 1920 832V1080H0Z" fill="url(#so)" />{stones.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.s} ry={s.s * 0.6} fill={i % 2 ? '#c4764a' : '#3f1c10'} opacity={0.5} />)}
        {grass.map((g, i) => { const x = g.x; if (x > 830 && x < 1520) return null; const b = g.l + 9 * wave(t, 2, -x / 1200 + g.p * 0.2); return <path key={i} d={`M${x - 4} 856Q${x} ${850 - g.h * 0.6} ${x + b} ${850 - g.h}Q${x + 5} ${850 - g.h * 0.5} ${x + 5} 856Z`} fill={['#e0b04c', '#b98a34', '#f3d078'][g.c]} />; })}
        {/* busut */}
        <path d={OUT} fill="#3a1a10" opacity={0.3} transform="translate(26 12)" /><path d={OUT} fill="url(#mo)" /><g clipPath="url(#ot)">{pits.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.s * 1.5} ry={p.s} fill={p.k > 0.5 ? '#f0a470' : '#70301c'} opacity={0.42} />)}</g><path d={OUT} fill="none" stroke="#ffc090" strokeOpacity={0.45} strokeWidth={5} />
        <path d={CORE} fill="#2c120a" /><path d={CORE} fill="url(#in)" transform="translate(4 6)" /><path d={CORE} fill="none" stroke="#f3b98a" strokeWidth={6} strokeOpacity={0.75} />
        {/* cerobong + lorong sisi */}
        {[{p: LS, w: 30}, {p: RS, w: 30}, {p: CH, w: 58}, ...RUN.map((q) => ({p: q.p, w: 32}))].map((c, i) => <g key={i} fill="none" strokeLinecap="round"><path d={sm(c.p)} stroke="#a85a38" strokeWidth={c.w + 11} /></g>)}
        {[{p: LS, w: 30}, {p: RS, w: 30}, {p: CH, w: 58}, ...RUN.map((q) => ({p: q.p, w: 32}))].map((c, i) => <path key={i} d={sm(c.p)} fill="none" strokeLinecap="round" stroke="#27100a" strokeWidth={c.w} />)}
        {COMB.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={s * 1.12} ry={s * 0.82} fill="#27100a" stroke="#a85a38" strokeWidth={6} /><g transform={`scale(${1 + 0.02 * wave(t, 3, i * 0.2)})`}><path d={Array.from({length: 28}, (_, k) => { const a = (k / 28) * TAU, R = s * (0.84 + 0.09 * Math.sin(a * 7 + i)); return `${k ? 'L' : 'M'}${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R * 0.7).toFixed(1)}`; }).join('') + 'Z'} fill="url(#cm)" />{Array.from({length: 11}, (_, k) => <ellipse key={k} cx={Math.cos(k * 2.4) * s * 0.2 * Math.sqrt(k)} cy={Math.sin(k * 2.4) * s * 0.14 * Math.sqrt(k)} rx={s * 0.085} ry={s * 0.06} fill="#8a5a34" />)}{[-0.4, 0, 0.35].map((q, k) => <circle key={k} cx={s * q} cy={-s * 0.42 + Math.abs(q) * 10} r={s * 0.08} fill="#fff" />)}</g></g>)}
        {/* ruang ratu */}
        <g transform="translate(1172 916)"><ellipse rx={104} ry={48} fill="#27100a" stroke="#d98a5a" strokeWidth={7} /><ellipse rx={130} ry={74} fill="url(#qg)" opacity={0.6 + 0.3 * wave(t, 3)} /><g transform={`scale(${1 + 0.03 * wave(t, 6)} ${1 - 0.05 * wave(t, 6)})`}><path d="M-80 4C-78 -30 -20 -36 24 -20C36 -14 40 14 24 20C-20 36 -76 34 -80 4Z" fill="#fbe6c2" />{[-60, -38, -16, 6].map((x) => <path key={x} d={`M${x} ${-20 + Math.abs(x + 26) * 0.16}Q${x + 7} 0 ${x} ${22 - Math.abs(x + 26) * 0.16}`} stroke="#a8693c" strokeWidth={6} fill="none" />)}</g><ellipse cx={42} rx={16} ry={11} fill="#c9772e" /><circle cx={63} r={12} fill="#8a4a1e" /><path d="M70 -7l14 -9M70 7l14 9" stroke="#8a4a1e" strokeWidth={3} strokeLinecap="round" /></g>
        {/* udara: panas naik, sejuk turun */}
        {[{p: CH, c: '#ff9a4a', n: 7, k: 2, w: 11}, {p: LS, c: '#7fd0f0', n: 7, k: 2, w: 8}, {p: RS, c: '#7fd0f0', n: 7, k: 2, w: 8}].map((s, j) => Array.from({length: s.n}, (_, i) => { const u = (t * s.k + i / s.n) % 1, o = Math.sin(Math.PI * u) ** 0.7, a = at(s.p, u), b = at(s.p, Math.max(0, u - 0.07)), m = at(s.p, Math.max(0, u - 0.035)), wob = j ? 0 : (i % 2 ? 12 : -12), g = (a[2] * 180) / Math.PI; return <g key={`${j}${i}`} opacity={o * 0.95}><path d={`M${b[0] + wob} ${b[1]}Q${m[0] + wob} ${m[1]} ${a[0] + wob} ${a[1]}`} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" /><path transform={`translate(${a[0] + wob} ${a[1]}) rotate(${g})`} d={`M${s.w * 1.9} 0L${-s.w * 0.3} ${-s.w * 1.3}L${-s.w * 0.3} ${s.w * 1.3}Z`} fill={s.c} /></g>; }))}
        {Array.from({length: 7}, (_, i) => { const p = (t * 2 + i / 7) % 1; return <path key={i} transform={`translate(${1186 + 26 * Math.sin(p * 5 + i) + p * 50} ${150 - p * 130})`} d="M0 26C12 14 -12 2 0 -12S10 -30 0 -40" stroke="#ffb070" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75 * Math.sin(Math.PI * p)} />; })}
        {RUN.map((q, j) => Array.from({length: q.n}, (_, i) => { const u = (i + 0.5 * j * 0.3 + t * 3) / q.n % 1, v = q.d > 0 ? u : 1 - u, [x, y, a] = at(q.p, v), o = Math.min(1, u * 12, (1 - u) * 12); return <g key={`${j}${i}`} transform={`translate(${x} ${y + 3}) rotate(${(a * 180) / Math.PI + (q.d > 0 ? 0 : 180)})`} opacity={o}><Mite s={1.28} t={t} p={i * 0.21} load={(q.n % 2 === 0 || true) && j % 2 === 0} /></g>; }))}
      </svg>
    </AbsoluteFill>
  );
};
