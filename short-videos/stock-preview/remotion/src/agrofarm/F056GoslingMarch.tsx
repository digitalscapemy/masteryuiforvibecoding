import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ibu angsa dan lima anak berbaris, risograph dua dakwat (biru + oren pendar) dengan halftone dan daftar cetak lari sikit. */
const BL = '#2f4fb0', OR = '#ff6b3b', PAPER = '#f6f0e2';
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const r = mulberry32(56);
const HILL = (y: number, a: number, k: number, ph: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W * 2; x += 40) d += `L${x} ${y - a * Math.sin((TAU * k * x) / W + ph) - a * 0.4 * Math.sin((TAU * (k + 2) * x) / W + ph * 3)}`; return d + `L${W * 2} ${H}Z`; };
const [HA, HB] = [HILL(560, 60, 1, 1), HILL(690, 40, 2, 2.4)];
const TUFT = Array.from({length: 22}, (_, i) => ({x: i * 87 + r() * 50, y: 900 + r() * 150, s: 0.6 + r() * 0.8}));
const DOTS = Array.from({length: 60}, () => ({x: r() * W, y: 880 + r() * 190, w: 10 + r() * 60}));
const GRIT = Array.from({length: 500}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2}));

const Foot: React.FC<{x: number; y: number; f: number; s: number}> = ({x, y, f, s}) => {
  const c = Math.cos(TAU * f), lift = Math.max(0, c) * 34 * s, dx = Math.sin(TAU * f) * 40 * s, ty = y + 100 * s - lift;
  return <g stroke={OR} strokeLinecap="round" fill="none"><path d={`M${x} ${y}Q${x + dx * 0.3 - 8 * s} ${y + 50 * s} ${x + dx} ${ty}`} strokeWidth={13 * s} /><path transform={`translate(${x + dx} ${ty}) rotate(${Math.max(0, c) * 34})`} d={`M${-12 * s} 0L${50 * s} ${8 * s}L${42 * s} ${-8 * s}Z`} fill={OR} strokeWidth={9 * s} strokeLinejoin="round" /></g>;
};
const Goose: React.FC<{t: number; f: number}> = ({t, f}) => {
  const rock = Math.sin(TAU * f) * 3.2, nk = Math.sin(TAU * f * 2 + 0.6) * 7;
  const body = sp([[-270, -30], [-330, -96], [-250, -110], [-130, -150], [10, -150], [130, -120], [196, -60], [200, 10], [130, 80], [0, 104], [-130, 80]]);
  const neck = `M92 -110C170 -150 ${180 + nk} -230 ${150 + nk} -310C${134 + nk} -372 ${176 + nk} -420 ${232 + nk} -414C${286 + nk} -408 ${304 + nk} -366 ${290 + nk} -334C${276 + nk} -306 ${246 + nk} -304 ${240 + nk} -270C${246 + nk} -190 270 -100 200 6C150 0 100 -40 92 -110Z`;
  return (
    <g>
      <Foot x={-10} y={90} f={f} s={1.2} /><Foot x={40} y={92} f={f + 0.5} s={1.2} />
      <g transform={`rotate(${rock} 0 60)`}>
        <path d={body} fill={PAPER} /><path d={neck} fill={PAPER} />
        <path d={sp([[-270, -10], [-150, 30], [0, 44], [120, 20], [200, -20], [196, 20], [130, 80], [0, 104], [-130, 80]])} fill="url(#hb)" /><path d={`M206 -20C220 -120 210 -210 ${206 + nk} -290L${240 + nk} -290C${240 + nk} -200 262 -100 206 0Z`} fill="url(#hb)" />
        <path d={sp([[-300, -78], [-180, -118], [-40, -124], [70, -80], [80, -20], [0, 26], [-120, 20], [-220, -20]])} fill={PAPER} stroke={BL} strokeWidth={7} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${40 - i * 60} ${-60 + i * 4}C${20 - i * 60} ${-20 + i * 4} ${-20 - i * 58} ${-4 - i * 3} ${-70 - i * 52} ${-10 - i * 12}`} stroke={BL} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        <path d={`M196 -56C190 -130 ${180 + nk} -200 ${206 + nk} -286`} stroke={BL} strokeWidth={0} fill="none" />
        <g transform={`translate(${nk} 0)`}><path d="M280 -386C320 -384 356 -362 372 -342C348 -330 306 -324 282 -332Z" fill={OR} /><path d="M284 -352Q330 -346 366 -342" stroke={BL} strokeWidth={5} fill="none" /><path d="M262 -396C296 -414 304 -384 288 -372Z" fill={OR} /><circle cx={242} cy={-374} r={10} fill={BL} /><circle cx={245} cy={-377} r={3} fill={PAPER} /></g>
      </g>
    </g>
  );
};
const Gosling: React.FC<{f: number; s: number}> = ({f, s}) => {
  const rock = Math.sin(TAU * f) * 8;
  return (
    <g transform={`scale(${s})`}>
      <Foot x={-6} y={38} f={f} s={0.62} /><Foot x={16} y={38} f={f + 0.5} s={0.62} />
      <g transform={`translate(0 ${-Math.abs(Math.sin(TAU * f)) * 9}) rotate(${rock} 0 40)`}>
        {[[[-96, -20], [-116, -48], [-70, -52], [0, -66], [62, -46], [80, 0], [40, 46], [-30, 52], [-80, 26]], [[30, -40], [40, -96], [30, -126], [56, -160], [100, -160], [124, -126], [110, -92], [84, -70], [76, -20]]].map((p, i) => <path key={i} d={sp(p)} fill={PAPER} stroke={PAPER} strokeWidth={10} />)}
        <path d={sp([[-96, -20], [-116, -48], [-70, -52], [0, -66], [62, -46], [80, 0], [40, 46], [-30, 52], [-80, 26]])} fill={OR} opacity={0.7} /><path d={sp([[30, -40], [40, -96], [30, -126], [56, -160], [100, -160], [124, -126], [110, -92], [84, -70], [76, -20]])} fill={OR} opacity={0.7} />
        <g transform="translate(-5 -4)"><path d={sp([[-96, 6], [-40, 20], [40, 16], [80, -4], [40, 46], [-30, 52], [-80, 26]])} fill="url(#hb)" /><path d={sp([[-66, -26], [-10, -40], [34, -14], [10, 14], [-40, 10]])} fill="none" stroke={BL} strokeWidth={5} /></g>
        <path d="M120 -134L158 -120L118 -108Z" fill={BL} /><circle cx={92} cy={-128} r={7.5} fill={BL} /><circle cx={94} cy={-131} r={2.4} fill={PAPER} />
        {[[-60, -56, -30], [-20, -66, -10], [50, -160, -20], [66, -164, 6]].map(([x, y, a], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M-5 6L0 -14L6 6Z" fill={OR} opacity={0.7} />)}
      </g>
    </g>
  );
};

export const F056GoslingMarch: React.FC = () => {
  const t = useT(), roll = (n: number) => -((t * n) % 1) * W;
  const two = (el: React.ReactNode) => [0, 1].map((k) => <g key={k} transform={`translate(${k * W} 0)`}>{el}</g>);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="hb" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><circle cx="5.5" cy="5.5" r="3.4" fill={BL} /></pattern>
          <pattern id="hl" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><circle cx="6.5" cy="6.5" r="2.5" fill={BL} /></pattern>
          <pattern id="ho" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(66)"><circle cx="6.5" cy="6.5" r="4.2" fill={OR} /></pattern>
          <linearGradient id="f1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="m1"><rect width={W} height={700} fill="url(#f1)" /></mask>
        </defs>
        <g style={{mixBlendMode: 'multiply'}}>
          <g mask="url(#m1)"><rect width={W} height={700} fill="url(#ho)" opacity={0.42} /></g>
          <g transform={`translate(${roll(1)} 0)`}><path d={HA} fill="url(#hl)" />{two(<g>
            <path d="M330 560V430L400 372L470 430V560Z" fill={PAPER} stroke={BL} strokeWidth={7} /><path d="M316 436L400 364L484 436" stroke={OR} strokeWidth={20} fill="none" strokeLinejoin="round" /><rect x={376} y={480} width={48} height={80} fill={BL} /><rect x={500} y={400} width={62} height={170} fill={PAPER} stroke={BL} strokeWidth={7} /><path d="M498 402Q531 348 564 402Z" fill={OR} />
            {[1000, 1090, 1700, 1130].map((x, i) => <g key={i}><path d={`M${x} 620V500`} stroke={BL} strokeWidth={9} /><circle cx={x} cy={470} r={52 + (i % 3) * 14} fill={BL} opacity={0.85} /></g>)}</g>)}</g>
        </g>
        <g transform={`translate(${roll(2)} 0)`}><path d={HB} fill={PAPER} /><path d={HB} fill={OR} opacity={0.85} /><g style={{mixBlendMode: 'multiply'}}><path d={HB} fill="url(#hl)" transform="translate(6 5)" opacity={0.5} /></g>
          {two(Array.from({length: 24}, (_, i) => <g key={i}><rect x={i * 80 + 34} y={690} width={13} height={112} fill={PAPER} stroke={BL} strokeWidth={4} /></g>))}
          <path d={`M0 722H${W * 2}M0 764H${W * 2}`} stroke={BL} strokeWidth={13} /><path d={`M0 722H${W * 2}M0 764H${W * 2}`} stroke={PAPER} strokeWidth={6} /></g>
        <rect y={806} width={W} height={280} fill={PAPER} /><rect y={806} width={W} height={280} fill={OR} opacity={0.22} /><rect y={803} width={W} height={9} fill={BL} />
        <g transform={`translate(${roll(3)} 0)`}>{two(DOTS.map((d, i) => <path key={i} d={`M${d.x} ${d.y}h${d.w}`} stroke={i % 3 ? BL : OR} strokeWidth={5} strokeLinecap="round" opacity={0.7} />))}</g>
        <path d="M250 940H1720" stroke="url(#hl)" strokeWidth={34} strokeLinecap="round" opacity={0.6} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${230 + i * 188 + wave(t, 1, i * 0.21) * 14} ${858})`}><Gosling f={t * 14 + i * 0.23} s={1.04 - (i % 2) * 0.1} /></g>)}
        <g transform="translate(1450 806)"><Goose t={t} f={t * 9} /></g>
        <g transform={`translate(${roll(3)} 0)`}>{two(TUFT.map((d, i) => d.y > 985 && <g key={i} transform={`translate(${d.x} ${d.y + 20}) scale(${d.s * 1.5})`} fill={BL}><path d="M-30 0Q-26 -34 -44 -58Q-10 -34 -10 0ZM-12 0Q-8 -50 4 -80Q12 -40 10 0ZM8 0Q14 -34 40 -52Q32 -20 28 0Z" /></g>))}</g>
        {GRIT.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={PAPER} opacity={0.75} />)}
      </svg>
    </AbsoluteFill>
  );
};
