import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jurang kertas berlapis bergerak parallax; bola melintasi jurang ke bendera di mesa, helang berlegar. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const LY: [number, number, string, string][] = [[3, 430, '#f6b48a', '#ffcfa6'], [8, 520, '#e88c6a', '#f6ab83'], [14, 610, '#cf6450', '#e68668']];
const step = (s: number, y: number, dx: number) => { const r = mulberry32(s); let x = -260 + dx, Y = y, d = `M${x} 1100V${Y}`; while (x < 2200) { x += 70 + r() * 150; d += `H${x.toFixed(0)}`; Y = y + (r() - 0.5) * 150; x += 10 + r() * 20; d += `L${x.toFixed(0)} ${Y.toFixed(0)}`; } return `${d}V1100Z`; };

export const P0024CanyonMesa: React.FC = () => {
  const t = useT();
  const sw = wave(t, 1), u = fr(t + 0.3), fl = cl(u / 0.5), bx = lp(330, 1420, fl), by = lp(600, 470, fl) - 1100 * fl * (1 - fl) * 0.9, e = TAU * t, ex = 860 + 380 * Math.cos(e), ey = 250 + 70 * Math.sin(e), roll = -18 * Math.sin(e);
  return (
    <AbsoluteFill style={{background: '#ffd9b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#8a6fae', '#f2a9a0', '#ffe0b0']} /><LG id="rv" c={['#7ed0d6', '#3b8fae']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1120} cy={400} r={170} fill="#fff" opacity={0.3} /><circle cx={1120} cy={400} r={128} fill="#fff3cf" />
        {LY.map(([s, y, c, h], i) => { const d = step(s, y, sw * (10 + i * 12)); return <g key={i}><path d={d} fill="#5a2745" opacity={0.22} transform="translate(12 -12)" /><path d={d} fill={c} />{[40, 95, 170].map((k, j) => <path key={j} d={step(s, y + k, sw * (10 + i * 12))} fill={j % 2 ? c : h} opacity={0.5} />)}</g>; })}
        <path d="M820 1080C900 960 700 900 820 820C920 760 1000 740 960 690H1040C1100 750 1020 790 960 850C880 930 1120 960 1100 1080Z" fill="url(#rv)" />{A(8, (i) => { const y = 700 + fr(i / 8 + t) * 380; return <path key={i} d={`M${900 - (y - 700) * 0.12} ${y}q40 -12 80 0t70 0`} stroke="#dff6f2" strokeWidth={3 + (y - 700) / 140} fill="none" opacity={Math.sin(Math.PI * ((y - 700) / 380)) * 0.8} />; })}
        <g transform={`translate(${sw * 30} 0)`}>{[14, 0].map((o) => <path key={o} d="M1140 1100L1180 900L1150 760L1200 640L1180 540Q1420 490 1720 536L1700 650L1760 780L1720 920L1780 1100Z" transform={`translate(${-o} ${-o})`} fill={o ? '#3b1838' : '#b3473f'} opacity={o ? 0.3 : 1} />)}<path d="M1196 620L1708 620L1722 690L1172 700ZM1156 790L1758 780L1740 850L1172 856ZM1176 920L1722 930L1746 990L1160 990Z" fill="#d06a54" /><path d="M1180 540Q1420 490 1720 536Q1600 590 1440 584Q1260 582 1180 540Z" fill="#3b1838" opacity={0.3} transform="translate(0 12)" /><path d="M1170 530Q1420 470 1730 526Q1600 580 1440 574Q1260 572 1170 530Z" fill="#5fae62" /><path d="M1260 526Q1420 492 1630 524Q1540 556 1430 552Q1320 552 1260 526Z" fill="#9bd97f" /><ellipse cx={1440} cy={524} rx={17} ry={5} fill="#22482f" /><rect x={1437} y={314} width={7} height={210} fill="#fff8ec" /><path d={flagD(126, 72, t, 2, 12)} transform="translate(1444 316)" fill="#3b1838" opacity={0.25} /><path d={flagD(126, 72, t, 2, 12)} transform="translate(1444 308)" fill="#ffd23f" />{[1230, 1680].map((x, i) => <g key={x}><path d={`M${x} 536v-50`} stroke="#5a3a2a" strokeWidth={8} /><path d={blob(i + 4, x, 470, 40, 34, 7, 0.3)} fill="#3f8a55" /></g>)}</g>
        <g transform={`translate(${sw * 52} 0)`}>{[16, 0].map((o) => <path key={o} d="M-120 1100V690Q180 620 560 668L540 770L600 880L560 980L640 1100Z" transform={`translate(${o} ${-o})`} fill={o ? '#3b1838' : '#7c2f42'} opacity={o ? 0.35 : 1} />)}<path d="M-120 790L544 776L570 830L-120 860ZM-120 930L574 920L556 984L-120 1000Z" fill="#9c4450" /><path d="M-120 690Q180 620 570 662Q400 730 180 730Q0 730 -120 740Z" fill="#468f58" /><path d="M120 680Q260 646 440 670Q340 706 240 704Q160 702 120 680Z" fill="#86c874" /><path d="M322 626H342L335 650V674H329V650Z" fill="#fff8ec" />{u > 0.55 && <circle cx={332} cy={616 - 14 * (1 - ss(0.55, 0.6, u)) * 4} r={13 * ss(0.55, 0.6, u)} fill="#fff" />}{[262, 420].map((x) => <path key={x} d={`M${x - 18} 690a18 20 0 0 1 36 0Z`} fill="#ffd23f" />)}</g>
        {u < 0.5 && <g>{A(14, (i) => { const k = fl - i * 0.022; return k > 0 && <circle key={i} cx={lp(330, 1420, k) + sw * 40} cy={lp(600, 470, k) - 990 * k * (1 - k)} r={9 - i * 0.55} fill="#fff" opacity={0.6 - i * 0.04} />; })}<circle cx={bx + sw * 40} cy={by} r={14} fill="#fff" stroke="#5a2745" strokeWidth={2} /></g>}
        <g transform={`translate(${ex} ${ey}) rotate(${roll}) scale(${1.15 * (Math.sin(e) > 0 ? -1 : 1) * (0.55 + 0.45 * Math.abs(Math.sin(e)))} 1.15)`} ><path d={`M0 0Q-60 ${-50 - 8 * wave(t, 3)} -170 ${-34 - 20 * wave(t, 3)}L-186 -14L-160 -16L-172 4L-142 -4L-146 16L-110 4Q-60 18 -20 16L-8 50L8 50L20 16Q60 18 110 4L146 16L142 -4L172 4L160 -16L186 -14L170 ${-34 - 20 * wave(t, 3)}Q60 ${-50 - 8 * wave(t, 3)} 0 0Z`} fill="#3b1838" /><path d="M-10 -14Q0 -40 10 -14L8 10H-8Z" fill="#fff8ec" /><path d="M-4 -30L0 -40L4 -30Z" fill="#ffd23f" /></g>
      </svg>
    </AbsoluteFill>
  );
};
