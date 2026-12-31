import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kereta api wap merentas jejambat gurun, poster perjalanan lama: kamera mengikut kereta, lengkung jejambat dan bukit bergerak. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(384);
const RY = 706; // aras rel
const hills = (P: number, y: number, a: number, s: number) => { const q = N(4, () => r()); return 'M-20 1100' + N(Math.ceil((W + P) / 40) + 2, (i) => { const x = i * 40 - 20, v = (x / P) * TAU; return `L${x} ${(y + Math.sin(v + q[0] * 6) * a + Math.sin(v * 2 + q[1] * 6) * a * 0.5 + Math.abs(Math.sin(v * s + q[2] * 6)) * a * 0.5).toFixed(1)}`; }).join('') + `V1100Z`; };
const MES = N(5, (i) => ({x: i * 384 + r() * 90, w: 170 + r() * 120, h: 90 + r() * 130}));
const L1 = hills(1920, 560, 26, 1), L2 = hills(1920, 620, 22, 2), L3 = hills(1920, 948, 22, 3), L4 = hills(1920, 1016, 20, 2);
const Pan: React.FC<{t: number; k: number; P?: number; children: React.ReactNode}> = ({t, k, P = 1920, children}) => <g transform={`translate(${-((t * k) % 1) * P} 0)`}>{children}<g transform={`translate(${P} 0)`}>{children}</g></g>;
const RW = 50, WR = TAU * RW; // roda besar
export const M384DesertTrain: React.FC = () => {
  const t = useT(), PV = 240, laju = 12; // jejambat bergerak 12 lengkung = 2880 px
  const rot = t * 360 * 9, ph = TAU * t * 9, jit = wave(t, 18) * 1.3, rx = Math.cos(ph) * 26, ry = Math.sin(ph) * 26; void WR;
  const Wh = ({x, R = RW, n = 12}: {x: number; R?: number; n?: number}) => <g transform={`translate(${x} ${-R})`}><circle r={R} fill="#2b1a33" /><circle r={R - 8} fill="#c5432f" /><circle r={R - 15} fill="#2b1a33" /><g transform={`rotate(${rot})`}>{N(n, (i) => <path key={i} d={`M0 0V${-R + 9}`} transform={`rotate(${(i * 360) / n})`} stroke="#c5432f" strokeWidth={5} />)}<path d={`M${-R * 0.5} ${R * 0.62}A${R * 0.8} ${R * 0.8} 0 0 0 ${R * 0.5} ${R * 0.62}Z`} fill="#c5432f" /></g><circle r={11} fill="#e9a63e" /></g>;
  const Car = ({x, c}: {x: number; c: number}) => <g transform={`translate(${x} ${Math.sin(TAU * t * 9 + x) * 1.3})`}>
    <path d="M-206 -176H206V-44H-206Z" fill={c ? '#1f5f6b' : '#a8362b'} /><path d="M-206 -176H206V-164H-206Z" fill="#f3d79c" /><path d="M-206 -66H206V-58H-206Z" fill="#f3d79c" /><path d="M-206 -58H206V-40H-206Z" fill={c ? '#16474f' : '#7d2520'} /><path d="M-218 -176C-206 -206 -150 -212 0 -212C150 -212 206 -206 218 -176Z" fill="#3a2440" /><path d="M-120 -212V-222H120V-212Z" fill="#2b1a33" />
    {N(7, (i) => <g key={i} transform={`translate(${-168 + i * 56} -150)`}><path d="M-19 70V18A19 19 0 0 1 19 18V70Z" fill="#f3d79c" /><path d="M-14 66V18A14 14 0 0 1 14 18V66Z" fill="#ffcf6a" /><path d="M-14 66V18A14 14 0 0 1 -4 5L-12 66Z" fill="#fff0c0" /><path d={`M-14 66V${44}Q0 ${36} 14 ${46}V66Z`} fill={['#a8553a', '#5a3a5c'][i % 2]} opacity={0.7} /></g>)}
    <path d="M-190 -40H190V-28H-190Z" fill="#2b1a33" />{[-150, -96, 96, 150].map((q) => <Wh key={q} x={q} R={28} n={6} />)}<path d="M206 -60H232" stroke="#2b1a33" strokeWidth={10} /></g>;
  return (
    <AbsoluteFill style={{background: '#f4b266'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2f63" /><stop offset="0.4" stopColor="#b8506a" /><stop offset="0.75" stopColor="#f08a52" /><stop offset="1" stopColor="#fbc878" /></linearGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e39a5a" /><stop offset="1" stopColor="#8f4a42" /></linearGradient><linearGradient id="bo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4a72" /><stop offset="0.3" stopColor="#3a2b52" /><stop offset="1" stopColor="#1f1430" /></linearGradient></defs>
        <rect width={W} height={700} fill="url(#s)" />
        {/* jalur langit gaya poster */}
        {[[90, 300, 640], [160, 1180, 520], [250, 700, 760], [330, 1500, 480], [330, 120, 420]].map(([y, x, w], i) => <path key={i} transform={`translate(${wave(t, 1, i * 0.2) * 30} 0)`} d={`M${x} ${y}h${w}a14 14 0 0 1 0 28h${-w * 0.7}a14 14 0 0 0 0 0h${-w * 0.3}a14 14 0 0 1 0 -28Z`} fill="#ffd9a0" opacity={0.18} />)}
        <g transform="translate(1690 190) rotate(-24)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#ffeec4" transform="scale(0.95)" /></g>{N(24, (i) => <circle key={i} cx={(i * 331) % W} cy={(i * 67) % 260 + 16} r={1.8 + (i % 3)} fill="#ffeec4" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), i * 0.21)} />)}
        <Pan t={t} k={1} P={1920}><g fill="#c9605a">{MES.map((m, i) => <path key={i} d={`M${m.x} 640L${m.x + m.w * 0.16} ${600 - m.h}H${m.x + m.w * 0.84}L${m.x + m.w} 640Z`} />)}<path d="M1010 610V520C990 470 1050 460 1070 420C1090 460 1150 470 1130 520V610ZM1180 610V440H1174V430H1184L1194 376L1204 430H1214V440H1208V610ZM950 610V450H944V440H954L964 386L974 440H984V450H978V610Z" fill="#a94a58" /></g><path d={L1} fill="#b8504f" clipPath="inset(0)" /></Pan>
        <Pan t={t} k={1} P={1920}><path d={L2} transform="translate(0 10)" fill="#94404c" />{N(12, (i) => <g key={i} transform={`translate(${i * 160 + ((i * 53) % 70)} ${642 + ((i * 29) % 24)})`} fill="#6d2f45"><path d="M-3 0L2 -54H7L5 0Z" />{N(7, (q) => <path key={q} transform={`translate(4 -54) rotate(${q * 51 + 12})`} d="M0 0C9 -9 26 -8 37 4C24 1 10 3 0 0Z" />)}</g>)}</Pan>
        {/* kereta api */}
        <g transform={`translate(0 ${RY + jit * 0.5})`}>
          {/* asap */}
          {N(22, (i) => ({i, u: (t * 3 + i / 22) % 1})).sort((a, b) => b.u - a.u).map(({i, u}) => { const x = 1448 - u * 1560, y = -300 - Math.sin(Math.min(1, u * 1.7) * 1.57) * 150 + Math.sin(u * 14 + i) * 16, s = 24 + u * 104; return <g key={i} opacity={u > 0.75 ? (1 - u) * 4 : 1}><circle cx={x + 6} cy={y + 9} r={s} fill="#d98a72" /><circle cx={x} cy={y} r={s} fill="#ffe3bc" /><circle cx={x - s * 0.25} cy={y - s * 0.25} r={s * 0.6} fill="#fff3dc" /></g>; })}
          <Car x={-70} c={0} /><Car x={372} c={1} /><Car x={814} c={0} />
          <g transform={`translate(1240 ${jit})`}>
            {/* tender + kabin */}
            <path d="M-196 -150H-76V-40H-196Z" fill="#7d2520" /><path d="M-196 -150C-180 -184 -150 -170 -136 -182C-116 -176 -96 -180 -76 -150Z" fill="#1f1430" /><path d="M-196 -100H-76V-90H-196Z" fill="#f3d79c" />
            <path d="M-66 -240H40V-40H-66Z" fill="#c5432f" /><path d="M-84 -240H58L46 -262H-72Z" fill="#2b1a33" /><path d="M-50 -220H22V-150H-50Z" fill="#ffcf6a" stroke="#f3d79c" strokeWidth={6} /><path d="M-50 -220H-20L-40 -150H-50Z" fill="#fff0c0" /><g transform="translate(-14 -98) scale(0.24) rotate(-20)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#f3d79c" /></g>
            <rect x={36} y={-196} width={236} height={112} rx={14} fill="url(#bo)" />{[70, 140, 210].map((x) => <rect key={x} x={x} y={-196} width={11} height={112} fill="#e9a63e" />)}<path d="M50 -172H262" stroke="#a89ac0" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
            <path d="M266 -200C286 -200 292 -180 292 -140C292 -100 286 -80 266 -80Z" fill="#c5432f" /><circle cx={300} cy={-176} r={18} fill="#fff3c0" stroke="#e9a63e" strokeWidth={6} /><path d="M316 -176L560 -250V-96Z" fill="#fff0b0" opacity={0.3} />
            <path d="M194 -196L186 -272H232L224 -196Z" fill="#2b1a33" /><path d="M176 -272H242L234 -298H184Z" fill="#c5432f" /><path d="M96 -196C96 -232 136 -232 136 -196Z" fill="#e9a63e" /><path d="M156 -196V-218H172V-196Z" fill="#e9a63e" />
            <path d="M-80 -84H286V-58H-80Z" fill="#c5432f" /><path d="M280 -60H312L340 0H262Z" fill="#c5432f" />{N(5, (i) => <path key={i} d={`M${284 + i * 7} -58L${270 + i * 16} -2`} stroke="#f3d79c" strokeWidth={4} />)}
            <Wh x={-20} /><Wh x={88} /><Wh x={196} /><Wh x={264} R={27} n={6} />
            <path d={`M${-20 + rx} ${-50 + ry}H${196 + rx}`} stroke="#f3d79c" strokeWidth={11} strokeLinecap="round" /><path d={`M${88 + rx} ${-50 + ry}L${238 + rx * 0.9} -62`} stroke="#e9a63e" strokeWidth={9} strokeLinecap="round" /><rect x={214 + rx * 0.9} y={-76} width={50} height={26} rx={6} fill="#a89ac0" />
            {N(6, (i) => { const u = (t * 9 + i / 6) % 1; return <circle key={i} cx={268 - u * 130} cy={-22 - u * 34} r={8 + u * 26} fill="#fff3dc" opacity={0.7 * (1 - u)} />; })}
          </g>
        </g>
        {/* jejambat */}
        <rect y={RY} width={W} height={9} fill="#2b1a33" /><g transform={`translate(${-((t * laju) % 1) * PV} 0)`}>{N(10, (i) => <g key={i} transform={`translate(${i * PV} ${RY})`}><path fillRule="evenodd" d={`M0 9H${PV + 1}V400H0ZM34 400V130A86 86 0 0 1 206 130V400Z`} fill="url(#v)" /><path d={`M34 400V130A86 86 0 0 1 206 130V400`} fill="none" stroke="#f3c088" strokeWidth={9} /><path d={`M206 130V400H190V136A78 78 0 0 0 120 52A86 86 0 0 1 206 130Z`} fill="#6d3340" opacity={0.7} /><path d={`M0 26H${PV}`} stroke="#f3c088" strokeWidth={8} />{N(8, (q) => <rect key={q} x={q * 30 + 5} y={9} width={16} height={11} fill="#6d3340" />)}<path d="M4 90h18M4 150h22M4 210h18M4 270h22M214 120h20M214 180h22M214 240h20" stroke="#7a3d3c" strokeWidth={4} opacity={0.7} /></g>)}</g>
        <Pan t={t} k={2} P={1920}><path d={L3} fill="#7a3340" />{N(10, (i) => <g key={i} transform={`translate(${i * 192 + ((i * 71) % 90)} ${958 + ((i * 31) % 20)})`}><path d="M0 0C-8 -20 -20 -30 -34 -36M0 0C-2 -26 -4 -40 0 -54M0 0C8 -20 20 -30 32 -34" stroke="#b85a4a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}</Pan>
        <Pan t={t} k={3} P={1920}><path d={L4} fill="#4a2038" /></Pan>
        <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke="#ffeec4" strokeWidth={5} opacity={0.0} />
      </svg>
    </AbsoluteFill>
  );
};
