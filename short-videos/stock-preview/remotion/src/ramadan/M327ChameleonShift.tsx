import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sesumpah di dahan: warna merambat dari kepala ke ekor sisik demi sisik, mata berpusing, lidah menyambar lalat emas. */
const BODY = 'M1280 470C1240 400 1160 352 1060 340C930 324 800 350 700 420C640 462 600 520 590 580C600 612 640 622 700 626C820 640 960 650 1080 632C1180 640 1250 610 1290 560Z';
const HEAD = 'M1236 440C1230 380 1262 300 1330 262C1352 300 1400 350 1460 398C1510 436 1552 462 1560 486C1562 512 1530 524 1490 530C1420 556 1340 590 1270 584C1236 560 1232 500 1236 440Z';
const STOPS = [[255, 94, 120], [255, 168, 60], [250, 226, 90], [70, 206, 140], [40, 176, 214], [140, 104, 236]];
const col = (u: number, k = 1) => { const x = (((u % 1) + 1) % 1) * 6, i = Math.floor(x), f = x - i, a = STOPS[i % 6], b = STOPS[(i + 1) % 6]; return `rgb(${a.map((v, j) => Math.round(Math.min(255, (v + (b[j] - v) * f) * k))).join(',')})`; };
const TAIL = Array.from({length: 120}, (_, i) => { const u = i / 119; if (u < 0.34) { const q = u / 0.34; return [600 - 150 * q, 560 + 150 * q * q, 46 - 14 * q]; } const q = (u - 0.34) / 0.66, a = Math.PI * 0.86 - q * TAU * 1.75 + Math.PI, R = 128 * (1 - q * 0.84); return [450 + 118 + -118 * 0 - 0 + R * Math.cos(a) - 0, 790 + R * Math.sin(a), 32 - 24 * q]; });
export const M327ChameleonShift: React.FC = () => {
  const t = useT(), r = mulberry32(9), br = wave(t, 3) * 3, ex = 1366, ey = 414, look = t > 0.36 && t < 0.62 ? 0.1 : 0, ea = wave(t, 2) * 0.9 * (look ? 0.2 : 1) + wave(t, 1, 0.3) * 0.5, sh = (x: number, y: number) => x / 1050 - y / 2600 + 2 * t;
  const FX = 1740, FY = 330 + wave(t, 6) * 10, tk = t > 0.44 && t < 0.58 ? Math.sin(((t - 0.44) / 0.14) * Math.PI) ** 0.7 : 0, got = t > 0.51, fo = got ? Math.max(0, Math.min(1, (t - 0.72) / 0.08)) : 1, mx = 1556, my = 492, tx = mx + (FX - mx) * tk, ty = my + (330 - my) * tk;
  const ax = TAIL[41][0], ay = TAIL[41][1], T = TAIL.map(([x, y, w], i) => { const u = i / 119; if (u < 0.34) return [x, y, w]; return [x + (ax - TAIL[41][0]), y + (ay - TAIL[41][1]), w * (1 + 0)]; });
  const leaf = (x: number, y: number, a: number, s: number, c: string, d: string, ph: number, i: number) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 5}) scale(${s})`}><path d="M0 0C-70 -90 -84 -250 0 -380C84 -250 70 -90 0 0Z" fill={c} /><path d="M0 0C70 -90 84 -250 0 -380Z" fill={d} /><path d={`M0 0V-350${[1, 2, 3, 4, 5].map((k) => `M0 ${-k * 58}L-46 ${-k * 58 - 48}M0 ${-k * 58}L46 ${-k * 58 - 48}`).join('')}`} stroke="#ffb0c8" strokeOpacity={0.5} strokeWidth={4} fill="none" /></g>;
  const foot = (x: number, y: number, k: number) => <g key={x} transform={`translate(${x} ${y})`}><path d={`M${k * 10} -132C${k * 30} -90 ${k * 34} -60 0 -28`} stroke={col(sh(x, y), 0.62)} strokeWidth={46} fill="none" strokeLinecap="round" /><path d={`M${k * 10} -132C${k * 30} -90 ${k * 34} -60 0 -28`} stroke={col(sh(x, y), 0.86)} strokeWidth={33} fill="none" strokeLinecap="round" />{[-22, 2].map((q) => <path key={q} d={`M${q} -32C${q - 24} 0 ${q - 14} 36 ${q + 8} 40`} stroke={col(sh(x, y), 0.8)} strokeWidth={23} fill="none" strokeLinecap="round" />)}<path d="M22 -30C46 0 40 32 26 40" stroke={col(sh(x, y), 0.94)} strokeWidth={23} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#2a1040'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.55" cy="0.42" r="0.8"><stop offset="0" stopColor="#8a2f78" /><stop offset="0.5" stopColor="#4a1a62" /><stop offset="1" stopColor="#1c0a30" /></radialGradient><clipPath id="bc"><path d={BODY} /></clipPath><clipPath id="hc"><path d={HEAD} /></clipPath><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.34" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#1c0a30" stopOpacity="0.6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[90, 1120, 18, 1.25], [330, 1150, -14, 0.9], [1780, 1130, -22, 1.3], [1560, 1160, 14, 0.8], [60, -40, 150, 1], [300, -80, 188, 0.7], [1900, -30, -146, 1.1], [980, 1190, 4, 0.7]].map(([x, y, a, s], i) => leaf(x, y, a, s, i % 2 ? '#6b2470' : '#8a2f68', i % 2 ? '#521c5e' : '#6b2458', i * 0.13, i))}
        <path transform="translate(330 250)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#ffd9a0" />
        {/* dahan */}
        <path d="M-20 760C300 690 700 720 1100 712C1400 706 1660 660 1940 560V622C1660 726 1400 770 1100 776C700 786 300 760 -20 836Z" fill="#5a2c3a" /><path d="M-20 760C300 690 700 720 1100 712C1400 706 1660 660 1940 560" stroke="#c97a62" strokeWidth={9} fill="none" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 76} ${762 - 40 * Math.sin(i / 8) * 0.6}q30 -6 58 2`} stroke="#3a1a2a" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        {/* kaki jauh */}<g opacity={0.72}>{foot(1010, 722, -1)}{foot(760, 726, 1)}</g>
        {/* ekor */}
        {T.map(([x, y, w], i) => <circle key={i} cx={x + 3} cy={y + 9} r={w + 2} fill="#1c0a30" opacity={0.35} />)}{T.map(([x, y, w], i) => <circle key={i} cx={x} cy={y} r={w} fill={col(sh(x, y) - i / 260, i % 9 < 2 ? 0.7 : 0.92)} />)}{T.filter((_, i) => i % 2).map(([x, y, w], i) => <circle key={i} cx={x - w * 0.2} cy={y - w * 0.34} r={w * 0.26} fill="#fff" opacity={0.28} />)}
        {/* badan bersisik */}
        <g transform={`translate(0 ${br * 0.4}) translate(940 500) scale(1 ${1 + br * 0.004}) translate(-940 -500)`}>
          {Array.from({length: 30}, (_, i) => { const u = i / 29, x = 640 + u * 610, y = 452 - 118 * Math.sin(Math.PI * (0.1 + u * 0.76)) + 6; return <path key={i} d={`M${x - 15} ${y + 22}L${x - 3} ${y - 14}L${x + 15} ${y + 18}Z`} fill={col(sh(x, y) + 0.12, 0.9)} />; })}
          <path d={BODY} fill={col(sh(940, 500), 0.6)} /><g clipPath="url(#bc)">{Array.from({length: 23 * 48}, (_, i) => { const c = i % 48, w = Math.floor(i / 48), x = 580 + c * 15.4 + (w % 2) * 7.7, y = 326 + w * 14, b = Math.abs(((x + 30 * Math.sin(y / 60)) % 150) - 75) < 24; return <circle key={i} cx={x} cy={y} r={7.6 + 1.2 * wave(t, 2, -x / 900)} fill={col(sh(x, y) + (b ? 0.17 : 0) + (r() - 0.5) * 0.03, b ? 1.02 : 0.86 + r() * 0.14)} />; })}<path d="M600 566C800 600 1040 590 1290 520" stroke="#fff6d8" strokeWidth={13} fill="none" opacity={0.7} strokeDasharray="4 21" strokeLinecap="round" /></g><path d={BODY} fill="url(#sd)" />
        </g>
        {foot(1150, 724, 1)}{foot(880, 730, -1)}
        {/* lidah */}
        {tk > 0.01 && <><path d={`M${mx - 20} ${my}Q${(mx + tx) / 2} ${(my + ty) / 2 + 24 * tk} ${tx} ${ty}`} stroke="#ff7a9a" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={tx} cy={ty} r={19} fill="#ff5a80" /></>}
        {/* kepala */}
        <g transform={`rotate(${wave(t, 1) * 1.6} 1260 520)`}>
          <path d={HEAD} fill={col(sh(1390, 430), 0.6)} /><g clipPath="url(#hc)">{Array.from({length: 26 * 26}, (_, i) => { const c = i % 26, w = Math.floor(i / 26), x = 1228 + c * 13.4 + (w % 2) * 6.7, y = 262 + w * 12.6; return <circle key={i} cx={x} cy={y} r={6.8} fill={col(sh(x, y) + (Math.hypot(x - ex, y - ey) < 92 ? 0.14 : 0), 0.88 + r() * 0.14)} />; })}</g><path d={HEAD} fill="url(#sd)" />
          <path d="M1238 430C1232 376 1264 302 1330 262C1352 300 1400 350 1460 398" stroke={col(sh(1330, 300) + 0.2, 1.1)} strokeWidth={15} fill="none" strokeLinecap="round" strokeDasharray="2 20" /><path d={`M1556 ${490 + tk * 4}C1490 ${500 + tk * 10} 1420 516 1350 540`} stroke="#2a1040" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={1528} cy={462} r={5} fill="#2a1040" />
          {[60, 49, 38].map((R, i) => <circle key={R} cx={ex + Math.cos(ea) * i * 6} cy={ey + Math.sin(ea) * i * 6} r={R} fill={col(sh(ex, ey) + 0.3 + i * 0.1, 0.8 + i * 0.12)} stroke="#2a1040" strokeOpacity={0.25} strokeWidth={3} />)}{Array.from({length: 14}, (_, i) => <path key={i} transform={`translate(${ex} ${ey}) rotate(${i * 25.7})`} d="M0 -56V-44" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} strokeLinecap="round" />)}<circle cx={ex + Math.cos(ea) * 20} cy={ey + Math.sin(ea) * 20} r={18} fill="#170822" /><circle cx={ex + Math.cos(ea) * 20 - 5} cy={ey + Math.sin(ea) * 20 - 6} r={6} fill="#fff" />
        </g>
        {/* lalat emas */}
        <g opacity={got && t < 0.58 ? 1 : fo} transform={`translate(${got && t < 0.58 ? tx : FX} ${got && t < 0.58 ? ty : FY})`}>{[-1, 1].map((q) => <ellipse key={q} cx={q * 15} cy={-13} rx={19} ry={9} transform={`rotate(${q * (24 + 26 * wave(t, 60)) } 0 -8)`} fill="#fff6d8" opacity={0.7} />)}<ellipse rx={11} ry={15} fill="#ffc94a" /><path d="M-10 -3H10M-10 5H10" stroke="#5a2c3a" strokeWidth={3.4} /></g>
        {[[1420, 716, 152, 0.42], [1690, 650, 26, 0.5], [180, 740, -30, 0.5], [330, 726, 30, 0.4]].map(([x, y, a, s], i) => leaf(x, y, a, s, '#c9408a', '#a02f78', i * 0.2, i + 50))}
      </svg>
    </AbsoluteFill>
  );
};
