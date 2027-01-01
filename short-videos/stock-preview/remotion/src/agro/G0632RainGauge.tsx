import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Makro kaca: paras air naik berkala, titis jatuh memercik, tanda skala tanpa angka. */
const r = mulberry32(64), BK = R(34, () => ({x: r() * W, y: 200 + r() * 900, s: 50 + r() * 150, c: ['#7fa08a', '#a9bcc6', '#5f8472', '#c9d4d4'][Math.floor(r() * 4)], o: 0.12 + r() * 0.16})), DP = R(34, () => ({x: 1196 + r() * 188, y: 250 + r() * 640, s: 3 + r() * 8, p: r()}));
export const G0632RainGauge: React.FC = () => {
  const t = useT();
  const k = ss(0.02, 0.8, t) * (1 - ss(0.86, 0.99, t)), y = mix(800, 420, k), wb = 3 * (1 - ss(0.86, 1, t));
  return (
    <Sv bg="#a9bcc6">
      <defs><G id="b" c={['#8fa5b3', '#b9c8cd 1 .5', '#7f9a88']} /><G id="wa" h c={['#3f86a8 .9', '#9fdcf0 .8 .2', '#5fb0d0 .75 .6', '#2f6f94 .95']} /><G id="gl" h c={['#ffffff .75', '#ffffff .08 .14', '#ffffff .04 .7', '#ffffff .45 .9', '#dfeaf0 .8']} /><G id="wd" h c={['#6b4a34', '#a87a54 1 .3', '#8a6042 1 .7', '#4f3424']} /><G id="wf" r c={['#ffffff .5', '#ffffff 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{BK.map((b, i) => <circle key={i} cx={b.x + 12 * wave(t, 1, i * 0.1)} cy={b.y} r={b.s} fill={b.c} opacity={b.o} />)}
      {R(70, (i) => { const u = fr(t * (6 + (i % 4)) + i * 0.381), x = (i * 131) % (W + 100); return <path key={i} d={`M${x - u * 70} ${-150 + u * 1400}l-5 ${60 + (i % 5) * 20}`} stroke="#eef6f9" strokeWidth={2 + (i % 3) * 1.5} strokeLinecap="round" opacity={0.3 + (i % 3) * 0.12} />; })}
      {/* tiang kayu + pagar */}
      <path d="M0 800H1180V880H0Z" fill="#7d5a42" /><path d="M0 800H1180V814H0Z" fill="#b08a68" />{R(6, (i) => <path key={i} d={`M${20 + i * 200} ${836 + (i % 2) * 14}q90 -10 170 4`} stroke="#54392a" strokeWidth={4} fill="none" />)}
      <rect x={1170} y={330} width={240} height={760} fill="url(#wd)" /><path d="M1170 330L1200 300H1440L1410 330Z" fill="#c69a72" /><path d="M1410 330L1440 300V1090H1410Z" fill="#4a3022" />{R(8, (i) => <path key={i} d={`M${1190 + i * 28} 340C${1196 + i * 28} 560 ${1180 + i * 29} 800 ${1192 + i * 28} 1085`} stroke="#4f3424" strokeWidth={3 + (i % 3)} fill="none" opacity={0.5} />)}<ellipse cx={1250} cy={980} rx={20} ry={34} fill="#54392a" /><ellipse cx={1250} cy={980} rx={10} ry={20} fill="#3b2619" />
      {/* air */}
      <clipPath id="tb"><path d="M1186 190V850Q1186 892 1290 892Q1394 892 1394 850V190Z" /></clipPath>
      <g clipPath="url(#tb)"><rect x={1180} y={190} width={220} height={720} fill="#dfeaf0" opacity={0.28} /><path d={wl(1180, 1400, 30, (x) => y + wb * Math.sin(TAU * (x / 110 + 6 * t))) + 'V900H1180Z'} fill="url(#wa)" /><ellipse cx={1290} cy={y} rx={104} ry={17} fill="#d9f4fb" opacity={0.8} />{[0, 1, 2].map((i) => { const u = fr(t * 8 + i / 3); return <ellipse key={i} cx={1290 + (i - 1) * 30} cy={y} rx={8 + 50 * u} ry={2 + 8 * u} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - u} />; })}
        {R(11, (i) => { const u = fr(t * (2 + (i % 2)) + i * 0.27), h = 880 - y; return <circle key={i} cx={1206 + i * 17} cy={880 - u * h * 0.9} r={(3 + (i % 3) * 2.4) * hp(u)} fill="#fff" opacity={0.7} />; })}
        {R(6, (i) => { const u = fr(t * 8 + i / 6), x = 1232 + ((i * 47) % 116); return <path key={i} d={`M${x} ${190 + (y - 200) * u * u}q-10 17 0 23q10 -6 0 -23z`} fill="#eaf9ff" stroke="#7fbdd6" strokeWidth={2} opacity={u > 0.96 ? 0 : 1} />; })}
        {R(6, (i) => { const u = fr(t * 8 + i / 6 - 0.02), s = i % 2 ? 1 : -1; return <circle key={i} cx={1290 + s * (12 + 60 * u)} cy={y - 120 * u * (1 - u)} r={6 * hp(u)} fill="#eaf9ff" />; })}</g>
      {/* kaca + corong */}
      <path d="M1186 190V850Q1186 892 1290 892Q1394 892 1394 850V190Z" fill="url(#gl)" stroke="#f4fbfd" strokeWidth={5} /><path d="M1210 230V820" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} /><path d="M1374 260V800" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      {R(26, (i) => <path key={i} d={`M1394 ${300 + i * 21}h${i % 5 === 0 ? -62 : -32}`} stroke={i % 5 === 0 ? '#c8402f' : '#2f4a5a'} strokeWidth={i % 5 === 0 ? 6 : 4} />)}
      <path d="M1130 120H1450L1400 198H1180Z" fill="#e6f2f6" opacity={0.75} stroke="#fff" strokeWidth={5} /><ellipse cx={1290} cy={120} rx={160} ry={26} fill="#8fb3c4" opacity={0.7} stroke="#fff" strokeWidth={6} /><path d="M1160 136L1200 188" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      {DP.map((d, i) => { const u = fr(t + d.p), sl = i % 4 === 0 ? 150 * u * u : 0; return <g key={i} opacity={i % 4 === 0 ? hp(u) : 1}><ellipse cx={d.x} cy={d.y + sl} rx={d.s} ry={d.s * 1.2} fill="#dff3fa" opacity={0.75} /><circle cx={d.x - d.s * 0.3} cy={d.y + sl - d.s * 0.4} r={d.s * 0.3} fill="#fff" /></g>; })}
      {[[360], [770]].map(([yy], i) => <g key={i}><path d={`M1162 ${yy}H1418V${yy + 40}H1162Z`} fill="#8f9ca3" opacity={0.92} stroke="#5d6a72" strokeWidth={4} /><path d={`M1166 ${yy + 6}H1414`} stroke="#e8eef0" strokeWidth={5} />{[1172, 1408].map((x) => <circle key={x} cx={x} cy={yy + 22} r={9} fill="#e8eef0" stroke="#5d6a72" strokeWidth={3} />)}</g>)}
    </Sv>
  );
};
