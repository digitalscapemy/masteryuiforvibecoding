import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Flamingo berdiri satu kaki, leher berayun memegang putter, bola bergolek ulang-alik ke cawan; flamingo jauh beralun. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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

export const P0131FlamingoPutter: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.4), n = u < 0.3 ? -20 * ss(0, 0.28, u) : u < 0.36 ? lp(-20, 15, (u - 0.3) / 0.06) : 15 * (1 - ss(0.55, 0.85, u)), k = cl((u - 0.34) / 0.34), e = 1 - (1 - k) ** 1.9, bx = lp(930, 1530, e), dr = ss(0.66, 0.71, u), bd = 5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#aef0dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#a8f0da" /><circle cx={1330} cy={420} r={330} fill="#ffe06b" /><circle cx={1330} cy={420} r={330 + 24 * wave(t, 1)} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" />{[[250, 300], [1750, 240], [1640, 620]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 360 * (i % 2 ? 1 : -1) / 4 * 0})`}>{A(6, (q) => <path key={q} d="M0 0Q34 -70 0 -150Q-34 -70 0 0Z" fill={q % 2 ? '#1fb08a' : '#3fcfa4'} transform={`rotate(${q * 60 + 5 * wave(t, 1, i * 0.3 + q * 0.1)})`} />)}<circle r={19} fill="#ff6fa0" /></g>)}
        <path d="M0 700H1920V1080H0Z" fill="#ff9fc0" /><path d="M0 700H1920V716H0Z" fill="#fff" opacity={0.7} />{A(5, (i) => <path key={i} d={`M-200 ${760 + i * 70}${A(13, () => 'q40 -24 80 0t80 0').join('')}`} transform={`translate(${(i % 2 ? 1 : -1) * fr(t) * 160} 0)`} stroke="#ffc9dc" strokeWidth={11} fill="none" strokeLinecap="round" />)}
        {[[1180, 690, 0.34], [1310, 700, 0.42], [1420, 692, 0.32]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + 4 * wave(t, 2, i * 0.3)}) scale(${s})`}><path d="M0 0V-190" stroke="#e0457c" strokeWidth={13} /><ellipse cx={-10} cy={-240} rx={110} ry={66} fill="#ff6fa0" /><path d="M70 -260Q150 -300 110 -390Q90 -450 140 -470" stroke="#ff6fa0" strokeWidth={31} fill="none" strokeLinecap="round" /><path d="M140 -484L196 -450L146 -452Z" fill="#26263f" /></g>)}
        <ellipse cx={1250} cy={928} rx={520} ry={70} fill="#0f8f74" /><ellipse cx={1250} cy={916} rx={520} ry={66} fill="#3fcf9c" /><ellipse cx={1540} cy={910} rx={52} ry={16} fill="#134a44" /><rect x={1596} y={540} width={12} height={370} fill="#fff" /><path d={flagD(170, 104, t, 2, 15, true)} transform="translate(1608 544)" fill="#ff5a7c" />
        {u < 0.73 && <g opacity={1 - ss(0.7, 0.73, u)}><ellipse cx={bx + 8} cy={924} rx={42} ry={9} fill="#0f8f74" opacity={0.5} /><Ball x={bx} y={884 + dr * 62} r={42} a={e * 15} /></g>}{u > 0.86 && <g transform={`translate(930 884) scale(${ss(0.86, 0.95, u)})`}><Ball x={0} y={0} r={42} /></g>}
        <ellipse cx={560} cy={956} rx={170} ry={18} fill="#e0709a" opacity={0.6} /><g transform={`rotate(${bd * 0.3} 560 950)`}><path d="M560 950V640" stroke="#e0457c" strokeWidth={21} /><path d="M500 952H600" stroke="#e0457c" strokeWidth={17} strokeLinecap="round" /><path d="M600 640L690 740L590 800" stroke="#e0457c" strokeWidth={19} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={560} cy={800} r={16} fill="#e0457c" /><path d="M360 560Q380 440 540 420Q720 420 720 540Q700 650 540 650Q400 660 300 620Q340 600 360 560Z" fill="#ff6fa0" /><path d="M300 620Q410 620 480 560Q560 480 660 510Q640 610 520 630Q400 650 300 620Z" fill="#ff94b8" /><path d="M360 606Q450 600 520 556M430 624Q520 614 590 566" stroke="#ff6fa0" strokeWidth={9} fill="none" strokeLinecap="round" />
          <g transform={`rotate(${-n} 680 520)`}><path d="M670 520Q830 520 800 370Q770 220 880 200" stroke="#ff6fa0" strokeWidth={58} fill="none" strokeLinecap="round" /><circle cx={890} cy={206} r={48} fill="#ff6fa0" /><path d="M916 176Q990 190 1000 250Q990 290 960 300Q960 250 912 244Z" fill="#fff" /><path d="M988 226Q1012 270 960 306Q962 276 950 262Z" fill="#26263f" /><circle cx={896} cy={194} r={13} fill="#fff" /><circle cx={898} cy={194} r={7} fill="#26263f" /><g transform="translate(962 286) rotate(8)"><path d="M-7 -60H7L5 560H-5Z" fill="#26263f" /><path d="M-10 -66H10L8 50H-8Z" fill="#1fb08a" /><path d="M-100 556H22Q34 556 34 568V592Q34 602 22 602H-88Q-104 602 -104 580Z" fill="#26263f" /><path d="M-80 566H10" stroke="#fff" strokeWidth={6} /></g></g></g>
      </svg>
    </AbsoluteFill>
  );
};
