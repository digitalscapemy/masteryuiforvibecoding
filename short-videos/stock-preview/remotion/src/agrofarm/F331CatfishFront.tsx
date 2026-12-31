import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Potongan poster berani: muka ikan keli tepat dari depan, misai beralun dan mulut membuka menutup. */
const K = '#1d1f24', Y = '#ffc928', C = '#fff4d8', G = '#5b616b', G2 = '#80868f', R = '#e2503a', T = '#138a86';
type P = [number, number];
/** Misai: lengkung tirus dengan gelombang menjalar. */
const whisk = (x: number, y: number, a0: number, len: number, w: number, t: number, ph: number, curl: number, amp = 0.5) => {
  const n = 28, pts: P[] = [[x, y]]; let a = a0, px = x, py = y;
  for (let i = 1; i <= n; i++) { const u = i / n; a = a0 + curl * u * u + amp * u * Math.sin(TAU * (2 * t - u * 0.8 + ph)); px += (Math.cos(a) * len) / n; py += (Math.sin(a) * len) / n; pts.push([px, py]); }
  const s = (k: number) => pts.map((p, i) => { const q = pts[Math.min(n, i + 1)], o = pts[Math.max(0, i - 1)], d = Math.atan2(q[1] - o[1], q[0] - o[0]), ww = w * (1 - i / n) + 1.5; return `${(p[0] - Math.sin(d) * ww * k).toFixed(1)} ${(p[1] + Math.cos(d) * ww * k).toFixed(1)}`; });
  return `M${s(1).join('L')}L${s(-1).reverse().join('L')}Z`;
};
export const F331CatfishFront: React.FC = () => {
  const t = useT();
  const op = Math.pow(0.5 - 0.5 * Math.cos(TAU * 2 * t), 1.3), X = 960, Yb = 640 + wave(t, 1) * 10, my = 60 + op * 66, fin = wave(t, 2, 0.1) * 10, bl = ((t * 2 + 0.62) % 1) < 0.04 ? 0.1 : 1;
  const both = (f: (s: number) => React.ReactNode) => [1, -1].map((s) => <g key={s} transform={`scale(${s} 1)`}>{f(s)}</g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: Y}}>
      <rect width={W} height={H} fill={Y} />
      {/* gelang kertas konsentrik merebak perlahan */}
      {Array.from({length: 8}, (_, i) => ({u: ((i + t * 2) % 8) / 8, i})).sort((a, b) => b.u - a.u).map(({u, i}) => <ellipse key={i} cx={X} cy={700} rx={140 + u * 1500} ry={110 + u * 1180} fill={i % 2 ? '#ffd650' : '#ffbf0a'} />)}
      {/* rumpai potongan */}
      {[[60, 520, 0], [190, 380, 0.2], [330, 260, 0.4], [1600, 270, 0.6], [1740, 400, 0.8], [1870, 540, 0.3]].map(([x, h, ph], i) => { const w = wave(t, 1, ph) * 34; return <g key={i}><path d={`M${x - 50} 1090C${x - 90} ${1000 - h * 0.4} ${x + 60 + w} ${1000 - h * 0.6} ${x + w} ${1040 - h}C${x + 100 + w} ${1000 - h * 0.5} ${x + 10} ${1000 - h * 0.3} ${x + 56} 1090Z`} fill={K} opacity={0.18} transform="translate(16 18)" /><path d={`M${x - 50} 1090C${x - 90} ${1000 - h * 0.4} ${x + 60 + w} ${1000 - h * 0.6} ${x + w} ${1040 - h}C${x + 100 + w} ${1000 - h * 0.5} ${x + 10} ${1000 - h * 0.3} ${x + 56} 1090Z`} fill={i % 2 ? T : '#0d6b6b'} /></g>; })}
      {/* buih dari mulut */}
      {Array.from({length: 14}, (_, i) => { const u = (t * 2 + (i % 7) * 0.05 + (i % 2) * 0.5 + 0.4) % 1, s = i % 2 ? 1 : -1; return <circle key={i} cx={X + s * (50 + (i * 53) % 260) + wave(t, 4, i * 0.2) * 9} cy={700 - u * 760} r={(12 + (i * 7) % 22) * Math.min(1, u * 5, (1 - u) * 5)} fill={C} stroke={K} strokeWidth={7} />; })}
      <g transform={`translate(${X} ${Yb})`}>
        <g opacity={0.2} transform="translate(22 30)"><path d="M0 -330C250 -330 400 -170 410 20C416 200 250 310 0 310C-250 310 -416 200 -410 20C-400 -170 -250 -330 0 -330Z" fill={K} /></g>
        {/* sirip dorsal + ekor belakang */}
        <path d={`M-70 -300C-60 -400 -20 -450 ${20 + fin} -480C${30 + fin * 0.6} -410 60 -370 84 -300Z`} fill={R} /><path d={`M-30 -310L${0 + fin * 0.7} -440M10 -310L${20 + fin * 0.6} -420M46 -310L${34 + fin * 0.4} -390`} stroke={C} strokeWidth={9} strokeLinecap="round" />
        {both((s) => <g transform={`rotate(${s * 0 + fin * 0.9} 330 130)`}><path d="M310 60C420 40 560 90 620 190C540 240 420 240 320 200Z" fill={R} /><path d="M350 110L560 150M352 140L540 190M350 168L490 212" stroke={C} strokeWidth={9} strokeLinecap="round" /></g>)}
        {/* kepala leper */}
        <path d="M0 -320C240 -320 392 -170 402 10C410 190 250 300 0 300C-250 300 -410 190 -402 10C-392 -170 -240 -320 0 -320Z" fill={K} />
        <path d="M0 -276C200 -276 330 -160 346 -20C240 -90 120 -110 0 -110C-120 -110 -240 -90 -346 -20C-330 -160 -200 -276 0 -276Z" fill={G} /><path d="M0 -276C70 -276 130 -262 182 -236C120 -214 60 -206 0 -206C-60 -206 -120 -214 -182 -236C-130 -262 -70 -276 0 -276Z" fill={G2} />
        {[[-150, -170], [-60, -160], [40, -168], [140, -160], [-220, -110], [230, -112], [-10, -236]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11 + (i % 3) * 4} fill={K} />)}
        {/* perut */}
        <path d="M-330 110C-250 60 -120 40 0 40C120 40 250 60 330 110C300 230 160 284 0 284C-160 284 -300 230 -330 110Z" fill={C} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-150 + i * 26} ${226 + i * 18}Q0 ${256 + i * 14} ${150 - i * 26} ${226 + i * 18}`} stroke="#d9c79c" strokeWidth={9} fill="none" strokeLinecap="round" />)}
        {/* mulut lebar */}
        <path d={`M-290 58C-200 ${20 - op * 26} -90 ${10 - op * 30} 0 ${10 - op * 30}C90 ${10 - op * 30} 200 ${20 - op * 26} 290 58C220 ${84 + my} 110 ${96 + my} 0 ${96 + my}C-110 ${96 + my} -220 ${84 + my} -290 58Z`} fill={G2} />
        <path d={`M-246 60C-170 ${44 - op * 24} -80 ${38 - op * 28} 0 ${38 - op * 28}C80 ${38 - op * 28} 170 ${44 - op * 24} 246 60C180 ${66 + my * op} 90 ${72 + my * op} 0 ${72 + my * op}C-90 ${72 + my * op} -180 ${66 + my * op} -246 60Z`} fill="#7d1e24" /><path d={`M-120 ${66 + my * op * 0.8}C-60 ${50 + my * op * 0.5} 60 ${50 + my * op * 0.5} 120 ${66 + my * op * 0.8}C60 ${72 + my * op} -60 ${72 + my * op} -120 ${66 + my * op * 0.8}Z`} fill="#f08a78" />
        {/* lubang hidung */}
        {both(() => <ellipse cx={62} cy={-56} rx={15} ry={9} fill={C} opacity={0.8} />)}
        {/* mata */}
        {both(() => <g transform="translate(262 -42)"><circle r={52} fill={C} /><g transform={`scale(1 ${bl})`}><circle r={36} fill={Y} /><circle r={22} fill={K} /><circle cx={-9} cy={-10} r={8} fill="#fff" /></g><circle r={52} fill="none" stroke={K} strokeWidth={8} /></g>)}
        {/* misai: 4 pasang */}
        {both((s) => { const p = s > 0 ? 0 : 0.12; return <g><path d={whisk(236, 40, 0.1, 640, 19, t, p, -1.5)} fill={K} opacity={0.18} transform="translate(14 20)" /><path d={whisk(236, 40, 0.1, 640, 19, t, p, -1.5)} fill={K} /><path d={whisk(150, 160 + op * 60, 1.0, 360, 14, t, p + 0.3, -1.1)} fill={K} /><path d={whisk(66, 180 + op * 70, 1.3, 300, 12, t, p + 0.55, 0.9)} fill={K} /><path d={whisk(76, -62, -0.7, 270, 11, t, p + 0.75, 0.9)} fill={K} /></g>; })}
      </g>
      {/* lumpur bawah */}
      <path d="M0 1010C260 960 520 1020 960 1000C1400 980 1660 1030 1920 980V1080H0Z" fill={K} /><path d="M0 1044C300 1010 620 1060 960 1040C1300 1020 1640 1064 1920 1026V1080H0Z" fill="#6b4a2c" />
    </svg>
  );
};
void H;
