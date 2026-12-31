import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Radio lama di ambang dapur menunggu azan: jarum tala menyapu, gelombang bunyi berbentuk lengkung, poster abad pertengahan. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const TE = '#1f5f66', TD = '#143f48', OR = '#ef7b32', CR = '#f8ebcf', MU = '#e9b03a', BR = '#6d3a22', PK = '#f2a488';
const r = mulberry32(392), GR = N(170, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.6, k: r()}));
const arc = (cx: number, cy: number, R: number, a0: number, a1: number) => `M${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R}A${R} ${R} 0 0 1 ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`;
export const M392VintageRadio: React.FC = () => {
  const t = useT(), beat = 0.5 + 0.5 * wave(t, 10), jig = Math.abs(wave(t, 10)) * 3, SX = 1040, SY = 640, tune = 0.5 + 0.42 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: TE}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="gr"><circle cx={SX} cy={SY} r={150} /></clipPath><clipPath id="wd"><path d="M560 850V330C560 170 740 150 860 20C980 150 1160 170 1160 330V850Z" transform="translate(520 0)" /></clipPath></defs>
        <rect width={W} height={H} fill={TE} />
        {/* gelombang bunyi besar dari pembesar suara */}
        {N(11, (i) => { const u = (i + t * 5) / 11 % 1, R = 170 + u * 1150; return <g key={i} opacity={Math.min(1, u * 7) * (1 - u) ** 0.8}><path d={arc(SX, SY, R, Math.PI * 0.86, Math.PI * 1.42)} stroke={[MU, CR, OR][i % 3 === 0 ? 0 : i % 3 === 1 ? 0 : 0]} strokeWidth={22 * (1 - u * 0.4)} fill="none" strokeLinecap="round" opacity={0.55} /><path d={arc(SX, SY, R + 30, Math.PI * 0.94, Math.PI * 1.34)} stroke={PK} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /></g>; })}
        {/* tingkap subuh */}
        <g transform="translate(520 0)"><path d="M530 850V322C530 150 720 130 860 -14C1000 130 1190 150 1190 322V850Z" fill={CR} /></g><g clipPath="url(#wd)"><rect x={1060} width={660} height={860} fill="#f6b98a" /><rect x={1060} width={660} height={300} fill="#2c4f7a" /><path d="M1060 260C1200 220 1420 300 1720 230V420H1060Z" fill="#7a6a94" /><path d="M1060 380C1240 340 1480 410 1720 360V560H1060Z" fill="#d98a86" /><circle cx={1390} cy={620} r={150} fill="#ffdf9a" /><g transform="translate(1410 200) rotate(-24)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={CR} transform="scale(0.86)" /></g>{N(9, (i) => <path key={i} transform={`translate(${[1180, 1260, 1330, 1530, 1600, 1550, 1240, 1640, 1480][i]} ${[230, 150, 90, 130, 240, 300, 310, 330, 60][i]}) scale(${0.7 + 0.4 * wave(t, 2, i * 0.27)}) rotate(${t * 90})`} d="M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z" fill={CR} />)}<path d="M1060 640C1160 600 1220 620 1280 610V520H1274V508H1284L1294 440L1304 508H1314V520H1308V604H1350C1340 540 1400 520 1430 470C1460 520 1520 540 1510 604H1720V860H1060Z" fill="#8a3f3a" /><path d="M1060 720C1220 680 1440 740 1720 690V860H1060Z" fill="#5a2a30" />{N(6, (i) => <path key={i} d={`M${1370 + i * 22} 660v-22a7 8 0 0 1 14 0v22z`} fill={MU} opacity={0.75 + 0.25 * wave(t, 1, i * 0.2)} />)}</g>
        <path d="M1390 100V850M1080 470H1700" stroke={CR} strokeWidth={14} />
        {/* langsir ditiup */}
        {[[1040, 1], [1740, -1]].map(([x, s], q) => { const b = wave(t, 1, q * 0.3) * 24 + 10; return <g key={x} transform={`translate(${x} 96) scale(${s} 1)`}>{N(4, (i) => <path key={i} d={`M${-26 + i * 40} 0H${14 + i * 40}C${20 + i * 38 + b * 0.4} 260 ${-4 + i * 32 + b} 500 ${10 + i * 34 + b * 1.4} 736H${-28 + i * 36 + b * 1.4}C${-44 + i * 32 + b} 500 ${-20 + i * 38 + b * 0.4} 260 ${-26 + i * 40} 0Z`} fill={i % 2 ? '#f29a5c' : OR} />)}</g>; })}<rect x={990} y={78} width={800} height={20} rx={10} fill={BR} /><circle cx={986} cy={88} r={20} fill={MU} /><circle cx={1794} cy={88} r={20} fill={MU} />
        {/* ambang */}
        <rect y={846} width={W} height={34} fill={MU} /><rect y={880} width={W} height={210} fill="#c9562a" /><rect y={880} width={W} height={12} fill={BR} opacity={0.4} />{N(13, (i) => <g key={i} transform={`translate(${i * 160 + 40} 986)`}><path d="M0 -62L62 0L0 62L-62 0Z" fill={i % 2 ? TE : MU} /><path d="M0 -34L34 0L0 34L-34 0Z" fill={CR} /><circle r={11} fill={OR} /></g>)}
        {/* bayang radio */}
        <path d="M824 850H1720L1660 874H880Z" fill={BR} opacity={0.35} />
        {/* RADIO */}
        <g transform={`translate(0 ${-jig * 0.5}) rotate(${wave(t, 5) * 0.25} 1270 850)`}>
          <path d="M1480 440L1660 130" stroke="#d9dcd8" strokeWidth={8} strokeLinecap="round" /><path d="M1480 440L1590 250" stroke="#aeb6b4" strokeWidth={12} strokeLinecap="round" /><circle cx={1662} cy={126} r={12} fill={OR} />
          <path d="M930 440C930 370 960 350 1010 350H1530C1580 350 1610 370 1610 440" stroke={BR} strokeWidth={26} fill="none" />
          <rect x={860} y={840} width={70} height={20} rx={8} fill={BR} /><rect x={1610} y={840} width={70} height={20} rx={8} fill={BR} />
          <rect x={830} y={430} width={880} height={416} rx={64} fill={BR} /><rect x={846} y={444} width={848} height={388} rx={52} fill={CR} /><path d="M1270 444H1642A52 52 0 0 1 1694 496V780A52 52 0 0 1 1642 832H1270Z" fill="#ecd6a8" /><path d="M898 444H1210V832H898A52 52 0 0 1 846 780V496A52 52 0 0 1 898 444Z" fill={OR} />
          {/* pembesar suara */}
          <circle cx={SX} cy={SY} r={170} fill={TD} /><g transform={`translate(${SX} ${SY}) scale(${1 + beat * 0.035}) translate(${-SX} ${-SY})`}><circle cx={SX} cy={SY} r={150} fill="#1d5058" /><g clipPath="url(#gr)">{N(17, (i) => N(17, (j) => { const x = SX - 152 + i * 19, y = SY - 152 + j * 19, d = Math.hypot(x - SX, y - SY), q = 5.6 + 2.6 * Math.sin(d / 26 - TAU * t * 10); return d < 150 ? <circle key={i + '-' + j} cx={x} cy={y} r={Math.max(1.5, q)} fill={CR} opacity={0.92} /> : null; }))}</g><circle cx={SX} cy={SY} r={48} fill={OR} /><path transform={`translate(${SX - 4} ${SY}) scale(0.32) rotate(-20)`} d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={CR} /></g>
          {/* dail tala tanpa angka */}
          <rect x={1256} y={490} width={400} height={128} rx={20} fill={TD} /><rect x={1268} y={502} width={376} height={104} rx={14} fill="#ffe6a8" /><rect x={1268} y={502} width={376} height={104} rx={14} fill="#ffb84a" opacity={0.25 + 0.2 * beat} />{N(29, (i) => <path key={i} d={`M${1288 + i * 12} ${i % 4 ? 540 : 526}V566`} stroke={BR} strokeWidth={i % 4 ? 3 : 5} strokeLinecap="round" />)}{N(5, (i) => <circle key={i} cx={1300 + i * 78} cy={584} r={6} fill={[OR, TE, OR, TE, OR][i]} />)}<path d={`M${1290 + tune * 332} 508V600`} stroke={OR} strokeWidth={8} strokeLinecap="round" /><path d="M1284 512H1380L1330 598H1284Z" fill="#fff" opacity={0.3} />
          {/* tombol */}
          {[[1326, 728, 58, t * 0 + tune * 280], [1586, 728, 58, -tune * 190]].map(([x, y, q, a]) => <g key={x} transform={`translate(${x} ${y})`}><circle cx={5} cy={8} r={q} fill={BR} opacity={0.4} /><circle r={q} fill={TE} />{N(20, (i) => <path key={i} transform={`rotate(${i * 18 + a})`} d={`M0 ${-q + 2}V${-q + 13}`} stroke={TD} strokeWidth={6} />)}<circle r={q - 18} fill="#2f7f86" /><path transform={`rotate(${a})`} d={`M0 -8V${-q + 20}`} stroke={CR} strokeWidth={8} strokeLinecap="round" /></g>)}
          {N(3, (i) => <g key={i}><rect x={1412 + i * 34} y={694 + (i === 1 ? 10 : 0)} width={26} height={62} rx={8} fill={[OR, CR, MU][i]} stroke={BR} strokeWidth={4} /></g>)}<circle cx={1456} cy={790} r={9} fill={OR} opacity={0.4 + 0.6 * beat} />
          <path d="M880 474C960 456 1120 456 1190 462" stroke="#ffb98a" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />
        </g>
        {/* cawan teh kiri */}
        <g transform="translate(690 846)"><ellipse cy={-2} rx={104} ry={14} fill={CR} /><ellipse cy={-6} rx={78} ry={9} fill="#e0c690" /><path d="M-60 -96H60C60 -44 40 -8 0 -8C-40 -8 -60 -44 -60 -96Z" fill={CR} /><path d="M8 -96H60C60 -44 40 -8 8 -8Z" fill="#e0c690" /><path d="M58 -82C96 -88 96 -36 46 -34" stroke={CR} strokeWidth={13} fill="none" /><ellipse cy={-96} rx={60} ry={10} fill="#8a3f1c" /><path d="M-40 -66L-22 -48L-4 -66L14 -48L32 -66" stroke={OR} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />{N(3, (i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${-24 + i * 24 + Math.sin(u * 6) * 8} ${-112 - u * 90}q-16 -16 0 -32t0 -32`} stroke={CR} strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7 * Math.sin(u * Math.PI)} />; })}</g>
        {/* not dan bintang terbang mengikut gelombang */}
        {N(8, (i) => { const u = (t * 2 + i / 8) % 1, a = Math.PI * (0.98 + ((i * 0.37) % 1) * 0.34), R = 220 + u * 820; return <g key={i} transform={`translate(${SX + Math.cos(a) * R} ${SY + Math.sin(a) * R + wave(t, 3, i * 0.2) * 14}) rotate(${wave(t, 2, i * 0.3) * 20}) scale(${Math.min(1, u * 5) * (1 - u * 0.25)})`} opacity={Math.min(1, (1 - u) * 4)}>{i % 2 ? <path d="M0 -30L8 -8L30 0L8 8L0 30L-8 8L-30 0L-8 -8Z" fill={MU} /> : <path transform="scale(0.28) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={CR} />}</g>; })}
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k > 0.5 ? '#fff' : '#0b2328'} opacity={0.14} />)}
      </svg>
    </AbsoluteFill>
  );
};
