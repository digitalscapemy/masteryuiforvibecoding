import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan hijau: jantung anatomi dilukis kapur sebatang demi sebatang, kemudian dipadam dengan pemadam yang melintas. */
const R = mulberry32(147);
const ST: [string, string, number][] = [
  ['M610 330C500 380 460 520 510 650C560 780 690 900 800 930C920 890 1000 760 1010 620C1016 480 960 360 850 340C780 326 700 330 610 330Z', '#f4f3ea', 8],
  ['M640 330C620 250 620 190 640 120', '#8fc6e8', 7], ['M700 326C690 250 694 190 706 120', '#8fc6e8', 7],
  ['M750 332C740 230 800 160 880 170C960 184 980 260 960 350', '#f58a86', 7], ['M806 338C806 280 830 240 866 240C900 244 910 290 904 346', '#f58a86', 7],
  ['M826 166L822 90M876 160L884 84M930 180L960 110', '#f58a86', 7],
  ['M560 430C620 400 690 410 700 470C704 530 620 550 566 520C530 500 530 450 560 430Z', '#8fc6e8', 6], ['M580 590C650 570 730 590 748 640C770 720 780 800 790 860C700 830 590 710 580 590Z', '#8fc6e8', 6],
  ['M830 430C890 400 960 420 964 470C964 526 880 540 830 510C800 490 800 446 830 430Z', '#f58a86', 6], ['M820 590C880 570 950 580 970 610C970 700 900 810 836 860C810 780 806 680 820 590Z', '#f58a86', 6],
  ['M640 550L620 584M660 552L686 580M870 540L850 576M890 538L920 570', '#f6dd85', 6],
  ['M480 260C540 250 570 330 586 410M592 380L587 414L560 396', '#8fc6e8', 6], ['M1090 460C1050 450 1010 456 972 470M1000 446L970 471L1004 488', '#f58a86', 6],
  ['M620 470C630 540 640 610 690 660M668 652L694 662L692 634', '#f6dd85', 5], ['M900 470C890 540 880 620 880 700M862 676L880 704L900 678', '#f6dd85', 5],
];
const N = ST.length, DUST = Array.from({length: 150}, () => [R() * W, R() * H, R() * 2 + 0.6, R()]), SM = Array.from({length: 13}, () => [R() * W, R() * H, 160 + R() * 340, 40 + R() * 90, R() * 40 - 20]);
export const D147ChalkHeart: React.FC = () => {
  const t = (useT() + 0.68) % 1, dr = Math.min(1, Math.max(0, (t - 0.02) / 0.62)) * N, er = Math.min(1, Math.max(0, (t - 0.8) / 0.17)), e = er * er * (3 - 2 * er), ex = 330 + e * 960, ey = 520 + 300 * Math.sin(er * Math.PI * 5), eo = Math.min(1, Math.max(0, (t - 0.77) / 0.03), 1) * (t > 0.965 ? Math.max(0, (0.995 - t) / 0.03) : 1), b = t > 0.66 && t < 0.79 ? Math.sin(((t - 0.66) / 0.13) * TAU * 2) * 0.012 : 0;
  return (
    <AbsoluteFill style={{background: '#24483d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.42" cy="0.4" r="0.8"><stop offset="0" stopColor="#37665a" /><stop offset="0.6" stopColor="#2a5247" /><stop offset="1" stopColor="#183329" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c08a56" /><stop offset="1" stopColor="#7c4f2a" /></linearGradient>
          <clipPath id="er"><rect x={ex} y={0} width={W} height={H} /></clipPath>
          <radialGradient id="sm"><stop offset="0" stopColor="#e8efe6" stopOpacity="0.1" /><stop offset="1" stopColor="#e8efe6" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SM.map((s, i) => <ellipse key={i} cx={s[0]} cy={s[1]} rx={s[2]} ry={s[3]} transform={`rotate(${s[4]} ${s[0]} ${s[1]})`} fill="url(#sm)" />)}
        {DUST.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={d[2]} fill="#f2f3ea" opacity={0.12 + 0.12 * d[3]} />)}
        <g clipPath={er > 0 ? 'url(#er)' : undefined}><g transform={`translate(760 560) scale(${1 + b}) translate(-760 -560)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {ST.map(([d, c, w], i) => { const k = Math.min(1, Math.max(0, dr - i)); return k <= 0 ? null : <g key={i}><path d={d} pathLength={100} stroke={c} strokeWidth={w * 2.4} opacity={0.1} strokeDasharray="100 100" strokeDashoffset={100 - 100 * k} /><path d={d} pathLength={100} stroke={c} strokeWidth={w} opacity={0.86} strokeDasharray="100 100" strokeDashoffset={100 - 100 * k} /><path d={d} stroke="#2a5247" strokeWidth={w * 0.32} strokeDasharray="2.5 7 5 11" opacity={k === 1 ? 0.6 : 0} transform="translate(1.5 1)" /><path d={d} stroke="#2a5247" strokeWidth={w * 0.24} strokeDasharray="1.5 9 3 6" opacity={k === 1 ? 0.55 : 0} transform="translate(-2 -1.5)" /></g>; })}
          {/* arsiran kapur dalam ruang */}
          {Array.from({length: 11}, (_, i) => <path key={i} d={i < 5 ? `M${606 + i * 26} ${612 + i * 30}l44 -12` : `M${836 + (i - 5) * 18} ${640 + (i % 3) * 44}l40 -14`} stroke={i < 5 ? '#8fc6e8' : '#f58a86'} strokeWidth={6} opacity={0.5 * Math.min(1, Math.max(0, dr - 11 - i * 0.3))} />)}
        </g></g>
        {/* sebatang kapur pada garisan semasa: kilau debu */}
        {t > 0.02 && t < 0.64 && Array.from({length: 9}, (_, i) => { const u = (t * 40 + i / 9) % 1; return <circle key={i} cx={760 + 230 * Math.sin(i * 2.4)} cy={940 + u * 70} r={2 + (i % 3)} fill="#f4f3ea" opacity={0.45 * (1 - u)} />; })}
        {/* pemadam */}
        <g opacity={eo} transform={`translate(${ex} ${ey}) rotate(${-78 + 9 * Math.cos(er * Math.PI * 5)})`}><ellipse cx={0} cy={52} rx={150} ry={26} fill="#0c1c16" opacity={0.35} /><rect x={-134} y={-6} width={268} height={56} rx={8} fill="#d9d5c6" /><path d="M-128 18H128M-128 32H128" stroke="#aaa694" strokeWidth={3} /><rect x={-138} y={-52} width={276} height={52} rx={12} fill="url(#wd)" /><path d="M-118 -38H112" stroke="#e8bd8a" strokeWidth={6} strokeLinecap="round" /></g>
        {er > 0 && er < 1 && Array.from({length: 16}, (_, i) => { const u = (er * 6 + i / 16) % 1; return <circle key={i} cx={ex - 30 + Math.sin(i * 3.7) * 70} cy={ey + 90 + u * 190} r={2 + (i % 4)} fill="#f4f3ea" opacity={0.5 * (1 - u)} />; })}
        {/* bingkai dan palung */}
        <rect y={0} width={W} height={30} fill="url(#wd)" /><rect y={1012} width={W} height={68} fill="url(#wd)" /><path d="M0 1014H1920" stroke="#e8bd8a" strokeWidth={4} opacity={0.8} />
        {[[1250, '#f4f3ea', 92, -4], [1370, '#8fc6e8', 70, 5], [1470, '#f58a86', 78, -3], [1580, '#f6dd85', 54, 4]].map(([x, c, w, r], i) => <g key={i} transform={`translate(${x} 1010) rotate(${r})`}><rect x={0} y={-9} width={w} height={20} rx={7} fill={c as string} /><rect x={4} y={5} width={(w as number) - 8} height={5} rx={2} fill="#000" opacity={0.14} /></g>)}
        {[0, 1, 2].map((i) => <circle key={i} cx={1330 + i * 120 + wave(t, 1, i * 0.3) * 30} cy={300 + i * 190 + wave(t, 1, i * 0.3 + 0.25) * 26} r={2.6} fill="#fff" opacity={0.35} />)}
      </svg>
    </AbsoluteFill>
  );
};
