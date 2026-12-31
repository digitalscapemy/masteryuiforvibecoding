import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster 60-an: mesin kira berengkol, kekunci kosong ditekan bergilir, pita kertas menjalar panjang ke kiri meja. */
const OL = '#6f7a3a', OD = '#454d22', AP = '#f3a66b', RD = '#c84b31', CR = '#fbf0da', BR = '#3a2a1c', r = mulberry32(15);
const GR = Array.from({length: 480}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2, k: r()}));
const K = 8, ORD = Array.from({length: K}, () => [Math.floor(r() * 5), Math.floor(r() * 4)]), PER = 420;
const ROW = Array.from({length: 10}, () => 60 + r() * 90);
// laluan pita: dari penggelek atas, melengkung ke belakang kiri, menggulung di meja
const PATH: number[][] = (() => { const seg: number[][] = []; const add = (p0: number[], p1: number[], p2: number[], p3: number[]) => { for (let i = 0; i < 40; i++) { const u = i / 40, v = 1 - u; seg.push([0, 1].map((k) => v ** 3 * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u ** 3 * p3[k])); } }; add([1180, 336], [1180, 130], [1010, 70], [860, 170]); add([860, 170], [700, 280], [760, 560], [640, 720]); add([640, 720], [560, 830], [420, 850], [300, 800]); add([300, 800], [200, 756], [120, 800], [-80, 830]); return seg; })();
const LEN = PATH.map((_, i) => i ? Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]) : 0).reduce<number[]>((a, v) => [...a, (a[a.length - 1] ?? 0) + v], []);
const HW = 78;
const nrm = (i: number) => { const a = PATH[Math.max(0, i - 1)], b = PATH[Math.min(PATH.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
const side = (i: number) => { const n = nrm(i), k = i / PATH.length; const f = 1 - 0.25 * Math.sin(k * Math.PI); return [n[0] * HW * f, n[1] * HW * f]; };

export const W134AddingMachine: React.FC = () => {
  const t = useT(), s = t * K, n = Math.floor(s), u = s - n, press = u < 0.18 ? u / 0.18 : u < 0.4 ? 1 - (u - 0.18) / 0.22 : 0, cr = u < 0.3 ? 0 : u < 0.6 ? Math.sin(((u - 0.3) / 0.3) * Math.PI) : 0;
  const adv = (n + (u < 0.35 ? 0 : u < 0.65 ? (1 - Math.cos((Math.PI * (u - 0.35)) / 0.3)) / 2 : 1)) * ((PER * 2) / K);
  const pts = PATH.map((p, i) => [p[0], p[1] + Math.sin(LEN[i] / 90 - TAU * t * 2) * 5 * Math.min(1, i / 60)]);
  const L = pts.map((p, i) => { const q = side(i); return `${p[0] + q[0]} ${p[1] + q[1]}`; }), R = pts.map((p, i) => { const q = side(i); return `${p[0] - q[0]} ${p[1] - q[1]}`; }).reverse();
  const at = (d: number) => { let i = LEN.findIndex((v) => v > d); if (i < 1) i = LEN.length - 1; return i; };
  return (
    <AbsoluteFill style={{background: AP}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wp" width="240" height="240" patternUnits="userSpaceOnUse"><rect width="240" height="240" fill="#f3b27c" /><path d="M120 10C180 10 230 60 230 120S180 230 120 230S10 180 10 120S60 10 120 10Z" fill="#ee9c60" /><path d="M120 60C154 60 180 86 180 120S154 180 120 180S60 154 60 120S86 60 120 60Z" fill="#f7cb9c" /><circle cx="120" cy="120" r="24" fill="#d97f43" /></pattern></defs>
        <rect width={W} height={H} fill="url(#wp)" opacity={1} /><rect width={W} height={H} fill="#f6bd8b" opacity={0.45} />
        <rect y={800} width={W} height={280} fill="#8a5430" /><rect y={800} width={W} height={16} fill="#b97a48" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${(i * 211) % W} ${840 + ((i * 47) % 210)}q160 ${i % 2 ? 14 : -14} 330 0`} stroke="#6b3d20" strokeWidth={6} fill="none" opacity={0.55} />)}
        <path d="M900 1000L960 930H1720L1800 1000Z" fill="#4a2913" opacity={0.6} />
        {/* pita */}
        <path d={`M${L.join('L')}L${R.join('L')}Z`} fill={BR} opacity={0.22} transform="translate(14 20)" /><path d={`M${L.join('L')}L${R.join('L')}Z`} fill={CR} /><path d={`M${L.join('L')}`} stroke="#d8c39b" strokeWidth={5} fill="none" /><path d={`M${R.join('L')}`} stroke="#fffaf0" strokeWidth={4} fill="none" />
        {Array.from({length: 62}, (_, i) => { const d = i * 42 + (adv % PER) - PER; if (d < 24 || d > LEN[LEN.length - 1] - 20) return null; const j = at(d), p = pts[j], q = side(j), m = nrm(j), k = ((i % 10) + 10) % 10, w = ROW[k] / HW / 2, big = k === 9, f = (v: number) => `${p[0] + q[0] * v} ${p[1] + q[1] * v}`; void m; return <g key={i}><path d={`M${f(0.78)}L${f(0.78 - w)}`} stroke={big ? RD : BR} strokeWidth={big ? 14 : 9} opacity={big ? 1 : 0.8} /><path d={`M${f(-0.4)}L${f(-0.78)}`} stroke={big ? RD : BR} strokeWidth={big ? 14 : 9} opacity={big ? 1 : 0.8} /></g>; })}
        {/* engkol */}
        <g transform={`translate(1652 640) rotate(${-24 + cr * 74})`}><rect x={-14} y={-230} width={28} height={240} rx={14} fill={BR} /><rect x={-8} y={-226} width={9} height={226} rx={4} fill="#7a6a55" /><rect x={-30} y={-300} width={60} height={92} rx={28} fill={RD} /><rect x={-18} y={-290} width={14} height={66} rx={7} fill="#ee8a6c" /></g><circle cx={1652} cy={640} r={46} fill={BR} /><circle cx={1652} cy={640} r={24} fill="#b9a27c" />
        {/* badan */}
        <path d="M960 960C940 960 930 940 934 910L1010 480C1016 440 1036 420 1080 420H1530C1572 420 1592 440 1600 480L1672 910C1676 940 1664 960 1644 960Z" fill={OD} /><path d="M960 940C940 940 930 922 934 896L1010 470C1016 430 1036 410 1080 410H1530C1572 410 1592 430 1600 470L1672 896C1676 922 1664 940 1644 940Z" fill={OL} /><path d="M1040 470C1046 446 1056 436 1084 436H1200L1090 910H970Z" fill="#8f9b52" opacity={0.75} />
        {/* penggelek */}
        <rect x={1040} y={330} width={520} height={96} rx={26} fill={OD} /><rect x={1000} y={352} width={600} height={44} rx={22} fill={BR} />{[1000, 1580].map((x) => <g key={x}><rect x={x - 10} y={338} width={40} height={72} rx={12} fill="#b9a27c" />{[0, 1, 2, 3].map((i) => { const y = 346 + ((i * 18 + (adv * 0.6)) % 64); return <rect key={i} x={x - 10} y={y} width={40} height={5} fill={BR} opacity={0.7} />; })}</g>)}
        <path d={`M1102 ${344}H1258V300H1102Z`} fill={CR} /><path d="M1102 300V350M1258 300V350" stroke="#d8c39b" strokeWidth={4} /><rect x={1070} y={344} width={220} height={26} rx={10} fill="#b9a27c" />
        {/* tingkap + kekunci */}
        <path d="M1072 474H1540L1550 540H1060Z" fill={BR} />{Array.from({length: 7}, (_, i) => { const v = (i * 3 + n * (i > 3 ? 2 : 1)) % 5; return <rect key={i} x={1084 + i * 65} y={486} width={52} height={42} rx={6} fill={CR} />; })}{Array.from({length: 7}, (_, i) => <rect key={i} x={1096 + i * 65} y={500} width={28} height={((n * (i + 2)) % 3) * 6 + 6} fill={i > 4 ? RD : BR} opacity={0.75} />)}
        {Array.from({length: 4}, (_, j) => Array.from({length: 5}, (_, i) => { const on = ORD[n % K][0] === i && ORD[n % K][1] === j, d = on ? press * 13 : 0, x = 1080 - j * 13 + i * (88 + j * 5.4), y = 588 + j * 84, w = 66 + j * 3; const c = i === 4 ? [RD, '#8d2f1c'] : i === 3 ? [AP, '#bd7237'] : [CR, '#c9b48b']; return <g key={`${i}${j}`}><rect x={x} y={y + 14} width={w} height={54} rx={18} fill={OD} /><rect x={x} y={y + d + 6} width={w} height={52} rx={18} fill={c[1]} /><rect x={x} y={y + d - 6} width={w} height={50} rx={18} fill={c[0]} /><rect x={x + 12} y={y + d + 1} width={w - 36} height={8} rx={4} fill="#fff" opacity={0.55} /></g>; }))}
        <rect x={968} y={944} width={90} height={26} rx={8} fill={BR} /><rect x={1548} y={944} width={90} height={26} rx={8} fill={BR} />
        {/* cawan */}
        <g transform="translate(560 930)"><ellipse cx={14} cy={70} rx={150} ry={20} fill="#4a2913" opacity={0.6} /><ellipse cy={60} rx={140} ry={24} fill={RD} /><path d="M-84 -60H84C84 10 60 56 0 56S-84 10 -84 -60Z" fill={CR} /><path d="M80 -40C130 -46 130 20 66 22" stroke={CR} strokeWidth={17} fill="none" /><ellipse cy={-60} rx={84} ry={17} fill="#e2cfa8" /><ellipse cy={-58} rx={70} ry={12} fill="#5a331b" /><path d="M-70 -20H70" stroke={RD} strokeWidth={12} />{[0, 1].map((i) => <path key={i} d={`M${-20 + i * 40} -90c${-22 + wave(t, 2, i * 0.4) * 10} -34 ${22 + wave(t, 2, i * 0.4) * 10} -60 0 -100`} stroke={CR} strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.65} />)}</g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k > 0.5 ? '#fff6e2' : BR} opacity={0.17} />)}
      </svg>
    </AbsoluteFill>
  );
};
