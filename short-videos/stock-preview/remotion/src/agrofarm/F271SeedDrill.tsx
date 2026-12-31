import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Tepat dari atas: traktor merah menarik mesin tabur; tanah bergerak ke bawah, biji jatuh berjarak sama dalam setiap alur dan tertimbus. */
const CX = 1230, NR = 9, RS = 92, PER = 1080, SEED = 60; // jarak biji (bahagi tepat PER)
const rnd = mulberry32(271);
const CL = Array.from({length: 330}, () => ({x: rnd() * W, y: rnd() * PER, r: 3 + rnd() * 11, c: Math.floor(rnd() * 4), a: rnd() * 6}));
const rows = Array.from({length: NR}, (_, i) => CX + (i - (NR - 1) / 2) * RS);
const x0 = rows[0] - RS / 2, x1 = rows[NR - 1] + RS / 2;

export const F271SeedDrill: React.FC = () => {
  const t = useT();
  const dy = t * 2 * PER, m = dy % PER, jx = wave(t, 9) * 1.4, sway = wave(t, 1) * 5;
  const Roll: React.FC<{x: number; y: number; w: number; h: number; n: number; f: string; l: string}> = ({x, y, w, h, n, f, l}) => { const p = h / n, o = (dy * 1) % p, id = `r271${Math.round(x)}${Math.round(y)}`; return <g><clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={w * 0.22} /></clipPath><rect x={x} y={y} width={w} height={h} rx={w * 0.22} fill={f} /><g clipPath={`url(#${id})`}>{Array.from({length: n + 2}, (_, i) => <path key={i} d={`M${x} ${y + (i - 1) * p + o + 12}L${x + w / 2} ${y + (i - 1) * p + o}L${x + w} ${y + (i - 1) * p + o + 12}`} stroke={l} strokeWidth={p * 0.36} fill="none" />)}<rect x={x} y={y} width={w * 0.2} height={h} fill="#fff" opacity={0.12} /><rect x={x + w * 0.75} y={y} width={w * 0.25} height={h} fill="#000" opacity={0.3} /></g></g>; };
  const TY = 640; // garis cakera pembuka
  return (
    <AbsoluteFill style={{background: '#6d5a34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="t271" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff6b52" /><stop offset=".25" stopColor="#d93a30" /><stop offset="1" stopColor="#9d2026" /></linearGradient>
          <linearGradient id="h271" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f1df" /><stop offset="1" stopColor="#c9bd9b" /></linearGradient>
          <linearGradient id="gl271" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bfe8ee" /><stop offset=".5" stopColor="#4e8793" /><stop offset="1" stopColor="#a4d6df" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#7d683c" />
        {/* jalur penanaman bersebelahan yang telah siap bertunas (kiri), jarang supaya ruang teks tenang */}
        {[-1, 0, 1].map((k) => <g key={k} transform={`translate(0 ${m + k * PER})`}>{CL.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.r} ry={c.r * 0.75} transform={`rotate(${c.a * 57} ${c.x} ${c.y})`} fill={['#6b5730', '#8f7848', '#5b4926', '#a08a58'][c.c]} />)}</g>)}
        {Array.from({length: 8}, (_, i) => { const x = x0 - 70 - i * RS; return <g key={i}><rect x={x - 22} y={0} width={44} height={H} fill="#5b4926" opacity={0.42} />{Array.from({length: 11}, (_, j) => { const y = ((j * 120 + (i % 2) * 60 + m) % 1320) - 120 + 0; const yy = (((j * 108 + (i % 2) * 54 + dy) % 1188) + 1188) % 1188 - 54; return <g key={j} transform={`translate(${x} ${yy}) scale(${1 + 0.05 * wave(t, 3, i * 0.1)})`}>{[20, 160, 270].map((a) => <path key={a} d="M0 0C8 -12 24 -16 36 -10C28 2 12 8 0 0Z" fill={a > 200 ? '#a9c957' : '#7fa83f'} transform={`rotate(${a + i * 17 + (j % 2) * 40})`} />)}</g>; })}</g>; })}
        {/* kawasan belum digarap di hadapan mesin: sedikit lebih gelap; belakang: alur tertutup */}
        <rect x={x0} y={0} width={x1 - x0} height={TY} fill="#4d3e20" opacity={0.28} />
        {rows.map((x) => <g key={x}><rect x={x - 17} y={TY} width={34} height={H - TY} fill="#4a3a1c" /><rect x={x - 27} y={TY + 150} width={54} height={H - TY} fill="#93794a" /><rect x={x - 27} y={TY + 150} width={12} height={H} fill="#ad9462" /><path d={`M${x - 30} ${TY}V${H}M${x + 30} ${TY}V${H}`} stroke="#a58c5a" strokeWidth={9} strokeDasharray="36 18" strokeDashoffset={-dy} opacity={0.75} />
          <path d={`M${x} ${TY + 160}V${H}`} stroke="#6b5730" strokeWidth={7} strokeDasharray="24 12" strokeDashoffset={-dy} /></g>)}
        {/* biji di dalam alur terbuka */}
        {rows.map((x, r) => Array.from({length: 4}, (_, j) => { const y = TY + 14 + ((j * SEED + (dy + r * 20)) % (4 * SEED)); return y < TY + 170 && <g key={`${r}${j}`}><ellipse cx={x + 3} cy={y + 4} rx={10} ry={13} fill="#2b2010" opacity={0.6} /><ellipse cx={x} cy={y} rx={10} ry={13} fill="#ffd257" stroke="#b07c17" strokeWidth={2.5} opacity={y > TY + 135 ? Math.max(0, (TY + 170 - y) / 35) : 1} /><ellipse cx={x - 3} cy={y - 4} rx={3} ry={4} fill="#fff3bd" /></g>; }))}
        {/* bayang mesin */}
        <g transform="translate(34 40)" opacity={0.36}><rect x={x0 - 4} y={440} width={x1 - x0 + 8} height={150} rx={14} fill="#1f1708" /><rect x={CX - 200} y={-60} width={400} height={400} rx={30} fill="#1f1708" /></g>
        {/* cakera pembuka dan roda penekan */}
        {rows.map((x, i) => <g key={x} transform={`translate(${jx * 0.6} 0)`}><path d={`M${x} 560V${TY + 156}`} stroke="#3a3f3a" strokeWidth={13} /><ellipse cx={x} cy={TY - 14} rx={9} ry={44} fill="#dfe6e2" stroke="#3a3f3a" strokeWidth={4} /><g transform={`translate(0 ${(i % 2) * 6})`}><Roll x={x - 17} y={TY + 120} w={34} h={74} n={5} f="#2b2f2b" l="#5a625a" /></g></g>)}
        {/* tolok + tangki benih */}
        <g transform={`translate(${jx} 0)`}>
          <path d={`M${CX} 250L${CX - 150} 470M${CX} 250L${CX + 150} 470M${CX} 240V470`} stroke="#3a3f3a" strokeWidth={22} /><path d={`M${CX} 250L${CX - 150} 470M${CX} 250L${CX + 150} 470`} stroke="#6d766d" strokeWidth={8} />
          <rect x={x0 - 10} y={440} width={x1 - x0 + 20} height={36} rx={8} fill="#3a3f3a" /><rect x={x0 - 4} y={478} width={x1 - x0 + 8} height={112} rx={14} fill="url(#t271)" /><rect x={x0 + 6} y={486} width={x1 - x0 - 12} height={12} rx={6} fill="#ff9c86" opacity={0.7} />
          {rows.map((x, i) => <g key={x}><rect x={x - 37} y={502} width={74} height={74} rx={12} fill="#7c1a20" /><rect x={x - 31} y={508} width={62} height={62} rx={9} fill="#e8b33a" />{Array.from({length: 12}, (_, k) => <circle key={k} cx={x - 22 + (k % 4) * 15 + wave(t, 11, k * 0.13 + i * 0.07) * 1.6} cy={517 + Math.floor(k / 4) * 20 + wave(t, 13, k * 0.21) * 1.6} r={8} fill={k % 3 ? '#ffd257' : '#c98f22'} />)}<path d={`M${x - 31} 512a9 9 0 0 1 9 -4h44`} stroke="#fff" strokeWidth={4} opacity={0.4} fill="none" /></g>)}
          <Roll x={x0 - 66} y={456} w={48} h={150} n={9} f="#2b2f2b" l="#5a625a" /><Roll x={x1 + 18} y={456} w={48} h={150} n={9} f="#2b2f2b" l="#5a625a" />
        </g>
        {/* traktor dari atas */}
        <g transform={`translate(${jx} ${wave(t, 13) * 1.2})`}>
          <Roll x={CX - 214} y={40} w={84} h={230} n={10} f="#23262a" l="#50565c" /><Roll x={CX + 130} y={40} w={84} h={230} n={10} f="#23262a" l="#50565c" /><path d={`M${CX - 140} 156H${CX + 140}`} stroke="#3a3f3a" strokeWidth={36} />
          <g transform={`translate(${sway * 0.2} 0)`}><Roll x={CX - 150} y={-190} w={56} h={130} n={7} f="#23262a" l="#50565c" /><Roll x={CX + 94} y={-190} w={56} h={130} n={7} f="#23262a" l="#50565c" /></g>
          <path d={`M${CX - 66} -220H${CX + 66}L${CX + 76} 40H${CX - 76}Z`} fill="url(#t271)" /><path d={`M${CX - 48} -220V40M${CX + 48} -220V40`} stroke="#7c1a20" strokeWidth={5} /><circle cx={CX + 26} cy={-24} r={15} fill="#23262a" /><circle cx={CX + 26} cy={-24} r={8} fill="#6d766d" />
          <path d={`M${CX - 128} 50C${CX - 200} 40 ${CX - 214} 80 ${CX - 208} 200L${CX - 124} 214ZM${CX + 128} 50C${CX + 200} 40 ${CX + 214} 80 ${CX + 208} 200L${CX + 124} 214Z`} fill="url(#t271)" />
          <rect x={CX - 118} y={34} width={236} height={206} rx={26} fill="url(#h271)" stroke="#8f835f" strokeWidth={4} /><rect x={CX - 94} y={54} width={188} height={120} rx={14} fill="none" stroke="#b3a67f" strokeWidth={5} /><path d={`M${CX - 112} 40Q${CX} 8 ${CX + 112} 40L${CX + 96} 14H${CX - 96}Z`} fill="url(#gl271)" /><rect x={CX - 100} y={206} width={40} height={18} rx={6} fill="#ffb13d" /><rect x={CX + 60} y={206} width={40} height={18} rx={6} fill="#ffb13d" />
          <circle cx={CX + 82} cy={78} r={14} fill={wave(t, 10) > 0 ? '#ffc25a' : '#d6791c'} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
