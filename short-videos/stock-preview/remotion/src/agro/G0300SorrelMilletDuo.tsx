import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0300SorrelMilletDuo: React.FC = () => {
  const t = useT(), G = '#f2b632', Rd = '#d4231f';
  const Cu = ({d, w = 9, c = G}: {d: string; w?: number; c?: string}) => <path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" />;
  const Pan = ({x0, y0, dir, L, ph}: {x0: number; y0: number; dir: number; L: number; ph: number}) => { const sw = wave(t, 1, ph) * 0.09; const P = R(15).map((i) => { const u = i / 14, a = Math.PI / 2 * -1 + dir * (0.15 + u * 2.5 + sw * u * 2); return [a, u]; }); let x = x0, y = y0; const pts = [[x, y]]; P.forEach(([a]) => { x += Math.cos(a) * L / 14; y += Math.sin(a) * L / 14; pts.push([x, y]); }); return <g><Cu d={sm(pts)} w={10} />{pts.slice(7).map(([X, Y], i) => R(4).map((j) => { const a = Math.PI / 2 + (j - 1.5) * 0.42 * dir * -1 + sw * 3, l = 96 + ((i * 7 + j * 5) % 5) * 15, ex = X + Math.cos(a) * l, ey = Y + Math.sin(a) * l; return <g key={`${i}${j}`}><Cu d={`M${X} ${Y}Q${X + Math.cos(a) * l * 0.4 + dir * 8} ${Y + Math.sin(a) * l * 0.3} ${ex} ${ey}`} w={2.6} />{[0.45, 0.72, 1].map((q, m) => <ellipse key={m} cx={lerp(X, ex, q) + (m % 2 ? 7 : -5)} cy={lerp(Y, ey, q)} rx={8} ry={11.5} fill={(i + j + m) % 5 === 0 ? Rd : G} stroke="#8a4a0c" strokeWidth={1.8} />)}</g>; }))}</g>; };
  const Bl = ({x, y, a, s, c}: {x: number; y: number; a: number; s: number; c: string}) => <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, x / 500) * 5}) scale(${s})`}><path d="M0 0C-44 -26 -50 -96 0 -150C50 -96 44 -26 0 0Z" fill={c} /><path d="M0 -14V-124M0 -40L-20 -66M0 -40L20 -66M0 -72L-16 -96M0 -72L16 -96" stroke="#120a08" strokeWidth={5} strokeLinecap="round" /></g>;
  return (
    <Svg bg="#120a08">
      <defs><Rg id="b" c={['#3a1410', '#1a0c0a', '#0a0504']} x={0.68} r={0.8} /><Rg id="pt" c={['#e8382c', '#b3150f', '#5f0808']} x={0.4} y={0.3} r={0.8} /></defs><rect width={W} height={H} fill="url(#b)" />
      <path d="M0 1010H1920V1080H0Z" fill={Rd} /><path d="M0 1006H1920" stroke={G} strokeWidth={9} />{R(25).map((i) => <g key={i} transform={`translate(${i * 80 + 20} 1046)`}><Cu d="M-26 10C-26 -18 10 -20 10 2C10 14 -6 14 -6 4" w={6} /><circle cx={28} cy={2} r={8} fill={G} /></g>)}
      {[-1, 1].map((m) => <g key={m} transform={`translate(1290 980) scale(${m} 1)`}><Cu d="M130 0C330 -40 480 -160 470 -330C460 -450 330 -450 330 -360C330 -300 400 -300 400 -350" w={11} /><Cu d="M300 -74C430 -60 540 -90 590 -180" w={8} /><Cu d="M400 -160C360 -220 300 -220 280 -180" w={7} /><Bl x={470} y={-300} a={40} s={0.95} c={Rd} /><Bl x={440} y={-210} a={78} s={0.85} c={G} /><Bl x={350} y={-110} a={10} s={0.8} c={Rd} /><Bl x={590} y={-176} a={24} s={0.8} c={G} />{[[280, -176], [262, -204], [300, -208], [520, -92], [546, -70], [556, -104]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={19} fill={Rd} stroke={G} strokeWidth={4} /><circle cx={x - 6} cy={y - 7} r={4} fill="#ffd9a0" /></g>)}</g>)}
      {[-1, 1].map((m) => <g key={m}><Cu d={`M${1290 + m * 8} 640C${1290 + m * 20} 480 ${1290 + m * 40} 380 ${1290 + m * 60} 320`} w={11} /><Pan x0={1290 + m * 60} y0={320} dir={m} L={520} ph={m > 0 ? 0 : 0.4} /><Pan x0={1290 + m * 26} y0={450} dir={m} L={380} ph={m > 0 ? 0.25 : 0.7} /></g>)}<Cu d="M1290 640V250" w={11} /><Bl x={1290} y={280} a={0} s={1.2} c={Rd} />{[-1, 1].map((m) => <Bl key={m} x={1290} y={560} a={m * 48} s={0.9} c={m > 0 ? G : Rd} />)}
      {R(54).map((i) => { const q = fr(t * 2 + i * 0.1379), m = i % 2 ? 1 : -1, x0 = 1290 + m * (110 + (i * 53) % 150), x = lerp(x0, 1290 + m * ((i * 31) % 100), q), y = lerp(470 + (i % 5) * 18, 660, q * q); return <ellipse key={i} cx={x} cy={y} rx={6.5} ry={9} transform={`rotate(${q * 300} ${x} ${y})`} fill={i % 4 ? G : '#ffe28a'} opacity={Math.min(1, q * 8, (1 - q) * 12)} />; })}
      <ellipse cx={1290} cy={994} rx={230} ry={20} fill="#000" opacity={0.5} /><path d="M1150 660C1120 700 1050 760 1056 850C1062 950 1160 992 1290 992S1518 950 1524 850C1530 760 1460 700 1430 660Z" fill="url(#pt)" stroke={G} strokeWidth={7} /><ellipse cx={1290} cy={660} rx={150} ry={26} fill={G} /><ellipse cx={1290} cy={660} rx={132} ry={19} fill="#5f3208" />{R(26).map((i) => <ellipse key={i} cx={1180 + (i * 47) % 220} cy={650 + (i * 7) % 16} rx={8} ry={6} fill={i % 3 ? G : '#ffe28a'} />)}<path d="M1158 672A132 20 0 0 0 1422 672" stroke="#ffe28a" strokeWidth={6} fill="none" />
      <Cu d="M1090 830C1150 760 1220 780 1210 840C1204 880 1150 876 1158 840M1490 830C1430 760 1360 780 1370 840C1376 880 1430 876 1422 840" w={9} />{[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0 0C-20 -20 -20 -66 0 -92C20 -66 20 -20 0 0Z" transform={`translate(1290 890) rotate(${a + wave(t, 1) * 4})`} fill={a % 60 ? G : '#1a0c0a'} stroke={G} strokeWidth={5} />)}<circle cx={1290} cy={892} r={17} fill={G} /><path d="M1110 940C1200 974 1380 974 1470 940" stroke={G} strokeWidth={7} strokeDasharray="3 20" strokeLinecap="round" fill="none" />
    </Svg>
  );
};
