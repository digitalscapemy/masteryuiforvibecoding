import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan sisi: mata penggali mengangkat permatang, rantai rod bergetar menaikkan ubi, tanah gugur di celah rod dan ubi jatuh ke peti. */
const rnd = mulberry32(289);
const K = '#2a1830', A = {x: 1290, y: 800}, B = {x: 640, y: 400}; // rantai dari kanan bawah ke kiri atas
const LEN = Math.hypot(A.x - B.x, A.y - B.y), ANG = Math.atan2(B.y - A.y, B.x - A.x), RR = 46;
const TOT = 2 * LEN + TAU * RR, NROD = 44;
const loop = (s: number): [number, number] => { s = ((s % TOT) + TOT) % TOT; const ux = Math.cos(ANG), uy = Math.sin(ANG), nx = -uy, ny = ux; // sisi atas
  if (s < LEN) return [A.x + ux * s + nx * RR, A.y + uy * s + ny * RR]; s -= LEN; if (s < Math.PI * RR) { const a = s / RR; return [B.x + (nx * Math.cos(a) + ux * Math.sin(a)) * RR, B.y + (ny * Math.cos(a) + uy * Math.sin(a)) * RR]; } s -= Math.PI * RR; if (s < LEN) return [B.x - ux * s - nx * RR, B.y - uy * s - ny * RR]; s -= LEN; const a = s / RR; return [A.x + (-nx * Math.cos(a) - ux * Math.sin(a)) * RR, A.y + (-ny * Math.cos(a) - uy * Math.sin(a)) * RR]; };
const up = Math.sin(ANG + Math.PI / 2) < 0 ? 1 : -1; // pastikan sisi atas menghala ke atas
const POT = Array.from({length: 17}, (_, i) => ({p: i / 17, rx: 32 + rnd() * 16, ry: 24 + rnd() * 8, c: Math.floor(rnd() * 3), a: rnd() * 360, h: rnd() * 14}));
const SOIL = Array.from({length: 150}, () => ({p: rnd(), u: rnd() ** 1.5, r: 4 + rnd() * 11, k: 3 + Math.floor(rnd() * 3), c: Math.floor(rnd() * 3)}));
const PER = 900, UND = Array.from({length: 15}, (_, i) => ({x: (i / 15) * PER + rnd() * 26, y: 822 + rnd() * 70, rx: 28 + rnd() * 16, ry: 22 + rnd() * 8, a: rnd() * 180, c: Math.floor(rnd() * 3)}));
const CR = Array.from({length: 60}, () => ({x: rnd() * PER, y: 790 + rnd() * 280, r: 5 + rnd() * 15, c: Math.floor(rnd() * 3)}));
const PC = ['#f0c878', '#e3b45f', '#f7d890'];
const potato = (rx: number, ry: number, c: number) => <g><path d={`M${-rx} 0C${-rx} ${-ry * 1.25} ${-rx * 0.1} ${-ry * 1.1} ${rx * 0.3} ${-ry}C${rx * 1.1} ${-ry * 0.8} ${rx * 1.1} ${ry * 0.7} ${rx * 0.4} ${ry}C${-rx * 0.3} ${ry * 1.25} ${-rx} ${ry} ${-rx} 0Z`} fill={PC[c]} stroke={K} strokeWidth={6} /><path d={`M${-rx * 0.6} ${-ry * 0.3}Q${-rx * 0.4} ${-ry * 0.75} 0 ${-ry * 0.72}`} stroke="#fff4cf" strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M${rx * 0.3} ${-ry * 0.1}q6 6 13 1M${-rx * 0.2} ${ry * 0.4}q6 6 12 1`} stroke="#a8773a" strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>;

export const F289PotatoDigger: React.FC = () => {
  const t = useT(), dx = t * 2 * PER;
  const vib = wave(t, 26) * 3, bx = B.x, by = B.y;
  const top = (s: number): [number, number] => { const [x, y] = loop(s); return up > 0 ? [x, y] : [2 * (A.x + Math.cos(ANG) * s) - x, 2 * (A.y + Math.sin(ANG) * s) - y]; };
  return (
    <AbsoluteFill style={{background: '#b9a3e3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k289" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f7fd6" /><stop offset="1" stopColor="#f3d6e6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k289)" />
        {[[0.1, 130, 1], [0.6, 210, 0.8]].map(([x0, y, s], i) => <path key={i} transform={`translate(${((x0 + t) % 1) * 2500 - 300} ${y}) scale(${s})`} d="M-140 26H150C186 26 184 -14 148 -16C140 -56 82 -64 62 -36C42 -78 -32 -76 -42 -28C-90 -44 -116 -16 -110 2C-150 0 -160 26 -140 26Z" fill="#fff" opacity={0.75} />)}
        {[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${k * 900 - 900 + ((t * 1) % 1) * 900} 0)`} d="M0 700C150 620 300 610 450 660S750 720 900 700V900H0Z" fill="#a487c9" />)}
        {/* tanah: kanan permatang belum digali, kiri rata */}
        <clipPath id="r289"><path d="M1345 560H1960V1090H1200V938H1500L1345 800Z" /></clipPath>
        <path d="M0 920H1240L1300 896H1500L1560 930H1920V1090H0Z" fill="#7d4a31" />
        <g clipPath="url(#r289)">{[-1, 0, 1, 2, 3].map((k) => { const x = k * PER + (dx % PER) - 200; return <g key={k} transform={`translate(${x} 0)`}><path d={`M0 ${1100}V760Q${PER / 2} 744 ${PER} 760V1100Z`} fill="#7d4a31" />{CR.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.r} ry={c.r * 0.7} fill={['#96603f', '#643824', '#a9724c'][c.c]} />)}<path d={`M0 760Q${PER / 2} 744 ${PER} 760`} stroke={K} strokeWidth={7} fill="none" />
          {UND.map((u, i) => <g key={i} transform={`translate(${u.x} ${u.y}) rotate(${u.a})`}>{potato(u.rx, u.ry, u.c)}</g>)}
          {[90, 240, 390, 540, 690, 840].map((q, i) => <g key={i} transform={`translate(${q} 758)`}><path d="M0 60C-4 20 4 0 0 -30" stroke="#3f7a45" strokeWidth={9} fill="none" />{[-58, -28, 0, 28, 58].map((a, j) => <path key={j} transform={`translate(0 -22) rotate(${a + wave(t, 3, i / 6) * 5})`} d="M0 0C-20 -22 -18 -58 0 -76C18 -58 20 -22 0 0Z" fill={j % 2 ? '#5fa84f' : '#7cc25c'} stroke={K} strokeWidth={5} />)}</g>)}</g>; })}</g>
        {/* tanah longgar di bawah rantai */}
        <path d={`M-10 ${914}C200 ${896} 500 ${884} 760 ${880}C960 ${872} 1120 ${884} 1300 ${930}L1300 1090H-10Z`} fill="#7d4a31" /><path d="M-10 914C200 896 500 884 760 880C960 872 1120 884 1300 930" fill="none" stroke={K} strokeWidth={7} />
        {Array.from({length: 44}, (_, i) => { const x = 1240 - (((1300 - i * 30 + 1300 - dx * 0 ) % 1300)) , y = 930 + ((i * 53) % 130); return <ellipse key={i} cx={(((i * 97 + dx * 0) % 1240))} cy={y} rx={8 + (i % 4) * 4} ry={6 + (i % 3) * 3} fill={['#96603f', '#643824', '#a9724c'][i % 3]} opacity={x > -1 ? 1 : 1} />; })}
        {/* rangka + roda */}
        <path d={`M560 ${360}L1500 ${300}`} stroke={K} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M562 360L1498 300" stroke="#8d4fc4" strokeWidth={20} fill="none" strokeLinejoin="round" /><path d="M1500 300H1960" stroke={K} strokeWidth={34} /><path d="M1500 300H1960" stroke="#8d4fc4" strokeWidth={20} />
        <path d="M900 330V640M1290 310V760" stroke={K} strokeWidth={24} /><path d="M900 330V640M1290 310V760" stroke="#b98be0" strokeWidth={11} />
        {/* mata penggali */}
        <path d="M1262 800L1330 770L1560 930L1500 950C1420 920 1340 860 1262 850Z" fill="#d9dee8" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M1330 784L1520 920" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
        {/* tanah naik pada mata */}
        {Array.from({length: 18}, (_, i) => { const q = (t * 6 + i / 18) % 1; return <circle key={i} cx={1560 - q * 260} cy={880 - q * 130 - Math.sin(q * Math.PI) * 26 + ((i * 7) % 5) * 7} r={(16 + ((i * 11) % 14)) * Math.min(1, q * 6, (1 - q) * 6)} fill={['#96603f', '#643824', '#a9724c'][i % 3]} stroke={K} strokeWidth={3} />; })}
        {/* tanah gugur */}
        {SOIL.map((s, i) => { const [x, y] = top(s.u * LEN * 0.96), q = (t * s.k + s.p) % 1, yy = y + 14 + q * q * 560; return yy < 896 && <circle key={i} cx={x + (s.p - 0.5) * 26} cy={yy} r={s.r * Math.min(1, q * 9)} fill={['#96603f', '#643824', '#a9724c'][s.c]} />; })}
        <g transform={`translate(0 ${vib * 0.4})`}>
          {/* rantai rod */}
          {[A, B].map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y})`}><circle r={RR - 6} fill="#8d4fc4" stroke={K} strokeWidth={7} /><g transform={`rotate(${-((t * 8 * (TOT / NROD) * 2) / RR) * 57.2958 * 0 - t * 360 * 4})`}>{[0, 60, 120].map((a) => <path key={a} d={`M${-RR + 14} 0H${RR - 14}`} stroke={K} strokeWidth={7} transform={`rotate(${a})`} />)}</g><circle r={10} fill="#f3d6e6" /></g>)}
          <path d={Array.from({length: 90}, (_, i) => { const [x, y] = loop((i / 90) * TOT); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('') + 'Z'} fill="none" stroke={K} strokeWidth={9} />
          {Array.from({length: NROD}, (_, i) => { const [x, y] = loop(((i + up * t * 22) / NROD) * TOT); return <g key={i}><circle cx={x} cy={y} r={11} fill={K} /><circle cx={x} cy={y} r={6} fill="#d9dee8" /></g>; })}
          {/* ubi menaiki rantai lalu jatuh */}
          {POT.map((p, i) => { const q = (t * 2 + p.p) % 1, up1 = 0.76; let x, y, r; if (q < up1) { const s = (q / up1) * LEN; [x, y] = top(s); y -= 30 + p.h + Math.abs(wave(t, 13, p.p * 3)) * 13; x += 4; r = p.a + q * 420; } else { const z = (q - up1) / (1 - up1); x = B.x - 40 - z * 250; y = B.y - 76 - p.h - z * 60 + z * z * 370; r = p.a + q * 420 + z * 200; } const s = Math.min(1, q * 14) * (q > 0.985 ? (1 - q) / 0.015 : 1); return <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{potato(p.rx, p.ry, p.c)}</g>; })}
        </g>
        {/* peti */}
        <g transform="translate(330 0)">{Array.from({length: 13}, (_, i) => <g key={i} transform={`translate(${-120 + (i % 7) * 42 + (i > 6 ? 20 : 0)} ${i > 6 ? 676 + Math.abs(wave(t, 4, i / 6)) * 3 : 712}) rotate(${i * 47})`}>{potato(37, 27, i % 3)}</g>)}<path d="M-170 710H190L170 900H-150Z" fill="#f2a24a" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M-164 770H184M-158 834H178" stroke={K} strokeWidth={6} /><path d="M-120 712L-108 898M140 712L128 898" stroke={K} strokeWidth={6} /><path d="M-150 728H-128M-146 788H-124" stroke="#ffd59a" strokeWidth={9} strokeLinecap="round" /></g>
        <g transform="translate(980 850)"><circle r={112} fill={K} /><circle r={62} fill="#8d4fc4" stroke="#f3d6e6" strokeWidth={6} /><g transform={`rotate(${t * -360 * 2})`}>{Array.from({length: 16}, (_, i) => <path key={i} d="M-8 -108L8 -88" stroke="#6a4a7a" strokeWidth={13} transform={`rotate(${i * 22.5})`} />)}{[0, 90, 180, 270].map((a) => <circle key={a} cy={-36} r={9} fill={K} transform={`rotate(${a})`} />)}</g><circle r={15} fill="#f3d6e6" /></g>
      </svg>
    </AbsoluteFill>
  );
};
