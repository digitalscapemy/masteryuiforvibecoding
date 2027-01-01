import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Radial: pelepah bertindih sel berongga; gelang vaskular bertukar marun merebak dari pusat dan surut. */
const r = mulberry32(94), RG = R(8, (i) => ({q: 70 + i * 50, n: 15 + i * 7, o: r() * 6, sq: 0.03 * (r() - 0.5)})), LX = R(160, () => [r() * W, r() * H, r()]);
export const G0794BananaWiltRing: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#dfe6e2">
      <defs><G id="b" r c={['#ffffff', '#e3eae6 1 .6', '#b4c4bd']} /><G id="sh" r c={['#3f4f48 .5', '#3f4f48 .4 .8', '#3f4f48 0']} /><G id="co" r c={['#fff6dc', '#f5e2b4 1 .7', '#e6cb8c']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(25, (i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke="#9fb3aa" strokeWidth={1.6} opacity={0.4} />)}{LX.slice(0, 40).map((l, i) => <circle key={i} cx={l[0]} cy={l[1]} r={2 + l[2] * 4} fill="#8fa69c" opacity={0.3} />)}
      <ellipse cx={985} cy={580} rx={560} ry={530} fill="url(#sh)" />
      <g transform="translate(960 540)">
        <circle r={492} fill="#6f9a44" /><circle r={480} fill="#a9c46a" /><circle r={466} fill="#e9dfae" />
        {[...RG].reverse().map((g, k) => { const i = 7 - k, w = 46, a = 0.5 - 0.5 * Math.cos(TAU * (t - i * 0.05)), m = ss(0.1, 0.9, a), hue = `rgb(${Math.round(mix(226, 130, m))},${Math.round(mix(196, 34, m))},${Math.round(mix(128, 44, m))})`; return <g key={i} transform={`rotate(${g.o * 60 + 2 * wave(t, 1, i * 0.1)}) scale(${1 + g.sq} ${1 - g.sq})`}><circle r={g.q + w / 2} fill="none" stroke={i % 2 ? '#f9efcd' : '#f2e3b4'} strokeWidth={w + 2} /><circle r={g.q + w - 3} fill="none" stroke="#c9a860" strokeWidth={5} /><path d={`M${g.q - 4} 0Q${g.q + 24} 30 ${g.q + w} 8`} stroke="#b8924c" strokeWidth={6} fill="none" />{R(g.n, (j) => { const an = j * 360 / g.n, h2 = w * 0.3, ww = (TAU * (g.q + 24)) / g.n * 0.3; return <g key={j} transform={`rotate(${an}) translate(${g.q + 25} 0)`}><ellipse rx={h2} ry={ww} fill="#fffbea" stroke="#d3b878" strokeWidth={3.4} /><path d={`M${-h2 * 0.5} ${-ww * 0.5}L${h2 * 0.5} ${ww * 0.5}M${-h2 * 0.6} ${ww * 0.3}L${h2 * 0.4} ${-ww * 0.6}`} stroke="#e6d3a0" strokeWidth={2.4} /></g>; })}{R(g.n * 2, (j) => { const an = (j + 0.5) * 180 / g.n, z = 0.7 + 0.5 * (((j * 7 + i) % 5) / 5), m2 = Math.min(1, m * (0.75 + ((j * 3 + i) % 4) * 0.2)); return <g key={j} transform={`rotate(${an}) translate(${g.q + (j % 2 ? 41 : 7)} 0)`}><circle r={13 * z * (0.6 + m2)} fill={hue} opacity={0.22 + 0.2 * m2} /><ellipse rx={5.5 * z} ry={7.5 * z} fill={hue} stroke={`rgba(70,10,20,${0.2 + 0.7 * m2})`} strokeWidth={2.4} /></g>; })}<circle r={g.q + 2} fill="none" stroke={hue} strokeWidth={4 + 7 * m} strokeDasharray="34 9 15 6" opacity={0.3 + 0.6 * m} /></g>; })}
        <circle r={72} fill="url(#co)" stroke="#c9a860" strokeWidth={5} />{R(26, (i) => { const a = i * 2.4, q = Math.sqrt(i / 26) * 58, m = ss(0.1, 0.9, 0.5 - 0.5 * Math.cos(TAU * (t + 0.06))); return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={4.5 + 3 * m} fill={`rgb(${Math.round(mix(226, 120, m))},${Math.round(mix(190, 28, m))},${Math.round(mix(120, 40, m))})`} />; })}
        {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <circle key={i} r={80 + 400 * u} fill="none" stroke="#b8243c" strokeWidth={5} strokeDasharray="3 24" strokeLinecap="round" opacity={0.6 * hp(u)} />; })}
        <path d="M-330 -330A466 466 0 0 1 -60 -462" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.6} /></g>
      {[[200, 200], [1720, 200], [200, 880], [1720, 880]].map(([x, y], i) => <path key={i} d={`M${x - 34} ${y}h68M${x} ${y - 34}v68`} stroke="#6f8a7e" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.4 * wave(t, 2, i * 0.25)} />)}
    </Sv>
  );
};
