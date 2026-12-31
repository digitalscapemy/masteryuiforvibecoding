import {H, TAU, useT, W, wave} from '../lib';

/** Sarung angin: badan tabung beralun dari tiang ke kiri. Titik (u panjang 0..1, v -1..1). */
const Sock: React.FC<{y: number; L: number; R: number; t: number; p: number; k: 0 | 1 | 2}> = ({y, L, R, t, p, k}) => {
  const C = [['#ffffff', '#1f2b3a', '#ffb0a8', '#e63a32'], ['#f3a53a', '#c4691b', '#ffe2b0', '#1f5f9e'], ['#fff6e6', '#6b4b3c', '#f2c9b0', '#2f9a7f']][k];
  const cen = (u: number) => [-u * L, wave(t, 2, p - u * 0.9) * (6 + u * 74) + u * u * 24] as const, rad = (u: number) => R * (1 - u * 0.42) * (1 + 0.07 * wave(t, 4, p - u * 1.4) * u);
  const P = (u: number, v: number) => { const [x, yy] = cen(u); return `${x.toFixed(1)} ${(yy + v * rad(u)).toFixed(1)}`; };
  const band = (u0: number, u1: number, v0: number, v1: number) => 'M' + [...Array.from({length: 13}, (_, i) => P(u0 + ((u1 - u0) * i) / 12, v0)), ...Array.from({length: 13}, (_, i) => P(u1 - ((u1 - u0) * i) / 12, v1))].join('L') + 'Z';
  const spot = (u: number, v: number, a: number, b: number) => 'M' + Array.from({length: 22}, (_, i) => { const q = (i / 22) * TAU, j = 1 + 0.16 * Math.sin(q * 3 + u * 20); return P(Math.max(0, u + Math.cos(q) * a * j), Math.max(-1, Math.min(1, v + Math.sin(q) * b * j))); }).join('L') + 'Z';
  const curl = (u: number, v: number) => 'M' + Array.from({length: 16}, (_, i) => { const q = -0.6 + (i / 15) * 4.8; return P(u + Math.cos(q) * 0.022, v + Math.sin(q) * 0.14); }).join('L');
  return (
    <g transform={`translate(1392 ${y})`}>
      {/* reben ekor */}
      {[-0.7, -0.25, 0.25, 0.7].map((v, i) => { const [x, yy] = cen(1), y0 = yy + v * rad(1); return <path key={v} d={`M${x + 8} ${y0 - 13}C${x - 110} ${y0 + wave(t, 2, p - 1 + i * 0.05) * 56} ${x - 190} ${y0 + wave(t, 2, p - 1.25 + i * 0.05) * 76} ${x - 300} ${y0 + wave(t, 2, p - 1.5 + i * 0.05) * 92}L${x - 296} ${y0 + 24 + wave(t, 2, p - 1.5 + i * 0.05) * 92}C${x - 190} ${y0 + 26 + wave(t, 2, p - 1.25 + i * 0.05) * 76} ${x - 110} ${y0 + 26 + wave(t, 2, p - 1 + i * 0.05) * 56} ${x + 8} ${y0 + 13}Z`} fill={i % 2 ? C[3] : C[1]} />; })}
      <path d={band(0, 1, -1, 1)} fill={C[0]} />
      {k === 0 && [[0.42, -0.4, 0.07, 0.42], [0.62, 0.46, 0.08, 0.4], [0.82, -0.3, 0.06, 0.4], [0.36, 0.72, 0.05, 0.26], [0.95, 0.5, 0.05, 0.4]].map((s, i) => <path key={i} d={spot(s[0], s[1], s[2], s[3])} fill={C[1]} />)}
      {k === 1 && [0.36, 0.52, 0.68, 0.84].map((u, i) => <g key={u}><path d={band(u, u + 0.06, -1, 1)} fill={i % 2 ? C[3] : '#e63a32'} /><path d={band(u + 0.075, u + 0.09, -1, 1)} fill="#ffe2b0" /></g>)}
      {k === 2 && [0.34, 0.45, 0.56, 0.67, 0.78, 0.89].map((u, i) => [-0.62, 0, 0.62].map((v) => <path key={`${u}${v}`} d={curl(u + (v === 0 ? 0.05 : 0), v)} stroke="#d6b994" strokeWidth={8} fill="none" strokeLinecap="round" opacity={i > 5 ? 0 : 1} />))}
      <path d={band(0, 0.26, -1, 1)} fill={k === 0 ? C[1] : C[2]} opacity={k === 0 ? 1 : 0.95} />{k === 0 && <path d={band(0, 0.26, -0.3, 0.3)} fill="#fff" />}<path d={band(0, 0.1, -1, 1)} fill={k === 2 ? C[1] : C[2]} />
      {/* telinga + tanduk */}
      <path d={`M${P(0.24, -0.86)}Q${-L * 0.3} ${-R * 1.7 + wave(t, 4, p) * 14} ${-L * 0.4} ${-R * 1.35 + wave(t, 4, p) * 20}Q${-L * 0.36} ${-R * 0.9} ${P(0.3, -0.8)}Z`} fill={C[1]} /><path d={k === 2 ? `M${P(0.19, -0.9)}C${-L * 0.1} ${-R * 1.9} ${-L * 0.3} ${-R * 2} ${-L * 0.3} ${-R * 1.4}C${-L * 0.3} ${-R * 1.2} ${-L * 0.24} ${-R * 1.2} ${-L * 0.24} ${-R * 1.36}` : `M${P(0.16, -0.95)}Q${-L * 0.1} ${-R * 1.6} ${-L * 0.17} ${-R * 1.7}`} stroke="#f2d08a" strokeWidth={k === 1 ? 0 : 20} fill="none" strokeLinecap="round" />
      <path d={spot(0.17, -0.18, 0.028, 0.2)} fill="#fff" /><path d={spot(0.165, -0.16, 0.015, 0.11)} fill="#121a26" /><path d={spot(0.05, 0.02, 0.011, 0.09)} fill="#7a3b34" />
      <path d={`M${P(0.02, 0.44)}Q${-L * 0.06} ${R * 0.62} ${P(0.12, 0.42)}`} stroke="#7a3b34" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={band(0, 1, 0.62, 1)} fill="#0a2a50" opacity={0.13} /><path d={band(0.02, 0.96, -0.86, -0.7)} fill="#fff" opacity={0.4} />
      <ellipse rx={15} ry={R} fill="#b7c3cf" stroke="#8796a5" strokeWidth={7} /><path d={`M6 ${-R}L78 -8M6 ${R}L78 8`} stroke="#5b6977" strokeWidth={5} /><circle cx={84} r={13} fill="#5b6977" />
    </g>
  );
};
export const K341CowWindsock: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k341b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f9be6" /><stop offset="1" stopColor="#c6ecfb" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k341b)" />
      {Array.from({length: 9}, (_, i) => { const x = ((i * 293 - t * 2637) % 2637 + 2637) % 2637 - 360, s = 0.7 + (i % 3) * 0.3; return <g key={i} transform={`translate(${x} ${110 + (i * 271) % 760}) scale(${s})`} fill="#fff" opacity={0.75}><path d="M-150 30a40 40 0 0 1 14 -76a66 66 0 0 1 120 -24a54 54 0 0 1 96 30a36 36 0 0 1 40 70Z" /><path d="M-190 48H170" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} /></g>; })}
      {Array.from({length: 10}, (_, i) => { const p = (t * 2 + i / 10) % 1; return <path key={i} d={`M${1900 - p * 2300} ${90 + (i * 197) % 880}q-60 -18 -120 0t-120 0`} stroke="#fff" strokeOpacity={Math.sin(p * Math.PI) * 0.5} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <path d="M0 1010Q500 940 1100 1000T1920 970V1080H0Z" fill="#3fae6a" /><path d="M0 1050Q700 990 1920 1040V1080H0Z" fill="#2b8c55" />
      <path d="M1464 1040V76H1488V1040Z" fill="#7b5236" /><path d="M1480 1040V76H1488V1040Z" fill="#5a3823" /><circle cx={1476} cy={62} r={26} fill="#f4b83a" /><g transform={`translate(1476 62) rotate(${-t * 1440})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -14Q40 -50 0 -92Q-14 -50 0 -14Z" fill={a % 120 ? '#e63a32' : '#f4b83a'} />)}<circle r={13} fill="#fff" /></g>
      <Sock y={290} L={760} R={96} t={t} p={0} k={0} /><Sock y={560} L={640} R={80} t={t} p={0.23} k={1} /><Sock y={800} L={520} R={66} t={t} p={0.47} k={2} />
    </svg>
  );
};
