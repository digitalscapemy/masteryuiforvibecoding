import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const KEY = 'M960 150A215 215 0 0 1 1062 554L1160 960H760L858 554A215 215 0 0 1 960 150Z';
const r = mulberry32(19), cf = Array.from({length: 34}, () => [r(), r(), r()]);
export const K319KeyholeParty: React.FC = () => {
  const t = useT(), px = wave(t, 1) * 34, L = (d: number) => `translate(${px * d} 0)`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <clipPath id="k319k"><path d={KEY} /></clipPath>
        <linearGradient id="k319d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c4a3d" /><stop offset="1" stopColor="#0a211d" /></linearGradient>
        <linearGradient id="k319b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe7a3" /><stop offset="0.35" stopColor="#c58f33" /><stop offset="0.6" stopColor="#f3cf78" /><stop offset="1" stopColor="#7d5316" /></linearGradient>
        <linearGradient id="k319r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb066" /><stop offset="1" stopColor="#ffe0ae" /></linearGradient>
        <radialGradient id="k319g"><stop offset="0" stopColor="#fff5cf" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
        <linearGradient id="k319s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3a0" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe3a0" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k319d)" />
      {[90, 1310].map((x) => <g key={x} fill="none"><rect x={x} y={90} width={520} height={900} rx={14} stroke="#0a211d" strokeWidth={26} /><rect x={x + 20} y={110} width={480} height={860} rx={10} stroke="#2f6b59" strokeWidth={6} /></g>)}
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 230} 0Q${i * 230 + 40} 540 ${i * 230 - 10} 1080`} stroke="#0a211d" strokeOpacity={0.35} strokeWidth={5} fill="none" />)}
      <rect x={660} y={50} width={600} height={990} rx={110} fill="#05110f" opacity={0.6} transform="translate(12 20)" /><rect x={660} y={44} width={600} height={990} rx={110} fill="url(#k319b)" /><rect x={684} y={68} width={552} height={942} rx={90} fill="none" stroke="#7d5316" strokeWidth={5} />
      {[[960, 98], [960, 994]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={19} fill="#a87324" /><path d={`M${x - 12} ${y - 6}L${x + 12} ${y + 6}`} stroke="#5a3a0d" strokeWidth={6} /></g>)}
      {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${i % 2 ? 1186 : 734} ${i > 1 ? 880 : 200}) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})`} d="M0 90C-20 30 0 0 40 -10C70 -14 76 26 50 30C34 32 30 14 42 10M0 90C10 60 40 50 56 60" stroke="#8a5d1b" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      <path d={KEY} fill="#3b2608" stroke="#5a3a0d" strokeWidth={26} />
      <g clipPath="url(#k319k)">
        <rect x={700} y={100} width={520} height={900} fill="url(#k319r)" />
        <g transform={L(0.25)}><path d="M870 520V330a90 90 0 0 1 180 0V520Z" fill="#8ed0d8" /><path d="M870 520V470Q960 430 1050 480V520Z" fill="#6fae7a" /><path d="M960 240V520M870 400H1050" stroke="#fff3da" strokeWidth={10} /><path d="M870 520V330a90 90 0 0 1 180 0V520Z" fill="none" stroke="#fff3da" strokeWidth={14} /></g>
        <g transform={L(0.4)}>{Array.from({length: 9}, (_, i) => { const x = 700 + i * 62, y = 222 + Math.sin((i / 8) * Math.PI) * 62; return <path key={i} transform={`rotate(${wave(t, 2, i * 0.1) * 8} ${x} ${y})`} d={`M${x - 24} ${y}H${x + 24}L${x} ${y + 58}Z`} fill={['#d8473a', '#2f8f83', '#f4b63c'][i % 3]} />; })}<path d="M676 222Q960 350 1240 222" stroke="#7d3b1c" strokeWidth={4} fill="none" /></g>
        <g transform={L(0.7)}>
          <rect x={690} y={690} width={560} height={330} fill="#b5562f" /><path d="M690 690H1250V720H690Z" fill="#d9774a" />
          <path d="M800 690V610q0 -44 44 -44H1076q44 0 44 44V690Z" fill="#2f8f83" /><rect x={776} y={640} width={368} height={70} rx={24} fill="#3da595" /><rect x={850} y={596} width={76} height={70} rx={14} fill="#f4b63c" transform="rotate(-8 888 630)" /><rect x={990} y={598} width={76} height={68} rx={14} fill="#d8473a" transform="rotate(9 1028 632)" />
        </g>
        {[[862, 440, '#d8473a', 0], [1066, 420, '#2f8f83', 0.3], [1010, 330, '#fff3da', 0.6]].map(([x, y, c, p], i) => { const yy = (y as number) + wave(t, 1, p as number) * 24; return <g key={i} transform={L(1)}><path d={`M${x} ${yy + 60}Q${(x as number) + 16 * wave(t, 1, p as number)} ${yy + 160} ${x} 690`} stroke="#7d3b1c" strokeWidth={3} fill="none" /><ellipse cx={x as number} cy={yy} rx={47} ry={57} fill={c as string} /><ellipse cx={(x as number) - 16} cy={yy - 22} rx={11} ry={17} fill="#fff" opacity={0.6} /></g>; })}
        <g transform={L(1.5)}><ellipse cx={960} cy={880} rx={210} ry={50} fill="#fff3da" /><ellipse cx={960} cy={872} rx={210} ry={50} fill="#fffaf0" /><ellipse cx={905} cy={850} rx={74} ry={18} fill="#2f8f83" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={868 + (i % 3) * 36} cy={i > 2 ? 816 : 838} r={19} fill={i % 2 ? '#e2a24b' : '#c97b34'} />)}
          <path d="M1000 860C980 790 1010 760 1040 760C1072 760 1100 790 1082 860Z" fill="#d8473a" /><path d="M1082 790q46 -4 40 30q-6 24 -38 22" stroke="#d8473a" strokeWidth={11} fill="none" /><path d="M1000 800Q966 780 950 746" stroke="#d8473a" strokeWidth={14} fill="none" strokeLinecap="round" />
          {[0, 1].map((i) => { const p = (t * 2 + i / 2) % 1; return <path key={i} d={`M${1040 + wave(t, 2, i) * 6} ${740 - p * 110}q14 -18 0 -36t0 -36`} stroke="#fff" strokeOpacity={Math.sin(p * Math.PI) * 0.7} strokeWidth={8} fill="none" strokeLinecap="round" />; })}</g>
        {cf.map(([a, b, c], i) => { const p = (b + t) % 1; return <rect key={i} x={-6} y={-4} width={12} height={8} fill={['#d8473a', '#fff', '#2f8f83', '#f4b63c'][i % 4]} transform={`translate(${720 + a * 480 + px * 1.6} ${110 + p * 880}) rotate(${p * 720 + c * 360})`} />; })}
        <circle cx={960} cy={430} r={440} fill="url(#k319g)" opacity={0.34 + 0.12 * wave(t, 2)} />
        <path d={KEY} fill="none" stroke="#3b1c05" strokeOpacity={0.4} strokeWidth={26} />
      </g>
      <path d="M760 960H1160L1500 1080H420Z" fill="url(#k319s)" opacity={0.5 + 0.16 * wave(t, 2)} />
      <circle r={TAU} cx={-40} cy={-40} />
    </svg>
  );
};
