import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Roda pedati kayu besar berpusing pada gandar di hadapan dinding tanah liat bercat; bayang jejari bergerak pada dinding. */
const rnd = mulberry32(267);
const C = {x: 1290, y: 560}, R = 400, N = 12;
const PATCH = Array.from({length: 46}, () => ({x: rnd() * W, y: rnd() * 900, rx: 60 + rnd() * 220, ry: 24 + rnd() * 90, a: rnd() * 60 - 30, c: Math.floor(rnd() * 4)}));
const CRACK = Array.from({length: 12}, () => { let x = rnd() * W, y = rnd() * 820, d = `M${x} ${y}`; for (let i = 0; i < 7; i++) { x += (rnd() - 0.4) * 46; y += rnd() * 34; d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; });
const grain = (seed: number, x: number, w: number, y0: number, y1: number, n: number) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const X = x + r() * w, a = y0 + r() * (y1 - y0) * 0.6, l = (y1 - y0) * (0.15 + r() * 0.35); return `M${X.toFixed(1)} ${a.toFixed(1)}q${(r() * 5 - 2.5).toFixed(1)} ${(l / 2).toFixed(1)} 0 ${l.toFixed(1)}`; }).join(''); };
const SPOKE = 'M-15 -92C-22 -160 -20 -250 -13 -346H13C20 -250 22 -160 15 -92Z';
const arc = (r0: number, r1: number, a0: number, a1: number) => { const p = (r: number, a: number) => `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; return `M${p(r0, a0)}A${r0} ${r0} 0 0 1 ${p(r0, a1)}L${p(r1, a1)}A${r1} ${r1} 0 0 0 ${p(r1, a0)}Z`; };
const STRAW = Array.from({length: 130}, () => ({x: rnd() * W, y: 960 + rnd() * 110, a: rnd() * 180, l: 24 + rnd() * 60, c: Math.floor(rnd() * 3)}));

export const F267CartWheel: React.FC = () => {
  const t = useT();
  const rot = t * 180; // 6 jejari setiap loop; corak 60° berulang
  const Wheel: React.FC<{sh?: boolean}> = ({sh}) => (
    <g>
      {Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / N})`}><path d={SPOKE} fill={sh ? '#4a1f12' : ['#b9713a', '#c98246'][i % 2]} stroke={sh ? 'none' : '#3f1e0e'} strokeWidth={5} />{!sh && <><path d={grain(30 + (i % 2), -9, 18, -335, -100, 9)} stroke="#6b371a" strokeWidth={2.4} fill="none" opacity={0.7} /></>}</g>)}
      {Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><path d={arc(R, R - 62, -0.518, 0.518)} fill={sh ? '#4a1f12' : i % 2 ? '#a5602f' : '#a5602f'} stroke={sh ? 'none' : '#3f1e0e'} strokeWidth={5} />{!sh && <>{[-0.4, -0.18, 0.05, 0.3].map((a, k) => <path key={k} d={arc(R - 14 - k * 11, R - 17 - k * 11, a - 0.1, a + 0.16)} fill="#6b371a" opacity={0.7} />)}<path d={arc(R - 6, R - 12, -0.5, 0.5)} fill="#e6a866" opacity={0.65} />{[-0.44, 0.44].map((a) => <circle key={a} cx={Math.sin(a) * (R - 31)} cy={-Math.cos(a) * (R - 31)} r={7} fill="#2a1a14" />)}</>}</g>)}
      <circle r={R + 9} fill="none" stroke={sh ? '#4a1f12' : '#3c3634'} strokeWidth={19} />
      {!sh && Array.from({length: 24}, (_, i) => <circle key={i} cy={-R - 9} r={5} fill="#8d8078" transform={`rotate(${i * 15 + 7})`} />)}
      <circle r={104} fill={sh ? '#4a1f12' : '#8f4f26'} stroke={sh ? 'none' : '#3f1e0e'} strokeWidth={6} />
      {!sh && <><circle r={92} fill="none" stroke="#3c3634" strokeWidth={14} /><circle r={62} fill="#b56d38" stroke="#3f1e0e" strokeWidth={5} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -44V-58" stroke="#6b371a" strokeWidth={4} transform={`rotate(${i * 30})`} />)}</>}
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#d9764a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="w267" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0a273" /><stop offset=".5" stopColor="#dd7f50" /><stop offset="1" stopColor="#a94d2c" /></linearGradient>
          <linearGradient id="g267" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c08a55" /><stop offset="1" stopColor="#6d4123" /></linearGradient>
          <linearGradient id="sun267" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stopColor="#ffe5b0" stopOpacity=".5" /><stop offset=".6" stopColor="#ffe5b0" stopOpacity="0" /></linearGradient>
          <linearGradient id="hl267" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe7ba" stopOpacity=".4" /><stop offset=".45" stopColor="#ffe7ba" stopOpacity="0" /><stop offset="1" stopColor="#2a0f05" stopOpacity=".45" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w267)" />
        {PATCH.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} transform={`rotate(${p.a} ${p.x} ${p.y})`} fill={['#f7b78a', '#c76539', '#e89163', '#b8552f'][p.c]} opacity={0.17} />)}
        {CRACK.map((d, i) => <path key={i} d={d} stroke="#8a3d20" strokeWidth={2.6} fill="none" opacity={0.5} />)}
        {/* bahagian bawah dinding dicat putih */}
        <path d="M0 760C300 750 700 772 1000 758C1400 750 1700 768 1920 756V960H0Z" fill="#f4e2c8" opacity={0.86} /><path d="M0 760C300 750 700 772 1000 758C1400 750 1700 768 1920 756" stroke="#fff4e0" strokeWidth={6} fill="none" />
        {/* jalur corak rakyat */}
        <path d={Array.from({length: 33}, (_, i) => `M${i * 60} 726L${i * 60 + 30} 690L${i * 60 + 60} 726Z`).join('')} fill="#2f6f73" /><path d="M0 736H1920M0 680H1920" stroke="#2f6f73" strokeWidth={6} />
        {/* bayang pada dinding */}
        <g transform={`translate(${C.x + 88} ${C.y + 62}) scale(1.02)`} opacity={0.42}><g transform={`rotate(${rot})`}><Wheel sh /></g></g>
        <path d="M0 948C400 938 1300 946 1920 940V1080H0Z" fill="url(#g267)" />
        {/* penyokong gandar */}
        <g><path d={`M${C.x - 170} 980L${C.x - 30} ${C.y + 10}H${C.x + 40}L${C.x + 190} 980H${C.x + 120}L${C.x + 6} ${C.y + 130}L${C.x - 100} 980Z`} fill="#5b2f17" stroke="#2c140a" strokeWidth={6} /><path d={`M${C.x - 120} 860H${C.x + 140}`} stroke="#2c140a" strokeWidth={38} /><path d={`M${C.x - 118} 858H${C.x + 138}`} stroke="#7c4422" strokeWidth={26} /></g>
        <ellipse cx={C.x + 30} cy={985} rx={330} ry={24} fill="#2a1207" opacity={0.6} />
        <g transform={`translate(${C.x} ${C.y})`}><g transform={`rotate(${rot})`}><Wheel /></g><circle r={R + 18} fill="url(#hl267)" /><circle r={34} fill="#3c3634" stroke="#1c1412" strokeWidth={5} /><circle r={18} fill="#8d8078" /><path d="M-8 -52L8 -52L6 52L-6 52Z" fill="#2a211d" /><path d={`M-${R * 0.93} -160A${R + 6} ${R + 6} 0 0 1 -160 -${R * 0.93}`} stroke="#ffeac4" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" /></g>
        {/* kendi tanah + tali */}
        <g transform="translate(700 962)"><ellipse cx={20} cy={8} rx={130} ry={18} fill="#2a1207" opacity={0.5} /><path d="M-90 -60C-90 -150 -40 -170 -34 -206H34C40 -170 90 -150 90 -60C90 0 50 12 0 12C-50 12 -90 0 -90 -60Z" fill="#8a3f22" stroke="#3f1e0e" strokeWidth={5} /><path d="M-78 -74C-76 -130 -40 -150 -28 -190" stroke="#e79a6a" strokeWidth={13} fill="none" strokeLinecap="round" /><ellipse cy={-208} rx={46} ry={12} fill="#3f1a0c" stroke="#b9633a" strokeWidth={7} /><path d={Array.from({length: 9}, (_, i) => `M${-76 + i * 18} -84l9 -16l9 16`).join('')} stroke="#f4e2c8" strokeWidth={5} fill="none" /></g>
        {STRAW.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${Math.cos((s.a * Math.PI) / 180) * s.l} ${Math.sin((s.a * Math.PI) / 180) * s.l * 0.3}`} stroke={['#f0c778', '#d79f4c', '#8a5a2c'][s.c]} strokeWidth={4} strokeLinecap="round" />)}
        <rect width={W} height={H} fill="url(#sun267)" opacity={0.9 + 0.1 * wave(t, 1)} />
        {/* bayang daun palma bergoyang di kiri atas */}
        <g opacity={0.2} transform={`rotate(${wave(t, 1) * 3} 0 0)`}>{[14, 34, 54, 74].map((a, i) => <g key={i} transform={`translate(-40 -40) rotate(${a + wave(t, 2, i * 0.13) * 2})`}><path d="M0 0Q300 -40 600 40" stroke="#6b2a14" strokeWidth={9} fill="none" />{Array.from({length: 15}, (_, k) => { const x = 90 + k * 34, y = -28 + ((k - 6) ** 2) * 0.55; return <path key={k} d={`M${x} ${y}Q${x + 54} ${y - 60} ${x + 100} ${y - 66}Q${x + 60} ${y - 24} ${x} ${y}ZM${x} ${y}Q${x + 60} ${y + 40} ${x + 106} ${y + 70}Q${x + 40} ${y + 60} ${x} ${y}Z`} fill="#6b2a14" />; })}</g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
