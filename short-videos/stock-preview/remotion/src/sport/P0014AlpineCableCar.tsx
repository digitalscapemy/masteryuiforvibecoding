import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster perjalanan: kabin kereta kabel meluncur berterusan atas fairway Alps antara chalet. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const Cha: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90 0V-84H90V0Z" fill="#7a4526" /><path d="M-90 -84L0 -158L90 -84Z" fill="#94562f" />{A(5, (i) => <path key={i} d={`M-90 ${-14 - i * 15}H90`} stroke="#5c3119" strokeWidth={3} />)}<path d="M-118 -72L0 -172L118 -72L106 -62L0 -150L-106 -62Z" fill="#c9412f" /><path d="M-90 0V-30H90V0Z" fill="#e9dcc3" />{[-52, 0, 52].map((a) => <g key={a}><rect x={a - 15} y={-76} width={30} height={30} fill="#ffe3a0" stroke="#fff6e4" strokeWidth={5} /><path d={`M${a - 20} -42H${a + 20}V-34H${a - 20}Z`} fill="#d8433b" /></g>)}<rect x={-13} y={-34} width={26} height={34} fill="#4b2815" /></g>;
const cab = (u: number) => [lp(-120, 2040, u), lp(700, 150, u) + 90 * Math.sin(Math.PI * u)];
const Fir: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -160L26 -104H14L42 -56H26L56 0H-56L-26 -56H-42L-14 -104H-26Z" fill={c} />;

export const P0014AlpineCableCar: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#6fb7d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#5aa9cf" /><path d="M0 0H1920V300Q960 420 0 300Z" fill="#3f8fbd" /><path d="M0 420Q960 520 1920 420V700H0Z" fill="#a8dbe4" /><path d="M0 560Q960 640 1920 540V760H0Z" fill="#fdeccb" />
        {[[0, 210, 1], [0.5, 320, 0.7]].map(([p, y, s], i) => <path key={i} transform={`translate(${fr(p + t) * 2500 - 290} ${y}) scale(${s})`} d="M-190 24H190Q196 -6 156 -10Q140 -56 84 -44Q50 -96 -10 -74Q-60 -98 -92 -50Q-150 -54 -160 -12Q-198 -8 -190 24Z" fill="#fdf6e6" />)}
        <path d="M-40 720L210 360L300 440L470 240L640 470L720 410L960 720Z" fill="#4b6f96" /><path d="M470 240L640 470L720 410L960 720H560L520 560L440 480Z" fill="#2d4c74" /><path d="M210 360L300 440L330 404L300 520L250 470L190 530L160 440ZM470 240L566 372L520 420L486 370L440 440L400 380L370 358Z" fill="#fdf6e6" /><path d="M900 720L1190 330L1290 430L1480 210L1700 460L1780 400L2000 720Z" fill="#5d83a8" /><path d="M1480 210L1700 460L1780 400L2000 720H1560L1590 560L1470 440Z" fill="#35577f" /><path d="M1190 330L1290 430L1320 396L1300 520L1230 460L1160 530L1120 424ZM1480 210L1604 352L1550 420L1500 350L1450 440L1410 370L1380 326Z" fill="#fdf6e6" />
        <path d={ridge(7, 690, 30)} fill="#2f6e5c" />{A(40, (i) => <Fir key={i} x={i * 50 - 10} y={722 + 14 * Math.sin(i * 1.7)} s={0.4 + ((i * 7) % 5) * 0.06} c={i % 2 ? '#1f5548' : '#27624f'} />)}
        <path d="M0 740Q520 660 1060 730T1920 690V1080H0Z" fill="#8fc24f" /><path d="M0 820Q300 760 560 790L380 1080H0Z" fill="#6fa83f" /><path d="M1920 760Q1600 780 1500 850L1700 1080H1920Z" fill="#6fa83f" />
        <path d="M980 722C1180 760 820 800 760 850C660 930 900 970 820 1080H1420C1430 960 1080 930 1160 860C1220 810 1320 770 1120 722Z" fill="#b9dc6c" /><path d="M1040 722C1230 766 900 800 850 860C770 940 1010 980 960 1080H1130C1150 970 920 930 990 860C1060 800 1290 770 1080 722Z" fill="#d6ec92" opacity={0.7} />
        <ellipse cx={1050} cy={738} rx={110} ry={15} fill="#e0f2a4" /><rect x={1048} y={630} width={5} height={108} fill="#fff" /><path d={flagD(70, 40, t, 2, 7)} transform="translate(1053 631)" fill="#d8433b" /><path d={blob(3, 1290, 880, 90, 24, 9, 0.3)} fill="#fdeccb" /><path d={blob(5, 640, 950, 110, 30, 9, 0.3)} fill="#fdeccb" />
        <Cha x={300} y={846} s={1.15} /><Cha x={520} y={798} s={0.6} /><Cha x={1620} y={850} s={0.95} /><Cha x={1410} y={778} s={0.5} /><Fir x={120} y={890} s={1.3} c="#1f5548" /><Fir x={1790} y={900} s={1.4} c="#1f5548" /><Fir x={1880} y={930} s={1.1} c="#27624f" /><Fir x={40} y={940} s={1.2} c="#27624f" />
        {[[430, 560], [1480, 255]].map(([x, y], i) => <g key={i}><path d={`M${x - 16} ${[846, 790][i]}L${x - 6} ${y}H${x + 6}L${x + 16} ${[846, 790][i]}Z`} fill="#3a4c60" />{A(9, (k) => <path key={k} d={`M${x - 12 + k * 0.7} ${[820, 760][i] - k * (i ? 54 : 28)}L${x + 11 - k * 0.6} ${[800, 720][i] - k * (i ? 54 : 28)}`} stroke="#8ea4b8" strokeWidth={3} />)}<rect x={x - 46} y={y - 4} width={92} height={12} fill="#3a4c60" /></g>)}
        {[-30, 30].map((o) => <path key={o} d={`M${A(41, (i) => cab(i / 40).map((v, k) => (v + (k ? o * 0.15 : o)).toFixed(1)).join(' ')).join('L')}`} stroke="#22303f" strokeWidth={4} fill="none" />)}
        {A(5, (i) => { const u = fr(t + i / 5), [x, y] = cab(u), b = i % 2 ? '#f0b03a' : '#d8433b'; return <g key={i} transform={`translate(${x} ${y}) rotate(${2.5 * wave(t, 3, i * 0.2)}) scale(1.15)`}><path d="M-16 -4H16V6H-16ZM-4 4H4V46H-4Z" fill="#22303f" /><path d="M-56 56Q-54 42 -40 42H40Q54 42 56 56L50 118Q48 128 36 128H-36Q-48 128 -50 118Z" fill={b} /><path d="M-47 56H-20V88H-45ZM-12 56H12V88H-12ZM20 56H47L45 88H20Z" fill="#dff3f4" /><path d="M-52 98H52L50 108H-50Z" fill="#fdf6e6" /></g>; })}
        {A(70, (i) => { const x = (i * 149) % W, y = 985 + ((i * 47) % 95); return Math.abs(x - 1060) < 330 ? null : <g key={i} transform={`translate(${x + 3 * wave(t, 2, i * 0.1)} ${y})`}><path d="M0 0v30" stroke="#3f7a35" strokeWidth={3} />{A(5, (k) => <circle key={k} cx={Math.cos(k * 1.257) * 7} cy={Math.sin(k * 1.257) * 7} r={5} fill={['#fff', '#f0b03a', '#e36a8c', '#7f6fd0'][i % 4]} />)}<circle r={4} fill="#f0b03a" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
