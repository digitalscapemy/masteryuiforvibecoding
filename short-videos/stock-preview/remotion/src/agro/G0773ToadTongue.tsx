import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Buku cerita: katak bernafas, mengikut rama-rama dengan mata, lidah menjulur pantas dua kali, telan & kelip. */
const WT = '#3f2a1c';
export const G0773ToadTongue: React.FC = () => {
  const t = useT();
  const u = fr(t * 2 + 0.5), cn = Math.floor(fr(t + 0.25) * 2) % 2, tg = ss(0.48, 0.505, u) * (1 - ss(0.52, 0.56, u)), ea = u > 0.515, sw = hp(ss(0.58, 0.82, u)), br = 3 * wave(t, 4), TXY = cn ? [1290, 400] : [1370, 520];
  const mo = (v: number): number[] => { const q = Math.min(v, 0.5) / 0.5; return [TXY[0] + 560 * (1 - q) ** 1.3 + 70 * Math.sin(q * 14) * (1 - q), TXY[1] - 130 * (1 - q) + 60 * Math.cos(q * 17) * (1 - q)]; }, m = mo(u), MX = 806, MY = 566, tip = ea ? [mix(MX, TXY[0], tg), mix(MY, TXY[1], tg)] : [mix(MX, TXY[0], tg), mix(MY, TXY[1], tg)], bl = Math.max(pulse(u, 0.62, 0.03), pulse(u, 0.2, 0.015));
  const ed = Math.atan2(m[1] - 420, m[0] - 700), look = ea ? 0.1 : ed;
  const Let = (x: number, y: number, s: number, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>{[-74, 74, -46, 46, -18, 20].map((a, i) => <g key={i} transform={`rotate(${a + 2.5 * wave(t, 1, k * 0.2 + i * 0.1)})`}><path d="M0 10C-50 -20 -76 -70 -62 -110C-74 -130 -46 -156 -30 -146C-20 -172 20 -172 30 -146C46 -156 74 -130 62 -110C76 -70 50 -20 0 10Z" fill={['#5f9f3c', '#6fae44', '#86c452', '#7cba4a', '#a9dc6a', '#b9e67c'][i]} stroke="#3f6f2c" strokeWidth={5} /><path d="M0 0V-120M0 -40l-26 -30M0 -40l26 -30M0 -80l-20 -24M0 -80l20 -24" stroke="#e3f7b4" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</g>;
  return (
    <Sv bg="#f7dfae">
      <defs><G id="b" c={['#f2b98a', '#f9dca4 1 .45', '#fff0c4 1 .7']} /><G id="td" r c={['#c99a5f', '#9a6a3c 1 .55', '#6f4826']} u="0.45 0.3 0.8" /><G id="bl" c={['#fff0cf', '#e6c894']} /><G id="so" c={['#8a5a34', '#4f301a']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1560} cy={270} r={110} fill="#fff3cf" /><circle cx={1560} cy={270} r={170 + 9 * wave(t, 1)} fill="#fff3cf" opacity={0.3} />{[[300, 150, 300], [760, 240, 220], [1150, 130, 260]].map(([x, y, w], i) => <ellipse key={i} cx={x + 24 * wave(t, 1, i * 0.3)} cy={y} rx={w / 2} ry={17} fill="#fff" opacity={0.5} />)}
      <path d={wl(-10, W + 10, 90, (x) => 650 - 46 * Math.abs(Math.sin(x / 130)) - 24 * Math.sin(x / 310)) + 'V1090H-10Z'} fill="#b9b46a" /><path d={wl(-10, W + 10, 90, (x) => 720 - 36 * Math.abs(Math.sin(x / 88 + 1))) + 'V1090H-10Z'} fill="#8fa04f" />{R(15, (i) => <path key={i} d={`M${i * 136} 790V${600 + (i % 3) * 12}l15 -19l15 19V790Z`} fill="#d9b07a" stroke="#9a7040" strokeWidth={4} />)}<path d="M0 660H1920M0 730H1920" stroke="#c99a60" strokeWidth={13} />
      <path d={wl(-10, W + 10, 90, (x) => 800 + 13 * Math.sin(x / 140)) + 'V1090H-10Z'} fill="url(#so)" />{R(9, (i) => Let(980 + i * 130, 830 + (i % 2) * 15, 0.62, i))}{R(40, (i) => <ellipse key={i} cx={(i * 251) % W} cy={850 + ((i * 67) % 220)} rx={9 + (i % 4) * 6} ry={5 + (i % 4) * 3} fill={i % 2 ? '#a8744a' : '#3f2614'} opacity={0.6} />)}
      {Let(150, 890, 1.1, 20)}
      {/* lidah */}
      {tg > 0.01 && <g><path d={`M${MX - 30} ${MY}Q${mix(MX, tip[0], 0.5)} ${mix(MY, tip[1], 0.5) + 26} ${tip[0]} ${tip[1]}`} stroke="#c9404f" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M${MX - 30} ${MY}Q${mix(MX, tip[0], 0.5)} ${mix(MY, tip[1], 0.5) + 26} ${tip[0]} ${tip[1]}`} stroke="#ff8a94" strokeWidth={17} fill="none" strokeLinecap="round" /><circle cx={tip[0]} cy={tip[1]} r={30} fill="#ff8a94" stroke="#c9404f" strokeWidth={7} /></g>}
      {/* rama-rama */}
      {(!ea || tg > 0.05) && <g transform={`translate(${ea ? tip[0] : m[0]} ${ea ? tip[1] : m[1]}) rotate(${-15 + 12 * Math.sin(u * 30)})`} opacity={Math.min(1, u * 12)}>{[-1, 1].map((d) => <g key={d} transform={`scale(${d * (0.35 + 0.65 * Math.abs(Math.sin(TAU * t * 22)))} 1)`}><path d="M0 0C20 -50 70 -60 76 -36C80 -10 40 10 0 4ZM0 4C30 10 54 34 40 48C24 56 6 30 0 4Z" fill="#fff3dc" stroke="#a87f54" strokeWidth={5} /><circle cx={50} cy={-32} r={8} fill="#d99a5a" /></g>)}<ellipse rx={7} ry={26} fill="#8a6240" /><path d="M-3 -24q-9 -19 -21 -22M3 -24q9 -19 21 -22" stroke="#8a6240" strokeWidth={4} fill="none" /></g>}
      {/* katak puru */}
      <g stroke={WT} strokeLinejoin="round" strokeLinecap="round"><ellipse cx={560} cy={930} rx={330} ry={34} fill="#2c180c" stroke="none" opacity={0.4} />
        <path d="M330 900C250 860 250 720 350 690C430 670 490 760 470 850C460 900 400 930 330 900Z" fill="url(#td)" strokeWidth={8} /><path d="M330 896C290 920 260 930 236 926M350 906C320 936 290 950 262 950M380 910C360 940 330 960 310 962" strokeWidth={17} />
        <path d={`M320 ${800 - br}C330 ${600 - br} 470 ${480 - br} 620 ${466 - br}C760 ${456 - br} 840 520 836 590C830 660 790 720 760 800C740 890 660 920 560 918C420 920 320 890 320 ${800 - br}Z`} fill="url(#td)" strokeWidth={9} /><path d={`M836 590C810 ${650 + 30 * sw} 740 ${680 + 34 * sw} 690 ${674 + 20 * sw}C650 760 640 860 600 914C680 912 742 884 760 800C780 720 830 660 836 590Z`} fill="url(#bl)" stroke="none" />
        {R(24, (i) => <circle key={i} cx={380 + ((i * 67) % 290)} cy={590 + ((i * 97) % 250) - (i % 5) * 9} r={7 + (i % 4) * 4} fill={i % 2 ? '#b8864e' : '#7f5630'} stroke="none" />)}{R(9, (i) => <circle key={`h${i}`} cx={378 + ((i * 67) % 290)} cy={586 + ((i * 97) % 250)} r={4} fill="#f2d3a0" stroke="none" />)}
        <path d={`M${MX + 26} ${MY + 10}C760 ${MY + 50} 690 ${MY + 46} 640 ${MY + 10}`} strokeWidth={9} fill={tg > 0.01 ? '#7a2028' : 'none'} /><path d="M826 552q-5 -5 -11 -1" strokeWidth={7} fill="none" />
        <g><circle cx={690} cy={452 - br} r={66} fill="#a8784a" strokeWidth={8} /><circle cx={706} cy={450 - br} r={46} fill="#ffc94a" strokeWidth={6} /><ellipse cx={706 + 17 * Math.cos(look)} cy={450 - br + 15 * Math.sin(look)} rx={25} ry={17} fill="#1f120a" stroke="none" /><circle cx={714 + 17 * Math.cos(look)} cy={443 - br + 15 * Math.sin(look)} r={6} fill="#fff" stroke="none" />{bl > 0.05 && <path d={`M640 ${452 - br}A66 66 0 0 1 756 ${452 - br}Q700 ${400 - br + 150 * bl} 640 ${452 - br}Z`} fill="#a8784a" strokeWidth={6} />}</g>
        <path d="M690 790C700 850 720 890 770 912M770 912l44 -5M770 912l36 19M770 912l10 24" strokeWidth={30} fill="none" /><path d="M690 790C700 850 720 890 766 910" stroke="#a8784a" strokeWidth={19} fill="none" /></g>
      {Let(1060, 960, 1.2, 21)}{Let(1400, 980, 1.36, 22)}{Let(1770, 970, 1.24, 23)}
      {R(10, (i) => { const k = fr(t + i / 10); return <circle key={i} cx={900 + ((i * 211) % 960)} cy={760 - 420 * k} r={6} fill="#fff6c4" opacity={hp(k) * 0.85} />; })}
    </Sv>
  );
};
