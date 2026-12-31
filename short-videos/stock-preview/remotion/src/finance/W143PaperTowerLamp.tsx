import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Vektor rata malam: menara fail dan bil di bawah kon cahaya lampu meja, bergoyang seperti ular, helaian gugur. */
const r = mulberry32(47), X = 700, G = 930;
const N = 31, IT = (() => { let y = 0; return Array.from({length: N}, (_, i) => { const k = r(), h = k > 0.78 ? 34 : k > 0.5 ? 20 : 11; y += h + 1; return {y, h, w: 250 + r() * 150, dx: (r() - 0.5) * 54, k, c: k > 0.78 ? ['#e2574c', '#3f8f8a', '#e8a33d', '#6a5acd'][i % 4] : k > 0.5 ? '#f3d9a8' : ['#fff8e8', '#f1e6cf', '#ffe9e0'][i % 3]}; }); })();
const TOT = IT[N - 1].y;
const STAR = Array.from({length: 50}, () => ({x: 1210 + r() * 560, y: 130 + r() * 400, s: 1 + r() * 2.6, p: r()}));

export const W143PaperTowerLamp: React.FC = () => {
  const t = useT(), bend = (y: number) => { const v = y / TOT; return (wave(t, 1) * 74 * v * v + wave(t, 2, v * 0.35) * 16 * v); }, tilt = (y: number) => { const v = y / TOT; return (wave(t, 1) * 11 * v + wave(t, 2, v * 0.35) * 2.6 * v); };
  const fl = 1 - 0.05 * Math.max(0, wave(t, 6)) ** 8;
  return (
    <AbsoluteFill style={{background: '#131a3d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#232c63" /><stop offset="1" stopColor="#10163a" /></linearGradient><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe69a" stopOpacity=".78" /><stop offset="1" stopColor="#ffd76b" stopOpacity=".12" /></linearGradient><radialGradient id="pl"><stop offset="0" stopColor="#ffe08a" stopOpacity=".85" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient><linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4636" /><stop offset="1" stopColor="#3d2330" /></linearGradient><clipPath id="wn"><rect x={1190} y={110} width={600} height={470} rx={10} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* tingkap bandar */}
        <rect x={1166} y={86} width={648} height={518} rx={16} fill="#0c1130" /><g clipPath="url(#wn)"><rect x={1190} y={110} width={600} height={470} fill="#1b2a72" /><rect x={1190} y={360} width={600} height={220} fill="#33408f" opacity={0.6} />{STAR.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#fff" opacity={0.45 + 0.45 * wave(t, 3, q.p)} />)}<circle cx={1650} cy={210} r={52} fill="#fff3cf" /><circle cx={1628} cy={196} r={48} fill="#1b2a72" />
          {[[1190, 150, 90], [1270, 230, 100], [1362, 130, 80], [1436, 270, 96], [1526, 190, 84], [1604, 310, 90], [1688, 210, 110]].map(([x, h, w], i) => <g key={i}><rect x={x} y={580 - h} width={w} height={h} fill={i % 2 ? '#0f1744' : '#151f58'} />{Array.from({length: Math.floor(h / 34) * 3}, (_, j) => ((i * 7 + j * 5) % 4 < 2 && wave(t, 1, (i * 3 + j) * 0.13) > -0.55) ? <rect key={j} x={x + 12 + (j % 3) * (w / 3.4)} y={596 - h + Math.floor(j / 3) * 34} width={13} height={17} fill="#ffd76b" opacity={0.85} /> : null)}</g>)}</g>
        <path d="M1490 110V580M1190 340H1790" stroke="#0c1130" strokeWidth={14} /><rect x={1140} y={598} width={700} height={26} rx={8} fill="#2b3576" />
        {/* meja */}
        <ellipse cx={X} cy={G + 6} rx={620} ry={150} fill="url(#pl)" opacity={0.25} /><rect y={G} width={W} height={150} fill="url(#dk)" /><rect y={G} width={W} height={11} fill="#b8735a" /><ellipse cx={X} cy={G + 30} rx={560} ry={52} fill="url(#pl)" opacity={0.7 * fl} />
        {/* kon cahaya */}
        <path d={`M${X - 96} 238L${X - 560} ${G + 4}H${X + 560}L${X + 96} 238Z`} fill="url(#cn)" opacity={0.5 * fl} /><path d={`M${X - 70} 238L${X - 330} ${G + 4}H${X + 330}L${X + 70} 238Z`} fill="url(#cn)" opacity={0.42 * fl} />
        {Array.from({length: 26}, (_, i) => { const u = (t + i / 26) % 1; return <circle key={i} cx={X + Math.sin(i * 12.9) * (90 + u * 300) + wave(t, 1, i * 0.1) * 22} cy={270 + u * 640} r={1.6 + (i % 3)} fill="#fff6d0" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        <ellipse cx={X + 20} cy={G + 12} rx={260} ry={18} fill="#2a1420" opacity={0.6} />
        {/* menara */}
        {IT.map((q, i) => { const y = G - q.y * 0.98, x = X + bend(q.y) + q.dx; return <g key={i} transform={`translate(${x} ${y}) rotate(${tilt(q.y)})`}><rect x={-q.w / 2} width={q.w} height={q.h} rx={q.h > 30 ? 6 : 2} fill={q.c} /><rect x={-q.w / 2} y={q.h * 0.62} width={q.w} height={q.h * 0.38} rx={2} fill="#3a1f3a" opacity={0.2} /><rect x={-q.w / 2} width={q.w} height={3} fill="#fff" opacity={0.6} />{q.h > 30 ? <><rect x={-q.w / 2 + 22} y={8} width={64} height={18} rx={3} fill="#fff8e8" /><circle cx={q.w / 2 - 26} cy={17} r={8} fill="#1b1636" opacity={0.6} /></> : q.h > 15 ? <path d={`M${-q.w / 2} 2L0 ${q.h - 3}L${q.w / 2} 2`} stroke="#c79a55" strokeWidth={3} fill="none" /> : i % 4 === 0 ? <rect x={q.w / 2 - 40} y={0} width={56} height={9} fill="#e2574c" /> : null}</g>; })}
        {/* helaian gugur */}
        {[0, 1, 2, 3].map((i) => { const u = (t + i / 4) % 1, y0 = G - TOT, y = y0 - 10 + u * (G - y0 + 4), x = X + (i % 2 ? 1 : -1) * (150 + u * 190 + Math.sin(u * TAU * 2) * 62), a = Math.cos(u * TAU * 2) * 34 * (i % 2 ? -1 : 1), o = Math.min(1, u * 9, (1 - u) * 12); return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${o})`}><path d="M-54 -8Q-20 -22 10 -8T56 -10L48 16Q14 28 -14 14T-62 18Z" fill="#fff8e8" /><path d="M-40 4q20 -10 40 0t44 -2" stroke="#e2574c" strokeWidth={5} fill="none" /></g>; })}
        {/* lampu */}
        <path d={`M${X - 430} ${G - 6}L${X - 390} 520L${X - 60} 170`} stroke="#0c1130" strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" transform="translate(5 5)" /><path d={`M${X - 430} ${G - 6}L${X - 390} 520L${X - 60} 170`} stroke="#e2574c" strokeWidth={19} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={X - 390} cy={520} r={22} fill="#ffd76b" /><path d={`M${X - 540} ${G + 4}C${X - 530} ${G - 34} ${X - 330} ${G - 34} ${X - 320} ${G + 4}Z`} fill="#c23f3c" />
        <path d={`M${X - 122} 240C${X - 116} 150 ${X - 60} 108 ${X} 108S${X + 116} 150 ${X + 122} 240Z`} fill="#e2574c" /><path d={`M${X - 96} 220C${X - 90} 160 ${X - 56} 132 ${X - 20} 126`} stroke="#ff9d8c" strokeWidth={13} fill="none" strokeLinecap="round" /><rect x={X - 26} y={80} width={52} height={34} rx={10} fill="#c23f3c" /><ellipse cx={X} cy={240} rx={122} ry={17} fill="#fff1b8" opacity={fl} />
        {/* mug */}
        <g transform={`translate(1330 ${G})`}><path d="M-60 -110H60V-20C60 6 -60 6 -60 -20Z" fill="#3f8f8a" /><path d="M58 -88C104 -92 104 -30 58 -36" stroke="#3f8f8a" strokeWidth={15} fill="none" /><path d="M-46 -98V-24" stroke="#8fd6cd" strokeWidth={9} strokeLinecap="round" opacity={0.7} />{[0, 1].map((i) => <path key={i} d={`M${-18 + i * 36} -128c${-18 + wave(t, 2, i * 0.4) * 9} -28 ${18 + wave(t, 2, i * 0.4) * 9} -50 0 -84`} stroke="#cdd6ff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.4} />)}</g><circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
