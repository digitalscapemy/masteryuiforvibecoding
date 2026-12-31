import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Meja hoki udara dari atas: puck pepijat merah melantun, pemukul biru sentiasa menutup gol data. */
// laluan puck: segi banyak dengan pantulan; masa seragam mengikut panjang, tertutup
const PX = 505;
const P: [number, number, 'g' | 'w'][] = [[PX, 420, 'g'], [1060, 128, 'w'], [1772, 502, 'w'], [1140, 952, 'w'], [PX, 640, 'g'], [1010, 952, 'w'], [1772, 610, 'w'], [980, 128, 'w']];
const SEG = P.map((p, i) => { const q = P[(i + 1) % P.length]; return {a: p, b: q, l: Math.hypot(q[0] - p[0], q[1] - p[1])}; }), LEN = SEG.reduce((s, q) => s + q.l, 0);
const at = (u: number): [number, number] => { let d = (((u % 1) + 1) % 1) * LEN; for (const s of SEG) { if (d <= s.l) { const k = d / s.l; return [s.a[0] + (s.b[0] - s.a[0]) * k, s.a[1] + (s.b[1] - s.a[1]) * k]; } d -= s.l; } return [P[0][0], P[0][1]]; };
const AT = P.map((_, i) => SEG.slice(0, i).reduce((s, q) => s + q.l, 0) / LEN);

export const Y287AirHockeyGoalie: React.FC = () => {
  const t = (useT() + 0.012) % 1, [x, y] = at(t);
  // pemukul: y ialah purata berat laluan puck, tiba tepat pada masa hentaman
  const g0 = AT[0], g1 = AT[4], ph = t < g1 ? (t - g0) / (g1 - g0) : (t - g1) / (1 - g1), k = (1 - Math.cos(Math.PI * ph)) / 2, my = t < g1 ? P[0][1] + (P[4][1] - P[0][1]) * k : P[4][1] + (P[0][1] - P[4][1]) * k;
  const dh = Math.min(Math.abs(t - g0), Math.abs(t - 1), Math.abs(t - g1)), lunge = Math.exp(-((dh / 0.022) ** 2)), mx = PX - 142 + 22 * lunge + 14 * Math.sin(TAU * 2 * t) * (1 - lunge);
  const hits = P.map((p, i) => ({p, d: (((t - AT[i]) % 1) + 1) % 1})).filter((h) => h.d < 0.09);
  return (
    <AbsoluteFill style={{background: '#dfe8f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#24375c" /><stop offset="1" stopColor="#14213d" /></linearGradient><linearGradient id="tb" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#f1f7fd" /><stop offset="1" stopColor="#dce9f6" /></linearGradient><pattern id="h" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="3.4" fill="#b9cbdf" /></pattern><radialGradient id="m" cx="0.38" cy="0.32"><stop offset="0" stopColor="#7cc0ff" /><stop offset="0.55" stopColor="#2f7fe6" /><stop offset="1" stopColor="#1b56b0" /></radialGradient><radialGradient id="pk" cx="0.38" cy="0.32"><stop offset="0" stopColor="#ff8d8d" /><stop offset="0.6" stopColor="#ea2f3f" /><stop offset="1" stopColor="#ab1427" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#4fa8ff" stopOpacity="0.55" /><stop offset="1" stopColor="#4fa8ff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#fl)" />
        <rect x={64} y={28} width={1800} height={1044} rx={120} fill="#0b1428" opacity={0.5} />
        <rect x={50} y={10} width={1820} height={1050} rx={116} fill="#2a6fd6" /><rect x={62} y={20} width={1796} height={1026} rx={108} fill="#4d92f0" /><rect x={92} y={48} width={1736} height={974} rx={82} fill="#1c4fa3" /><rect x={104} y={62} width={1712} height={956} rx={72} fill="url(#tb)" /><rect x={104} y={62} width={1712} height={956} rx={72} fill="url(#h)" />
        {/* garisan */}
        <path d="M1010 62V1018" stroke="#ea4a58" strokeWidth={12} /><circle cx={1010} cy={540} r={165} fill="none" stroke="#ea4a58" strokeWidth={10} /><circle cx={1010} cy={540} r={18} fill="#ea4a58" /><path d="M104 240A300 300 0 0 1 104 840" fill="#e3f0ff" stroke="#2f7fe6" strokeWidth={10} /><path d="M1816 270A270 270 0 0 0 1816 810" fill="none" stroke="#ea4a58" strokeWidth={10} opacity={0.6} />
        {/* gol data */}
        <rect x={66} y={330} width={58} height={420} rx={26} fill="#0e1d3a" /><circle cx={104} cy={540} r={260} fill="url(#gl)" opacity={0.7 + 0.3 * Math.sin(TAU * 3 * t)} clipPath="inset(0)" /><g transform="translate(186 540)">{[1, 0, -1].map((i) => <g key={i} transform={`translate(0 ${i * 40})`}><path d="M-50 -12V14A50 17 0 0 0 50 14V-12Z" fill={i ? '#2f7fe6' : '#4695f4'} /><ellipse cy={-12} rx={50} ry={17} fill="#a6d2ff" /><circle cx={30} cy={10} r={5} fill="#fff" /></g>)}</g>
        <rect x={1796} y={350} width={58} height={380} rx={26} fill="#0e1d3a" />
        {/* jejak puck */}
        {Array.from({length: 16}, (_, i) => { const [a, b] = at(t - (i + 1) * 0.0042); return <circle key={i} cx={a} cy={b} r={50 - i * 2.3} fill="#ff5a68" opacity={0.2 * (1 - i / 16)} />; })}
        {hits.map((h, i) => { const u = h.d / 0.09, c = h.p[2] === 'g' ? '#2f7fe6' : '#ea4a58', hx = h.p[2] === 'g' ? h.p[0] - 54 : h.p[0], hy = h.p[2] === 'g' ? h.p[1] : h.p[1]; return <g key={i} transform={`translate(${hx} ${hy})`} opacity={1 - u}><circle r={40 + 120 * u} fill="none" stroke={c} strokeWidth={12 * (1 - u) + 1} />{Array.from({length: 10}, (_, j) => <path key={j} transform={`rotate(${j * 36 + 12})`} d={`M0 ${-60 - 90 * u}v-${26 * (1 - u) + 4}`} stroke={c} strokeWidth={8} strokeLinecap="round" />)}</g>; })}
        {/* puck */}
        <ellipse cx={x + 13} cy={y + 18} rx={56} ry={54} fill="#14213d" opacity={0.22} /><g transform={`translate(${x} ${y}) rotate(${t * 360 * 5})`}><circle r={56} fill="#8d0f20" /><circle r={51} fill="url(#pk)" /><circle r={38} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={4} />{[-1, 1].map((s) => [-1, 0, 1].map((i) => <path key={`${s}${i}`} d={`M${s * 12} ${i * 9}L${s * 27} ${i * 14}`} stroke="#4c0410" strokeWidth={5} strokeLinecap="round" />))}<ellipse rx={14} ry={20} fill="#4c0410" /><circle cy={-20} r={9} fill="#4c0410" /></g><ellipse cx={x - 18} cy={y - 24} rx={17} ry={8} fill="#fff" opacity={0.6} transform={`rotate(-38 ${x - 18} ${y - 24})`} />
        {/* pemukul biru */}
        <ellipse cx={mx + 22} cy={my + 32} rx={92} ry={90} fill="#14213d" opacity={0.25} /><g transform={`translate(${mx} ${my})`}><circle r={90} fill="#174a9a" /><circle r={84} fill="url(#m)" /><circle r={62} fill="#1b56b0" opacity={0.6} /><circle cx={-3} cy={-5} r={47} fill="url(#m)" /><path d="M0 -30C10 -24 20 -23 27 -23C28 0 20 18 0 28C-20 18 -28 0 -27 -23C-20 -23 -10 -24 0 -30Z" fill="#fff" transform="translate(-3 -4)" /><path d="M-14 -5L-5 5L11 -13" stroke="#2f7fe6" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-70 -30A76 76 0 0 1 -24 -72" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} /></g>
        <path d="M300 62L620 62L240 1018L104 1018V700Z" fill="#fff" opacity={0.16} />
      </svg>
    </AbsoluteFill>
  );
};
