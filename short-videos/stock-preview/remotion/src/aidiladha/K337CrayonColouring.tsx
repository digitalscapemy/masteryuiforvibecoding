import {H, mulberry32, useT, W} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
/** Kawasan: laluan klip + coretan zigzag krayon. */
type Z = {d: string; c: string; b: [number, number, number, number]; a: number};
const FL = 'M0 0';
const SHEEP = 'M250 470C190 470 190 390 246 384C236 316 320 290 356 326C384 276 470 280 486 330C540 296 620 326 610 384C660 396 656 464 606 470C606 520 540 540 500 514C460 552 380 548 356 514C310 540 250 520 250 470Z';
const FACE = 'M590 330C600 280 680 276 704 320C724 366 700 430 654 434C606 434 580 384 590 330Z';
const Zs: Z[] = [
  {d: 'M20 20H880V400Q700 330 520 380T20 360Z', c: '#6cc0ea', b: [20, 20, 880, 400], a: -0.5},
  {d: 'M700 130m-74 0a74 74 0 1 0 148 0a74 74 0 1 0 -148 0Z', c: '#ffc72e', b: [620, 50, 780, 210], a: 0.6},
  {d: 'M20 360Q300 420 520 380T880 400V640H20Z', c: '#74bd5a', b: [20, 330, 880, 640], a: 0.35},
  {d: SHEEP, c: '#f3b7c6', b: [190, 280, 660, 550], a: -0.7}, {d: FACE, c: '#8a5a3c', b: [570, 280, 720, 440], a: 0.5}];
const zig = (z: Z, i: number) => { const r = mulberry32(i + 40), [x0, y0, x1, y1] = z.b, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) / 2 + 20, w = i === 1 || i === 4 ? 10 : 17, n = Math.ceil((2 * L) / w), pt: [number, number][] = []; for (let k = 0; k <= n; k++) { const v = -L + k * w, e = (k % 2 ? 1 : -1) * L, u = e + (r() - 0.5) * 20; pt.push([cx + Math.cos(z.a) * v - Math.sin(z.a) * u, cy + Math.sin(z.a) * v + Math.cos(z.a) * u]); } return {pt, w}; };
const ZZ = Zs.map(zig); void FL;
const cut = (pt: [number, number][], u: number) => { const f = u * (pt.length - 1), k = Math.min(pt.length - 2, Math.floor(f)), q = f - k, e: [number, number] = [pt[k][0] + (pt[k + 1][0] - pt[k][0]) * q, pt[k][1] + (pt[k + 1][1] - pt[k][1]) * q]; return {d: 'M' + [...pt.slice(0, k + 1), e].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L'), e}; };
const Cr: React.FC<{c: string}> = ({c}) => <g><path d="M0 0L34 -17H300Q312 -17 312 -5V5Q312 17 300 17H34Z" fill={c} /><path d="M0 0L34 17H300Q312 17 312 5H30Z" fill="#000" opacity={0.16} /><path d="M60 -20H270V20H60Z" fill={c} /><path d="M60 -20H270V20H60Z" fill="#fff" opacity={0.35} /><path d="M72 -20V20M258 -20V20" stroke="#2c2c34" strokeWidth={5} opacity={0.6} /><path d="M80 -10H250" stroke="#fff" strokeWidth={6} opacity={0.6} /></g>;
export const K337CrayonColouring: React.FC = () => {
  const t = useT(), u = (t + 0.86) % 1, f = Math.min(1, u / 0.8) * Zs.length, clear = S((u - 0.93) / 0.07), k = Math.min(Zs.length - 1, Math.floor(f)), done = u >= 0.8;
  const cl = (i: number) => (i < k || done ? 1 : i > k ? 0 : f - k), cur = cut(ZZ[k].pt, Math.min(1, f - k)), [bx0, by0, bx1, by1] = Zs[k].b, tx = done ? 1000 : Math.max(bx0, Math.min(bx1, cur.e[0])), ty = done ? 300 : Math.max(by0, Math.min(by1, cur.e[1]));
  const ink = {stroke: '#33333c', strokeWidth: 7, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k337b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9a277" /><stop offset="1" stopColor="#a57a50" /></linearGradient>{Zs.map((z, i) => <clipPath key={i} id={`k337${i}`}><path d={z.d} clipRule="nonzero" /></clipPath>)}<pattern id="k337g" width={17} height={13} patternUnits="userSpaceOnUse"><path d="M2 3h3M9 8h4M5 11h2M13 2h2" stroke="#fffdf5" strokeWidth={2.4} strokeOpacity={0.6} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k337b)" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M0 ${i * 90 + 20}Q700 ${i * 90 + 50 - (i % 3) * 24} 1920 ${i * 90 + 24}`} stroke="#7d5733" strokeOpacity={0.3} strokeWidth={5} fill="none" />)}
      <g transform="translate(120 170) rotate(-3) scale(1.17)">
        <path d="M-20 -10H910V680H-20Z" fill="#4a2f18" opacity={0.35} transform="translate(16 24)" /><path d="M-10 -6H916V676H-10Z" fill="#e8dfcc" /><path d="M0 0H900V664H0Z" fill="#fffdf5" />
        {[0, 1].map((ph) => <g key={ph}>{ph === 1 && <><path d="M20 360Q300 420 520 380T880 400" {...ink} /><path d={SHEEP} fill="#fffdf5" /><path d={FACE} fill="#fffdf5" /></>}{Zs.map((z, i) => (i > 2) === (ph === 1) && cl(i) > 0 && <g key={i} clipPath={`url(#k337${i})`} opacity={1 - clear}><path d={z.d} fill={z.c} opacity={0.28 * (i < k || done ? 1 : 0)} /><path d={i < k || done ? cut(ZZ[i].pt, 1).d : cur.d} stroke={z.c} strokeWidth={ZZ[i].w * 1.25} fill="none" strokeLinejoin="round" opacity={0.9} /></g>)}</g>)}
        <rect width={900} height={664} fill="url(#k337g)" />
        <rect x={20} y={20} width={860} height={620} {...ink} /><circle cx={700} cy={130} r={74} {...ink} />{Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M${700 + Math.cos(a) * 90} ${130 + Math.sin(a) * 90}L${700 + Math.cos(a) * 116} ${130 + Math.sin(a) * 116}`} {...ink} />; })}
        <path d="M130 150q16 -44 60 -26q34 -34 66 0q42 -8 42 34Q210 176 130 150Z" {...ink} fill="#fffdf5" /><path d="M300 520V600H336V530M380 536V612H416V536M480 526V600H516V516M556 512V600H590V492" {...ink} fill="#fffdf5" /><path d={SHEEP} {...ink} /><path d="M300 400a22 22 0 1 1 26 20M400 370a22 22 0 1 1 26 20M500 410a22 22 0 1 1 26 20M360 470a22 22 0 1 1 26 20M460 480a20 20 0 1 1 24 18M560 440a18 18 0 1 1 20 16" {...ink} strokeWidth={6} /><path d={FACE} {...ink} /><path d="M600 340Q540 320 530 366Q570 386 604 370Z" {...ink} fill="#fffdf5" /><path d="M590 318C584 276 640 262 650 282C672 262 716 286 704 318Q650 340 590 318Z" {...ink} fill="#fffdf5" /><circle cx={666} cy={352} r={7} fill="#33333c" /><path d="M668 402Q684 406 696 392" {...ink} />
        {[[90, 560], [760, 560], [830, 470], [170, 470]].map(([x, y], i) => <g key={i}>{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={x + Math.cos(j * 1.257) * 17} cy={y + Math.sin(j * 1.257) * 17} r={12} {...ink} strokeWidth={5} fill="#fffdf5" />)}<circle cx={x} cy={y} r={9} {...ink} strokeWidth={5} fill="#ffc72e" /></g>)}
        <g transform={`translate(${tx} ${ty}) rotate(-38)`} opacity={1}><g transform="translate(-14 26)" opacity={0.2}><path d="M0 0L34 -17H312V17H34Z" fill="#000" /></g><Cr c={Zs[done ? 4 : k].c} /></g>
      </g>
      {/* krayon di tepi kanan */}
      {[['#ef5a4c', 300, 96], ['#8b5fd0', 430, 84], ['#ff9a3c', 560, 92], ['#3b7fd6', 690, 88]].map(([c, y, a], i) => <g key={i} transform={`translate(1480 ${y}) rotate(${(a as number) - 90})`}><path d="M0 8L34 -8H312V26H34Z" fill="#4a2f18" opacity={0.3} transform="translate(8 12)" /><Cr c={c as string} /></g>)}
    </svg>
  );
};
