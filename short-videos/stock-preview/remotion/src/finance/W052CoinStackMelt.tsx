import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Timbunan syiling emas berkilat mencair: lelehan tebal mengalir di sisi, syiling atas melembik, lopak emas beriak. */
const r = mulberry32(152), CX = 1240, FL = 880, TH = 74, RX = 290, RY = 74, NC = 8;
const DR = Array.from({length: 9}, (_, i) => ({a: -0.76 + (i / 8) * 1.52, w: 26 + r() * 34, l: 130 + r() * 330, p: r(), k: 1 + Math.floor(r() * 2)}));
export const W052CoinStackMelt: React.FC = () => {
  const t = useT(), m = 0.5 - 0.5 * Math.cos(TAU * t), sag = (i: number) => m * 0.34 * (i / NC) ** 1.4;
  let y = FL - 14; const st = Array.from({length: NC}, (_, i) => { const h = TH * (1 - sag(i)), o = {i, y, h, x: CX + [0, 14, -10, 8, -16, 6, -8, 4][i] + (i > 4 ? 12 * m * (i - 4) * 0.5 : 0), rx: RX * (1 + 0.14 * sag(i) * 3 - i * 0.004)}; y -= h; return o; });
  const top = y, tx = st[NC - 1].x, pw = 430 + 150 * m;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 64% 45%, #2c2118 0%, #130d0a 48%, #050404 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w52e" x1="0" x2="1"><stop offset="0" stopColor="#5f3806" /><stop offset=".16" stopColor="#d99a26" /><stop offset=".3" stopColor="#fff0b0" /><stop offset=".44" stopColor="#e8ae35" /><stop offset=".74" stopColor="#9a6110" /><stop offset=".9" stopColor="#e0a53a" /><stop offset="1" stopColor="#4b2b04" /></linearGradient>
          <radialGradient id="w52t" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#fffbe0" /><stop offset=".3" stopColor="#ffd968" /><stop offset=".7" stopColor="#d9932a" /><stop offset="1" stopColor="#8a540e" /></radialGradient>
          <linearGradient id="w52p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe28a" /><stop offset=".3" stopColor="#c78420" /><stop offset="1" stopColor="#6e410a" /></linearGradient>
          <linearGradient id="w52d" x1="0" x2="1"><stop offset="0" stopColor="#a8690f" /><stop offset=".3" stopColor="#fff2b8" /><stop offset=".55" stopColor="#f0b63c" /><stop offset="1" stopColor="#8a540e" /></linearGradient>
          <radialGradient id="w52g"><stop offset="0" stopColor="#ffb93a" stopOpacity=".34" /><stop offset="1" stopColor="#ffb93a" stopOpacity="0" /></radialGradient>
          <linearGradient id="w52f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f1610" /><stop offset="1" stopColor="#060404" /></linearGradient>
        </defs>
        <rect y={800} width={W} height={280} fill="url(#w52f)" /><ellipse cx={CX} cy={640} rx={820} ry={560} fill="url(#w52g)" />
        <g>
          <path d={`M${CX - pw} ${FL + 24}C${CX - pw - 30} ${FL - 30} ${CX - pw * 0.5} ${FL - 46} ${CX} ${FL - 40}S${CX + pw + 40} ${FL - 34} ${CX + pw} ${FL + 26}S${CX + pw * 0.4} ${FL + 104} ${CX - 40} ${FL + 98}S${CX - pw + 40} ${FL + 92} ${CX - pw} ${FL + 24}Z`} fill="url(#w52p)" />
          {[0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4) % 1; return <ellipse key={i} cx={CX} cy={FL + 26} rx={300 + u * (pw - 330)} ry={34 + u * 36} fill="none" stroke="#fff3c0" strokeWidth={7 * (1 - u) + 1} opacity={Math.sin(u * Math.PI) * 0.6} />; })}
          <path d={`M${CX - pw + 60} ${FL + 26}Q${CX - pw * 0.5} ${FL - 16} ${CX - 330} ${FL - 6}`} stroke="#fffbe0" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.8} />
        </g>
        {st.map((c) => { const b = 7 * wave(t, 1, c.i * 0.1) * sag(c.i) * 3; return <g key={c.i}>
          <path d={`M${c.x - c.rx} ${c.y - c.h}V${c.y}A${c.rx} ${RY} 0 0 0 ${c.x + c.rx} ${c.y}V${c.y - c.h}Z`} fill="url(#w52e)" />
          {Array.from({length: 44}, (_, k) => { const a = -1.5 + (k / 43) * 3, x = c.x + c.rx * Math.sin(a), yy = RY * Math.cos(a); return <path key={k} d={`M${x} ${c.y - c.h + yy + 12}V${c.y + yy - 8}`} stroke="#6b3f06" strokeWidth={4 * Math.cos(a) + 1} opacity={0.42 * (1 - sag(c.i) * 2.2)} />; })}
          <path d={`M${c.x - c.rx} ${c.y - c.h}A${c.rx} ${RY} 0 0 0 ${c.x + c.rx} ${c.y - c.h}`} fill="none" stroke="#fff2b8" strokeWidth={6} opacity={0.75} /><ellipse cx={c.x} cy={c.y - c.h + b * 0.2} rx={c.rx} ry={RY} fill="url(#w52t)" />
        </g>; })}
        <g><ellipse cx={tx} cy={top} rx={st[NC - 1].rx * 0.8} ry={RY * 0.78} fill="none" stroke="#9a6110" strokeWidth={8} opacity={0.8 - 0.6 * m} /><ellipse cx={tx} cy={top - 3} rx={st[NC - 1].rx * 0.8} ry={RY * 0.78} fill="none" stroke="#fff6cc" strokeWidth={4} opacity={0.8 - 0.5 * m} /><ellipse cx={tx} cy={top} rx={96} ry={26} fill="#e8ae35" stroke="#9a6110" strokeWidth={6} opacity={0.9 - 0.7 * m} />
          <path d={`M${tx - 190} ${top - 12}Q${tx - 120} ${top - 48} ${tx + 10} ${top - 52}`} stroke="#fffdf0" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.85} /></g>
        {DR.map((d, i) => { const s = Math.sin(d.a * 1.5), x = tx + st[NC - 1].rx * s * 0.99, y0 = top + RY * Math.cos(d.a * 1.5) - 8, l = d.l * (0.55 + 0.75 * m) + 26 * wave(t, 2, d.p), w = d.w * (0.8 + 0.3 * m), n = (t * (d.k + 1) + d.p) % 1, by = y0 + l * n; return <g key={i}>
          <path d={`M${x - w - 16} ${y0 - 4}Q${x - w / 2} ${y0 + 6} ${x - w / 2} ${y0 + 34}V${y0 + l}a${w / 2} ${w * 0.62} 0 0 0 ${w} 0V${y0 + 34}Q${x + w / 2} ${y0 + 6} ${x + w + 16} ${y0 - 4}Z`} fill="url(#w52d)" /><ellipse cx={x} cy={by} rx={w * 0.62 * Math.min(1, n * 6, (1 - n) * 6)} ry={w * 0.9 * Math.min(1, n * 6, (1 - n) * 6)} fill="url(#w52t)" /><path d={`M${x - w * 0.2} ${y0 + 36}V${y0 + l - 8}`} stroke="#fffbe0" strokeWidth={w * 0.16} strokeLinecap="round" opacity={0.75} />
        </g>; })}
        {DR.filter((_, i) => i % 2).map((d, i) => { const n = (t * 3 + d.p) % 1, x = tx + st[NC - 1].rx * Math.sin(d.a * 1.5), y0 = top + 60 + d.l * (0.55 + 0.75 * m), y1 = FL + 40, yy = y0 + (y1 - y0) * n * n; return yy < y1 - 10 && y0 < y1 ? <path key={i} d={`M${x} ${yy - 26}q13 22 0 34q-13 -12 0 -34Z`} fill="#ffe28a" opacity={Math.min(1, n * 5)} /> : null; })}
        {Array.from({length: 20}, (_, i) => { const u = (t * 2 + i * 0.29) % 1; return <circle key={i} cx={CX - 420 + (i * 97) % 840 + 24 * wave(t, 2, i * 0.13)} cy={FL - u * 760} r={4 * Math.sin(u * Math.PI)} fill="#ffd77a" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
