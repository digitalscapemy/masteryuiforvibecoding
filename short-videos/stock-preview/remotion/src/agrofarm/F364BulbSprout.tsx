import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Still life gelap: mentol kaca berisi tanah, tunas bercahaya menggantikan filamen, membesar sambil cahaya menerangi meja. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * u * (u * (u * 6 - 15) + 10); };
const GLASS = 'M-92 262C-96 176 -150 120 -206 40C-262 -48 -262 -170 -182 -254C-80 -356 80 -356 182 -254C262 -170 262 -48 206 40C150 120 96 176 92 262Z';
const r0 = mulberry32(364);
const MOTE = Array.from({length: 60}, () => ({a: r0() * TAU, d: 260 + r0() * 620, p: r0(), k: 1 + Math.floor(r0() * 2), r: 1.4 + r0() * 3.4}));
const SOIL = Array.from({length: 90}, () => ({x: (r0() - 0.5) * 2, y: r0(), r: 4 + r0() * 10, c: Math.floor(r0() * 3)}));
const LF = [{y: 0.3, a: -74, s: 0.62, d: 0}, {y: 0.42, a: 70, s: 0.7, d: 0.03}, {y: 0.62, a: -58, s: 0.78, d: 0.06}, {y: 0.74, a: 56, s: 0.76, d: 0.09}, {y: 0.92, a: -34, s: 0.62, d: 0.12}, {y: 0.97, a: 30, s: 0.6, d: 0.14}, {y: 1, a: -2, s: 0.52, d: 0.16}];

export const F364BulbSprout: React.FC = () => {
  const t = useT(), cyc = (d: number) => ss(0.04 + d, 0.42 + d, t) - ss(0.7 + d * 0.5, 0.97, t), g = 0.34 + 0.66 * cyc(0), lum = 0.42 + 0.58 * cyc(0.05) + 0.03 * wave(t, 6), CX = 1200, CY = 470, hgt = 330 * g;
  const stem = (u: number) => [Math.sin(u * 3.2) * 13 * g + wave(t, 1) * 4 * u * u, 168 - u * hgt];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.625" cy="0.42" r="0.85"><stop offset="0" stopColor="#5a3a1c" /><stop offset="0.35" stopColor="#2c1a10" /><stop offset="1" stopColor="#0c0706" /></radialGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#fff3b8" stopOpacity="0.9" /><stop offset="0.3" stopColor="#ffd15e" stopOpacity="0.42" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" /></radialGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e4426" /><stop offset="1" stopColor="#1c0f08" /></linearGradient>
        <radialGradient id="tl"><stop offset="0" stopColor="#ffcf72" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient>
        <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.05" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.03" /><stop offset="1" stopColor="#ffe6b0" stopOpacity="0.4" /></linearGradient>
        <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a3014" /><stop offset="0.22" stopColor="#ffe3a0" /><stop offset="0.45" stopColor="#b9822f" /><stop offset="0.75" stopColor="#f4c970" /><stop offset="1" stopColor="#4a2c10" /></linearGradient>
        <linearGradient id="lf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4c9a2a" /><stop offset="0.6" stopColor="#a9e04a" /><stop offset="1" stopColor="#f2ffa8" /></linearGradient>
        <clipPath id="gc"><path d={GLASS} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[[150, 250, 90], [420, 120, 60], [330, 480, 46], [1720, 210, 80], [1800, 520, 54], [1560, 90, 40], [90, 620, 40]].map(([x, y, r], i) => <circle key={i} cx={x + wave(t, 1, i * 0.17) * 14} cy={y} r={r} fill="#ffb95a" opacity={0.05 + 0.05 * lum + 0.02 * wave(t, 2, i * 0.2)} />)}
      <circle cx={CX} cy={CY - 20} r={760} fill="url(#gl)" opacity={0.55 * lum} />
      {/* meja */}
      <rect y={850} width={W} height={230} fill="url(#tb)" /><rect y={848} width={W} height={4} fill="#c98f52" opacity={0.7} />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M0 ${866 + i * 17}C480 ${858 + i * 18} 1100 ${880 + i * 16} 1920 ${862 + i * 18}`} stroke={i % 3 ? '#3a2010' : '#94602f'} strokeWidth={2 + (i % 3)} fill="none" opacity={0.42} />)}
      <ellipse cx={CX} cy={930} rx={720} ry={120} fill="url(#tl)" opacity={0.75 * lum} /><ellipse cx={CX} cy={890} rx={170} ry={22} fill="#120803" opacity={0.8} />
      <g transform={`translate(${CX} ${CY})`}>
        {/* tapak skru loyang */}
        <path d="M-94 250H94L98 292C98 300 -98 300 -98 292Z" fill="url(#br)" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-${92 - k * 2} ${296 + k * 25}C-60 ${312 + k * 25} 60 ${302 + k * 25} ${92 - k * 2} ${288 + k * 25}V${308 + k * 25}C60 ${322 + k * 25} -60 ${332 + k * 25} -${92 - k * 2} ${316 + k * 25}Z`} fill="url(#br)" stroke="#3a2310" strokeWidth={3} />)}<path d="M-72 392H72L42 420H-42Z" fill="#2a1c12" /><path d="M-32 420H32L24 430H-24Z" fill="#c99a4a" />
        <path d={GLASS} fill="#fff0c4" opacity={0.05 + 0.07 * lum} />
        <g clipPath="url(#gc)">
          <circle cy={-70} r={360} fill="url(#gl)" opacity={0.8 * lum} />
          {/* tanah dalam leher */}
          <path d="M-190 168C-110 142 -60 156 0 150C70 144 120 158 190 168V280H-190Z" fill="#3a2114" />{SOIL.map((s, i) => <circle key={i} cx={s.x * 140} cy={164 + s.y * 96} r={s.r} fill={['#5a3520', '#2a170d', '#7a4c2c'][s.c]} />)}<path d="M-190 168C-110 142 -60 156 0 150C70 144 120 158 190 168" stroke="#c88a4c" strokeWidth={5} fill="none" opacity={lum} />
          {[-1, 1].map((d) => [0, 1, 2].map((k) => <path key={`${d}${k}`} d={`M0 160C${d * (12 + k * 12)} 184 ${d * (20 + k * 22)} 196 ${d * (26 + k * 24)} ${222 + (k % 2) * 16}`} stroke="#f0dcae" strokeWidth={4.5} fill="none" strokeLinecap="round" />))}
          {/* tunas filamen */}
          <path d={'M' + Array.from({length: 21}, (_, i) => stem(i / 20).join(' ')).join('L')} stroke="#ffe27a" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.28 * lum} /><path d={'M' + Array.from({length: 21}, (_, i) => stem(i / 20).join(' ')).join('L')} stroke="#a5d84a" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={'M' + Array.from({length: 21}, (_, i) => stem(i / 20).join(' ')).join('L')} stroke="#fdffd2" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={lum} />
          {LF.map((l, i) => { const o = cyc(l.d), [x, y] = stem(l.y), s = l.s * (0.24 + 0.86 * o); return <g key={i} transform={`translate(${x} ${y}) rotate(${l.a * (0.3 + 0.7 * o) + wave(t, 2, i * 0.17) * 2.4}) scale(${s})`}><path d="M0 0C-62 -44 -58 -142 0 -196C58 -142 62 -44 0 0Z" fill="url(#lf)" /><path d="M0 0C62 -44 58 -142 0 -196Z" fill="#2f7a22" opacity={0.28} /><path d="M0 0V-176M0 -48L-34 -84M0 -48L34 -84M0 -92L-36 -126M0 -92L36 -126M0 -132L-22 -156M0 -132L22 -156" stroke="#fffbd0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35 + 0.65 * lum} /></g>; })}
          {[0, 1, 2, 3].map((k) => { const u = (t * 3 + k / 4) % 1, [x, y] = stem(u); return <circle key={k} cx={x} cy={y} r={13 * Math.sin(Math.PI * u)} fill="#fffbd6" opacity={lum} />; })}
        </g>
        {/* kaca */}
        <path d={GLASS} fill="url(#gs)" stroke="#ffe9bd" strokeWidth={4.5} opacity={0.85} /><path d="M-168 -226C-226 -160 -236 -62 -190 14" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M-128 -262C-110 -280 -88 -292 -64 -300" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.65} /><path d="M206 -170C222 -110 214 -46 184 8" stroke="#ffe3a0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} />
      </g>
      {MOTE.map((m, i) => { const u = (t * m.k + m.p) % 1; return <circle key={i} cx={CX + Math.cos(m.a) * m.d + wave(t, 1, m.p) * 26} cy={CY + Math.sin(m.a) * m.d * 0.6 - u * 90 + 45} r={m.r} fill="#ffe6a4" opacity={Math.sin(Math.PI * u) * 0.75 * lum} />; })}
    </svg>
  );
};
