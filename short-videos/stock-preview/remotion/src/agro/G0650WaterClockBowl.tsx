import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Still life: mangkuk tembaga berlubang mengisi dan tenggelam dalam besen batu, kemudian timbul dan mengosong. */
const CX = 1210, CY = 590, r = mulberry32(83), SP = R(90, () => ({a: r() * TAU, q: 0.84 + r() * 0.13, s: 3 + r() * 9, c: r()}));
export const G0650WaterClockBowl: React.FC = () => {
  const t = useT();
  const d = t < 0.72 ? ss(0, 0.72, t) ** 1.3 : 1 - ss(0.74, 0.97, t), y = CY - 70 + d * 128, fill = Math.min(1, d * 1.15), sub = ss(0.86, 1, d), up = ss(0.74, 0.8, t) * (1 - ss(0.92, 1, t));
  return (
    <Sv bg="#3a2418">
      <defs><G id="b" r c={['#8a5a34', '#4f2f1d', '#1f120c']} u="0.62 0.35 0.85" /><G id="st" r c={['#d9bd94', '#a98560', '#5f452f']} u="0.35 0.25 0.95" /><G id="sd" h c={['#c9a87c', '#8f6c49 1 .45', '#3f2b1c']} /><G id="wa" r c={['#3f7fa8', '#1d4f78', '#0a2440']} u="0.4 0.3 0.75" /><G id="cu" h c={['#7a3a1a', '#f0a468 1 .3', '#ffd2a0 1 .42', '#c8703c 1 .65', '#5f2810']} /><G id="ci" r c={['#5f2810', '#a5582c', '#e0925a']} u="0.6 0.7 0.8" /><G id="gl" r c={['#ffd9a0 .7', '#ffb868 .2 .5', '#ffb868 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {R(5, (j) => R(9, (i) => <rect key={`${j}${i}`} x={i * 240 - 120 + (j % 2) * 120} y={j * 120 - 40} width={228} height={108} rx={14} fill="#a8744a" opacity={0.07 + ((i * 7 + j * 3) % 5) * 0.018} />))}
      <rect y={760} width={W} height={330} fill="#2c1a11" /><path d="M0 760H1920" stroke="#7a5030" strokeWidth={6} opacity={0.6} /><ellipse cx={490} cy={620} rx={420 + 14 * wave(t, 5)} ry={420 + 14 * wave(t, 5)} fill="url(#gl)" />
      {/* pelita minyak */}
      <g transform="translate(300 800)"><ellipse cy={30} rx={170} ry={24} fill="#120a06" opacity={0.6} /><path d="M-120 -30Q-110 30 0 30Q90 30 110 -14L190 -44L184 -62L96 -46Q0 -64 -120 -30Z" fill="url(#cu)" /><path d="M-112 -32Q0 -62 100 -44Q20 -24 -112 -32Z" fill="#3a170a" /><path d="M-116 -26Q-178 -50 -168 -4Q-160 24 -104 8" stroke="#a5582c" strokeWidth={15} fill="none" /><g transform={`translate(190 -56) scale(${1 + 0.06 * wave(t, 7)} ${1 + 0.12 * wave(t, 5, 0.2)}) skewX(${5 * wave(t, 4)})`}><path d="M0 0C-30 -24 -20 -60 2 -104C20 -66 32 -28 0 0Z" fill="#ffb13d" /><path d="M0 -4C-15 -20 -10 -40 1 -64C12 -42 17 -20 0 -4Z" fill="#fff6d0" /></g></g>
      {/* besen batu */}
      <ellipse cx={CX} cy={CY + 330} rx={640} ry={80} fill="#0f0805" opacity={0.6} /><path d={`M${CX - 570} ${CY}C${CX - 560} ${CY + 260} ${CX - 330} ${CY + 350} ${CX} ${CY + 350}C${CX + 330} ${CY + 350} ${CX + 560} ${CY + 260} ${CX + 570} ${CY}Z`} fill="url(#sd)" />{R(44, (i) => <circle key={i} cx={CX - 460 + ((i * 211) % 920)} cy={CY + 210 + ((i * 67) % 110) - Math.abs(-460 + ((i * 211) % 920)) * 0.12} r={3 + (i % 4) * 2} fill={i % 2 ? '#4f3826' : '#dcc09a'} opacity={0.4} />)}
      <ellipse cx={CX} cy={CY} rx={570} ry={240} fill="url(#st)" />{SP.map((s, i) => <ellipse key={i} cx={CX + Math.cos(s.a) * 570 * s.q} cy={CY + Math.sin(s.a) * 240 * s.q} rx={s.s} ry={s.s * 0.5} fill={s.c > 0.5 ? '#6f5238' : '#efd9b4'} opacity={0.5} />)}<ellipse cx={CX} cy={CY + 16} rx={480} ry={192} fill="#4a3422" /><ellipse cx={CX} cy={CY + 30} rx={470} ry={180} fill="url(#wa)" />
      <clipPath id="w"><ellipse cx={CX} cy={CY + 30} rx={470} ry={180} /></clipPath><g clipPath="url(#w)">
        {R(5, (i) => { const u = fr(t * 2 + i / 5); return <ellipse key={i} cx={CX} cy={CY + 34} rx={200 + 300 * u} ry={74 + 112 * u} fill="none" stroke="#9fd0e8" strokeWidth={6 * (1 - u) + 1} opacity={0.6 * hp(u)} />; })}
        {R(12, (i) => <path key={i} d={`M${CX - 420 + i * 24 + 16 * wave(t, 1, i * 0.2)} ${CY - 46 + i * 13}q60 -10 120 0`} stroke="#ffcf8f" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.3 + 0.25 * wave(t, 3, i * 0.23)} />)}</g>
      {/* mangkuk: bahagian bawah dalam air gelap, atas terang */}
      <clipPath id="ab"><path d={`M0 0H${W}V${CY + 34}H${CX + 206}A206 76 0 0 1 ${CX - 206} ${CY + 34}H0Z`} /></clipPath>
      <g opacity={1}><g opacity={0.42}><path d={`M${CX - 200} ${y}C${CX - 190} ${y + 130} ${CX - 90} ${y + 172} ${CX} ${y + 172}C${CX + 90} ${y + 172} ${CX + 190} ${y + 130} ${CX + 200} ${y}Z`} fill="#6a5a50" clipPath="url(#w)" /></g>
        <g clipPath="url(#ab)"><path d={`M${CX - 200} ${y}C${CX - 190} ${y + 130} ${CX - 90} ${y + 172} ${CX} ${y + 172}C${CX + 90} ${y + 172} ${CX + 190} ${y + 130} ${CX + 200} ${y}Z`} fill="url(#cu)" />{R(13, (i) => <path key={i} d={`M${CX - 186 + i * 31} ${y + 34 + 42 * hp(i / 12)}q9 15 0 30q-9 -15 0 -30z`} fill="#5f2810" opacity={0.7} />)}<path d={`M${CX - 196} ${y + 20}Q${CX} ${y + 116} ${CX + 196} ${y + 20}`} stroke="#5f2810" strokeWidth={5} fill="none" opacity={0.6} /></g>
        <g opacity={1 - sub * 0.72}><ellipse cx={CX} cy={y} rx={200} ry={70} fill="#ffd2a0" /><ellipse cx={CX} cy={y + 3} rx={186} ry={61} fill="url(#ci)" /><clipPath id="in"><ellipse cx={CX} cy={y + 3} rx={186} ry={61} /></clipPath><g clipPath="url(#in)"><ellipse cx={CX} cy={mix(y + 92, y + 6, fill)} rx={mix(90, 186, fill)} ry={mix(28, 60, fill)} fill="#2f6f9c" />{[0, 1].map((i) => { const u = fr(t * 4 + i / 2); return <ellipse key={i} cx={CX} cy={mix(y + 92, y + 6, fill)} rx={10 + 90 * u} ry={3 + 28 * u} fill="none" stroke="#bfe6f7" strokeWidth={4} opacity={(1 - u) * (1 - sub)} />; })}{t < 0.7 && <path d={`M${CX} ${mix(y + 92, y + 6, fill)}v${-34 * (1 - fill)}`} stroke="#dff4ff" strokeWidth={9} strokeLinecap="round" />}</g></g>
      </g>
      <ellipse cx={CX} cy={CY + 34} rx={206} ry={76} fill="none" stroke="#bfe6f7" strokeWidth={5} opacity={0.45 * (1 - sub)} />
      {R(12, (i) => { const u = fr(t * 6 + i / 12), a = i * 0.52; return <circle key={i} cx={CX + Math.cos(a) * (190 + 60 * u)} cy={CY + 34 + Math.sin(a) * 70 - 80 * hp(u)} r={8 * up * hp(u)} fill="#dff4ff" />; })}
      {R(14, (i) => { const u = fr(t * 3 + i * 0.37); return <circle key={i} cx={CX - 90 + ((i * 47) % 180)} cy={CY + 40 - 12 * u} r={(4 + (i % 3) * 3) * hp(u) * ss(0.7, 1, d)} fill="none" stroke="#dff4ff" strokeWidth={3} />; })}
      {/* kerikil kira giliran */}
      {R(6, (i) => <g key={i} transform={`translate(${690 + i * 58} ${1000 + (i % 2) * 16})`}><ellipse cx={4} cy={10} rx={26} ry={10} fill="#0f0805" opacity={0.5} /><ellipse rx={24} ry={16} fill={['#c9b296', '#8f8378', '#b98a62'][i % 3]} /><ellipse cx={-7} cy={-6} rx={8} ry={4} fill="#fff" opacity={0.4} /></g>)}
    </Sv>
  );
};
