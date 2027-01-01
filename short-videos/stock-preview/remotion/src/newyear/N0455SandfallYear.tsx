import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {cl, Cv, ez, fillPts, fr, LG, lerp, RG, row, Svg} from './N0401Kit';

/** Butir pasir jatuh melalui leher jam pasir dan mendarat pada titik yang membentuk 2028 (bawah ke atas); akhir kitar runtuh jadi timbunan dan hilang. */
const CX = 1000, M = 5200;
const G = (() => { const r = mulberry32(5), p = row('R', '2028', CX, 692, 116, 196, 62).flatMap((g, i) => fillPts(g.d, M / 4, 25, 11 + i)); return p.map(([x, y]) => ({x, y, d: cl((880 - y) / 250) * 0.36 + r() * 0.04, r: r(), q: r(), s: 2.2 + r() * 2.4, c: Math.floor(r() * 4)})); })();
const COL = ['#ffe2a0', '#f2b94a', '#d9922a', '#fff3cf'];
const GL = 'M560 120C560 330 760 420 952 500Q974 512 974 530T952 560C860 590 560 620 540 800V960H1460V800C1440 620 1140 590 1048 560Q1026 548 1026 530T1048 500C1240 420 1440 330 1440 120Z';
export const N0455SandfallYear: React.FC = () => {
  const t = fr(useT() + 0.62), top = 1 - ez(t, 0.02, 0.5) + ez(t, 0.84, 1);
  return (<>
    <Svg bg="#1a120d" abs>
      <defs><RG i="bg" s={['#6b4322', '#2e1c10@0.5', '#0f0906']} c={[0.52, 0.55, 0.75]} /><clipPath id="g"><path d={GL} /></clipPath><LG i="sd" s={['#ffe2a0', '#e0a035']} /><LG i="gs" s={['#ffffff/0.2', '#ffffff/0.03@0.3', '#ffffff/0.02@0.7', '#ffffff/0.18']} v={[0, 0, 1, 0]} /><LG i="wd" s={['#2b160a', '#8a5226@0.35', '#c98a4a@0.5', '#4a2812']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" /><g clipPath="url(#g)"><path d={`M500 ${lerp(480, 180, cl(top))}Q${CX} ${lerp(530, 220, cl(top))} 1500 ${lerp(480, 180, cl(top))}V530H500Z`} fill="url(#sd)" opacity={cl(top * 20)} /></g><path d={GL} fill="url(#gs)" />
    </Svg>
    <Cv abs draw={(c) => {
      for (const g of G) { const st = 0.04 + g.d, u = (t - st) / 0.1, out = cl((t - 0.84 - g.r * 0.04) / 0.1); let x = g.x, y = g.y, a = 1; if (u < 0) continue; if (u < 1) { const v = u * u; y = lerp(520, g.y, v); const k = cl((u - 0.25) / 0.75); x = lerp(CX + (g.r - 0.5) * 12, g.x, k * k * (3 - 2 * k)); } else if (out > 0) { y = lerp(g.y, 930 + 26 * g.q, out * out); x = g.x + (g.r - 0.5) * 120 * out; a = 1 - ez(out, 0.6, 1); } else { x += 0.8 * Math.sin(TAU * (3 * t + g.r)); } c.globalAlpha = a; c.fillStyle = COL[g.c]; c.fillRect(x - g.s / 2, y - g.s / 2, g.s, g.s); }
      c.globalAlpha = 1; if (t > 0.03 && t < 0.5) for (let i = 0; i < 260; i++) { const u = fr(i * 0.618 + t * 16); c.fillStyle = COL[i % 4]; c.fillRect(CX + ((i * 37) % 13) - 6 + 10 * (u - 0.3) * (((i * 53) % 10) / 5 - 1), 420 + 480 * u, 3, 6); }
      for (let i = 0; i < 700; i++) { const q = fr(i * 0.618), h = fr(i * 0.317); c.fillStyle = COL[i % 4]; c.globalAlpha = 0.9; c.fillRect(560 + 880 * q, 952 - h * 26 * Math.sin(Math.PI * q) - (t > 0.1 ? 0 : 0), 3.4, 3.4); }
    }} />
    <Svg bg="transparent" abs>
      <defs><LG i="w2" s={['#2b160a', '#8a5226@0.35', '#c98a4a@0.5', '#4a2812']} v={[0, 0, 1, 0]} /><RG i="vg" s={['#000000/0', '#000000/0@0.55', '#000000/0.6']} c={[0.52, 0.5, 0.75]} /></defs>
      <path d={GL} fill="none" stroke="#fff3df" strokeOpacity={0.5} strokeWidth={9} /><path d="M610 190C640 330 760 400 880 450M586 900V820C600 730 650 680 720 650" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.45} /><path d="M1392 190C1370 300 1290 370 1200 410" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.3} />
      {[60, 956].map((y) => <g key={y}><rect x={470} y={y} width={1060} height={64} rx={18} fill="url(#w2)" /><path d={`M486 ${y + 10}H1514`} stroke="#f2c98a" strokeWidth={5} opacity={0.5} /></g>)}{[498, 1476].map((x) => <g key={x}><rect x={x} y={120} width={26} height={840} fill="url(#w2)" />{[300, 530, 760].map((y) => <rect key={y} x={x - 8} y={y} width={42} height={34} rx={12} fill="url(#w2)" />)}</g>)}
      <rect width={1920} height={1080} fill="url(#vg)" />
    </Svg>
  </>);
};
