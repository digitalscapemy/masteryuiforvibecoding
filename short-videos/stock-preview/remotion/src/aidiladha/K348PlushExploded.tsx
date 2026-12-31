import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(48), puff = Array.from({length: 15}, () => [r() - 0.5, r() - 0.5, r(), r()]);
const seam = {fill: 'none', stroke: '#fff', strokeWidth: 4, strokeDasharray: '13 9', strokeLinecap: 'round', strokeOpacity: 0.8} as const;
export const K348PlushExploded: React.FC = () => {
  const t = useT(), o = S(0.5 - 0.5 * Math.cos(TAU * (t + 0.35)) * 1.15), f = (i: number) => wave(t, 2, i * 0.13) * 6 * o;
  /** Kepingan: arah letupan (dx,dy), putaran. */
  const Pc: React.FC<{i: number; dx: number; dy: number; rot?: number; children: React.ReactNode}> = ({i, dx, dy, rot = 0, children}) => <g transform={`translate(${dx * o} ${dy * o + f(i)}) rotate(${rot * o})`}>{children}</g>;
  const guide = [[-330, -170, -560, -300], [330, 170, 610, 330], [0, -230, 0, -420], [-280, 180, -520, 340], [280, -150, 560, -330]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k348b" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#fbeee3" /><stop offset="1" stopColor="#eec9b8" /></radialGradient><radialGradient id="k348p" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffc3ca" /><stop offset="1" stopColor="#e28395" /></radialGradient><radialGradient id="k348c" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#fffaf2" /><stop offset="1" stopColor="#e2ceb8" /></radialGradient><radialGradient id="k348k" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#9c6b56" /><stop offset="1" stopColor="#5f3b2e" /></radialGradient><radialGradient id="k348w" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#efe6da" /></radialGradient><radialGradient id="k348s"><stop offset="0" stopColor="#9a4f4a" stopOpacity="0.4" /><stop offset="1" stopColor="#9a4f4a" stopOpacity="0" /></radialGradient>
        <pattern id="k348f" width={12} height={12} patternUnits="userSpaceOnUse"><path d="M2 3l3 2M8 8l3 -1M3 9l2 2" stroke="#fff" strokeOpacity={0.3} strokeWidth={1.8} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k348b)" /><ellipse cx={960} cy={880} rx={430 - o * 130} ry={44} fill="url(#k348s)" />
      <g transform="translate(960 560) scale(0.8)">
        {guide.map(([a, b, c, d], i) => <path key={i} d={`M${a * 0.3} ${b * 0.3}L${c} ${d}`} stroke="#c97a6e" strokeWidth={3} strokeDasharray="4 14" strokeLinecap="round" opacity={o * 0.7} />)}
        {/* badan belakang */}
        <Pc i={1} dx={-420} dy={-60} rot={-10}><path d="M-250 40C-270 -90 -170 -170 -20 -170C150 -170 250 -100 246 30C240 170 140 210 -10 210C-160 210 -240 160 -250 40Z" fill="url(#k348k)" /><path d="M-250 40C-270 -90 -170 -170 -20 -170C150 -170 250 -100 246 30C240 170 140 210 -10 210C-160 210 -240 160 -250 40Z" fill="url(#k348f)" /><path d="M-230 40C-248 -76 -160 -150 -20 -150C136 -150 230 -86 226 30C220 154 128 190 -10 190C-150 190 -220 146 -230 40Z" {...seam} strokeOpacity={o * 0.8} /></Pc>
        {/* ekor */}
        <Pc i={2} dx={-370} dy={-330} rot={40}><path d={`M-238 -40Q-320 -60 -330 ${40 + wave(t, 2) * 14}`} stroke="#d9a08c" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M-330 ${30 + wave(t, 2) * 14}Q-366 90 -330 120Q-292 90 -330 ${30 + wave(t, 2) * 14}Z`} fill="url(#k348k)" /></Pc>
        {/* kaki */}
        {[[-160, 200, -330, 210, 0], [-60, 214, -120, 280, 1], [60, 214, 120, 280, 2], [160, 200, 380, 200, 3]].map(([x, y, dx, dy, i]) => <Pc key={i} i={i + 3} dx={dx} dy={dy} rot={(i - 1.5) * 14}><g transform={`translate(${x} ${y})`}><path d="M-46 -60H46L52 96Q0 124 -52 96Z" fill="url(#k348p)" /><path d="M-51 60H51L53 100Q0 126 -53 100Z" fill="url(#k348k)" /><path d="M-34 -44H34L40 84" {...seam} strokeOpacity={o * 0.8} /></g></Pc>)}
        {/* kapas */}
        {puff.map(([a, b, c, d], i) => { const k = 0.25 + o * 0.9, x = a * 360 * k + (a * 900) * o * 0.35, y = b * 200 * k + (b * 560) * o * 0.5; return <g key={i} transform={`translate(${x} ${y + wave(t, 2, d) * 9 * o}) scale(${0.5 + o * 0.6}) rotate(${d * 360 + wave(t, 1, c) * 20})`}>{[[0, 0, 44], [40, 10, 34], [-38, 14, 32], [10, -32, 32], [-14, 32, 30]].map(([px, py, R], j) => <circle key={j} cx={px} cy={py} r={R} fill="url(#k348w)" />)}</g>; })}
        {/* badan hadapan */}
        <Pc i={7} dx={400} dy={110} rot={9}><path d="M-250 40C-270 -90 -170 -170 -20 -170C150 -170 250 -100 246 30C240 170 140 210 -10 210C-160 210 -240 160 -250 40Z" fill="url(#k348p)" /><path d="M-250 40C-270 -90 -170 -170 -20 -170C150 -170 250 -100 246 30C240 170 140 210 -10 210C-160 210 -240 160 -250 40Z" fill="url(#k348f)" /><path d="M-190 -60Q-110 -130 -60 -60Q-60 20 -140 20Q-210 0 -190 -60ZM60 110Q130 50 190 110Q170 180 90 180Q50 160 60 110Z" fill="#fff6ea" /><path d="M-230 40C-248 -76 -160 -150 -20 -150C136 -150 230 -86 226 30C220 154 128 190 -10 190C-150 190 -220 146 -230 40Z" {...seam} /></Pc>
        {/* telinga + tanduk */}
        <Pc i={8} dx={-10} dy={-150} rot={-30}><path d="M70 -210Q-60 -250 -70 -160Q20 -110 90 -160Z" fill="url(#k348k)" /><path d="M54 -198Q-40 -222 -48 -166" {...seam} strokeOpacity={0.6} /></Pc><Pc i={9} dx={300} dy={-90} rot={30}><path d="M290 -210Q420 -250 430 -160Q340 -110 270 -160Z" fill="url(#k348k)" /></Pc>
        <Pc i={10} dx={20} dy={-190}><path d="M110 -290Q90 -370 140 -376Q150 -330 160 -296ZM250 -290Q270 -370 220 -376Q210 -330 200 -296Z" fill="url(#k348c)" stroke="#d3bda4" strokeWidth={3} /></Pc>
        {/* kepala */}
        <Pc i={11} dx={110} dy={-110} rot={4}><g transform="translate(180 -170)"><path d="M-120 -40C-120 -140 120 -140 120 -40C122 60 86 130 0 132C-86 130 -122 60 -120 -40Z" fill="url(#k348p)" /><path d="M-120 -40C-120 -140 120 -140 120 -40C122 60 86 130 0 132C-86 130 -122 60 -120 -40Z" fill="url(#k348f)" /><path d="M-30 -114H30Q36 -30 0 0Q-36 -30 -30 -114Z" fill="#fff6ea" /></g></Pc>
        <Pc i={12} dx={330} dy={-20} rot={12}><g transform="translate(180 -100)"><ellipse rx={92} ry={54} fill="url(#k348c)" /><ellipse rx={78} ry={41} {...seam} stroke="#c99a86" /><circle cx={-28} cy={-6} r={10} fill="#8a5a4c" /><circle cx={28} cy={-6} r={10} fill="#8a5a4c" /><path d="M-22 24Q0 38 22 24" stroke="#8a5a4c" strokeWidth={6} fill="none" strokeLinecap="round" /></g></Pc>
        {[-1, 1].map((s) => <Pc key={s} i={13 + s} dx={s > 0 ? 210 : 60} dy={s > 0 ? -250 : -290} rot={s * 60}><g transform={`translate(${180 + s * 58} -190)`}><circle r={24 + o * 8} fill="#2a1a16" /><circle r={(24 + o * 8) * 0.7} fill="none" stroke="#6b4a40" strokeWidth={4} /><circle cx={-7} cy={-8} r={7} fill="#fff" /><g opacity={o}><circle cx={-5} cy={4} r={3.4} fill="#c9a79a" /><circle cx={7} cy={4} r={3.4} fill="#c9a79a" /></g></g></Pc>)}
        {/* loceng + reben */}
        <Pc i={16} dx={180} dy={230} rot={-14}><path d="M90 -44Q180 10 272 -44L276 -18Q180 40 86 -18Z" fill="#3f9a8f" /><circle cx={180} cy={26} r={28} fill="#f2bb45" /><path d="M160 30H200M180 34V50" stroke="#8a5a10" strokeWidth={6} strokeLinecap="round" /></Pc>
      </g>
    </svg>
  );
};
