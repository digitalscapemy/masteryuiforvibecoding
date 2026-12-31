import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Exploded view: mesin perah minyak kelapa bercantum, berpusing, kemudian bahagiannya terpisah pada satu paksi. */
const Y = 520, ss = (t: number, a: number, b: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * x * (x * (6 * x - 15) + 10); };
const C: React.FC<{x0: number; x1: number; r: number; f?: string; e?: string}> = ({x0, x1, r, f = 'url(#st)', e = '#e9eef0'}) => <g><path d={`M${x0} ${-r}H${x1}A${r * 0.3} ${r} 0 0 1 ${x1} ${r}H${x0}A${r * 0.3} ${r} 0 0 1 ${x0} ${-r}Z`} fill={f} /><ellipse cx={x0} rx={r * 0.3} ry={r} fill={e} /></g>;
const Bolts: React.FC<{x: number; r: number; n: number; a?: number}> = ({x, r, n, a = 0}) => <g>{Array.from({length: n}, (_, i) => { const q = (i / n) * TAU + a; return <ellipse key={i} cx={x + Math.cos(q) * r * 0.3} cy={Math.sin(q) * r} rx={4.5} ry={8} fill="#5b6a70" />; })}</g>;
const Screw: React.FC<{len: number; a: number}> = ({len, a}) => { // skru: helaian heliks
  const P = 74, n = Math.ceil(len / P) + 1, o: React.ReactNode[] = [];
  for (let i = -1; i < n; i++) { const x = i * P + ((a / TAU) * P) % P; for (const back of [1, 0]) { const xs = Array.from({length: 13}, (_, k) => k / 12), pts = xs.map((u) => { const th = Math.PI * u + (back ? Math.PI : 0), px = x + (th / TAU) * P; return [px, -Math.cos(th) * 62] as const; }), q = xs.map((u) => { const th = Math.PI * u + (back ? Math.PI : 0), px = x + (th / TAU) * P + 13; return [px, -Math.cos(th) * 62] as const; }); if (pts[0][0] < 0 || q[12][0] > len) continue; o.push(<path key={`${i}${back}`} d={`M${pts.map((p) => p.join(' ')).join('L')}L${q.reverse().map((p) => p.join(' ')).join('L')}Z`} fill={back ? '#8a4a26' : 'url(#cu)'} stroke={back ? 'none' : '#7a3c1c'} strokeWidth={2} />); } }
  const bk = o.filter((e) => String((e as React.ReactElement).key).endsWith('1') && (e as React.ReactElement<{fill: string}>).props.fill === '#8a4a26'), fr = o.filter((e) => !bk.includes(e));
  return <g>{bk}<C x0={-60} x1={len + 40} r={27} f="url(#cu)" e="#ffd3ae" />{fr}</g>;
};
const Nut: React.FC<{x: number; y: number; a: number; s: number}> = ({x, y, a, s}) => <g transform={`translate(${x} ${y})`}><ellipse cx={8} cy={92 * s} rx={92 * s} ry={14 * s} fill="#355e4a" opacity={0.28} /><g transform={`rotate(${a}) scale(${s})`}><path d="M-90 0A90 90 0 0 0 90 0Z" fill="#6b4226" /><path d="M-78 14A80 80 0 0 0 78 14M-62 44A74 74 0 0 0 62 44" stroke="#8f5e39" strokeWidth={6} fill="none" /><ellipse rx={90} ry={34} fill="#7d5030" /><ellipse rx={80} ry={28} fill="#fffdf6" /><ellipse cy={5} rx={58} ry={17} fill="#dfe9df" /><ellipse cx={-12} cy={2} rx={26} ry={6} fill="#fff" /></g></g>;

export const F468OilPressExploded: React.FC = () => {
  const t = useT(), e = ss(t, 0.12, 0.34) - ss(t, 0.62, 0.84), th = TAU * t * 10, on = 1 - Math.min(1, e * 6), fl = 5 * wave(t, 2) * e;
  const at = (x: number, d: number, k = 0): string => `translate(${x + d * e} ${fl * (1 + k * 0.4)})`;
  return (
    <AbsoluteFill style={{background: '#dff0e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.42" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#e3f3e6" /><stop offset="1" stopColor="#a9d3b8" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#93a2a8" /><stop offset="0.24" stopColor="#ffffff" /><stop offset="0.55" stopColor="#c3ced2" /><stop offset="1" stopColor="#65757c" /></linearGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b7a55" /><stop offset="0.24" stopColor="#9be0b4" /><stop offset="0.5" stopColor="#3fa470" /><stop offset="1" stopColor="#1b5239" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a85a30" /><stop offset="0.28" stopColor="#ffd9b4" /><stop offset="0.55" stopColor="#e0905c" /><stop offset="1" stopColor="#7c3b1b" /></linearGradient>
          <linearGradient id="hp"><stop offset="0" stopColor="#8b9aa0" /><stop offset="0.28" stopColor="#ffffff" /><stop offset="0.6" stopColor="#c3ced2" /><stop offset="1" stopColor="#72828a" /></linearGradient>
          <linearGradient id="oil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0a8" /><stop offset="1" stopColor="#f0c648" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#355e4a" stopOpacity="0.4" /><stop offset="1" stopColor="#355e4a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={960} cy={Y} r={140 + i * 120 + 12 * wave(t, 1, i * 0.1)} fill="none" stroke="#7fb896" strokeWidth={2} opacity={0.2} strokeDasharray={i % 2 ? '4 14' : undefined} />)}
        <ellipse cx={960} cy={870} rx={620 + 260 * e} ry={56} fill="url(#sh)" />
        {/* paksi */}
        <path d={`M${330 - 260 * e} ${Y}H${1590 + 260 * e}`} stroke="#2b7a55" strokeWidth={3} strokeDasharray="28 9 5 9" opacity={0.75 * Math.min(1, e * 3)} />
        <g transform={`translate(0 ${Y})`}>
          {/* motor */}
          <g transform={at(380, -250, 1)}><path d="M-30 150H190L214 178H-54Z" fill="#1b5239" /><path d="M0 100L-20 154H180L160 100Z" fill="#2b7a55" /><C x0={0} x1={180} r={122} f="url(#gr)" e="#2b7a55" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${36 + i * 20} -118A36 122 0 0 1 ${36 + i * 20} 118`} stroke="#1b5239" strokeWidth={5} fill="none" opacity={0.5} />)}
            <C x0={180} x1={214} r={84} e="#dfe6e8" /><g>{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={Math.cos((i / 6) * TAU + th) * 17} cy={Math.sin((i / 6) * TAU + th) * 60} rx={9} ry={26} fill="#0f3a28" opacity={0.65} />)}</g><C x0={214} x1={262} r={25} f="url(#cu)" e="#ffd3ae" /><path d={`M236 ${-22 * Math.cos(th)}V${22 * Math.cos(th)}`} stroke="#7a3c1c" strokeWidth={7} strokeLinecap="round" /></g>
          {/* penyambung */}
          <g transform={at(630, -170, -1)}><C x0={0} x1={42} r={64} f="url(#cu)" e="#ffd3ae" /><Bolts x={0} r={44} n={6} a={th} /><ellipse rx={8} ry={24} fill="#6b3319" /></g>
          {/* rumah suapan + corong */}
          <g transform={at(690, -96, 1)}><g transform={`translate(0 ${-150 * e})`}><path d="M-10 -330H230L160 -196V-90H60V-196Z" fill="url(#hp)" /><ellipse cx={110} cy={-330} rx={120} ry={28} fill="#7f8f96" /><ellipse cx={110} cy={-326} rx={106} ry={22} fill="#fffdf4" />
            {Array.from({length: 17}, (_, i) => { const a = i * 2.4, q = 14 + i * 5; return <path key={i} transform={`translate(${110 + Math.cos(a + (on * t * TAU)) * q} ${-332 + Math.sin(a + (on * t * TAU)) * q * 0.2}) rotate(${i * 50})`} d="M-14 0L0 -10L15 2L-2 9Z" fill={i % 3 ? '#ffffff' : '#e6eee6'} stroke="#c7d3c7" strokeWidth={1.5} />; })}<path d="M34 -300L82 -204V-110" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} /></g>
            <C x0={0} x1={200} r={96} e="#c3ced2" /><Bolts x={0} r={80} n={8} /><path d="M52 -96H168V-80H52Z" fill="#65757c" /></g>
          {/* skru, sangkar perah */}
          <g transform={at(900, 30, 0)}><g transform={`translate(${-70 * (1 - e)} 0)`} opacity={1}><Screw len={300} a={th} /></g></g>
          <g transform={at(890, 370, -1)}><C x0={0} x1={330} r={92} f="url(#st)" e="#9aa8ae" /><ellipse rx={20} ry={66} fill="#3d4a50" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${26 + i * 23} -88A26 92 0 0 1 ${26 + i * 23} 88`} stroke="#45535a" strokeWidth={6} fill="none" opacity={0.6} />)}{[-52, 0, 52].map((y) => <rect key={y} x={14} y={y - 7} width={316} height={14} fill="url(#st)" />)}<C x0={-6} x1={14} r={106} e="#dfe6e8" /><Bolts x={-6} r={96} n={8} />
            {/* dulang minyak */}
            <g transform={`translate(0 ${90 * e})`}><path d="M10 122H320L300 168H200L190 196H140L130 168H30Z" fill="url(#st)" /><path d="M16 124H314" stroke="#fff" strokeWidth={5} /></g></g>
          {/* muncung hujung */}
          <g transform={at(1226, 410, 1)}><C x0={0} x1={26} r={106} e="#dfe6e8" /><Bolts x={0} r={94} n={8} /><path d="M26 -70L130 -36V36L26 70A20 70 0 0 0 26 -70Z" fill="url(#cu)" /><ellipse cx={130} rx={11} ry={36} fill="#7a3c1c" /><C x0={150 + 60 * e} x1={196 + 60 * e} r={52} f="url(#cu)" e="#ffd3ae" /></g>
          {/* minyak menitis hanya bila bercantum */}
          <g opacity={on}><path d={`M1040 190C1042 220 1046 250 ${1048 + 2 * wave(t, 6)} 306H${1062 + 2 * wave(t, 5)}C1064 250 1068 220 1070 190Z`} fill="url(#oil)" />
            {Array.from({length: 8}, (_, i) => { const q = (i / 8 + t * 10) % 1; return <ellipse key={i} cx={905 + i * 38} cy={104 + q * 24} rx={5} ry={8} fill="#f0c648" opacity={Math.sin(Math.PI * q)} />; })}
            {Array.from({length: 6}, (_, i) => { const q = (i / 6 + t * 5) % 1; return <path key={i} transform={`translate(${1440 + q * 130} ${q * q * 330}) rotate(${q * 220 + i * 60}) scale(${Math.sin(Math.PI * Math.min(1, q * 1.02))})`} d="M-18 -6L10 -12L20 4L-8 12Z" fill="#c9965e" />; })}</g>
        </g>
        {/* balang minyak */}
        <g transform="translate(1055 0)"><path d={`M-52 ${Y + 306}H52V${Y + 316}Q74 ${Y + 330} 74 ${Y + 360}V${Y + 430}Q74 ${Y + 448} 56 ${Y + 448}H-56Q-74 ${Y + 448} -74 ${Y + 430}V${Y + 360}Q-74 ${Y + 330} -52 ${Y + 316}Z`} fill="#fff" opacity={0.6} /><path d={`M-68 ${Y + 372 + 3 * wave(t, 3)}Q0 ${Y + 366 - 3 * wave(t, 3)} 68 ${Y + 372}V${Y + 428}Q68 ${Y + 442} 54 ${Y + 442}H-54Q-68 ${Y + 442} -68 ${Y + 428}Z`} fill="url(#oil)" /><path d={`M-52 ${Y + 306}H52V${Y + 316}Q74 ${Y + 330} 74 ${Y + 360}V${Y + 430}Q74 ${Y + 448} 56 ${Y + 448}H-56Q-74 ${Y + 448} -74 ${Y + 430}V${Y + 360}Q-74 ${Y + 330} -52 ${Y + 316}Z`} fill="none" stroke="#8fb5a0" strokeWidth={4} /><path d={`M-54 ${Y + 356}V${Y + 420}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>
        <Nut x={280} y={880} a={-10 + 3 * wave(t, 1)} s={1.05} /><Nut x={470} y={930} a={14 + 3 * wave(t, 1, 0.3)} s={0.85} />
        <g transform="translate(1650 940)">{[-64, -34, -4, 26, 56].map((a, i) => <path key={i} transform={`rotate(${a - 4 + 3 * wave(t, 1, i * 0.15)})`} d="M-9 0C-26 -80 -16 -170 0 -230C16 -170 26 -80 9 0Z" fill={i % 2 ? '#3fa470' : '#2b7a55'} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
