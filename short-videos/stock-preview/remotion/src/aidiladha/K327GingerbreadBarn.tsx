import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(27), sn = Array.from({length: 70}, () => [r(), r(), 2 + r() * 5, r()]), CN = ['#ef4d5a', '#38b89a', '#f7b93c', '#5aa9e6', '#ff8fb0'];
const ice = {stroke: '#fffdf8', strokeWidth: 9, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
const SheepC: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r: a}) => <g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)}) rotate(${a})`}><path id="b" d="M-70 -6C-92 -14 -84 -50 -60 -48C-52 -80 -10 -84 4 -62C22 -84 60 -72 58 -46C70 -66 104 -58 104 -36C104 -14 84 -6 72 -12C70 6 60 16 46 18V48H26V20H-30V48H-50V16C-62 14 -70 4 -70 -6Z" fill="#7d4320" transform="translate(4 7)" /><path d="M-70 -6C-92 -14 -84 -50 -60 -48C-52 -80 -10 -84 4 -62C22 -84 60 -72 58 -46C70 -66 104 -58 104 -36C104 -14 84 -6 72 -12C70 6 60 16 46 18V48H26V20H-30V48H-50V16C-62 14 -70 4 -70 -6Z" fill="#c9783c" /><path d="M-60 -8C-74 -18 -70 -38 -54 -38C-46 -66 -10 -70 2 -52C18 -70 48 -62 48 -40M-56 6C-36 14 20 14 44 6" {...ice} strokeWidth={7} /><path d="M-36 -30a12 12 0 1 1 14 12M4 -28a12 12 0 1 1 14 12M-18 0a10 10 0 1 1 12 10" {...ice} strokeWidth={6} /><circle cx={84} cy={-38} r={5} fill="#4a2410" /></g>;
export const K327GingerbreadBarn: React.FC = () => {
  const t = useT(), o = Math.pow(0.5 + 0.5 * wave(t, 1, -0.1), 1.5), X = 1230;
  const roofL = [[-430, -330], [-330, -520], [0, -640], [330, -520], [430, -330]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k327s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7a3b8" /><stop offset="1" stopColor="#fff0d8" /></linearGradient><linearGradient id="k327g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d98a4a" /><stop offset="1" stopColor="#b3622b" /></linearGradient><radialGradient id="k327l"><stop offset="0" stopColor="#ffe7a0" /><stop offset="1" stopColor="#ffc25a" stopOpacity="0" /></radialGradient>
        <pattern id="k327p" width={40} height={40} patternUnits="userSpaceOnUse"><circle cx={8} cy={12} r={2.4} fill="#8a4519" opacity={0.4} /><circle cx={29} cy={30} r={2} fill="#f2b77e" opacity={0.6} /><circle cx={31} cy={7} r={1.6} fill="#8a4519" opacity={0.35} /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#k327s)" />
      {[[260, 210, 1], [700, 130, 0.7], [1760, 170, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 24} ${y}) scale(${s})`} fill="#fff" opacity={0.75}><circle r={52} /><circle cx={56} cy={12} r={42} /><circle cx={-58} cy={14} r={40} /><rect x={-96} y={10} width={194} height={44} rx={22} /></g>)}
      <path d="M0 800Q400 700 900 790T1920 740V1080H0Z" fill="#ffd9d2" /><path d="M0 890Q500 820 1000 880T1920 860V1080H0Z" fill="#fffaf2" />
      {/* pokok lolipop */}
      {[[250, 870, 1], [560, 840, 0.72], [1800, 860, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 2})`}><rect x={-13} y={-300} width={26} height={310} rx={12} fill="#fffdf8" /><path d={Array.from({length: 9}, (_, k) => `M-13 ${-10 - k * 24}L13 ${-26 - k * 24}`).join('')} stroke="#ef4d5a" strokeWidth={9} /><circle cy={-370} r={130} fill={['#ff8fb0', '#f7b93c', '#38b89a'][i]} /><g transform={`translate(0 -370) rotate(${t * 360 * (i % 2 ? -1 : 1)})`}><path d={'M' + Array.from({length: 60}, (_, k) => { const q = (k / 59) * TAU * 2.6, R = 8 + (k / 59) * 106; return `${(Math.cos(q) * R).toFixed(1)} ${(Math.sin(q) * R).toFixed(1)}`; }).join('L')} stroke="#fffdf8" strokeWidth={20} fill="none" strokeLinecap="round" /></g><path d="M-92 -424A112 112 0 0 1 -30 -478" stroke="#fff" strokeOpacity={0.8} strokeWidth={13} fill="none" strokeLinecap="round" /></g>)}
      <g transform={`translate(${X} 920)`}>
        <ellipse cy={6} rx={500} ry={36} fill="#e8b9b0" opacity={0.8} />
        {/* serombong + asap gula */}
        {[0, 1, 2, 3, 4].map((i) => { const p = (t * 2 + i / 5) % 1; return <circle key={i} cx={240 + p * 70 + wave(t, 2, i / 5) * 12} cy={-690 - p * 190} r={(24 + p * 50) * Math.min(1, p * 6)} fill="#ffd3df" opacity={0.85 * (1 - p)} />; })}
        <rect x={200} y={-690} width={82} height={170} fill="#b3622b" /><path d="M186 -690H296V-668q-14 22 -28 0t-28 0t-28 0t-26 0Z" fill="#fffdf8" />
        <path d={`M-400 0V-340L${roofL.map((p) => p.join(' ')).join('L')}L400 -340V0Z`} fill="url(#k327g)" /><path d={`M-400 0V-340L${roofL.map((p) => p.join(' ')).join('L')}L400 -340V0Z`} fill="url(#k327p)" />
        <path d="M-380 -14V-330M380 -14V-330M-380 -14H-170M170 -14H380" {...ice} />{Array.from({length: 6}, (_, i) => <g key={i}><path d={`M-366 ${-60 - i * 46}q24 -20 48 0t48 0`} {...ice} strokeWidth={6} /><path d={`M270 ${-60 - i * 46}q24 -20 48 0t48 0`} {...ice} strokeWidth={6} /></g>)}
        <path d={`M-470 -300L${roofL.map((p) => [p[0] * 1.06, p[1] - 28].join(' ')).join('L')}L470 -300`} stroke="#8a4519" strokeWidth={66} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M-470 -306L${roofL.map((p) => [p[0] * 1.06, p[1] - 36].join(' ')).join('L')}L470 -306`} stroke="#fffdf8" strokeWidth={50} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {roofL.slice(0, -1).map((p, i) => { const q = roofL[i + 1]; return Array.from({length: 4}, (_, k) => { const u = (k + 0.5) / 4, x = (p[0] + (q[0] - p[0]) * u) * 1.06, y = p[1] + (q[1] - p[1]) * u - 36, dr = 34 + 18 * wave(t, 1, k * 0.21 + i * 0.3); return <g key={`${i}${k}`}><rect x={x - 11} y={y} width={22} height={dr + 24} rx={11} fill="#fffdf8" /><circle cx={x + 14} cy={y - 6} r={17} fill={CN[(i * 4 + k) % 5]} /><circle cx={x + 9} cy={y - 12} r={5} fill="#fff" opacity={0.9} /></g>; }); })}
        {/* tingkap loteng */}
        <circle cy={-440} r={66} fill="#ffe08a" /><circle cy={-440} r={150} fill="url(#k327l)" opacity={0.5 + 0.2 * wave(t, 2)} /><circle cy={-440} r={66} {...ice} strokeWidth={12} /><path d="M0 -504V-376M-64 -440H64" {...ice} />
        {/* pintu berganda */}
        <rect x={-150} y={-290} width={300} height={290} fill="#6b3312" /><rect x={-150} y={-290} width={300} height={290} fill="url(#k327l)" opacity={0.8} /><SheepC x={-6} y={-54 - Math.abs(wave(t, 2)) * 14} s={1.28} r={wave(t, 2) * 4} />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 150} 0) scale(${s * -(1 - o * 0.78)} 1)`}><path d={`M0 -290L150 ${-290 + o * 26}V${o * 22}L0 0Z`} fill="#c06f33" /><path d={`M12 -276L138 ${-276 + o * 24}V${-12 + o * 20}L12 -12ZM12 -276L138 -12M138 -276L12 -12`} {...ice} /><circle cx={128} cy={-140} r={12} fill="#ef4d5a" /></g>)}
        {[-280, 280].map((x) => <g key={x}><rect x={x - 6} y={-10} width={12} height={10} fill="#fff" /><path d={`M${x - 46} 0V-86Q${x - 46} -128 ${x} -128Q${x + 46} -128 ${x + 46} -86V0`} stroke="#fff" strokeWidth={24} fill="none" opacity={0} /></g>)}
        <path d={'M-396 -334' + Array.from({length: 9}, () => 'q44 40 88 0').join('')} stroke="#4fbf9f" strokeWidth={6} fill="none" />{Array.from({length: 17}, (_, i) => { const x = -374 + i * 47, on = 0.5 + 0.5 * wave(t, 4, i * 0.25); return <g key={i}><circle cx={x} cy={-306} r={34} fill={CN[i % 5]} opacity={on * 0.3} /><circle cx={x} cy={-306} r={13} fill={CN[i % 5]} /><circle cx={x - 4} cy={-310} r={4} fill="#fff" opacity={0.4 + on * 0.6} /></g>; })}
      </g>
      <path d="M0 990Q460 920 980 980T1920 950V1080H0Z" fill="#fffdf8" />
      <SheepC x={760} y={940 - Math.abs(wave(t, 2, 0.2)) * 22} s={1.05} r={wave(t, 2, 0.2) * 5} /><SheepC x={420} y={980 - Math.abs(wave(t, 2, 0.6)) * 22} s={0.85} r={wave(t, 2, 0.6) * 5} />
      {[60, 180, 940, 1080, 1700, 1850].map((x, i) => <g key={x} transform={`translate(${x} ${1030 - (i % 2) * 20})`}><path d="M-44 20C-48 -26 48 -26 44 20Z" fill={CN[i % 5]} /><path d="M-26 0Q-18 -10 -4 -12" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} /></g>)}
      {sn.map(([a, b, s, p], i) => { const q = (b + t) % 1; return <circle key={i} cx={a * W + wave(t, 1, p) * 40} cy={-10 + q * 1100} r={s} fill="#fff" opacity={0.85} />; })}<circle r={TAU} cx={-30} cy={-30} />
    </svg>
  );
};
