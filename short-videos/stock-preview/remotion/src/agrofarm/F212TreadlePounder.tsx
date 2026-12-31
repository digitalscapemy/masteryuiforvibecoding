import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Siluet gaya wayang: lesung kaki. Tuas berputar atas paksi, alu menumbuk lesung batu 5 kali setiap loop. */
const K = '#1c0c06';
const PX = 860, PY = 690, ARM = 520, BACK = 440;
const lace = (n: number, f: (i: number) => string) => Array.from({length: n}, (_, i) => f(i)).join('');

export const F212TreadlePounder: React.FC = () => {
  const t = useT(), c = (t * 5) % 1;
  // naik perlahan, jatuh pantas, pantul kecil
  const up = c < 0.55 ? 0.5 - 0.5 * Math.cos(Math.PI * c / 0.55) : c < 0.72 ? 1 - ((c - 0.55) / 0.17) ** 2 : 0.07 * Math.sin(Math.PI * (c - 0.72) / 0.28);
  const a = -2 - up * 17, rad = (a * Math.PI) / 180, hx = PX + Math.cos(rad) * ARM, hy = PY + Math.sin(rad) * ARM;
  const hit = pulse(c, 0.73, 0.07);
  const hang = (x: number, p: number, l: number) => { const s = wave(t, 1, p) * 5; return <g transform={`translate(${x} 236) rotate(${s})`}><circle cy={l + 66} r={130} fill="url(#lamp)" opacity={0.8 + 0.12 * wave(t, 5, p) + 0.08 * wave(t, 9, p)} /><path d={`M0 0V${l}`} stroke={K} strokeWidth={5} /><path d={`M-34 ${l}H34L26 ${l + 18}H-26ZM-26 ${l + 20}C-44 ${l + 60} -30 ${l + 100} 0 ${l + 110}C30 ${l + 100} 44 ${l + 60} 26 ${l + 20}Z`} fill={K} /><path d={`M-14 ${l + 34}C-24 ${l + 60} -14 ${l + 88} 0 ${l + 92}C14 ${l + 88} 24 ${l + 60} 14 ${l + 34}Z`} fill="#ffe9a8" /></g>; };
  return (
    <AbsoluteFill style={{background: '#f2a63c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="scr" cx="0.62" cy="0.5" r="0.78"><stop offset="0" stopColor="#fff2bd" /><stop offset="0.3" stopColor="#ffd46f" /><stop offset="0.65" stopColor="#ef9130" /><stop offset="1" stopColor="#8a3512" /></radialGradient>
          <radialGradient id="lamp"><stop offset="0" stopColor="#fff6cf" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd46f" stopOpacity="0" /></radialGradient>
          <pattern id="cl" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0H7M0 0V7" stroke="#7a2d0c" strokeWidth={0.9} opacity={0.17} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#scr)" />
        {/* lapisan jauh: gunung dan sawah, lembut */}
        <path d="M0 700L260 430L420 560L640 330L900 610L1200 480L1500 640L1920 520V1080H0Z" fill="#c9661f" opacity={0.32} />
        <path d="M0 770C300 700 520 760 800 730C1200 690 1500 760 1920 700V1080H0Z" fill="#a34a14" opacity={0.4} />
        {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 3), x = i * 43 + r() * 20, h = 80 + r() * 70, b = (r() - 0.5) * 60 + wave(t, 1, r() * 0.4 - x / 2600) * 14; return <g key={i} opacity={0.5}><path d={`M${x} 860Q${x + b * 0.2} ${860 - h * 0.7} ${x + b} ${860 - h}`} stroke="#7a2d0c" strokeWidth={5} fill="none" />{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={x + b + j * 5 * Math.sign(b)} cy={860 - h + j * 10} rx={7} ry={4} fill="#7a2d0c" />)}</g>; })}
        {/* bumbung wakaf berukir */}
        <path d="M250 250C420 226 560 160 640 40L660 6H1330L1350 40C1430 160 1570 226 1760 250L1740 276H270Z" fill={K} />
        <path d={lace(26, (i) => `M${300 + i * 55} 280h44l-22 40Z`)} fill={K} /><path d={lace(26, (i) => `M${315 + i * 55} 286h14l-7 13Z`)} fill="#ffcf6a" />
        <path d={lace(9, (i) => { const x = 690 + i * 76; return `M${x} 96c14 -26 34 -26 34 0c0 26 -20 26 -34 0c-14 26 -34 26 -34 0c0 -26 20 -26 34 0Z`; })} fill="#ffcf6a" /><path d={lace(15, (i) => `M${560 + i * 62} 196l14 -20l14 20l-14 20Z`)} fill="#ffcf6a" />
        <path d="M650 -4C620 -30 600 -50 640 -70L680 0ZM1340 -4C1370 -30 1390 -50 1350 -70L1310 0Z" fill={K} />
        {[360, 1640].map((x) => <g key={x}><path d={`M${x - 20} 262H${x + 20}V930H${x - 20}Z`} fill={K} /><path d={`M${x - 34} 262H${x + 34}L${x + 22} 306H${x - 22}ZM${x - 40} 930H${x + 40}V890H${x - 40}Z`} fill={K} />{[380, 480, 580, 680, 780].map((y) => <path key={y} d={`M${x} ${y - 24}l10 24l-10 24l-10 -24Z`} fill="#ffcf6a" />)}</g>)}
        {hang(560, 0.1, 90)}{hang(1500, 0.6, 60)}
        {/* lantai */}
        <path d="M0 930H1920V1080H0Z" fill={K} /><path d={lace(48, (i) => `M${i * 40 + 6} 952h28l-14 22Z`)} fill="#d9782a" /><path d="M0 990H1920" stroke="#d9782a" strokeWidth={4} />
        {/* tiang paksi berukir */}
        <path d={`M${PX - 74} 932L${PX - 34} ${PY - 40}H${PX + 34}L${PX + 74} 932H${PX + 34}L${PX} ${PY + 80}L${PX - 34} 932Z`} fill={K} /><path d={`M${PX - 40} ${PY - 40}C${PX - 60} ${PY - 90} ${PX - 20} ${PY - 110} ${PX} ${PY - 78}C${PX + 20} ${PY - 110} ${PX + 60} ${PY - 90} ${PX + 40} ${PY - 40}Z`} fill={K} /><circle cx={PX} cy={PY - 66} r={8} fill="#ffcf6a" />
        {/* tuas */}
        <g transform={`rotate(${a} ${PX} ${PY})`}>
          <path d={`M${PX - BACK} ${PY - 16}C${PX - 200} ${PY - 26} ${PX + 200} ${PY - 34} ${PX + ARM + 60} ${PY - 30}C${PX + ARM + 104} ${PY - 40} ${PX + ARM + 104} ${PY - 82} ${PX + ARM + 66} ${PY - 78}C${PX + ARM + 96} ${PY - 108} ${PX + ARM + 150} ${PY - 60} ${PX + ARM + 116} ${PY - 8}C${PX + ARM + 90} ${PY + 26} ${PX + ARM + 40} ${PY + 26} ${PX + ARM} ${PY + 26}H${PX - BACK}Z`} fill={K} />
          <path d={`M${PX - BACK - 40} ${PY - 26}H${PX - BACK + 130}V${PY - 6}H${PX - BACK - 40}Z`} fill={K} />
          <path d={lace(7, (i) => `M${PX + 90 + i * 56} ${PY - 6}c10 -18 26 -18 26 0c0 14 -16 14 -26 0Z`)} fill="#ffcf6a" /><path d={lace(6, (i) => `M${PX - 100 - i * 44} ${PY + 4}l12 -12l12 12l-12 12Z`)} fill="#ffcf6a" />
          <circle cx={PX} cy={PY} r={26} fill="#ffcf6a" /><circle cx={PX} cy={PY} r={15} fill={K} />
          <circle cx={PX + ARM} cy={PY} r={9} fill="#ffcf6a" />
        </g>
        {/* alu tergantung pada hujung tuas, sentiasa tegak condong sedikit */}
        <g transform={`translate(${hx} ${hy}) rotate(${a * 0.35 + 0.5})`}><path d="M-24 -46H24V-20L18 0V130L30 160V188Q0 214 -30 188V160L-18 130V0L-24 -20Z" fill={K} /><path d="M-12 26h24v10h-24ZM-12 50h24v10h-24Z" fill="#ffcf6a" /></g>
        {/* lesung */}
        <g transform={`translate(${PX + ARM - 4} 930) scale(${1 + hit * 0.02} ${1 - hit * 0.02})`}><path d="M-150 -96H150C146 -50 110 -34 92 -20L112 0H-112L-92 -20C-110 -34 -146 -50 -150 -96Z" fill={K} /><path d={lace(9, (i) => `M${-116 + i * 29} -72a10 10 0 1 0 0.1 0Z`)} fill="#ffcf6a" /><path d="M-140 -98C-90 -130 90 -130 140 -98Z" fill="#5a2208" /></g>
        {/* bijirin terpercik */}
        {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 40), u = (c + 1 - 0.73) % 1, k = Math.min(1, u / (0.45 + r() * 0.35)); if (k >= 1) return null; const an = -Math.PI / 2 + (r() - 0.5) * 1.9, v = 120 + r() * 170; return <ellipse key={i} cx={PX + ARM + Math.cos(an) * v * k * 1.3 + (r() - 0.5) * 120} cy={824 + Math.sin(an) * v * 2.2 * k * (1 - k)} rx={9} ry={4.4} transform={`rotate(${r() * 360 + k * 400} ${PX + ARM + Math.cos(an) * v * k * 1.3} ${824 + Math.sin(an) * v * 2.2 * k * (1 - k)})`} fill={i % 3 ? K : '#8a3a10'} />; })}
        {/* bakul padi + ayam */}
        <g transform="translate(1085 930) scale(0.9)"><path d="M-120 0C-140 -60 -128 -110 -112 -130H112C128 -110 140 -60 120 0Z" fill={K} /><path d={lace(16, (i) => `M${-98 + (i % 8) * 28} ${-100 + Math.floor(i / 8) * 46}l10 14l-10 14l-10 -14Z`)} fill="#ffcf6a" /><path d="M-108 -132C-70 -190 70 -190 108 -132Z" fill={K} /></g>
        {[[1740, 1, 0.1], [160, -1, 0.55]].map(([x, d, p], i) => { const pk = Math.max(0, wave(t, 3, p)) ** 2 * 62; return <g key={i} transform={`translate(${x} 930) scale(${-d} 1)`}><path d="M-10 -2L-6 -42M16 -2L12 -42M-22 0H4M4 0H30" stroke={K} strokeWidth={6} /><path d="M-52 -96C-90 -120 -96 -160 -70 -180C-66 -150 -50 -130 -30 -118C0 -122 30 -112 44 -92C50 -60 20 -34 -8 -36C-34 -38 -50 -66 -52 -96Z" fill={K} /><g transform={`rotate(${pk} 26 -86)`}><path d="M6 -90C14 -120 22 -140 40 -150C60 -152 66 -132 56 -118C54 -96 48 -80 34 -66Z" fill={K} /><path d="M60 -140L84 -130L60 -126Z" fill={K} /><path d="M34 -148C30 -166 42 -166 44 -154C50 -168 60 -162 56 -146Z" fill={K} /><circle cx={50} cy={-137} r={3.4} fill="#ffcf6a" /></g><path d="M-34 -92C-14 -100 10 -92 20 -76C4 -64 -24 -66 -34 -92Z" fill="#d9782a" opacity={0.85} /></g>; })}
        <rect width={W} height={H} fill="url(#cl)" />
        <path d={`M0 0H${W}V${H}H0ZM24 24V${H - 24}H${W - 24}V24Z`} fillRule="evenodd" fill="#3b1406" />
        <circle cx={PX + ARM} cy={800} r={300} fill="url(#lamp)" opacity={hit * 0.22} />
        {Array.from({length: 24}, (_, i) => { const r = mulberry32(i + 600); return <circle key={i} cx={420 + r() * 1200 + wave(t, 1, r()) * 40} cy={360 + r() * 460 + wave(t, 1, r()) * 26} r={2 + r() * 2.5} fill="#fff4c4" opacity={0.35 + 0.3 * Math.sin(TAU * (t * 2 + r()))} />; })}
      </svg>
    </AbsoluteFill>
  );
};
