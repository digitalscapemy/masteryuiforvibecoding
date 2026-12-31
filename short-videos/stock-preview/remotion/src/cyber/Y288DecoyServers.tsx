import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kolaj kadbod: anak panah merah mengenai pelayan umpan kadbod, pelayan sebenar selamat di belakang langsir. */
const R = mulberry32(288), ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const SP = Array.from({length: 190}, () => ({x: R() * W, y: R() * H, l: 6 + R() * 18, a: R() * 180, o: 0.06 + R() * 0.12}));
const DEC = [{x: 850, s: 0.92, h: [0.08, 0.44], p: 0}, {x: 1130, s: 1, h: [0.2, 0.56], p: 0.3}, {x: 1410, s: 0.94, h: [0.32, 0.68], p: 0.6}];
const FL = Array.from({length: 26}, (_, i) => i);

const Rack: React.FC<{c: string; c2: string; dash?: boolean; t: number}> = ({c, c2, dash, t}) => <g><path d="M-104 -330L98 -336L106 -4L-100 0Z" fill={c} /><path d="M98 -336L106 -4L112 -6L104 -338Z" fill="#8a6238" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(0 ${-286 + i * 76}) rotate(${(i % 2 ? 1 : -1) * 0.8})`}><rect x={-84} y={-28} width={168} height={58} rx={4} fill={c2} />{dash ? <path d="M-68 -10H10M-68 10H-6" stroke="#5d3c1c" strokeWidth={6} strokeLinecap="round" /> : <path d="M-68 -10H10M-68 10H-6" stroke="#d6efe8" strokeWidth={7} strokeLinecap="round" />}{[34, 58].map((x, j) => dash ? <circle key={x} cx={x} cy={0} r={8} fill="none" stroke="#5d3c1c" strokeWidth={5} /> : <circle key={x} cx={x} cy={0} r={9} fill={j ? '#ffd257' : '#7dffb8'} opacity={0.6 + 0.4 * wave(t, 3, i * 0.2 + j * 0.4)} />)}</g>)}</g>;

export const Y288DecoyServers: React.FC = () => {
  const t = (useT() + 0.8) % 1, clear = ss((t - 0.9) / 0.07);
  const arrows = DEC.flatMap((d, i) => d.h.map((h, j) => ({i, h, j, tx: d.x + (j ? 26 : -34), ty: 676 + j * 88 - i * 8, a: -9 - j * 7})));
  return (
    <AbsoluteFill style={{background: '#c79a63'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="cor" width="16" height="40" patternUnits="userSpaceOnUse"><rect width="16" height="40" fill="#d2a76f" /><rect x="0" width="7" height="40" fill="#c99d64" /></pattern><linearGradient id="v" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff2d8" stopOpacity="0.35" /><stop offset="1" stopColor="#6d4420" stopOpacity="0.28" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#cor)" />
        <path d="M0 0H1920V610L1600 628L1180 600L700 632L300 608L0 626Z" fill="#7cc4c0" /><path d="M0 0H1920V590L1600 606L1180 580L700 610L300 588L0 604Z" fill="#94d3cc" />
        {/* matahari kertas & awan */}
        <g transform={`translate(330 190) rotate(${t * 30})`}>{FL.slice(0, 12).map((i) => <path key={i} transform={`rotate(${i * 30})`} d="M-18 -96L0 -140L18 -96Z" fill="#f2b33d" />)}<circle r={86} fill="#f7c654" /><circle r={64} fill="none" stroke="#e8a42f" strokeWidth={5} strokeDasharray="16 12" /></g>
        {[[640, 180, 1], [1080, 120, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 22 * wave(t, 1, i * 0.4)} ${y}) scale(${s})`}><path d="M-120 40Q-134 -8 -84 -14Q-70 -64 -12 -56Q30 -92 72 -46Q128 -44 122 8Q132 40 98 42Z" fill="#6aa9a5" transform="translate(8 12)" opacity={0.6} /><path d="M-120 40Q-134 -8 -84 -14Q-70 -64 -12 -56Q30 -92 72 -46Q128 -44 122 8Q132 40 98 42Z" fill="#fff6e4" /></g>)}
        {/* bukit kadbod */}
        <path d="M0 720L280 640L620 700L980 640L1400 700L1920 630V1080H0Z" fill="#7fa75a" /><path d="M0 850L400 812L900 846L1500 806L1920 838V1080H0Z" fill="url(#cor)" /><path d="M0 850L400 812L900 846L1500 806L1920 838V856L1500 824L900 864L400 830L0 868Z" fill="#a87a45" />
        {/* pelayan sebenar di belakang langsir */}
        <g transform="translate(1724 836)"><ellipse cx={0} cy={2} rx={130} ry={14} fill="#6d4420" opacity={0.4} /><Rack c="#1f8f86" c2="#14665f" t={t} /><g transform="translate(0 -400)"><circle r={36} fill="#ffd257" /><path d="M-15 0L-4 12L17 -12" stroke="#1f6e68" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>
        <g>{[0, 1, 2, 3, 4].map((i) => { const x = 1560 + i * 26, sw = 7 * wave(t, 1, i * 0.12); return <path key={i} d={`M${x} 330Q${x + 26 + sw} 580 ${x + sw} 850H${x + 34 + sw}Q${x + 50 + sw} 580 ${x + 30} 330Z`} fill={i % 2 ? '#c9473f' : '#e05a4e'} />; })}<path d="M1536 336L1920 322V348L1536 362Z" fill="#8a6238" />{[1560, 1612, 1664].map((x) => <circle key={x} cx={x + 14} cy={346} r={12} fill="none" stroke="#5d3c1c" strokeWidth={6} />)}</g>
        {/* umpan kadbod */}
        {DEC.map((d, i) => { const hit = d.h.reduce((s, h) => { const u = t - h; return s + (u > 0 && u < 0.18 ? Math.exp(-u * 26) * Math.sin(u * 160) : 0); }, 0); return <g key={i} transform={`translate(${d.x} 900) scale(${d.s * 1.08})`}><ellipse cx={14} cy={4} rx={140} ry={16} fill="#6d4420" opacity={0.45} /><path d="M60 -200L168 0H120L40 -160Z" fill="#a87a45" /><g transform={`rotate(${hit * 5 + 0.7 * wave(t, 1, d.p)})`}><Rack c="#e0bb84" c2="#cfa468" dash t={t} /><g transform="translate(0 -168)" fill="none" stroke="#c9473f" strokeWidth={11} opacity={0.85}><circle r={70} /><circle r={38} /><circle r={7} fill="#c9473f" /></g><path d="M-120 -322L-58 -352L-46 -326L-108 -298Z" fill="#fff3c9" opacity={0.75} /></g></g>; })}
        {/* anak panah */}
        {arrows.map((a, i) => { const u = (t - a.h + 0.05) / 0.05, k = Math.min(1, u); if (u < 0) return null; const st = t - a.h, q = st > 0 ? Math.exp(-st * 22) * Math.sin(st * 190) * 7 : 0, fall = clear; return <g key={i} transform={`translate(${a.tx - 1350 * (1 - k)} ${a.ty - 210 * (1 - k) + 520 * fall}) rotate(${a.a * -1 + q + fall * 40})`} opacity={1 - ss((fall - 0.6) / 0.4)}><path d="M-220 6H-10V16H-220Z" fill="#6d4420" opacity={0.3} transform="translate(10 14)" /><path d="M-226 -7H-6V7H-226Z" fill="#7a2620" /><path d="M-230 -5L-262 -30H-206L-182 -5ZM-230 5L-262 30H-206L-182 5Z" fill="#e05a4e" />{st < 0 ? <path d="M-8 -20L34 0L-8 20Z" fill="#3b2a20" /> : <path d="M-10 -12L6 0L-10 12Z" fill="#3b2a20" />}</g>; })}
        {SP.map((s, i) => <path key={i} d={`M0 0h${s.l}`} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} stroke="#5d3c1c" strokeWidth={1.6} opacity={s.o * 1.6} />)}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
