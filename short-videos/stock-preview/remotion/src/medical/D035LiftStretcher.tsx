import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seg = (t: number, a: number, b: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Keratan rentas hospital: lif membawa usungan antara tiga tingkat, pintu terbuka di setiap henti. */
const FL = [800, 500, 200];
export const D035LiftStretcher: React.FC = () => {
  const t = useT();
  const y = 800 - 300 * (seg(t, 0.08, 0.24) + seg(t, 0.4, 0.56) - 2 * seg(t, 0.74, 0.96));
  const dr = (i: number) => i === 0 ? 1 - seg(t, 0.02, 0.08) + seg(t, 0.96, 1) * 0 + (t > 0.95 ? seg(t, 0.95, 1) : 0) : i === 1 ? win(t, 0.24, 0.29, 0.35, 0.4) : win(t, 0.56, 0.61, 0.69, 0.74), sx = 770;
  return (
    <Sv bg="#f7ecd9">
      <defs><G id="sk" v s="0 #bfe0dc, 1 #f7ecd9" /><G id="sh" s="0 #2b4650, .5 #3c5c67, 1 #2b4650" /><G id="cb" v s="0 #fff8e2, 1 #f1ddb2" /><G id="st" s="0 #c3ced0, .5 #eef3f3, 1 #aebcc0" /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <path d="M1450 1080V420H1520V360H1700V420H1780V1080ZM1800 1080V600H1920V1080Z" fill="#a7cdc6" opacity={0.7} />{N(24).map((i) => <rect key={i} x={1480 + (i % 4) * 72} y={460 + Math.floor(i / 4) * 90} width={36} height={46} fill="#dff0ea" opacity={0.8} />)}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${mod(i / 3 + t) * 2300 - 200} ${110 + i * 46}) scale(${0.8 + i * 0.15})`}><path d="M-110 20Q-110 -8 -74 -8Q-58 -44 -14 -34Q22 -64 58 -28Q104 -24 110 20Z" fill="#fff" opacity={0.75} /></g>)}
      <path d="M60 1080V-20H1360V1080Z" fill="#c98f5c" /><path d="M84 1080V-20H1336V1080Z" fill="#fbf4e6" />
      {FL.map((f, i) => { const c = ['#cfe8df', '#fbdcc0', '#cfe0ef'][i], c2 = ['#8cc7b2', '#f0ab78', '#92b8da'][i]; return (
        <g key={i} transform={`translate(0 ${f})`}>
          <path d="M84 -240H640V0H84Z" fill={c} /><path d="M920 -240H1336V0H920Z" fill={c} /><path d="M84 -70H640V0H84ZM920 -70H1336V0H920Z" fill={c2} opacity={0.55} /><path d="M84 -76H640V-68H84ZM920 -76H1336V-68H920Z" fill="#fff" opacity={0.9} />
          <path d="M60 0H1360V26H60Z" fill="#a9713f" /><path d="M60 0H1360V7H60Z" fill="#e6b27e" />
          {[250, 480, 1120].map((x) => <g key={x}><path d={`M${x} -240V-222`} stroke="#6b7f80" strokeWidth={5} /><path d={`M${x - 44} -210Q${x} -240 ${x + 44} -210Z`} fill="#4a666c" /><path d={`M${x - 44} -209L${x - 130} -4H${x + 130}L${x + 44} -209Z`} fill="#fff6cf" opacity={0.28} /></g>)}
          {i === 0 && <g><path d="M130 0V-56Q130 -70 146 -70H300Q316 -70 316 -56V0H296V-24H150V0Z" fill="#e8895a" /><path d="M130 -60V-126Q130 -138 144 -138H302Q316 -138 316 -126V-60Z" fill="#f2a071" /><path d="M222 -138V-64" stroke="#c96f42" strokeWidth={4} /><path d="M560 0L550 -58H606L596 0Z" fill="#b5653a" />{[-34, -12, 12, 34].map((q, k) => <path key={k} d={`M578 -56Q${578 + q * 0.5} -120 ${578 + q * 1.4 + 3 * wave(t, 2, k / 4)} -150Q${578 + q * 1.2 + 14} -100 578 -56Z`} fill={k % 2 ? '#3f9a72' : '#5fb98b'} />)}<rect x={370} y={-176} width={130} height={80} fill="#fff" stroke="#4a666c" strokeWidth={6} /><path d="M380 -104L420 -150L448 -120L466 -138L490 -104Z" fill="#8cc7b2" /><path d="M980 0V-90H1240V0Z" fill="#fff" stroke="#8cc7b2" strokeWidth={5} /><path d="M966 -104H1254V-88H966Z" fill="#c98f5c" /><path d={plus(1110, -46, 26)} fill="#2a9c78" /><rect x={1160} y={-150} width={64} height={44} rx={5} fill="#33525b" /></g>}
          {i === 1 && <g><path d="M120 0V-80M380 0V-60" stroke="#6b7f80" strokeWidth={10} /><rect x={110} y={-72} width={290} height={26} rx={8} fill="#fff" /><path d="M200 -72H396Q404 -96 380 -98H210Z" fill="#6fb6a6" /><rect x={124} y={-92} width={66} height={22} rx={10} fill="#fff" /><path d="M430 0V-190M412 -190h36" stroke="#6b7f80" strokeWidth={6} /><path d="M404 -186h24v40q-12 14 -24 0z" fill="#8fd6ea" /><rect x={494} y={-190} width={110} height={72} rx={8} fill="#26434c" /><path d="M502 -154h26l8 -22l13 42l9 -20h38" pathLength={1} stroke="#6dffb8" strokeWidth={4} fill="none" strokeDasharray=".5 .5" strokeDashoffset={-t * 6} /><path d="M1000 0V-130H1080V0ZM1100 0V-130H1180V0Z" fill="#fff" stroke="#f0ab78" strokeWidth={5} /><path d="M1018 -100h44M1018 -66h44M1118 -100h44M1118 -66h44" stroke="#f0ab78" strokeWidth={6} /></g>}
          {i === 2 && <g><path d="M250 0V-20H330V0ZM276 -20V-60H304V-20Z" fill="#6b7f80" /><rect x={130} y={-82} width={330} height={24} rx={10} fill="#4b8fb8" /><path d="M300 -240V-190" stroke="#6b7f80" strokeWidth={9} /><path d="M220 -170Q300 -216 380 -170Z" fill="#e9f0f2" stroke="#6b7f80" strokeWidth={4} /><path d="M226 -168L170 -84H430L374 -168Z" fill="#fffbd8" opacity={0.55 + 0.15 * wave(t, 2)} /><rect x={520} y={-120} width={86} height={104} rx={8} fill="#e9f0f2" /><path d="M534 -100h58M534 -76h58M534 -52h58" stroke="#92b8da" strokeWidth={9} /><path d="M980 -190H1280V-96H980Z" fill="#dff1fb" stroke="#fff" strokeWidth={9} /><path d="M1130 -190V-96" stroke="#fff" strokeWidth={6} /><path d="M1010 0V-50H1240V0Z" fill="#92b8da" /></g>}
        </g>); })}
      <path d="M0 826H1920V1080H0Z" fill="#a87b58" /><path d="M0 826H1920V846H0Z" fill="#7fb58c" /><path d="M0 930Q480 900 960 934T1920 920V1080H0Z" fill="#8c6244" /><path d="M0 1020Q500 990 1000 1024T1920 1010V1080H0Z" fill="#6f4b35" />{L(40, 4, (r, i) => <ellipse key={i} cx={r() * 1920} cy={870 + r() * 200} rx={5 + r() * 16} ry={4 + r() * 8} fill="#fff" opacity={0.13} />)}
      <rect x={640} y={-20} width={280} height={1100} fill="url(#sh)" />{N(28).map((i) => <path key={i} d={`M640 ${i * 40}H664M896 ${i * 40}H920`} stroke="#54747f" strokeWidth={5} />)}<path d="M690 -20V1080M870 -20V1080" stroke="#22383f" strokeWidth={7} />
      <path d={`M744 -20V${y - 250}M796 -20V${y - 250}`} stroke="#c9d4d6" strokeWidth={5} /><rect x={650} y={860 - (y - 200) * 0.9} width={30} height={150} rx={5} fill="#8b4f3c" />
      <g transform={`translate(${sx} ${y})`}><path d="M-60 -262H60V-240H-60Z" fill="#8fa3a8" /><rect x={-108} y={-246} width={216} height={252} rx={8} fill="#8fa3a8" /><rect x={-98} y={-234} width={196} height={230} fill="url(#cb)" /><rect x={-60} y={-234} width={120} height={9} fill="#fff" /><path d="M-98 -120H98" stroke="#c9a869" strokeWidth={6} />
        <path d="M-62 -14L36 -74M62 -14L-36 -74" stroke="#5b7379" strokeWidth={8} /><rect x={-86} y={-90} width={172} height={20} rx={7} fill="#2a9c78" /><rect x={-80} y={-104} width={160} height={16} rx={7} fill="#fff" /><rect x={-78} y={-122} width={48} height={22} rx={10} fill="#fff" stroke="#cfd9da" strokeWidth={2} /><path d="M-8 -106V-70M44 -106V-70" stroke="#f08a3c" strokeWidth={9} /><circle cx={-64} cy={-11} r={11} fill="#2b3d43" /><circle cx={64} cy={-11} r={11} fill="#2b3d43" /><path d="M78 -90V-204M62 -204H92" stroke="#7b9196" strokeWidth={5} /><g transform={`translate(66 -202) rotate(${3 * wave(t, 4)})`}><path d="M-11 0h22v36q-11 12 -22 0z" fill="#8fd6ea" /></g></g>
      {FL.map((f, i) => { const o = dr(i), here = Math.abs(y - f) < 4; return <g key={i}><path d={`M640 ${f - 246}H662V${f}H640ZM898 ${f - 246}H920V${f}H898ZM640 ${f - 262}H920V${f - 240}H640Z`} fill="#d9e2e3" /><rect x={662} y={f - 240} width={118 * (1 - o)} height={240} fill="url(#st)" opacity={0.5} /><rect x={898 - 118 * (1 - o)} y={f - 240} width={118 * (1 - o)} height={240} fill="url(#st)" opacity={0.5} /><circle cx={750} cy={f - 251} r={6} fill={here ? '#5cffa0' : '#5b7379'} /><path d={`M772 ${f - 246}l9 -12l9 12z`} fill={here ? '#ffb04a' : '#5b7379'} /></g>; })}
    </Sv>
  );
};
