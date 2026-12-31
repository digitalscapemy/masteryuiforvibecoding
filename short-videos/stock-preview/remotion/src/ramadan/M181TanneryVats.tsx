import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tangki penyamakan ala Fez, isometrik: cecair berwarna beriak, kulit dicelup turun naik, kulit dijemur atas tembok. */
const S = 118, OX = 1060, OY = 330;
const iso = (a: number, b: number, z = 0) => [OX + (a - b) * 0.866 * S, OY + (a + b) * 0.5 * S - z];
const pt = (a: number, b: number, z = 0) => iso(a, b, z).map((v) => v.toFixed(1)).join(' ');
const DYE = [['#d9542b', '#f08a52'], ['#e6a92a', '#ffd76a'], ['#f4eee0', '#ffffff'], ['#7d3b22', '#b0673f'], ['#a31f35', '#dd4a5c'], ['#264f94', '#5b8bd6'], ['#c9803a', '#efb673'], ['#5c8a4a', '#93bd76']];
const V = (() => { const r = mulberry32(23), o: {a: number; b: number; c: number; p: number; h: boolean; k: number}[] = []; let last = -1; for (let s = -2; s < 24; s++) for (let a = -8; a < 20; a++) { const b = s - a; if (a % 2 || Math.abs(b % 2)) continue; const [x, y] = iso(a, b); if (x < -160 || x > W + 160 || y > H + 200 || a < -1) continue; let c = Math.floor(r() * 8); if (c === last) c = (c + 3) % 8; last = c; o.push({a, b, c, p: r(), h: r() > 0.72, k: 1 + Math.floor(r() * 2)}); } return o; })();
const STN = (() => { const r = mulberry32(33); return Array.from({length: 260}, () => ({a: -2 + r() * 20, b: -10 + r() * 24, s: 3 + r() * 9, o: 0.08 + r() * 0.16})); })();

export const M181TanneryVats: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e8c99a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ecd3a8" /><stop offset="1" stopColor="#c99e6a" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e3bd" /><stop offset="1" stopColor="#dcb780" /></linearGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor="#fbeed2" /><stop offset="1" stopColor="#c69c68" /></linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f9e8c8" /><stop offset="1" stopColor="#f0cf9d" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gr)" />
        {STN.map((s, i) => { const [x, y] = iso(s.a, s.b); return <ellipse key={i} cx={x} cy={y} rx={s.s * 1.7} ry={s.s} fill={i % 2 ? '#8a5a2c' : '#fff3d6'} opacity={s.o} />; })}
        {/* tembok belakang kiri atas: teres kosong untuk teks */}
        <path d={`M${pt(-2, 14, 0)}L${pt(-2, -12, 0)}L${pt(-2, -12, 130)}L${pt(-2, 14, 130)}Z`} fill="url(#wl)" /><path d={`M${pt(-2, 14, 130)}L${pt(-2, -12, 130)}L${pt(-16, -12, 130)}L${pt(-16, 14, 130)}Z`} fill="url(#sky)" /><path d={`M${pt(-2, 14, 130)}L${pt(-2, -12, 130)}`} stroke="#fff8e6" strokeWidth={7} />
        {Array.from({length: 10}, (_, i) => { const b = 10 - i * 1.7; return <path key={i} d={`M${pt(-2, b, 0)}L${pt(-2, b - 0.62, 0)}L${pt(-2, b - 0.62, 64)}Q${pt(-2, b - 0.31, 108)} ${pt(-2, b, 64)}Z`} fill="#8a5a34" opacity={0.75} />; })}
        {/* kulit dijemur di bibir tembok */}
        {Array.from({length: 9}, (_, i) => { const b = 9.2 - i * 1.9, c = DYE[(i * 3 + 1) % 8], f = wave(t, 1, i * 0.13) * 6; return <g key={i}><path d={`M${pt(-2.3, b, 132)}L${pt(-2.3, b - 1.1, 132)}L${pt(-1.95, b - 1.1, 126)}Q${pt(-1.9, b - 1.2, 70 + f)} ${pt(-1.9, b - 0.9, 44 + f)}Q${pt(-1.88, b - 0.6, 62 + f)} ${pt(-1.88, b - 0.35, 36 - f)}Q${pt(-1.88, b + 0.1, 66)} ${pt(-1.95, b, 126)}Z`} fill={c[0]} stroke="#5a2f12" strokeOpacity={0.4} strokeWidth={2} /><path d={`M${pt(-1.95, b - 0.3, 120)}L${pt(-1.88, b - 0.34, 60)}M${pt(-1.95, b - 0.75, 120)}L${pt(-1.88, b - 0.8, 66)}`} stroke={c[1]} strokeWidth={5} opacity={0.6} /></g>; })}
        {/* tangki */}
        {V.map((v, i) => { const [x, y] = iso(v.a, v.b), R = S * 0.98, c = DYE[v.c], dip = v.h ? 0.5 + 0.5 * wave(t, v.k, v.p) : 0; return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse cx={10} cy={22} rx={R + 8} ry={(R + 8) * 0.578} fill="#7a4a20" opacity={0.35} />
            <path d={`M${-R} -14V8A${R} ${R * 0.578} 0 0 0 ${R} 8V-14Z`} fill="#b98a55" /><ellipse cy={-14} rx={R} ry={R * 0.578} fill="url(#rm)" /><ellipse cy={-13} rx={R * 0.8} ry={R * 0.462} fill="#5c3517" />
            <clipPath id={`c${i}`}><ellipse cy={-13} rx={R * 0.8} ry={R * 0.462} /></clipPath>
            <g clipPath={`url(#c${i})`}><ellipse cy={6} rx={R * 0.8} ry={R * 0.462} fill={c[0]} />
              {[0, 1].map((k) => { const p = (t * v.k + v.p + k / 2) % 1; return <ellipse key={k} cx={v.h ? 0 : -14} cy={6} rx={R * 0.74 * p} ry={R * 0.43 * p} fill="none" stroke={c[1]} strokeWidth={5} opacity={(1 - p) * 0.9 * Math.min(1, p * 5)} />; })}
              <path d={`M${-R * 0.5} ${2 + wave(t, 1, v.p) * 3}q${R * 0.25} -12 ${R * 0.5} 0M${-R * 0.1} ${26 + wave(t, 1, v.p + 0.3) * 3}q${R * 0.2} -9 ${R * 0.4} 0`} stroke={c[1]} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
              <path d={`M${-R * 0.8} -13A${R * 0.8} ${R * 0.462} 0 0 1 ${R * 0.8} -13V-2A${R * 0.8} ${R * 0.462} 0 0 0 ${-R * 0.8} -2Z`} fill="#2b1406" opacity={0.35} />
            </g>
            {v.h && <g><path d={`M-7 ${-150 + dip * 62}V${-60 + dip * 50}`} stroke="#6d4522" strokeWidth={8} /><g clipPath={`url(#h${i})`}><path d={`M-46 ${-78 + dip * 62}C-20 ${-92 + dip * 62} 16 ${-92 + dip * 62} 40 ${-76 + dip * 62}C50 ${-40 + dip * 62} 46 ${-10 + dip * 62} 30 ${18 + dip * 62}C16 ${2 + dip * 62} 2 ${22 + dip * 62} -12 ${20 + dip * 62}C-28 ${4 + dip * 62} -44 ${6 + dip * 62} -50 ${-20 + dip * 62}Z`} fill={c[0]} stroke="#4a230c" strokeWidth={3} /><path d={`M-24 ${-74 + dip * 62}C-30 ${-40 + dip * 62} -26 ${-20 + dip * 62} -20 ${8 + dip * 62}M14 ${-78 + dip * 62}C20 ${-40 + dip * 62} 16 ${-20 + dip * 62} 20 ${6 + dip * 62}`} stroke={c[1]} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /></g><clipPath id={`h${i}`}><rect x={-100} y={-260} width={200} height={268} /></clipPath><ellipse cx={-4} cy={9} rx={54} ry={12} fill="none" stroke={c[1]} strokeWidth={4} opacity={0.7} /><rect x={-66} y={-162 + dip * 62} width={124} height={13} rx={6} fill="#8a5a2c" stroke="#4a230c" strokeWidth={2} /></g>}
          </g>); })}
        <path d={`M0 0H${W}V${H}H0Z`} fill="none" /><g opacity={0}><circle r={TAU} /></g>
      </svg>
    </AbsoluteFill>
  );
};
