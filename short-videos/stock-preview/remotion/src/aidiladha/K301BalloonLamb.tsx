import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const C = {w: ['#ffffff', '#fdf1ea', '#e3c3bb'], c: ['#ffb8a4', '#f5806c', '#b8453f'], g: ['#bfe6da', '#6fbfae', '#2f7f74'], y: ['#ffe9a8', '#f7c04e', '#b97a1c']} as const;
type K = keyof typeof C;
/** Satu ruas belon: badan gradient, kilat atas, pantulan tepi bawah. */
const Bal: React.FC<{x: number; y: number; a: number; b: number; r?: number; c: K; s?: number}> = ({x, y, a, b, r = 0, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={a} ry={b} fill={`url(#k301${c})`} />
    <path d={`M${-a * 0.62} ${b * 0.55}Q0 ${b * 1.02} ${a * 0.66} ${b * 0.5}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={Math.min(a, b) * 0.09} fill="none" strokeLinecap="round" />
    <ellipse cx={-a * 0.32} cy={-b * 0.5} rx={a * 0.3} ry={b * 0.17} fill="#fff" opacity={0.85} transform={`rotate(-14 ${-a * 0.32} ${-b * 0.5})`} />
    <circle cx={a * 0.42} cy={-b * 0.42} r={Math.min(a, b) * 0.07} fill="#fff" opacity={0.8} />
  </g>
);
const wool = (() => {
  const r = mulberry32(31), o: {x: number; y: number; r: number; p: number}[] = [];
  for (let ring = 0; ring < 3; ring++) { const n = [13, 8, 3][ring]; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + ring * 0.4; o.push({x: Math.cos(a) * [232, 138, 44][ring], y: Math.sin(a) * [148, 84, 26][ring], r: 66 + r() * 16 + ring * 5, p: i / n}); } }
  return o;
})();

export const K301BalloonLamb: React.FC = () => {
  const t = useT(), hop = Math.abs(wave(t, 2)) * 16, inf = (p: number) => 1 + 0.17 * pulse(t, p, 0.09) + 0.17 * pulse(t, (p + 0.5) % 1, 0.09);
  const leg = (x: number, p: number, back: boolean) => (
    <g transform={`translate(${x} ${120}) rotate(${wave(t, 2, p) * 4})`} opacity={1}>
      <Bal x={0} y={86} a={back ? 34 : 38} b={92} c="c" s={0.94 + 0.06 * inf(p)} /><Bal x={0} y={188} a={46} b={36} c="g" s={inf(p + 0.1)} />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        {(Object.keys(C) as K[]).map((k) => <radialGradient key={k} id={`k301${k}`} cx="0.36" cy="0.28" r="0.82"><stop offset="0" stopColor={C[k][0]} /><stop offset="0.55" stopColor={C[k][1]} /><stop offset="1" stopColor={C[k][2]} /></radialGradient>)}
        <linearGradient id="k301bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdeee6" /><stop offset="1" stopColor="#f6cfc3" /></linearGradient>
        <linearGradient id="k301ar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2b9a9" /><stop offset="1" stopColor="#f9d9cd" /></linearGradient>
        <radialGradient id="k301sh"><stop offset="0" stopColor="#a4564b" stopOpacity="0.5" /><stop offset="1" stopColor="#a4564b" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k301bg)" />
      <path d="M930 850V470a390 390 0 0 1 780 0V850Z" fill="url(#k301ar)" />
      <path d="M1000 850V480a320 320 0 0 1 640 0V850Z" fill="#fbe3d9" />
      <rect y={850} width={W} height={230} fill="#f3c3b4" /><rect y={850} width={W} height={10} fill="#fff" opacity={0.4} />
      {[[770, 330, 0.05, 'g', 62], [660, 520, 0.4, 'y', 42], [1765, 300, 0.7, 'c', 66], [1810, 545, 0.2, 'g', 40]].map(([x, y, p, c, r], i) => {
        const yy = (y as number) + wave(t, 1, p as number) * 26, xx = (x as number) + wave(t, 1, (p as number) + 0.25) * 10, rr = r as number;
        return <g key={i}><path d={`M${xx} ${yy + rr * 1.2}Q${xx + 26 * wave(t, 1, p as number)} ${yy + rr * 1.2 + 140} ${x as number} 850`} stroke="#b9776a" strokeWidth={3} fill="none" opacity={0.6} /><Bal x={xx} y={yy} a={rr} b={rr * 1.16} c={c as K} /><path d={`M${xx - 9} ${yy + rr * 1.3}L${xx} ${yy + rr * 1.12}L${xx + 9} ${yy + rr * 1.3}Z`} fill={C[c as K][2]} /></g>;
      })}
      <ellipse cx={1310} cy={902} rx={430 - hop * 3} ry={46} fill="url(#k301sh)" />
      <g transform={`translate(1340 ${572 - hop})`}>
        {leg(-150, 0.15, true)}{leg(110, 0.45, true)}
        <g transform={`translate(292 -20) rotate(${-30 + wave(t, 4) * 12})`}><Bal x={34} y={0} a={48} b={34} c="w" s={inf(0.5)} /></g>
        {wool.map((q, i) => <Bal key={i} x={q.x} y={q.y - 16} a={q.r} b={q.r} c="w" s={inf(q.p)} />)}
        {leg(-190, 0.65, false)}{leg(160, 0.95, false)}
        <g transform={`translate(-262 -130) rotate(${wave(t, 1) * 6})`}>
          <Bal x={76} y={-70} a={78} b={34} r={24 + wave(t, 2, 0.2) * 12} c="c" /><Bal x={-6} y={14} a={98} b={118} r={24} c="c" s={0.97 + 0.03 * inf(0.2)} />
          <Bal x={-104} y={-72} a={76} b={32} r={-34 - wave(t, 2, 0.2) * 12} c="c" />
          <Bal x={-44} y={-106} a={46} b={44} c="w" s={inf(0.02)} /><Bal x={14} y={-118} a={52} b={50} c="w" s={inf(0.1)} /><Bal x={66} y={-86} a={42} b={40} c="w" s={inf(0.18)} />
          <ellipse cx={-54} cy={0} rx={9} ry={12 * (1 - pulse(t, 0.3, 0.012) - pulse(t, 0.8, 0.012))} fill="#4a1f1c" /><ellipse cx={18} cy={-2} rx={9} ry={12 * (1 - pulse(t, 0.3, 0.012) - pulse(t, 0.8, 0.012))} fill="#4a1f1c" />
          <path d="M-62 62Q-46 78 -34 62M-34 62Q-20 78 -6 60" stroke="#8d2f2c" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        <g transform="translate(-188 22)"><Bal x={-34} y={0} a={40} b={28} r={20} c="y" /><Bal x={38} y={4} a={40} b={28} r={-20} c="y" /><circle r={17} fill="url(#k301y)" /></g>
      </g>
    </svg>
  );
};
