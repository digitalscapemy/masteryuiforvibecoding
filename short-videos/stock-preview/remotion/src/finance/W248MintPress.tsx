import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin penempa steampunk: acuan menghentam kepingan loyang, syiling baru bergerak di atas sawat, roda tenaga berputar. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const N = 6, GP = 300;
const gear = (n: number, R: number, h: number) => { let s = ''; for (let i = 0; i < n; i++) [[0, R - h], [0.2, R], [0.45, R], [0.65, R - h]].forEach(([k, r], q) => { const b = (i + k) / n * TAU; s += `${i || q ? 'L' : 'M'}${(Math.cos(b) * r).toFixed(1)} ${(Math.sin(b) * r).toFixed(1)}`; }); return s + 'Z'; };
const RV = seq(9), PUF = many(5, 12, (r, i) => ({p: i / 12, x: r() * 40 - 20, s: 0.7 + r() * 0.6}));

export const W248MintPress: React.FC = () => {
  const t = useT();
  const c = fr(t * N), mv = ss(0.52, 0.94, c), st = Math.floor(t * N), dn = Math.exp(-(((c - 0.3) / 0.075) ** 2)), hit = c > 0.3 ? Math.exp(-(c - 0.3) / 0.09) : 0, hy = -150 + dn * 150, ph = t * N * 360;
  return (
    <AbsoluteFill style={{background: '#2c3a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#3c5268', '#23303f .5', '#121a24')}{L('br', 2, '#ffe6a0', '#cf9738 .4', '#7d5216 .75', '#e0b256')}{L('bv', 0, '#7d5216', '#ffe6a0 .3', '#cf9738 .6', '#6b4410')}{L('ir', 0, '#2c2a2e', '#77747c .35', '#4a484f .7', '#1e1c20')}{L('cu', 1, '#f0a070', '#a8542c')}{G('gl', '#ffb84a 0 .8', '#ff8a2a .4 .35', '#ff8a2a 1 0')}{G('st', '#e6edf2 0 .5', '#e6edf2 1 0')}{L('fl', 1, '#3a2c22', '#1a120d')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(5).map((i) => <g key={i}><path d={`M${60 + i * 420} 760V330a150 150 0 0 1 300 0V760Z`} fill="#0e151d" opacity={0.5} /><path d={`M${84 + i * 420} 736V334a126 126 0 0 1 252 0V736Z`} fill="#5c7f9c" opacity={0.28 + 0.04 * wave(t, 1, i * 0.2)} /><path d={`M${210 + i * 420} 210V736M${84 + i * 420} 420H${336 + i * 420}M${84 + i * 420} 580H${336 + i * 420}`} stroke="#0e151d" strokeWidth={9} opacity={0.6} /></g>)}
        <rect y={930} width={W} height={150} fill="url(#fl)" />
        <path d="M1180 0V170H1560V0M1700 0V420H1600" stroke="#6b3418" strokeWidth={50} fill="none" /><path d="M1180 0V170H1560V0M1700 0V420H1600" stroke="url(#cu)" strokeWidth={40} fill="none" />{[[1180, 90], [1560, 90], [1700, 200]].map(([x, y]) => <rect key={y + x} x={x - 32} y={y} width={64} height={24} rx={5} fill="url(#br)" />)}
        <g transform="translate(1640 610)"><circle cx={12} cy={20} r={236} fill="#000" opacity={0.35} /><g transform={`rotate(${ph / 6 * 1})`}><path d={gear(36, 232, 20)} fill="url(#br)" stroke="#4a2f0c" strokeWidth={4} /><circle r={178} fill="#1a222c" />{seq(6).map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M20 -20L186 -11V11L20 20Z" fill="url(#br)" stroke="#4a2f0c" strokeWidth={3} />)}<circle cx={130} r={20} fill="url(#ir)" /></g><circle r={52} fill="url(#ir)" stroke="#cf9738" strokeWidth={8} /><circle r={18} fill="#ffe6a0" /></g>
        <path d="M990 930L1010 330Q1012 250 1090 250H1410Q1488 250 1490 330L1510 930H1430L1410 420H1090L1070 930Z" fill="url(#ir)" stroke="#0e0d10" strokeWidth={5} /><path d="M1010 330Q1012 250 1090 250H1410Q1488 250 1490 330V372H1010Z" fill="url(#br)" stroke="#4a2f0c" strokeWidth={4} />{RV.map((i) => <circle key={i} cx={1040 + i * 52.5} cy={312} r={9} fill="#7d5216" stroke="#ffe6a0" strokeWidth={3} />)}
        <g transform={`translate(1250 ${hy})`}><rect x={-36} y={330} width={72} height={300} fill="url(#bv)" stroke="#4a2f0c" strokeWidth={3} />{seq(8).map((i) => <path key={i} d={`M-36 ${356 + i * 26}L36 ${344 + i * 26}`} stroke="#4a2f0c" strokeWidth={5} opacity={0.6} />)}<rect x={-130} y={580} width={260} height={84} rx={12} fill="url(#ir)" stroke="#0e0d10" strokeWidth={4} /><rect x={-130} y={600} width={260} height={16} fill="url(#br)" /><rect x={-74} y={664} width={148} height={64} fill="url(#bv)" stroke="#4a2f0c" strokeWidth={3} /></g>
        <circle cx={1250} cy={742} r={230} fill="url(#gl)" opacity={hit} />
        <rect x={-20} y={776} width={1960} height={26} fill="#2a2320" /><g transform={`translate(${-(st % 2 + mv) * 60 % 60 * 5} 0)`}>{seq(40).map((i) => <rect key={i} x={i * 60} y={776} width={8} height={26} fill="#5a4a40" />)}</g><rect x={-20} y={802} width={1960} height={12} fill="#120d0b" />
        {seq(13).map((i) => <g key={i} transform={`translate(${i * 160 + 10} 838) rotate(${-(st + mv) * GP / 26 * 57.3 * 0 - (st + mv) * 360})`}><circle r={26} fill="url(#ir)" stroke="#0e0d10" strokeWidth={3} /><path d="M-18 0H18M0 -18V18" stroke="#cf9738" strokeWidth={5} /></g>)}<rect x={-20} y={864} width={1960} height={30} fill="url(#ir)" /><path d="M160 894V940M620 894V940M1840 894V940" stroke="#1e1c20" strokeWidth={36} />
        {seq(9).map((i) => { const x = 1250 + (4 - i) * GP - GP * mv, m = x < 1240 || (x < 1260 && c > 0.3), hot = x > 1200 && x <= 1251 ? hit : x < 1240 && x > 940 ? Math.max(0, 0.35 - mv * 0.35) : 0; return x < -120 || x > 2040 ? null : <g key={i} transform={`translate(${x} 758)`}><ellipse cy={16} rx={72} ry={12} fill="#000" opacity={0.4} /><path d="M-68 -4V8A68 17 0 0 0 68 8V-4Z" fill={mix('#8a5c1a', '#ff7a2a', hot)} />{m && seq(17).map((q) => <path key={q} d={`M${-62 + q * 7.75} ${6 + Math.sqrt(Math.max(0, 1 - ((q - 8) / 8.8) ** 2)) * 6}v11`} stroke="#5a3a0c" strokeWidth={2.6} />)}<ellipse cy={-4} rx={68} ry={17} fill={mix('#f0c45a', '#fff0a0', hot)} />{m ? <><ellipse cy={-4} rx={55} ry={13} fill="none" stroke="#a9741f" strokeWidth={3.5} /><path d="M-22 -4L0 -12L22 -4L0 4Z" fill="#a9741f" /></> : <ellipse cx={-14} cy={-7} rx={34} ry={6} fill="#fff3c0" opacity={0.6} />}</g>; })}
        {hit > 0.06 && seq(16).map((i) => { const u = 1 - hit, a = -Math.PI * (0.06 + 0.88 * (i / 15)); return <circle key={i} cx={1250 + Math.cos(a) * (70 + u * 300)} cy={744 + Math.sin(a) * u * 180 + u * u * 150} r={7 * hit} fill="#ffe08a" />; })}
        {PUF.map((p, i) => { const u = fr(p.p + t * 2); return <circle key={i} cx={1000 - u * 160 + p.x} cy={250 - u * 250} r={(24 + u * 90) * p.s} fill="url(#st)" opacity={Math.sin(u * Math.PI) * 0.9} />; })}<rect x={984} y={236} width={46} height={40} rx={6} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
