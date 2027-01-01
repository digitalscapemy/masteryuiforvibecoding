import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0306PourOverDrip: React.FC = () => {
  const t = useT(), a = TAU * t * 5, kr = 40 + 34 * (0.5 - 0.5 * Math.cos(TAU * t)), wx = 1300 + Math.cos(a) * kr, wy = 372 + Math.sin(a) * kr * 0.22, lv = hold(t, 0, 0.82, 0.9, 1), Y = 905 - lv * 130;
  return (
    <Svg bg="#efe4d2">
      <defs><Lg id="b" c={['#f6eddd', '#e6d5bc']} /><Lg id="c" c={['#ffffff', '#e9e2d8', '#cfc4b4']} h /><Lg id="cf" c={['#a8622c', '#5f2c12']} /><Lg id="wd" c={['#b9824c', '#8a5a30']} h /><clipPath id="sv"><path d="M1150 730C1120 790 1100 850 1110 900C1116 926 1140 930 1170 930H1430C1460 930 1484 926 1490 900C1500 850 1480 790 1450 730Z" /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />
      <circle cx={1300} cy={520} r={400} fill="#fbf4e6" /><path d="M0 950H1920V1080H0Z" fill="#d3b48c" /><path d="M0 950H1920V958H0Z" fill="#b8935f" />
      <path d="M1000 930H1600V960H1000Z" fill="url(#wd)" /><path d="M1036 930V560H1066V930ZM1534 930V560H1564V930Z" fill="url(#wd)" /><path d="M1010 540H1590V570H1010Z" fill="url(#wd)" /><path d="M1010 540H1590V547H1010Z" fill="#e0b07a" />
      <path d="M1060 330H1540L1386 560H1214Z" fill="url(#c)" /><path d="M1060 330H1540L1386 560H1214Z" fill="none" stroke="#a89a86" strokeWidth={5} strokeLinejoin="round" />{R(9).map((i) => <path key={i} d={`M${1110 + i * 48} 344L${1236 + i * 16} 548`} stroke="#c5b9a6" strokeWidth={3} />)}<path d="M1540 380C1630 370 1640 470 1500 462" stroke="#cfc4b4" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M1214 556H1386V590H1214Z" fill="#e9e2d8" stroke="#a89a86" strokeWidth={5} /><path d="M1270 590H1330L1322 616H1278Z" fill="#cfc4b4" stroke="#a89a86" strokeWidth={4} />
      <ellipse cx={1300} cy={330} rx={240} ry={56} fill="#fffaf0" stroke="#a89a86" strokeWidth={5} /><path d="M1090 322L1112 286L1150 312L1180 280L1230 300L1300 276L1370 300L1420 280L1450 312L1488 286L1510 322C1480 372 1120 372 1090 322Z" fill="#f3e6cc" stroke="#cbb791" strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={1300} cy={372 - 20} rx={176} ry={37} fill="#4a2412" /><ellipse cx={1300} cy={350} rx={160} ry={31} fill="#7a4420" />{R(5).map((i) => { const q = fr(t * 5 - i / 5), b = a - i * 0.9; return <ellipse key={i} cx={1300 + Math.cos(b) * kr} cy={352 + Math.sin(b) * kr * 0.22} rx={46 - i * 6} ry={12 - i * 1.6} fill={i ? '#a86a38' : '#d9a468'} opacity={0.8 - i * 0.13 + q * 0} />; })}{R(34).map((i) => { const q = fr(t * 3 + i * 0.211), z = i * 2.4; return <circle key={i} cx={1300 + Math.cos(z) * 150 * Math.sqrt((i + 1) / 34)} cy={351 + Math.sin(z) * 28 * Math.sqrt((i + 1) / 34)} r={9 * Math.sin(q * Math.PI)} fill="#e6bd8a" opacity={0.75} />; })}
      <path d={`M1300 ${-10}V60`} stroke="none" /><g transform={`translate(${wx - 1300} ${Math.sin(a) * 6})`}><path d="M1330 120C1320 90 1344 70 1372 84C1420 110 1430 170 1480 190L1510 230C1440 230 1390 170 1360 128C1350 112 1338 112 1340 126Z" fill="#8d9a98" stroke="#55615f" strokeWidth={5} /><path d="M1470 120C1470 60 1720 60 1720 120L1760 300C1764 330 1740 340 1710 340H1480C1450 340 1426 330 1430 300Z" fill="#a9b5b2" stroke="#55615f" strokeWidth={6} /><path d="M1500 130C1480 190 1466 250 1464 300" stroke="#eef3f1" strokeWidth={16} strokeLinecap="round" fill="none" /><path d="M1480 84C1500 50 1690 50 1712 84" stroke="#55615f" strokeWidth={8} fill="none" /><circle cx={1596} cy={44} r={17} fill="#5c3a22" /><path d="M1726 130C1850 120 1860 300 1754 310" stroke="#5c3a22" strokeWidth={26} strokeLinecap="round" fill="none" /></g>
      <path d={`M${wx + 30} ${122 + Math.sin(a) * 6}C${wx + 6} 150 ${wx} 240 ${wx} ${wy - 22}`} stroke="#bfe3ea" strokeWidth={11} strokeLinecap="round" fill="none" /><path d={`M${wx + 28} ${124 + Math.sin(a) * 6}C${wx + 4} 150 ${wx - 2} 240 ${wx - 2} ${wy - 24}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" />
      <g clipPath="url(#sv)"><rect x={1080} y={720} width={440} height={220} fill="#fff" opacity={0.5} /><path d={`M1080 ${Y}` + R(12).map((i) => `q20 ${(i % 2 ? 1 : -1) * (3 + 2 * wave(t, 5))} 40 0`).join('') + 'V940H1080Z'} fill="url(#cf)" /><ellipse cx={1300} cy={Y} rx={200} ry={9} fill="#c98a4c" opacity={0.7} /></g>
      <path d="M1196 690H1404L1450 730C1480 790 1500 850 1490 900C1484 926 1460 930 1430 930H1170C1140 930 1116 926 1110 900C1100 850 1120 790 1150 730Z" fill="none" stroke="#9fb3b0" strokeWidth={6} strokeLinejoin="round" /><path d="M1146 790C1134 830 1130 860 1136 890" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" /><path d="M1188 684H1412V704H1188Z" fill="#8a5a30" />
      {R(4).map((i) => { const q = fr(t * 10 + i / 4 * 1), x = 1300 + (i % 2 ? 12 : -12); return <path key={i} d="M0 -14C6 -4 9 1 9 6A9 9 0 0 1 -9 6C-9 1 -6 -4 0 -14Z" transform={`translate(${x} ${624 + q * q * (Y - 630)})`} fill="#7a3c18" opacity={Math.min(1, (1 - q) * 10)} />; })}{R(2).map((i) => { const q = fr(t * 10 + i / 2); return <ellipse key={i} cx={1300} cy={Y} rx={10 + q * 60} ry={2 + q * 7} fill="none" stroke="#f0c48a" strokeWidth={3} opacity={1 - q} />; })}
      {R(3).map((i) => { const q = fr(t * 2 + i / 3); return <path key={i} d={sm(R(7).map((j) => [1160 + i * 60 + Math.sin(j * 0.9 + q * 6 + i) * 18, 280 - q * 110 - j * 26]))} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.6 * Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
