import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Macaw mencengkam tanah, paruh menarik tiang naik turun sambil mengepak; tiang akhirnya dilepas jatuh semula. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };

export const P0134MacawFlagPull: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), pl = (0.5 - 0.5 * Math.cos(TAU * 3 * cl(u / 0.72))) * 46 * ss(0, 0.15, u) * (u < 0.72 ? 1 : 0) + 70 * ss(0.6, 0.72, u) * (1 - ss(0.76, 0.81, u)), ln = -10 - pl * 0.16, fp = u < 0.78 ? wave(t, 10) * (0.35 + pl / 90) : 0.1 * wave(t, 2), dz = ss(0.8, 0.84, u) * (1 - ss(0.94, 1, u));
  return (
    <AbsoluteFill style={{background: '#bfe8c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#9fdcc4', '#e4f6d4']} /><LG id="r" x={1} c={['#ff6a4a', '#e02f2c', '#a81c28']} /><LG id="bl" x={1} c={['#3fb0f0', '#1f6fd0', '#173f94']} /><LG id="g" c={['#8fd66c', '#3f9a4c']} /></defs><rect width={W} height={H} fill="url(#s)" />{A(13, (i) => <path key={i} d={`M${i * 160 - 30} 760V0`} stroke="#6fb894" strokeWidth={36 + (i % 3) * 14} opacity={0.4} />)}{A(16, (i) => <path key={i} d={blob(i + 2, i * 130 - 20, 70 + (i % 3) * 50, 150, 96, 11, 0.45)} fill={['#4fa878', '#63ba88', '#3f9468'][i % 3]} opacity={0.8} />)}{A(22, (i) => { const r = mulberry32(i + 9); return <path key={i} d={`M${r() * W} ${r() * 760}l${20 + r() * 30} ${-8 + r() * 16}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.25} />; })}
        <path d="M0 740Q960 690 1920 740V1080H0Z" fill="url(#g)" /><ellipse cx={1180} cy={910} rx={560} ry={90} fill="#b9ee8a" />{A(60, (i) => <path key={i} d={`M${700 + ((i * 97) % 960)} ${860 + ((i * 41) % 110)}l6 -13`} stroke="#6fbf5a" strokeWidth={4} strokeLinecap="round" />)}
        <ellipse cx={1230} cy={906} rx={52} ry={16} fill="#163a26" /><g transform={`translate(0 ${-pl})`}><path d="M1224 912V300H1236V912Z" fill="#fff" /><path d="M1231 912V300H1236V912Z" fill="#cfdcd0" /><path d={`${flagD(200, 120, t, 2, 18)}`} transform="translate(1236 304)" fill="#ffd23f" /><path d={`${flagD(200, 30, t, 2, 18)}`} transform="translate(1236 354)" fill="#2f8f4c" /></g><path d="M1178 908A52 16 0 0 0 1282 908L1290 924Q1230 940 1170 924Z" fill="#a5e07a" />
        <ellipse cx={1000} cy={930} rx={220} ry={20} fill="#3f8a42" opacity={0.5} /><g transform={`translate(146 0) rotate(${ln} 860 920)`}><path d="M760 800Q640 900 520 1010L560 1014Q690 940 800 850Z" fill="url(#bl)" /><path d="M770 810Q680 920 600 1030L636 1030Q730 940 810 860Z" fill="url(#r)" /><path d="M780 800Q700 900 650 1000" stroke="#ffd23f" strokeWidth={17} fill="none" />
          <path d={`M800 620Q${640 - 60 * fp} ${470 - 190 * fp} ${470 - 40 * fp} ${500 - 330 * fp}Q${480} ${560 - 250 * fp} ${540} ${590 - 190 * fp}Q${520} ${640 - 150 * fp} ${600} ${660 - 90 * fp}Q${620} ${720 - 40 * fp} 780 760Z`} fill="url(#bl)" /><path d={`M810 620Q${690 - 40 * fp} ${530 - 120 * fp} ${590 - 20 * fp} ${560 - 190 * fp}Q${640} ${640 - 90 * fp} 790 700Z`} fill="#ffd23f" /><path d={`M816 610Q${740 - 20 * fp} ${560 - 70 * fp} ${680} ${574 - 90 * fp}Q${720} ${630 - 40 * fp} 806 664Z`} fill="url(#r)" />
          <path d="M740 820Q720 640 820 540Q900 480 980 540Q1020 640 960 760Q900 880 800 890Q750 880 740 820Z" fill="url(#r)" />{A(16, (i) => <path key={i} d={`M${790 + (i % 4) * 44} ${600 + Math.floor(i / 4) * 62}q16 18 32 0`} stroke="#8a1624" strokeWidth={5} fill="none" opacity={0.5} />)}<path d="M820 880v36M820 916l-34 10M820 916l30 12M880 876v38M880 914l-30 12M880 914l34 10" stroke="#5a4a44" strokeWidth={13} strokeLinecap="round" />
          <path d={`M830 590Q${930 + 40 * fp} ${640 - 130 * fp} ${1000 + 60 * fp} ${720 - 330 * fp}Q${920} ${740 - 200 * fp} ${880} ${760 - 120 * fp}Q820 ${740 - 40 * fp} 800 680Z`} fill="url(#bl)" opacity={0.98} /><path d={`M830 590Q${900 + 20 * fp} ${620 - 80 * fp} ${940 + 30 * fp} ${670 - 170 * fp}Q${870} ${690 - 90 * fp} 816 660Z`} fill="#ffd23f" />
          <path d="M890 560Q870 440 970 400Q1080 390 1110 480Q1110 560 1040 590Q950 620 890 560Z" fill="url(#r)" /><path d="M1010 430Q1070 420 1096 470Q1096 530 1040 540Q990 520 1010 430Z" fill="#fff6ec" />{[0, 1, 2].map((i) => <path key={i} d={`M1022 ${500 + i * 12}q24 6 48 -4`} stroke="#e02f2c" strokeWidth={4} fill="none" />)}<circle cx={1046} cy={462} r={dz > 0.5 ? 13 : 15} fill="#ffe27a" /><circle cx={1049} cy={462} r={7} fill="#1a1a22" /><path d="M1076 440Q1180 430 1196 520Q1200 570 1168 590Q1170 540 1120 528Q1084 520 1076 440Z" fill="#f4ead6" /><path d="M1160 470Q1204 510 1168 590Q1174 530 1136 520Z" fill="#2b2a34" /><path d="M1084 530Q1130 540 1146 578Q1110 590 1080 560Z" fill="#2b2a34" /></g>
        {u < 0.76 && pl > 20 && A(7, (i) => { const k = fr(t * 8 + i / 7); return <circle key={i} cx={1230 + (i - 3) * 22 * (1 + k)} cy={900 - 70 * k + 90 * k * k} r={6 * (1 - k) + 2} fill="#6b4a2c" opacity={1 - k} />; })}{A(7, (i) => { const k = fr(t * 2 + i * 0.37); return u < 0.8 && <path key={i} transform={`translate(${620 - 120 * k + i * 30} ${520 + 330 * k}) rotate(${i * 50 + 200 * k})`} d="M0 -26Q12 0 0 30Q-12 0 0 -26Z" fill={['#3fb0f0', '#ffd23f', '#e02f2c'][i % 3]} opacity={Math.sin(Math.PI * k) * 0.85} />; })}
        {[[60, 1100, -50, 1.5], [0, 1000, -20, 1.2], [1860, 1100, 230, 1.5], [1940, 980, 200, 1.2], [1740, 1120, 260, 1]].map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 4 * wave(t, 1, i * 0.2)}) scale(${s})`}><path d="M0 0Q90 -90 250 -30Q290 0 250 30Q90 90 0 0Z" fill={i % 2 ? '#1f7a4c' : '#14603c'} /><path d="M0 0H250M60 0l44 -44M60 0l44 44M120 0l46 -42M120 0l46 42M180 0l36 -28M180 0l36 28" stroke="#8fd88a" strokeWidth={4} /></g>)}<Ball x={1480} y={924} r={38} a={0.3 + 0.3 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
