import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat: ragum bangku mengapit bilah pemotong, kikir mengasah empat kali, kemudian rahang dibuka semula. */
const T1 = '#0f6d78', T2 = '#0a3b45', PK = '#ff5a72', PL = '#ffb3b4', CR = '#f7f0df', YL = '#ffcf4a';
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rnd = mulberry32(271);
const GRAIN = Array.from({length: 420}, () => ({x: rnd() * W, y: rnd() * H, r: 0.8 + rnd() * 2, c: rnd()}));
const FIL = Array.from({length: 70}, () => ({p: rnd(), vx: rnd() * 2 - 1, v: rnd(), k: 8 + Math.floor(rnd() * 6), r: 2.5 + rnd() * 4}));
const X0 = 1010, JY = 420; // muka rahang tetap, atas rahang
/** bentuk dua lapis dengan teduhan titik dan salah daftar sedikit */
const Riso: React.FC<{d: string; c: string; sh?: string; clip: string}> = ({d, c, sh, clip}) => <g><path d={d} fill={c} transform="translate(-5 4)" opacity={0.55} /><path d={d} fill={c} />{sh && <><clipPath id={clip}><path d={d} /></clipPath><path d={sh} fill="url(#ht271)" clipPath={`url(#${clip})`} /></>}</g>;

export const F271BenchVise: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.36) % 1;
  const shut = ss((t - 0.04) / 0.17) * (1 - ss((t - 0.8) / 0.17)), gap = 58 + (1 - shut) * 118;
  const on = ss((t - 0.23) / 0.05) * (1 - ss((t - 0.75) / 0.05)), ph = (t - 0.27) * 4 / 0.48, stroke = t > 0.27 && t < 0.75 ? Math.sin(ph * TAU) : 0, act = ss((t - 0.27) / 0.025) * (1 - ss((t - 0.725) / 0.025)), cutting = act * ss(Math.cos(ph * TAU) * 1.6 + 0.5);
  const fx = X0 + 30 + stroke * 150, fy = 262 - (1 - on) * 150 - 9 * on * (1 - cutting), hang = shut * 1080;
  const mx = X0 + gap; // muka rahang bergerak
  const hl = Math.cos((hang * Math.PI) / 180), hz = Math.sin((hang * Math.PI) / 180);
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="ht271" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="7.500" cy="7.500" r="4.600" fill={T2} /></pattern>
          <pattern id="hp271" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><circle cx="12" cy="12" r="5" fill={PL} /></pattern>
          <linearGradient id="fd271" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={CR} /><stop offset=".5" stopColor={CR} stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill={CR} />
        <rect x={420} width={1500} height={800} fill="url(#hp271)" opacity={0.75} /><rect width={W} height={H} fill="url(#fd271)" />
        <circle cx={1330} cy={400} r={340} fill={YL} /><circle cx={1330} cy={400} r={376} fill="none" stroke={PK} strokeWidth={7} strokeDasharray="7 26" strokeLinecap="round" transform={`rotate(${t0 * 60} 1330 400)`} />
        {/* bangku */}
        <Riso clip="b271" d="M-20 836H1940V910H-20Z" c={PK} sh="M-20 884H1940V910H-20Z" /><path d="M-20 910H1940V1100H-20Z" fill={PL} /><path d={[930, 978, 1030].map((y, i) => `M${60 + i * 70} ${y}q300 ${i * 6 - 6} 760 0M${1000 + i * 90} ${y + 10}q240 8 620 0`).join('')} stroke={PK} strokeWidth={5} fill="none" /><path d="M40 850H1880" stroke={CR} strokeWidth={5} strokeDasharray="280 40 90 30" />
        {/* tapak + badan tetap */}
        <Riso clip="t271" d="M760 836V806C760 790 780 780 800 780H1130C1150 780 1170 790 1170 806V836Z" c={T1} sh="M760 812H1170V836H760Z" />{[804, 1126].map((x) => <g key={x}><rect x={x - 22} y={764} width={44} height={20} rx={5} fill={T2} /><rect x={x - 12} y={750} width={24} height={16} rx={4} fill={YL} /></g>)}
        <Riso clip="p271" d="M856 784C880 740 880 700 866 660H1070C1056 700 1056 740 1080 784Z" c={T1} sh="M1000 640H1090V790H1000Z" />
        {/* pemegang ulir belakang rahang bergerak: rel + skru */}
        <rect x={900} y={594} width={mx + 160 - 900} height={64} fill={T2} /><rect x={900} y={602} width={mx + 160 - 900} height={9} fill={T1} />
        <g><rect x={mx + 130} y={548} width={190} height={34} fill={YL} />{Array.from({length: 14}, (_, i) => { const x = mx + 132 + ((i * 14 + (hang / 360) * 14) % 190); return <path key={i} d={`M${x} 548l9 34`} stroke={T2} strokeWidth={4} />; })}</g>
        <Riso clip="f271" d={`M740 520C740 480 780 470 820 468L900 420H${X0}V690H790C752 690 740 660 740 620Z`} c={T1} sh={`M740 620H${X0}V700H740ZM${X0 - 60} 420H${X0}V700H${X0 - 60}Z`} /><path d="M770 540C770 510 800 500 830 496L904 452" stroke={CR} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
        <rect x={X0 - 22} y={JY - 6} width={26} height={96} fill={CR} /><path d={Array.from({length: 7}, (_, i) => `M${X0 - 20} ${JY + 4 + i * 13}h22`).join('')} stroke={T2} strokeWidth={4} />
        {/* bilah kerja berdiri atas rel */}
        <g><path d={`M${X0 + 8} 594V300L${X0 + 30} 268L${X0 + 52} 300V594Z`} fill="#8fd0cf" /><path d={`M${X0 + 8} 594V300L${X0 + 30} 268V594Z`} fill="#c8ebe4" /><path d={`M${X0 + 8} 300L${X0 + 30} 268L${X0 + 52} 300`} stroke={cutting > 0.5 ? PK : CR} strokeWidth={7} fill="none" strokeLinejoin="round" /><circle cx={X0 + 30} cy={372} r={11} fill={T2} /></g>
        {/* rahang bergerak */}
        <Riso clip="m271" d={`M${mx} 420H${mx + 86}L${mx + 150} 500V640C${mx + 150} 676 ${mx + 130} 690 ${mx + 100} 690H${mx}Z`} c={T1} sh={`M${mx + 84} 420H${mx + 160}V700H${mx + 84}ZM${mx} 648H${mx + 150}V700H${mx}Z`} /><rect x={mx - 4} y={JY - 6} width={26} height={96} fill={CR} /><path d={Array.from({length: 7}, (_, i) => `M${mx - 2} ${JY + 4 + i * 13}h22`).join('')} stroke={T2} strokeWidth={4} />
        {/* kepala skru dan batang pemegang berputar */}
        <g transform={`translate(${mx + 336} 565)`}><path d={`M0 ${-168 * hl}V${168 * hl}`} stroke={T2} strokeWidth={25} strokeLinecap="round" /><path d={`M-5 ${-160 * hl}V${160 * hl}`} stroke={PK} strokeWidth={9} strokeLinecap="round" /><rect x={-34} y={-36} width={62} height={72} rx={15} fill={T1} /><rect x={-26} y={-28} width={12} height={56} rx={6} fill={CR} opacity={0.6} />{[-1, 1].map((s) => <circle key={s} cy={s * 172 * hl} r={20 + 7 * s * hz} fill={PK} stroke={T2} strokeWidth={6} />)}</g>
        {/* kikir */}
        <g transform={`translate(${fx} ${fy}) rotate(${(1 - on) * -9})`}><path d="M-290 -17H250L292 -4V5L250 13H-290Z" fill={T2} /><path d="M-284 -17H250L292 -4H-284Z" fill={T1} /><path d={Array.from({length: 40}, (_, i) => `M${-270 + i * 13} 12l13 -27`).join('')} stroke={CR} strokeWidth={2.6} opacity={0.7} /><path d="M-290 -11L-352 -7V5L-290 9Z" fill={T2} /><path d="M-344 -20C-400 -40 -490 -32 -520 -18C-540 -6 -540 8 -520 18C-490 32 -400 36 -344 18Z" fill={PK} /><path d="M-370 -16C-420 -28 -480 -22 -508 -10" stroke={CR} strokeWidth={8} fill="none" strokeLinecap="round" /><rect x={-356} y={-21} width={20} height={41} rx={4} fill={YL} /></g>
        {/* serbuk besi */}
        {FIL.map((f, i) => { const q = (t0 * f.k + f.p) % 1, a = Math.min(1, q * 9, (1 - q) * 5) * act, x = X0 + 30 + f.vx * 150 * q, y = 276 - (60 + f.v * 90) * q + 620 * q * q; return a > 0.02 && y < 836 && <path key={i} transform={`translate(${x} ${y}) rotate(${q * 500 + i * 40})`} d={`M${-f.r} 0L0 ${-f.r * 1.4}L${f.r} 0L0 ${f.r * 1.4}Z`} fill={i % 3 ? PK : T2} opacity={a} />; })}
        <path d={`M${X0 - 90} 836C${X0 - 60} ${820 - 8 * on} ${X0 + 110} ${818 - 8 * on} ${X0 + 150} 836Z`} fill={T2} />
        {/* nat dan sepana kecil atas bangku */}
        <g transform="translate(1610 806)"><path d={Array.from({length: 6}, (_, i) => `${i ? 'L' : 'M'}${Math.cos((i * TAU) / 6) * 40} ${Math.sin((i * TAU) / 6) * 26}`).join('') + 'Z'} fill={T1} /><ellipse rx={17} ry={10} fill={CR} /></g><g transform="translate(1740 814)"><rect x={-50} y={-10} width={130} height={22} rx={8} fill={YL} /><rect x={60} y={-24} width={34} height={50} rx={8} fill={T1} /></g>
        {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.c > 0.5 ? CR : T2} opacity={g.c > 0.5 ? 0.5 : 0.13} />)}
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={CR} strokeWidth={26} opacity={0.9 + 0.1 * wave(t0, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
