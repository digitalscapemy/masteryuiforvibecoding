import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Garis halus: sayap berurat emas buka tutup, telur bertangkai bergoyang, sesungut melambai. */
const WV = 'M0 0C90 -70 300 -130 470 -96C540 -80 560 -40 520 -6C440 44 160 40 0 0Z', GA = '#b8923c';
export const G0752LacewingEggs: React.FC = () => {
  const t = useT();
  const op = 6 + 9 * (0.5 - 0.5 * Math.cos(TAU * t * 2));
  const Wing = ({f}: {f: string}) => <g><path d={WV} fill={f} fillOpacity={0.35} stroke={GA} strokeWidth={4} /><g clipPath="url(#wc)" stroke={GA} fill="none"><path d="M0 0C160 -50 340 -80 530 -60M0 0C160 -20 340 -34 536 -26M0 0C160 6 320 10 500 6M0 0C100 -56 290 -110 500 -84" strokeWidth={3.5} />{R(21, (i) => <path key={i} d={`M${50 + i * 24} ${-130}l${-15} 64l12 34l-14 36l10 50`} strokeWidth={2} opacity={0.75} />)}</g></g>;
  const Egg = (x: number, h: number, k: number) => { const a = 14 * wave(t, 2, k); return <g key={k}><path d={`M${x} 820Q${x + a * 0.3} ${820 - h * 0.6} ${x + a} ${820 - h}`} stroke="#8fae94" strokeWidth={4.5} fill="none" /><g transform={`translate(${x + a} ${820 - h}) rotate(${a * 0.8})`}><ellipse cy={-22} rx={15} ry={25} fill="url(#eg)" stroke="#6fae8a" strokeWidth={3.5} /><ellipse cx={-5} cy={-30} rx={4} ry={8} fill="#fff" /></g></g>; };
  return (
    <Sv bg="#dff5ea">
      <defs><G id="b" r c={['#ffffff', '#d9f4e6 1 .6', '#a9dfc6']} u="0.45 0.45 0.85" /><G id="eg" c={['#f2fff6', '#b9ebc9']} /><G id="lf" c={['#8fd6a0', '#4fae7c']} /><G id="bd" c={['#d3f29a', '#8fcf5f 1 .5', '#5aa84a']} /><clipPath id="wc"><path d={WV} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(12, (i) => <circle key={i} cx={(i * 397 + 90) % W} cy={(i * 231 + 60) % 760} r={26 + (i % 4) * 26 + 7 * wave(t, 1, i * 0.2)} fill={i % 3 ? '#fff' : '#f2e2a8'} opacity={0.4} />)}
      <g transform={`rotate(${0.7 * wave(t, 1)} 0 900)`}>
        <path d="M-40 930C200 800 700 760 1180 830C1330 852 1440 900 1500 950C1300 1040 800 1100 300 1090L-40 1090Z" fill="url(#lf)" /><path d="M-40 1000C300 900 900 880 1490 948" stroke="#e6fbe9" strokeWidth={9} fill="none" />{R(13, (i) => <path key={i} d={`M${80 + i * 100} ${962 - 46 * hp((i + 2) / 16)}q70 ${-60 - 20 * hp(i / 13)} 130 ${-84}M${80 + i * 100} ${962 - 46 * hp((i + 2) / 16)}q90 50 150 120`} stroke="#d3f5dc" strokeWidth={4} fill="none" opacity={0.75} />)}
        {[[1000, 260, 0.05], [1050, 210, 0.2], [1096, 290, 0.35], [1146, 230, 0.5], [1196, 180, 0.62], [1240, 250, 0.75], [1290, 190, 0.9], [150, 210, 0.3], [205, 160, 0.45]].map(([x, h, k]) => Egg(x, h + (x > 900 ? 0 : 0), k))}
        {/* serangga */}
        <g transform="translate(790 700) rotate(-9) scale(-1.16 1.16)" strokeLinecap="round">
          <g transform={`translate(70 -22) rotate(${-op * 1.5})`}><Wing f="#d9f5ff" /></g><g transform={`translate(104 -16) rotate(${-op * 0.9 + 7}) scale(0.9)`}><Wing f="#e0fbe6" /></g>
          {[[40, 1], [84, 0.9], [130, 1.05]].map(([x, k], i) => <path key={i} d={`M${x} 14Q${x - 30 + i * 22} ${70} ${x - 40 + i * 46} ${112 * k}l${-15 + i * 15} 9`} stroke="#7fb54a" strokeWidth={7} fill="none" />)}
          <path d={`M-20 -14C60 -34 150 -28 250 ${-8 + 3 * wave(t, 2)}C330 ${4 + 5 * wave(t, 2)} 390 ${10 + 7 * wave(t, 2)} 400 ${14 + 8 * wave(t, 2)}C380 ${30 + 7 * wave(t, 2)} 240 ${30 + 3 * wave(t, 2)} 130 22C60 20 0 18 -20 -14Z`} fill="url(#bd)" stroke="#5a9a3c" strokeWidth={4} />{R(9, (i) => <path key={i} d={`M${170 + i * 25} ${-16 + i * 2.4}q9 20 0 ${40 - i * 2}`} stroke="#5a9a3c" strokeWidth={3} fill="none" opacity={0.7} />)}<path d="M0 -6C120 -18 240 -2 380 14" stroke="#f9ffd9" strokeWidth={5} fill="none" opacity={0.8} />
          <ellipse cx={-38} cy={-8} rx={30} ry={24} fill="#a3d85f" stroke="#5a9a3c" strokeWidth={4} /><circle cx={-50} cy={-16} r={15} fill="url(#ey)" stroke="#8a6a1c" strokeWidth={3} /><circle cx={-54} cy={-21} r={4.5} fill="#fff" />
          {[0, 1].map((i) => <path key={i} d={`M-58 -28C${-130} ${-90 - i * 30 + 12 * wave(t, 2, i * 0.3)} ${-230} ${-130 - i * 40 + 22 * wave(t, 2, i * 0.3)} ${-330} ${-120 - i * 60 + 32 * wave(t, 2, i * 0.3)}`} stroke={GA} strokeWidth={4} fill="none" />)}
          <g transform={`translate(74 -18) rotate(${op * 0.9 - 4})`}><Wing f="#ffffff" /></g><g transform={`translate(106 -10) rotate(${op * 1.3 + 7}) scale(0.88 0.84)`}><Wing f="#f4fff0" /></g>
        </g>
      </g><defs><G id="ey" r c={['#ffe9a0', '#d9a01f', '#8a5a10']} u="0.35 0.35 0.7" /></defs>
      {R(14, (i) => { const u = fr(t + i * 0.381), k = (5 + (i % 3) * 3) * hp(u); return <circle key={i} cx={(i * 283 + 60) % W + 24 * Math.sin(u * 7)} cy={900 - 760 * u} r={k} fill="#e9c75f" opacity={0.75} />; })}
    </Sv>
  );
};
