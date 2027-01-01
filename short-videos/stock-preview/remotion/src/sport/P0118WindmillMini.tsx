import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Halangan kincir mini golf: bilah berputar lalu depan pintu, bola masuk pintu dan keluar ke cawan di hadapan. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };

export const P0118WindmillMini: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.25), inn = cl(u / 0.34), out = cl((u - 0.46) / 0.36), bl = t * 360;
  return (
    <AbsoluteFill style={{background: '#86d3f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#5dbbe8', '#c9eef4', '#fff3d6']} /><LG id="wl" x={1} y={0} c={['#ffffff', '#f4f6f8', '#c9d3dc']} /><LG id="rf" x={1} y={0} c={['#ff7a62', '#f0432f', '#b9281f']} /><LG id="bl" x={1} y={0} c={['#ffe27a', '#ffc22e', '#e09a12']} /><LG id="g" c={['#4fc07a', '#2f9a5c']} /><LG id="bd" c={['#3f8fe0', '#1f5fae']} /></defs><rect width={W} height={H} fill="url(#s)" />{[[0.1, 170, 1], [0.6, 290, 0.75]].map(([p, y, s], i) => <path key={i} transform={`translate(${fr(p + t) * 2500 - 290} ${y}) scale(${s})`} d="M-160 40A46 46 0 0 1 -140 -44A78 78 0 0 1 4 -84A70 70 0 0 1 120 -36A38 38 0 0 1 140 40Z" fill="#fff" />)}
        <path d={ridge(5, 660, 30)} fill="#8fd6a0" />{A(14, (i) => <g key={i}><circle cx={i * 150 - 20} cy={690} r={70} fill={i % 2 ? '#5fc07a' : '#74cc88'} /><circle cx={i * 150 - 40} cy={664} r={26} fill="#a5e6ac" opacity={0.6} /></g>)}<path d="M0 720H1920V1080H0Z" fill="#a5dc86" />
        <path d="M640 690H1280L1760 1090H160Z" fill="url(#bd)" /><path d="M684 704H1236L1650 1060H270Z" fill="url(#g)" />{A(5, (i) => <path key={i} d={`M${684 + i * 110} 704H${739 + i * 110}L${408 + i * 276} 1060H${270 + i * 276}Z`} fill="#fff" opacity={0.1} />)}<path d="M640 690H1280L1290 700H630Z" fill="#8fc4ff" />
        <ellipse cx={960} cy={776} rx={250} ry={26} fill="#1c6a42" opacity={0.4} /><path d="M790 770L840 300H1080L1130 770Z" fill="url(#wl)" />{[380, 500, 620].map((y, i) => <path key={y} d={`M${832 - i * 13} ${y}H${1088 + i * 13}L${1091 + i * 13} ${y + 30}H${829 - i * 13}Z`} fill="#3f8fe0" opacity={0.85} />)}<path d="M810 304L960 150L1110 304Z" fill="url(#rf)" /><path d="M796 300H1124V322H796Z" fill="#8f1a1c" /><path d="M880 770V690A80 80 0 0 1 1040 690V770Z" fill="#1c2f4a" /><path d="M868 770V690A92 92 0 0 1 1052 690V770H1040V690A80 80 0 0 0 880 690V770Z" fill="#ffc22e" />{[880, 1040].map((x) => <circle key={x} cx={x} cy={450} r={22} fill="#ffe9a8" stroke="#3f8fe0" strokeWidth={9} />)}
        {inn < 1 && <g opacity={Math.min(1, inn * 9) * (1 - ss(0.94, 1, inn))}>{(() => { const x = lp(330, 960, inn), y = lp(742, 758, inn), r = 24; void y; return <g><ellipse cx={lp(470, 960, inn) + 8} cy={lp(1030, 764, inn) + 26 - inn * 16} rx={lp(44, 22, inn)} ry={lp(12, 6, inn)} fill="#1c6a42" opacity={0.4} /><Ball x={lp(470, 960, inn)} y={lp(1000, 748, inn)} r={lp(46, r, inn)} a={-inn * 30} dir={-0.5} id="b1" />{x < 0 ? null : null}</g>; })()}</g>}
        {u > 0.46 && <g opacity={1 - ss(0.8, 0.84, u)}><ellipse cx={lp(960, 1260, out) + 8} cy={lp(764, 972, out) + 24} rx={lp(22, 38, out)} ry={lp(6, 11, out)} fill="#1c6a42" opacity={0.4} /><Ball x={lp(960, 1260, out)} y={lp(748, 950, out)} r={lp(24, 42, out)} a={out * 20} dir={0.7} id="b2" /></g>}
        <ellipse cx={1290} cy={985} rx={62} ry={19} fill="#fff" /><ellipse cx={1290} cy={986} rx={54} ry={15} fill="#123a2c" /><rect x={1338} y={690} width={10} height={296} fill="#fff" /><path d={flagD(130, 78, t, 2, 12, true)} transform="translate(1348 694)" fill="#ffc22e" />{u > 0.82 && A(10, (i) => { const k = (u - 0.82) / 0.16, a = -Math.PI * ((i + 0.5) / 10); return k < 1 && <circle key={i} cx={1290 + Math.cos(a) * 170 * k} cy={980 + Math.sin(a) * 210 * k} r={13 * (1 - k)} fill={['#ffc22e', '#f0432f', '#3f8fe0', '#fff'][i % 4]} />; })}
        <g transform={`translate(960 330) rotate(${bl})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-9 0V-420H9V0Z" fill="#8a5a34" /><path d="M9 -60H96L84 -410H9Z" fill="url(#bl)" stroke="#fff" strokeWidth={7} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M9 ${-130 - i * 72}H${92 - i * 2}`} stroke="#fff" strokeWidth={7} />)}<path d="M50 -60L46 -410" stroke="#fff" strokeWidth={7} /></g>)}<circle r={38} fill="#f0432f" /><circle cx={-10} cy={-11} r={12} fill="#ffb0a0" /></g>
        {A(8, (i) => { const x = [60, 130, 190, 1700, 1770, 1850, 100, 1810][i], y = [820, 900, 800, 830, 920, 810, 1010, 1020][i]; return <g key={i} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 2, i * 0.13)})`}><path d="M0 0V54" stroke="#2f9a5c" strokeWidth={9} />{A(6, (k) => <circle key={k} cx={Math.cos(k * 1.047) * 19} cy={Math.sin(k * 1.047) * 19} r={15} fill={['#ff8ab0', '#ffffff', '#b99cf0'][i % 3]} />)}<circle r={13} fill="#ffc22e" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
