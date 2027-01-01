// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1230;
const BODY = 'M-330 -40C-350 -150 -250 -235 -120 -240C-20 -246 60 -226 120 -190L150 -206C160 -290 210 -345 262 -350C300 -330 318 -280 312 -226L372 -214L338 -190C392 -172 430 -130 446 -84L470 -60L448 -46C430 -22 396 -20 360 -34L352 -46C330 -12 300 2 262 2L210 -10C170 20 90 34 0 32C-90 34 -190 30 -250 6C-330 20 -410 60 -500 92C-440 30 -380 -10 -330 -40Z';
const HORN = ['M300 -232Q372 -276 420 -356Q398 -266 340 -204Z', 'M268 -236Q330 -296 366 -384Q356 -280 306 -214Z', 'M428 -106Q446 -126 452 -152Q466 -120 448 -84Z'];
/** dinosaur tiga tanduk hologram di atas projektor: berjalan di tempat, garis imbas. */
export const Z0901HologramTriceratops: React.FC = () => {
  const t = useT();
  const leg = (x, p, far) => { const s = wave(t, 4, p), l = Math.max(0, wave(t, 4, p + 0.25)), kx = x + 26 * s, ky = 92 - 12 * l, fx = x + 52 * s - 6, fy = 196 - 26 * l; return <path key={`${x}${p}`} d={`M${x - 44} -10C${x - 50} 50 ${kx - 34} ${ky - 30} ${kx - 26} ${ky}L${fx - 30} ${fy}H${fx + 34}L${kx + 30} ${ky}C${kx + 40} ${ky - 30} ${x + 54} 40 ${x + 50} -14Z`} fill={far ? 'url(#h2)' : 'url(#h)'} stroke="#9ff6ff" strokeWidth={far ? 1.5 : 3} opacity={far ? 0.6 : 1} />; };
  const by = 5 * wave(t, 8), sc = fr(t * 2) * 760 - 400, fl = 0.9 + 0.1 * wave(t, 13) * wave(t, 7);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#07121c'], [0.7, '#0c2230'], [1, '#050b12']]} /><pattern id="dt" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.5" fill="#8ff4ff" /></pattern><LG id="h" u={[0, -360, 0, 200]} s={[[0, '#4fe6ff', 0.42], [1, '#1a8fd0', 0.2]]} /><LG id="h2" u={[0, -360, 0, 200]} s={[[0, '#2f9fd0', 0.3], [1, '#0f5a90', 0.15]]} /><LG id="bm" s={[[0, '#4fe6ff', 0], [1, '#4fe6ff', 0.38]]} /><RG id="g" s={[[0, '#7ff2ff', 0.8], [0.4, '#2fb8e0', 0.25], [1, '#2fb8e0', 0]]} /><LG id="sl" s={[[0, '#d9fcff', 0], [0.5, '#d9fcff', 0.6], [1, '#d9fcff', 0]]} /><clipPath id="c"><path d={BODY} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(5, (i) => <g key={i}><path d={`M${i * 480 - 60} 860V210A170 170 0 0 1 ${i * 480 + 280} 210V860Z`} fill="#0a1a27" stroke="#15364a" strokeWidth={5} /></g>)}<rect y={860} width={W} height={220} fill="#07121b" />{rg(7, (i) => <path key={i} d={`M${X + (i - 3) * 190} 860L${X + (i - 3) * 520} 1080`} stroke="#123245" strokeWidth={3} />)}<path d={`M0 860H${W}`} stroke="#1c4a62" strokeWidth={4} />
        <ellipse cx={X} cy={925} rx={720} ry={110} fill="url(#g)" opacity={0.65 * fl} /><path d={`M${X - 300} 905L${X - 520} 190H${X + 520}L${X + 300} 905Z`} fill="url(#bm)" opacity={0.6 * fl} />
        <ellipse cx={X} cy={940} rx={360} ry={56} fill="#0a1620" /><ellipse cx={X} cy={922} rx={360} ry={56} fill="#15303f" stroke="#4fd8f0" strokeWidth={4} /><ellipse cx={X} cy={920} rx={270} ry={38} fill="#bff8ff" opacity={0.55 * fl} /><ellipse cx={X} cy={920} rx={310} ry={46} fill="none" stroke="#7ff2ff" strokeWidth={5} strokeDasharray="44 22" strokeDashoffset={-t * 660} />
        <g transform={`translate(${X - 10} ${648 + by}) scale(0.98)`} opacity={fl}><g transform={`translate(0 ${-by})`}>{leg(-170, 0.55, 1)}{leg(160, 0.05, 1)}</g>
          <g transform={`rotate(${1.2 * wave(t, 4)})`}><path d={BODY} fill="url(#h)" /><path d={BODY} fill="url(#dt)" opacity={0.5} /><g clipPath="url(#c)">{rg(13, (i) => <path key={i} d={`M${-470 + i * 74} 120Q${-500 + i * 78} -90 ${-430 + i * 72} -380`} stroke="#9ff6ff" strokeWidth={2} fill="none" opacity={0.5} />)}{rg(7, (i) => <path key={`h${i}`} d={`M-520 ${-330 + i * 62}Q0 ${-370 + i * 66} 480 ${-320 + i * 60}`} stroke="#9ff6ff" strokeWidth={2} fill="none" opacity={0.4} />)}<rect x={-540} y={sc - 50} width={1060} height={100} fill="url(#sl)" /></g><path d={BODY} fill="none" stroke="#c9fbff" strokeWidth={4} strokeLinejoin="round" />
            <path d="M150 -206C190 -170 240 -160 312 -226M262 2C240 -40 250 -110 300 -150M172 -262l-22-14M214 -326l-14-24M262 -352l4-26M306 -300l24-12" stroke="#c9fbff" strokeWidth={4} fill="none" strokeLinecap="round" />{HORN.map((d, i) => <path key={i} d={d} fill="url(#h)" stroke="#e9feff" strokeWidth={4} strokeLinejoin="round" />)}<circle cx={342} cy={-140} r={11} fill="#fff" /><path d="M448 -46Q400 -52 352 -46" stroke="#c9fbff" strokeWidth={3} fill="none" /></g>
          <g transform={`translate(0 ${-by})`}>{leg(-215, 0, 0)}{leg(110, 0.5, 0)}</g></g>
        {rg(30, (i) => { const k = fr(t * 2 + hs(i, 1)); return <rect key={i} x={X + (hs(i, 2) - 0.5) * (620 + 360 * k)} y={900 - 680 * k} width={6} height={6} fill="#bff8ff" opacity={0.8 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
