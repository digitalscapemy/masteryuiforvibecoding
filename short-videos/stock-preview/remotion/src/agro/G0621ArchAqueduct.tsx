import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Cat air berlapis: akueduk dua tingkat merentang lembah, air berkilau di atas, kabus hanyut. */
const r = mulberry32(14), WASH = R(26, () => ({x: r() * W, y: r() * 560, a: 120 + r() * 320, b: 30 + r() * 80, c: ['#f8c98f', '#e7b7c9', '#fbe6b6', '#b9b6dc'][Math.floor(r() * 4)], o: 0.1 + r() * 0.16}));
const ST = R(190, () => ({x: r() * W, y: 430 + r() * 420, w: 20 + r() * 40, o: r()}));
const arch = (x: number, y: number, w: number, h: number) => `M${x - w / 2} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y + w / 2}V${y + h}Z`;
const OL = R(19, (i) => ({x: 30 + i * 104 + r() * 50, y: 930 + r() * 110, s: 0.7 + r() * 0.7, p: r()})).sort((a, b) => a.y - b.y);
export const G0621ArchAqueduct: React.FC = () => {
  const t = useT();
  const Fog = (y: number, k: number, o: number, c: string) => <g opacity={o}>{R(9, (i) => { const u = fr(i / 9 + t * k); return <ellipse key={i} cx={-300 + u * 2520} cy={y + 24 * Math.sin(i * 2.1)} rx={300} ry={54 + (i % 3) * 16} fill={c} opacity={hp(u)} />; })}</g>;
  return (
    <Sv bg="#fbe9c8">
      <defs><G id="sk" c={['#c9c3e6', '#f3cfc4 1 .35', '#fde3ae 1 .7', '#fbd08c']} /><G id="st" c={['#edc98d', '#c98f5f 1 .5', '#9a6a66']} /><G id="fg" r c={['#fff7e6 .8', '#fff7e6 .3 .55', '#fff7e6 0']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />{WASH.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y} rx={b.a} ry={b.b} fill={b.c} opacity={b.o} />)}
      <circle cx={520} cy={330} r={70} fill="#fffaf0" opacity={0.95} /><circle cx={520} cy={330} r={120} fill="#fffaf0" opacity={0.3} />
      {[['#b7a8d2', 430, 70, 210], ['#9c8cbf', 500, 60, 160], ['#8b7fa6', 590, 50, 190]].map(([c, y, a, f], i) => <g key={i}><path d={wl(-10, W + 10, 50, (x) => +y - +a * Math.sin(x / +f + i * 2) - +a * 0.5 * Math.sin(x / (+f * 0.37))) + 'V1090H-10Z'} fill={c as string} opacity={0.75} />{Fog(+y + 110, i % 2 ? 1 : -1, 0.9, 'url(#fg)')}</g>)}
      {/* akueduk */}
      <path fillRule="evenodd" fill="url(#st)" d={`M-10 410H1930V520H-10ZM-10 510H1930V690L1740 760L1560 900H330L160 740L-10 680Z` + R(13, (i) => arch(60 + i * 150, 530, 104, 110)).join('') + R(7, (i) => arch(360 + i * 200, 690, 146, 260)).join('')} />
      <clipPath id="ac"><path clipRule="evenodd" d={`M-10 410H1930V690L1740 760L1560 900H330L160 740L-10 680Z` + R(13, (i) => arch(60 + i * 150, 530, 104, 110)).join('') + R(7, (i) => arch(360 + i * 200, 690, 146, 260)).join('')} /></clipPath>
      <g clipPath="url(#ac)">{ST.map((s, i) => <rect key={i} x={s.x} y={Math.round(s.y / 22) * 22} width={s.w} height={19} fill={s.o > 0.5 ? '#fbe2b0' : '#7d4f58'} opacity={0.22} />)}{R(13, (i) => <path key={i} d={`M${8 + i * 150} 640V584A52 52 0 0 1 ${60 + i * 150} 530`} stroke="#6d4450" strokeWidth={12} fill="none" opacity={0.35} />)}{R(7, (i) => <path key={i} d={`M${287 + i * 200} 940V763A73 73 0 0 1 ${360 + i * 200} 690`} stroke="#6d4450" strokeWidth={18} fill="none" opacity={0.35} />)}<path d="M-10 660H1930" stroke="#7d4f58" strokeWidth={9} opacity={0.4} /><path d="M-10 648H1930" stroke="#fbe2b0" strokeWidth={9} /></g>
      <rect x={-10} y={396} width={1940} height={20} fill="#f6d8a0" /><rect x={-10} y={416} width={1940} height={7} fill="#7d4f58" opacity={0.5} />
      <path d={wl(-10, W + 10, 90, (x) => 394 + 2.5 * Math.sin(TAU * (x / 96 - 5 * t))) + 'V404H-10Z'} fill="#5aa7c4" /><path d="M-10 397H1930" stroke="#eafaff" strokeWidth={5} strokeDasharray="60 36 18 46" strokeDashoffset={-t * 160 * 5} strokeLinecap="round" />
      {R(5, (i) => { const u = fr(t * 4 + i / 5); return <path key={i} d={`M${772 + (i % 3) * 5} ${420 + u * u * 470}v${16 + 30 * u}`} stroke="#eafaff" strokeWidth={5} strokeLinecap="round" opacity={0.8 * (1 - u)} />; })}
      {Fog(900, 1, 1, 'url(#fg)')}
      <path d={wl(-10, W + 10, 50, (x) => 930 - 40 * Math.cos(x / 305) + 10 * Math.sin(x / 60)) + 'V1090H-10Z'} fill="#8d9a62" /><path d={wl(-10, W + 10, 50, (x) => 1000 - 30 * Math.sin(x / 250)) + 'V1090H-10Z'} fill="#6f7f4f" />
      {OL.map((o, i) => <g key={i} transform={`translate(${o.x} ${o.y}) scale(${o.s}) rotate(${1.6 * wave(t, 1, o.p)})`}><path d="M-8 20C-4 -4 -16 -20 -26 -36M6 20C4 0 14 -14 24 -34" stroke="#5a4340" strokeWidth={11} fill="none" strokeLinecap="round" />{R(7, (k) => <ellipse key={k} cx={Math.cos(k * 0.9) * 42} cy={-62 + Math.sin(k * 0.9) * 24} rx={34} ry={25} fill={['#a9b585', '#7f9266', '#c7cc98'][k % 3]} opacity={0.8} />)}</g>)}
    </Sv>
  );
};
