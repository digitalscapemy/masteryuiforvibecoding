import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Seni rakyat Nordik: kapak menghayun sendiri dan membelah kayu di atas tunggul; dua belahan melompat ke tepi, kayu baharu bergolek naik. 3 belahan / loop. */
const N = 3, SX = 1180, SY = 742; // atas tunggul
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const NV = '#1f3d3a', GN = '#2f5d50', GL = '#5d8a6a', RU = '#b5482f', RD = '#d9674a', CR = '#fbeedd', YL = '#efb45a', BK = '#6b3a28', BD = '#4a2419';
const rnd = mulberry32(2830);
const CHIP = Array.from({length: 26}, () => ({a: -Math.PI * (0.1 + rnd() * 0.8), v: 260 + rnd() * 420, r: 7 + rnd() * 10, s: rnd() * 400}));
const SN = Array.from({length: 60}, () => ({x: rnd() * W, y: rnd() * 560, p: rnd(), k: Math.floor(rnd() * 3)}));
/** kayu bulat tegak: badan kulit + permukaan atas */
const LOG = <g><path d="M-62 0V-196H62V0C40 14 -40 14 -62 0Z" fill={BK} /><path d="M62 0V-196H20V9C40 8 54 5 62 0Z" fill={BD} /><path d="M-44 -30V-80M-30 -110V-160M-10 -20V-60M-46 -130V-150M6 -90V-140M40 -40V-90M42 -120V-170" stroke={RU} strokeWidth={7} strokeLinecap="round" /><ellipse cy={-196} rx={62} ry={20} fill={YL} /><ellipse cy={-196} rx={42} ry={13} fill="none" stroke={RU} strokeWidth={4} /><ellipse cy={-196} rx={20} ry={6} fill="none" stroke={RU} strokeWidth={4} /></g>;
const HALF: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s} 1)`}><path d="M0 8V-190C24 -190 48 -192 62 -196V0C46 8 20 10 0 8Z" fill={BK} /><path d="M0 8V-190L-16 -196V0Z" fill={CR} /><path d="M0 8V-190L18 -190V9Z" fill={YL} /><path d="M9 -20V-90M9 -120V-170" stroke={RD} strokeWidth={4} strokeLinecap="round" /><path d="M42 -40V-90M46 -120V-168" stroke={RU} strokeWidth={7} strokeLinecap="round" /><path d="M0 -190C10 -208 44 -212 62 -196C48 -192 24 -190 0 -190Z" fill={YL} /></g>;
const pine = (x: number, y: number, s: number, c: string, d: string, w: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-9} y={-20} width={18} height={26} fill={BD} />{[0, 1, 2, 3].map((k) => { const r = 78 - k * 16, yy = -16 - k * 58, o = w * (k + 1) * 0.6; return <g key={k}><path d={`M${-r + o * 0.6} ${yy}Q${o * 0.6} ${yy + 22} ${r + o * 0.6} ${yy}L${o} ${yy - 96}Z`} fill={c} />{[-0.5, 0, 0.5].map((q) => <circle key={q} cx={r * q + o * 0.6} cy={yy - 6 + Math.abs(q) * -6} r={6} fill={d} />)}</g>; })}</g>;
const flower = (x: number, y: number, r: number, c: string, k: string, a = 0) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 ${-r * 0.3}C${-r * 0.34} ${-r * 0.6} ${-r * 0.26} ${-r} 0 ${-r}C${r * 0.26} ${-r} ${r * 0.34} ${-r * 0.6} 0 ${-r * 0.3}Z`} fill={i % 2 ? c : k} />)}<circle r={r * 0.24} fill={YL} /></g>;

export const F283AxeWoodpile: React.FC = () => {
  const t = useT(), T = t * N + 0.16, f = T % 1, hit = 0.42;
  // sudut kapak: 0 = bilah pada kayu; positif = terangkat ke kanan belakang
  const up = f < 0.3 ? ss((f - 0.02) / 0.26) : f < hit ? 1 - ((f - 0.3) / (hit - 0.3)) ** 2.4 : 0, rec = f > hit ? Math.sin(Math.min(1, (f - hit) / 0.3) * Math.PI) * 0.07 : 0;
  const ang = up * 96 + rec * 90, q = f > hit ? (f - hit) / (1 - hit) : -1, split = q >= 0, fresh = f < 0.2 ? ss(f / 0.17) : 1;
  const jolt = split ? Math.sin(q * 60) * Math.exp(-q * 16) * 7 : 0;
  const pv = {x: SX + 470, y: SY - 156}; // tangan khayalan: hujung pemegang
  return (
    <AbsoluteFill style={{background: '#f3b9a5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k283" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e88f86" /><stop offset=".6" stopColor="#f7c5a8" /><stop offset="1" stopColor="#fde3bf" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k283)" />
        {SN.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) scale(${0.85 + 0.25 * wave(t, 2, s.p)})`} opacity={0.55}>{s.k === 0 ? <circle r={4} fill={CR} /> : s.k === 1 ? <path d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill={CR} /> : <path d="M-7 0H7M0 -7V7" stroke={CR} strokeWidth={3.5} strokeLinecap="round" />}</g>)}
        {/* bukit berhias */}
        <path d="M-20 640C200 500 420 480 640 560S1100 640 1320 560S1740 480 1940 560V900H-20Z" fill="#c97f74" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84 - 20} 700q42 -46 84 0`} stroke="#b56a62" strokeWidth={7} fill="none" />)}
        {[[90, 720, 1.2], [260, 738, 0.95], [420, 726, 1.35], [1500, 716, 1.1], [1660, 736, 1.45], [1830, 722, 1.15]].map(([x, y, s], i) => pine(x, y, s, i % 2 ? GN : NV, i % 2 ? YL : RD, wave(t, 1, i * 0.17) * 5))}
        {/* kabin kecil */}
        <g transform="translate(720 742)"><path d="M-130 0V-120H130V0Z" fill={RU} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-130 ${-16 - i * 29}H130`} stroke="#8a3322" strokeWidth={6} />)}<path d="M-166 -108L0 -232L166 -108L146 -86L0 -194L-146 -86Z" fill={NV} />{[-120, -80, -40, 40, 80, 120].map((x) => <circle key={x} cx={x} cy={-120 - (1 - Math.abs(x) / 150) * 88 + 6} r={6} fill={YL} />)}<rect x={-96} y={-90} width={64} height={52} fill={YL} stroke={CR} strokeWidth={8} /><path d="M-64 -90V-38M-96 -64H-32" stroke={CR} strokeWidth={6} /><path d="M24 0V-84C24 -104 88 -104 88 -84V0Z" fill={GN} stroke={CR} strokeWidth={8} /><circle cx={74} cy={-40} r={5} fill={YL} /><rect x={64} y={-236} width={38} height={76} fill="#8a3322" /><rect x={58} y={-244} width={50} height={15} fill={NV} />
          {[0, 1, 2, 3, 4].map((i) => { const z = (t * 2 + i / 5) % 1; return <circle key={i} cx={83 + Math.sin(z * 6 + i) * 14 + z * 40} cy={-256 - z * 190} r={(10 + z * 26) * Math.min(1, (1 - z) * 3.5)} fill={CR} opacity={0.75} />; })}</g>
        <path d="M-20 760C300 730 700 744 1000 748S1700 730 1940 752V1100H-20Z" fill={GL} /><path d="M-20 836C400 812 900 830 1300 826S1800 812 1940 828V1100H-20Z" fill={GN} />
        {/* timbunan kayu tersusun kiri tunggul */}
        <g transform="translate(560 936)">{[4, 3, 2].map((n, r) => Array.from({length: n}, (_, i) => { const x = i * 116 + r * 58, y = -r * 98; return <g key={`${r}${i}`} transform={`translate(${x} ${y})`}><circle r={57} fill={BD} /><circle r={48} fill={r % 2 ? CR : YL} />{[34, 21, 9].map((q2) => <circle key={q2} r={q2} fill="none" stroke={RU} strokeWidth={4} />)}{(i + r) % 2 === 0 && <path d="M0 0L44 -14M0 0L-20 40" stroke={RU} strokeWidth={4} strokeLinecap="round" />}</g>; }))}</g>
        {/* tunggul */}
        <g transform={`translate(${SX} 0)`}><ellipse cx={10} cy={948} rx={250} ry={26} fill={NV} opacity={0.5} /><path d={`M-150 ${SY + 6}C-146 830 -168 890 -206 944C-120 960 120 960 214 944C170 890 148 830 152 ${SY + 6}Z`} fill={BK} /><path d={`M152 ${SY + 6}C148 830 170 890 214 944C160 952 110 954 70 954C80 880 78 800 70 ${SY + 6}Z`} fill={BD} /><path d={`M-96 800V880M-60 830V920M-20 790V850M20 850V930M-120 850V900`} stroke={RU} strokeWidth={9} strokeLinecap="round" /><ellipse cy={SY + 4} rx={151} ry={34} fill={YL} />{[110, 74, 40, 14].map((r) => <ellipse key={r} cy={SY + 4} rx={r} ry={r * 0.22} fill="none" stroke={RU} strokeWidth={4} />)}</g>
        {/* kayu: utuh atau terbelah */}
        {!split && <g transform={`translate(${SX + (1 - fresh) * 0} ${SY + 6}) scale(${fresh})`}>{LOG}</g>}
        {split && [-1, 1].map((s) => { const z = Math.min(1, q * 1.5), out = ss((q - 0.62) / 0.36), x = SX + s * (10 + z * 330), y = SY + 6 - Math.sin(z * Math.PI) * 130 + z * z * 214; return <g key={s} transform={`translate(${x} ${y}) rotate(${s * z * 96}) scale(${1 - out})`}><HALF s={s} /></g>; })}
        {split && CHIP.map((c, i) => { const z = q * 1.25; if (z > 1) return null; const x = SX + Math.cos(c.a) * c.v * z, y = SY - 150 + Math.sin(c.a) * c.v * z + 720 * z * z; return y < 960 && <path key={i} transform={`translate(${x} ${y}) rotate(${c.s + z * 600}) scale(${Math.min(1, (1 - z) * 4)})`} d={`M${-c.r} ${c.r * 0.3}L0 ${-c.r * 0.7}L${c.r} ${c.r * 0.2}L0 ${c.r * 0.6}Z`} fill={[YL, CR, RD][i % 3]} />; })}
        {split && q < 0.2 && Array.from({length: 9}, (_, i) => { const a = Math.PI + (i / 8) * Math.PI, r0 = 90 + q * 480, r1 = r0 + 60 * (1 - q * 5); return <path key={i} d={`M${SX + Math.cos(a) * r0} ${SY - 90 + Math.sin(a) * r0}L${SX + Math.cos(a) * r1} ${SY - 90 + Math.sin(a) * r1}`} stroke={CR} strokeWidth={11} strokeLinecap="round" opacity={1 - q * 5} />; })}
        {/* kapak: berputar pada hujung pemegang */}
        <g transform={`translate(0 ${jolt + (split ? ss(q * 5) * 150 : 0) * (1 - ss((q - 0.55) / 0.4))}) rotate(${ang} ${pv.x} ${pv.y})`}>
          <g transform={`translate(${SX} ${SY - 190})`}><path d="M-24 -20C140 -30 300 4 440 22C486 28 500 44 486 60C470 72 450 60 430 54C300 28 140 14 -24 24Z" fill={RD} /><path d="M30 -14C160 -16 300 12 432 30" stroke={CR} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="34 18" />{[330, 362, 394].map((x) => <path key={x} d={`M${x} ${4 + (x - 330) * 0.14}l-7 42`} stroke={YL} strokeWidth={9} strokeLinecap="round" />)}
            <path d="M-46 -46H34C42 -46 44 -38 44 -30V30H14C14 60 30 92 48 110C20 134 -34 134 -62 110C-44 86 -46 50 -46 30Z" fill={NV} /><path d="M48 110C20 134 -34 134 -62 110L-54 94C-30 112 16 112 38 94Z" fill={CR} />{flower(-2, 8, 26, RD, CR)}</g>
        </g>
        {/* tumbuhan rakyat hadapan */}
        {Array.from({length: 15}, (_, i) => { const x = 50 + i * 134, s = wave(t, 2, -i * 0.09) * 5, h = 90 + ((i * 47) % 60); return <g key={i} transform={`translate(${x} 1096) rotate(${s})`}><path d={`M0 0V${-h}`} stroke={NV} strokeWidth={8} strokeLinecap="round" />{[-1, 1].map((k) => [0.3, 0.58].map((v) => <path key={`${k}${v}`} transform={`translate(0 ${-h * v}) scale(${k} 1)`} d="M0 0C14 -30 44 -34 58 -26C48 -4 22 8 0 0Z" fill={v > 0.4 ? GL : NV} />))}{i % 2 ? flower(0, -h - 14, 34, RD, CR, wave(t, 1, i * 0.1) * 14) : <g>{[0, 1, 2, 3].map((k) => <circle key={k} cx={(k % 2 ? 1 : -1) * 11} cy={-h - k * 13} r={9} fill={YL} />)}<circle cy={-h - 52} r={9} fill={YL} /></g>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
