import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet: van tindak balas insiden meluncur di jambatan malam, bandar parallax, piring antena berputar. */
type Bd = {x: number; w: number; h: number; win: [number, number, boolean][]; t: number};
const mk = (s: number, P: number, h0: number, h1: number, w0: number): Bd[] => { const r = mulberry32(s), o: Bd[] = []; let x = 0; while (x < P - w0 * 0.7) { const w = Math.min(w0 * (0.7 + r() * 0.9), P - x), h = h0 + r() * (h1 - h0), win: [number, number, boolean][] = []; for (let a = 16; a < w - 22; a += 27) for (let b = 24; b < h - 20; b += 38) if (r() > 0.62) win.push([a, b, r() > 0.86]); o.push({x, w: w + 1, h, win, t: r()}); x += w; } return o; };
const A = mk(2, 1920, 190, 430, 110), B = mk(9, 1920, 90, 300, 150);
export const Y427ResponseVan: React.FC = () => {
  const t = useT(), bob = 3.5 * wave(t, 9) + 2 * wave(t, 14), VX = 700, dish = Math.cos(TAU * 2 * t);
  const lay = (D: Bd[], off: number, y: number, c: string, w1: string, w2: string) => [0, 1].map((k) => <g key={k} transform={`translate(${k * 1920 - (off % 1920)} ${y})`}>{D.map((b, i) => <g key={i} transform={`translate(${b.x} ${-b.h})`}><path d={b.t > 0.7 ? `M0 0L${b.w / 2} -50L${b.w} 0V${b.h + 200}H0Z` : `M0 0H${b.w}V${b.h + 200}H0Z`} fill={c} />{b.t < 0.25 && <path d={`M${b.w / 2} 0V-74`} stroke={c} strokeWidth={5} />}{b.win.map(([a, q, z], j) => <rect key={j} x={a} y={q} width={12} height={18} fill={z ? w2 : w1} />)}</g>)}</g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1a1446'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c0b2e" /><stop offset="0.45" stopColor="#2c2170" /><stop offset="0.75" stopColor="#8a3f86" /><stop offset="1" stopColor="#f58a4e" /></linearGradient>
        <linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff2c0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffdf8a" stopOpacity="0" /></linearGradient>
        <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5566f" /><stop offset="1" stopColor="#1a1446" /></linearGradient>
        <radialGradient id="ab"><stop offset="0" stopColor="#ffe7a8" /><stop offset="0.2" stopColor="#ffb52e" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient>
        <radialGradient id="rd"><stop offset="0" stopColor="#ff5a4e" stopOpacity="0.9" /><stop offset="1" stopColor="#ff5a4e" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {Array.from({length: 80}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 131) % 420} r={1 + (i % 3) * 0.8} fill="#fff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), i * 0.17)} />)}
      {[[150, 1], [330, 0.7], [70, 0.8]].map(([y, s], i) => { const x = (((i * 700 + 300 - 1920 * t) % 1920) + 1920) % 1920; return [x, x - 1920].map((q) => <path key={`${i}${q}`} transform={`translate(${q} ${y}) scale(${s})`} d="M-220 12C-150 -10 -60 -16 40 -10S190 0 240 10C150 22 -120 26 -220 12Z" fill="#b065a8" opacity={0.4} />); })}
      {lay(A, 1920 * t, 800, '#3a2572', '#a86aa0', '#ffc47a')}{lay(B, 3840 * t, 830, '#201550', '#f2a65e', '#fff0c0')}
      <rect y={826} width={W} height={254} fill="url(#wa)" />{Array.from({length: 26}, (_, i) => <rect key={i} x={((((i * 271 - 1920 * t) % 1920) + 1920) % 1920) - 90} y={960 + (i * 47) % 116} width={60 + (i % 5) * 34} height={5} rx={2.5} fill="#ffbf86" opacity={0.35} />)}
      {/* jambatan */}
      {[0, 1, 2, 3].map((i) => { const x = i * 640 - (5760 * t) % 640; return <g key={i}><path d={`M${x} 836V1080H${x + 74}V836Z`} fill="#0b0826" /><path d={`M${x + 37} 846Q${x + 357} 1010 ${x + 677} 846V836H${x + 37}Z`} fill="#0b0826" /></g>; })}
      <rect y={796} width={W} height={52} fill="#0b0826" /><rect y={796} width={W} height={5} fill="#ff9a5e" />
      {Array.from({length: 33}, (_, i) => <rect key={i} x={i * 64 - ((5760 * t) % 64)} y={742} width={7} height={56} fill="#0b0826" />)}<rect y={740} width={W} height={8} fill="#0b0826" />
      {[0, 1, 2].map((i) => { const x = i * 960 - (5760 * t) % 960; return <g key={i}><path d={`M${x} 798V430Q${x} 394 ${x + 40} 390L${x + 96} 384`} stroke="#0b0826" strokeWidth={13} fill="none" /><path d={`M${x + 70} 380H${x + 146}L${x + 138} 396H${x + 78}Z`} fill="#0b0826" /><circle cx={x + 108} cy={400} r={90} fill="url(#ab)" opacity={0.8} /></g>; })}
      {/* cahaya lampu depan */}
      <path d={`M${VX + 372} ${692 + bob}L${VX + 1250} 600V800H${VX + 372}Z`} fill="url(#hb)" /><ellipse cx={VX} cy={798} rx={420} ry={13} fill="#000" opacity={0.7} />
      <g transform={`translate(${VX} ${bob})`}>
        <circle cx={-396} cy={700} r={80} fill="url(#rd)" opacity={0.8} />
        <path d="M-390 740V500C-390 474 -372 462 -346 462H140C190 462 212 480 236 520L286 604L356 630C376 640 384 656 384 680V746C384 758 376 764 364 764H-366C-382 764 -390 756 -390 740Z" fill="#0b0826" />
        <path d="M-346 462H140C190 462 212 480 236 520L286 604L356 630" stroke="#ff9a5e" strokeWidth={6} fill="none" /><path d="M150 500C182 502 194 514 208 540L240 602H140V500Z" fill="#54407e" /><path d="M150 500C182 502 194 514 208 540L214 552L140 576V500Z" fill="#8a6aa8" />
        {/* tingkap pasukan: skrin */}
        <rect x={-346} y={508} width={400} height={104} rx={12} fill="#241a56" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-330 + i * 128} 520)`}><rect width={112} height={80} rx={5} fill="#ffb95e" opacity={0.9} />{i === 1 ? <path d={'M' + Array.from({length: 12}, (_, k) => `${8 + k * 8.7} ${40 + 22 * wave(t, 4, k / 6)}`).join('L')} stroke="#241a56" strokeWidth={6} fill="none" strokeLinejoin="round" /> : [0, 1, 2, 3].map((k) => { const h = 20 + 20 * (1 + wave(t, 2 + k % 2, k * 0.2 + i)); return <rect key={k} x={12 + k * 24} y={70 - h} width={15} height={h} fill="#241a56" />; })}</g>)}
        <path d="M-374 650H290" stroke="#ff9a5e" strokeWidth={13} /><path d="M-374 676H330" stroke="#ff9a5e" strokeWidth={5} opacity={0.6} /><path d="M84 480V764M-374 636V764" stroke="#2c2170" strokeWidth={4} /><rect x={100} y={634} width={34} height={8} rx={4} fill="#ff9a5e" />
        <rect x={352} y={660} width={30} height={36} rx={8} fill="#fff6d8" /><circle cx={376} cy={678} r={74} fill="url(#ab)" /><rect x={-394} y={676} width={15} height={44} rx={5} fill="#ff6a5a" />
        {/* lampu bumbung */}
        <rect x={86} y={440} width={92} height={24} rx={8} fill="#0b0826" />{[0, 1].map((i) => { const on = Math.max(0, wave(t, 8, i * 0.5)); return <g key={i}><rect x={94 + i * 42} y={436} width={34} height={22} rx={7} fill={i ? '#ffb52e' : '#ff5a4e'} opacity={0.35 + 0.65 * on} /><circle cx={111 + i * 42} cy={446} r={150} fill={i ? 'url(#ab)' : 'url(#rd)'} opacity={on * 0.8} /></g>; })}
        {/* piring dan tiang */}
        <path d="M-230 464V404M-262 464L-230 420L-198 464" stroke="#0b0826" strokeWidth={13} fill="none" /><g transform="translate(-230 372)"><ellipse rx={18 + 56 * Math.abs(dish)} ry={72} fill="#0b0826" stroke="#ff9a5e" strokeWidth={5} /><path d={`M0 0L${74 * dish} -20`} stroke="#0b0826" strokeWidth={9} /><path d={`M0 0L${74 * dish} -20`} stroke="#ff9a5e" strokeWidth={4} /><circle cx={74 * dish} cy={-20} r={10} fill="#ffcf8a" /></g>
        <path d="M-60 464V300M-84 464H-36" stroke="#0b0826" strokeWidth={9} />{[0, 1, 2].map((i) => { const e = (t * 5 + i / 3) % 1; return <circle key={i} cx={-60} cy={298} r={10 + e * 110} stroke="#ffcf8a" strokeWidth={5} fill="none" opacity={1 - e} />; })}<circle cx={-60} cy={298} r={9} fill="#ffcf8a" />
      </g>
      {[-240, 236].map((x) => <g key={x} transform={`translate(${VX + x} 744)`}><circle r={62} fill="#0b0826" /><circle r={54} fill="none" stroke="#54407e" strokeWidth={4} /><g transform={`rotate(${360 * 12 * t})`}><circle r={34} fill="#54407e" />{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M-6 -9L-9 -31H9L6 -9Z" fill="#ff9a5e" transform={`rotate(${a})`} />)}<circle r={9} fill="#0b0826" /></g></g>)}
      {Array.from({length: 9}, (_, i) => { const e = (t * (5 + i % 3) + i / 9) % 1; return <rect key={i} x={2100 - e * 2500} y={500 + i * 34} width={180} height={3} rx={1.5} fill="#ffd7a6" opacity={0.35} />; })}
    </svg>
  );
};
