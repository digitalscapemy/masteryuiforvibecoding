import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, G = '#c99b3f', D = '#5d6b34';
const Bird: React.FC<{t: number; p: number; c: string}> = ({t, p, c}) => { const f = wave(t, 12, p), up = f * 40; return <g><path d={`M-6 -4C-30 ${-36 - up} -78 ${-52 - up * 1.5} -110 ${-34 - up * 1.7}C-88 ${-18 - up * 0.6} -60 ${2 - up * 0.2} -20 14Z`} fill={c} opacity={0.75} /><path d="M-72 20C-40 -14 14 -26 44 -14C58 -34 90 -30 92 -8L112 -2L90 6C80 34 20 44 -20 30L-92 44Z" fill={c} /><path d={`M6 -6C-6 ${-44 - up} -34 ${-76 - up * 1.6} -70 ${-78 - up * 1.9}C-62 ${-44 - up} -44 ${-6 - up * 0.3} -14 14Z`} fill="#fffaf0" stroke={c} strokeWidth={4} /><circle cx={74} cy={-10} r={4.5} fill="#3a2f1c" /></g>; };
export const K365CageOpen: React.FC = () => {
  const t = useT(), u = (t + 0.5) % 1, o = S(u / 0.12) * (1 - S((u - 0.86) / 0.12)), X = 560, Y = 520, sw = wave(t, 1) * 1.6 + wave(t, 2, 0.1) * o;
  const vine = (d: string, k: number) => <path key={k} d={d} stroke={D} strokeWidth={13} fill="none" strokeLinecap="round" />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k365b" cx="0.6" cy="0.45" r="0.85"><stop offset="0" stopColor="#fdf3d0" /><stop offset="0.6" stopColor="#ecd9a0" /><stop offset="1" stopColor="#bfae72" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#k365b)" />
      <g transform="translate(1240 500)"><circle r={430} fill="#fff6d8" opacity={0.7} /><circle r={430} fill="none" stroke={G} strokeWidth={9} /><circle r={400} fill="none" stroke={G} strokeWidth={4} />{Array.from({length: 32}, (_, i) => <path key={i} transform={`rotate(${i * 11.25 + t * 22.5})`} d="M408 0Q415 -12 424 0Q415 12 408 0Z" fill={i % 2 ? D : G} />)}</g>
      {/* bingkai art nouveau */}
      {vine('M30 1080C30 760 90 520 40 300C10 160 120 40 300 60C420 74 420 180 330 180C270 180 262 110 320 108', 0)}{vine('M1890 1080C1890 800 1830 620 1880 380C1910 200 1800 60 1640 70C1530 78 1530 176 1610 178C1664 178 1672 116 1620 112', 1)}{vine('M0 1040C400 990 700 1060 960 1020S1560 990 1920 1044', 2)}
      {[[60, 700, -50], [66, 480, 40], [36, 260, -60], [180, 66, 10], [1870, 720, 230], [1846, 560, 150], [1888, 330, 230], [1760, 84, 170], [420, 1030, -20], [900, 1034, 20], [1400, 1010, -10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.13) * 6})`}><path d="M0 0C24 -34 78 -36 112 0C78 26 28 26 0 0Z" fill="#83924a" stroke={D} strokeWidth={5} /><path d="M6 0H96" stroke={D} strokeWidth={3.5} /></g>)}
      {[[120, 900], [1800, 900], [240, 1000], [1660, 1006]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.25) * 6})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-26 -20 -22 -58 0 -70C22 -58 26 -20 0 0Z" fill="#f6eedb" stroke={G} strokeWidth={4} />)}<circle r={14} fill={G} /></g>)}
      {/* sangkar */}
      <path d={`M${X} 0V80`} stroke={G} strokeWidth={9} />
      <g transform={`translate(${X} 80) rotate(${sw})`}><circle r={24} fill="none" stroke={G} strokeWidth={9} /><g transform="translate(0 440)">
        <ellipse cy={290} rx={226} ry={48} fill="#8a6a26" /><path d="M-226 270V300A226 48 0 0 0 226 300V270Z" fill={G} />
        {[-190, -130, -66, 0, 66, 130, 190].map((x) => <path key={x} d={`M${x} 250V-90Q${x} -330 0 -416`} stroke="#a37c2c" strokeWidth={5} fill="none" opacity={0.6} />)}<ellipse cy={262} rx={218} ry={44} fill="#e8cf86" /><path d="M-130 90H130" stroke="#8a6a26" strokeWidth={11} strokeLinecap="round" />
        {u < 0.14 && <g transform={`translate(-20 62) scale(${1 - S((u - 0.1) / 0.04) * 0.2})`} opacity={1 - S((u - 0.11) / 0.03)}><Bird t={0} p={0.25} c={D} /></g>}{u > 0.95 && <g transform="translate(-20 62)" opacity={S((u - 0.95) / 0.04)}><Bird t={0} p={0.25} c={D} /></g>}
        {[-214, -160, -98].map((x) => <path key={x} d={`M${x} 286V-90Q${x} -330 0 -416`} stroke={G} strokeWidth={8} fill="none" />)}{[214, 160].map((x) => <path key={x} d={`M${x} 286V-90Q${x} -330 0 -416`} stroke={G} strokeWidth={8} fill="none" />)}{[-30, 36, 98].map((x) => <path key={x} d={`M${x} -40V-90Q${x} -330 0 -416M${x} 230V304`} stroke={G} strokeWidth={8} fill="none" />)}
        <path d="M-226 270A226 48 0 0 0 226 270M-214 -90A214 46 0 0 0 214 -90" stroke="#ffe9b0" strokeWidth={9} fill="none" /><path d="M0 -416C-20 -430 -14 -452 0 -452C14 -452 20 -430 0 -416" fill={G} />{[-150, -75, 0, 75, 150].map((x) => <path key={x} d={`M${x} ${318 - Math.abs(x) * 0.12}q-16 30 0 44q16 -14 0 -44Z`} fill={G} />)}
        {/* pintu */}
        <g transform={`translate(-66 0) scale(${1 - o * 1.55} 1) skewY(${o * 9})`}><path d="M0 -40H170V230H0Z" fill="none" stroke="#8a6a26" strokeWidth={11} /><path d="M42 -40V230M85 -40V230M128 -40V230M0 95H170" stroke={G} strokeWidth={7} /><circle cx={156} cy={96} r={11} fill="#ffe9b0" stroke="#8a6a26" strokeWidth={4} /></g>
      </g></g>
      {/* burung keluar mengelilingi bulatan */}
      {[0, 0.09, 0.18, 0.28, 0.39].map((d, i) => { const v = (u - 0.1 - d) / 0.42; if (v <= 0 || v >= 1) return null; const f = (q: number) => { const e = S(q * 1.1), a = Math.PI * 0.95 - q * 4.4; return [X + 40 + (1240 + Math.cos(a) * (330 - q * 60) - X - 40) * Math.min(1, e * 1.7) + q * q * 460, Y + 40 + (500 + Math.sin(a) * 270 - Y - 40) * Math.min(1, e * 1.7) - q * q * 330]; }, [x, y] = f(v), [x2, y2] = f(v + 0.012), a = Math.atan2(y2 - y, x2 - x), fl = Math.cos(a) < 0 ? -1 : 1; return <g key={i} transform={`translate(${x} ${y}) scale(${fl * (0.55 + v * 0.75)} ${0.55 + v * 0.75}) rotate(${(fl > 0 ? a : Math.PI - a) * 57.3})`} opacity={Math.min(1, v * 9, (1 - v) * 7)}><Bird t={t} p={i * 0.2} c={i % 2 ? '#7f8c45' : '#4f7a78'} /></g>; })}<circle r={TAU} cx={-20} cy={-20} />
    </svg>
  );
};
