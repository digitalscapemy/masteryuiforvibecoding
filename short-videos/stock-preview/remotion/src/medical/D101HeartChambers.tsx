import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Keratan jantung empat ruang di kanan: darah biru masuk kiri, darah merah keluar kanan, injap membuka bergilir. */
type P = [number, number];
const bez = (a: P, b: P, c: P, d: P, u: number): P => {
  const v = 1 - u, k = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u];
  return [a[0] * k[0] + b[0] * k[1] + c[0] * k[2] + d[0] * k[3], a[1] * k[0] + b[1] * k[1] + c[1] * k[2] + d[1] * k[3]];
};
const sample = (p: P[]) => {
  const pts: P[] = [];
  for (let i = 0; i + 3 < p.length; i += 3) for (let u = 0; u < 60; u++) pts.push(bez(p[i], p[i + 1], p[i + 2], p[i + 3], u / 60));
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return (s: number): P => { const L = s * len[len.length - 1]; let i = len.findIndex((l) => l >= L); if (i < 0) i = pts.length - 1; return pts[i]; };
};
const BLUE = sample([[-215, -470], [-215, -330], [-250, -200], [-205, -90], [-170, 10], [-190, 160], [-70, 230], [30, 270], [-20, 20], [-20, -120], [-20, -260], [70, -290], [330, -300]]);
const RED = sample([[470, -90], [360, -90], [290, -130], [200, -80], [130, -30], [210, 150], [140, 270], [90, 330], [80, 60], [55, -90], [20, -330], [-40, -400], [-130, -330], [-160, -300], [-165, -300], [-165, -300]]);
const beat = (x: number) => { const u = ((x % 1) + 1) % 1; return Math.exp(-(((u - 0.35) / 0.13) ** 2)); };

export const D101HeartChambers: React.FC = () => {
  const t = useT(), sys = beat(t * 8), atr = beat(t * 8 + 0.3), op = 1 - sys;
  const vs = 1 - 0.085 * sys, as = 1 - 0.09 * atr;
  const cells = (f: (s: number) => P, n: number, c1: string, c2: string, end: number) => Array.from({length: n}, (_, i) => {
    const s = (((i + n * t + 0.35 * Math.sin(TAU * 8 * t)) / n) % 1 + 1) % 1, [x, y] = f(s * end), j = Math.sin(i * 2.4) * 17, k = Math.cos(i * 3.1) * 15;
    const o = Math.min(1, s * 14, (1 - s) * 14);
    return <g key={i} transform={`translate(${x + j} ${y + k}) rotate(${i * 47 + 360 * t})`} opacity={o}><ellipse rx={15} ry={11} fill={c1} /><ellipse rx={7} ry={4.5} fill={c2} /></g>;
  });
  const leaf = (x: number, y: number, r: number, open: number, len: number, flip: number, c: string) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}><path transform={`rotate(${flip * (8 + open * 58)})`} d={`M0 0Q${flip * -len * 0.5} -13 ${flip * -len} 0Q${flip * -len * 0.5} 9 0 0Z`} fill={c} stroke="#a4403f" strokeWidth={3} /></g>
  );
  return (
    <AbsoluteFill style={{background: '#f8efe2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.5" r="0.75"><stop offset="0" stopColor="#fffaf1" /><stop offset="0.5" stopColor="#f8ecdc" /><stop offset="1" stopColor="#ecd8c1" /></radialGradient>
          <radialGradient id="mus" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#f08a7c" /><stop offset="0.6" stopColor="#d85b56" /><stop offset="1" stopColor="#a93a42" /></radialGradient>
          <radialGradient id="bl" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#7fb0dc" /><stop offset="1" stopColor="#3c6da8" /></radialGradient>
          <radialGradient id="rd" cx="0.45" cy="0.35" r="0.8"><stop offset="0" stopColor="#ef6e62" /><stop offset="1" stopColor="#b52a35" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8a5b46" stopOpacity="0.35" /><stop offset="1" stopColor="#8a5b46" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2, 3].map((i) => { const u = (i / 4 + t * 2) % 1; return <circle key={i} cx={1260} cy={560} r={360 + u * 520} fill="none" stroke="#e9a38f" strokeWidth={5} opacity={0.34 * Math.sin(Math.PI * u)} />; })}
        <ellipse cx={1290} cy={1015} rx={330} ry={32} fill="url(#sh)" />
        <g transform="translate(1250 545)" strokeLinecap="round" strokeLinejoin="round">
          {/* salur belakang */}
          <g fill="none">
            <path d="M-215 -520V-120" stroke="#2c5288" strokeWidth={116} /><path d="M-215 -520V-120" stroke="#5b8fc7" strokeWidth={88} />
            <path d="M-215 330V60" stroke="#2c5288" strokeWidth={100} /><path d="M-215 330V60" stroke="#5b8fc7" strokeWidth={74} />
            <path d="M480 -125H260M480 -25H270" stroke="#9c2733" strokeWidth={76} /><path d="M480 -125H260M480 -25H270" stroke="#e0625a" strokeWidth={52} />
            <path d="M60 -80C40 -330 -30 -420 -120 -360C-165 -325 -100 -240 -100 -150" stroke="#9c2733" strokeWidth={132} /><path d="M60 -80C40 -330 -30 -420 -120 -360" stroke="#e0625a" strokeWidth={100} />
            <path d="M-60 -400V-520M20 -385V-500M90 -330L130 -450" stroke="#9c2733" strokeWidth={52} /><path d="M-60 -400V-520M20 -385V-500M90 -330L130 -450" stroke="#e0625a" strokeWidth={32} />
          </g>
          <g transform={`scale(${1 - 0.018 * sys})`}>
            <path d="M-285 -150C-380 10 -330 190 -190 320C-80 420 60 480 140 455C290 400 390 200 360 -10C340 -160 240 -215 110 -190C-10 -230 -200 -240 -285 -150Z" fill="url(#mus)" stroke="#8d2c38" strokeWidth={9} />
            <path d="M-268 -120C-340 20 -300 170 -190 285" stroke="#ffc1b0" strokeWidth={14} fill="none" opacity={0.55} />
            <path d="M330 60C330 200 270 340 170 410" stroke="#7f2331" strokeWidth={18} fill="none" opacity={0.35} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${285 - i * 10} ${120 + i * 55}Q${255 - i * 8} ${132 + i * 55} ${238 - i * 12} ${120 + i * 55}`} stroke="#f7a493" strokeWidth={5} fill="none" opacity={0.7} />)}
          </g>
          {/* arteri pulmonari melintas depan */}
          <path d="M-20 60C-20 -260 60 -300 340 -305" stroke="#2c5288" strokeWidth={118} fill="none" /><path d="M-20 60C-20 -260 60 -300 340 -305" stroke="#6a9bd0" strokeWidth={88} fill="none" />
          <g transform={`translate(-205 -85) scale(${as})`}><path d="M-65 -70C10 -100 85 -60 78 10C72 78 10 90 -40 72C-100 50 -110 -45 -65 -70Z" fill="url(#bl)" stroke="#2c5288" strokeWidth={7} /></g>
          <g transform={`translate(-90 140) scale(${vs})`}><path d="M-140 -82C-70 -120 60 -120 92 -95C98 0 105 100 88 200C20 190 -70 130 -115 50C-145 0 -150 -50 -140 -82Z" fill="url(#bl)" stroke="#2c5288" strokeWidth={7} /></g>
          <g transform={`translate(205 -75) scale(${as})`}><path d="M-90 -55C-40 -95 70 -85 85 -20C95 50 30 80 -35 72C-100 60 -115 -20 -90 -55Z" fill="url(#rd)" stroke="#8a1f2c" strokeWidth={7} /></g>
          <g transform={`translate(150 165) scale(${vs})`}><path d="M-85 -120C-20 -150 80 -140 112 -100C130 20 70 170 -5 220C-60 160 -80 0 -85 -120Z" fill="url(#rd)" stroke="#8a1f2c" strokeWidth={7} /></g>
          <path d="M-70 -20C-70 60 -40 90 -20 90C10 80 20 40 20 -20Z" fill="#6a9bd0" /><path d="M24 -150C30 -60 66 60 100 70L104 -10C98 -60 92 -110 90 -160Z" fill="#dd5a54" />
          {cells(BLUE, 25, '#24508c', '#7fb0e4', 1)}
          {cells(RED, 25, '#9d1626', '#ff8f7c', 0.94)}
          {/* injap: AV buka semasa diastole, semilunar buka semasa systole */}
          {leaf(-246, 34, 4, op, 72, -1, '#ffd9c4')}{leaf(-98, 34, -4, op, 72, 1, '#ffd9c4')}
          {leaf(134, 26, 4, op, 70, -1, '#ffd9c4')}{leaf(276, 26, -4, op, 70, 1, '#ffd9c4')}
          {leaf(-64, -96, 180, sys, 42, 1, '#ffe9da')}{leaf(24, -96, 180, sys, 42, -1, '#ffe9da')}
          {leaf(30, -170, 180, sys, 34, 1, '#ffe9da')}{leaf(100, -170, 180, sys, 34, -1, '#ffe9da')}
          <path d="M-190 110L-150 205M-140 105L-120 215M190 100L200 230M225 100L205 235" stroke="#ffd9c4" strokeWidth={4} opacity={0.8} />
        </g>
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={110 + i * 57} cy={930 + wave(t, 2, i / 14) * 20} r={7} fill={i % 2 ? '#6a9bd0' : '#e0625a'} opacity={0.28 + 0.22 * wave(t, 2, i / 14)} />)}
      </svg>
    </AbsoluteFill>
  );
};
