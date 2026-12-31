import {H, mulberry32, TAU, useT, W, wave} from '../lib';

// Cermin gangsa kusam digilap kain: kusam hilang di bawah kain, tumbuh semula sebelum kain kembali.
const CX = 740, CY = 540, R = 330, r = mulberry32(390);
const pos = (t: number) => { const a = TAU * 4 * t, q = 150 + 118 * Math.cos(TAU * t); return [Math.cos(a) * q, Math.sin(a) * q]; };
const N = 400, path = Array.from({length: N}, (_, i) => pos(i / N));
const spots = Array.from({length: 520}, () => { const a = r() * TAU, q = Math.sqrt(r()) * (R - 14), x = Math.cos(a) * q, y = Math.sin(a) * q; let hit = 0, best = 1e9; const hits: number[] = []; path.forEach(([px, py], i) => { const d = Math.hypot(px - x, py - y); if (d < best) { best = d; hit = i; } if (d < 92) hits.push(i / N); }); return {x, y, s: 26 + r() * 34, c: r(), hits: hits.length ? hits : [hit / N], o: 0.35 + r() * 0.4}; });
const motes = Array.from({length: 26}, () => [r() * TAU, r(), r(), 1 + Math.floor(r() * 2)]);
export const K390PolishedMirror: React.FC = () => {
  const t = useT(), [kx, ky] = pos(t), rot = wave(t, 4) * 14 + wave(t, 1) * 8, glow = 0.75 + 0.25 * wave(t, 1, 0.1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="k390b" cx="0.38" cy="0.5" r="0.85"><stop offset="0" stopColor="#7a2f3a" /><stop offset="0.55" stopColor="#4a1a2a" /><stop offset="1" stopColor="#1d0a16" /></radialGradient>
        <radialGradient id="k390m" cx="0.42" cy="0.38" r="0.75"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.3" stopColor="#ffe08a" /><stop offset="0.7" stopColor="#eda93f" /><stop offset="1" stopColor="#b86a1e" /></radialGradient>
        <linearGradient id="k390r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6d58a" /><stop offset="0.45" stopColor="#8f5a22" /><stop offset="0.7" stopColor="#e0ab55" /><stop offset="1" stopColor="#5f3512" /></linearGradient>
        <radialGradient id="k390g"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" /><stop offset="0.45" stopColor="#ffb14f" stopOpacity="0.2" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient>
        <radialGradient id="k390t"><stop offset="0" stopColor="#3f4a35" /><stop offset="0.6" stopColor="#4a4a30" stopOpacity="0.75" /><stop offset="1" stopColor="#4a4a30" stopOpacity="0" /></radialGradient>
        <radialGradient id="k390u"><stop offset="0" stopColor="#5a3a20" /><stop offset="0.6" stopColor="#5a3a20" stopOpacity="0.7" /><stop offset="1" stopColor="#5a3a20" stopOpacity="0" /></radialGradient>
        <linearGradient id="k390k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf6e6" /><stop offset="1" stopColor="#cdb999" /></linearGradient>
        <clipPath id="k390c"><circle r={R} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#k390b)" />
      {Array.from({length: 27}, (_, i) => <path key={i} d={`M${i * 80 - 80} 0L${i * 80 + 60} ${H}`} stroke="#fff" strokeOpacity={i % 2 ? 0.02 : 0.035} strokeWidth={26} />)}
      <g transform={`translate(${CX} ${CY})`}>
        <circle r={760} fill="url(#k390g)" opacity={glow} />
        <ellipse cx={22} cy={34} rx={418} ry={418} fill="#10050c" opacity={0.5} />
        {/* bingkai */}
        <circle r={408} fill="url(#k390r)" /><circle r={396} fill="none" stroke="#ffe9b0" strokeOpacity={0.6} strokeWidth={3} />
        {Array.from({length: 40}, (_, i) => <g key={i} transform={`rotate(${i * 9}) translate(0 -371)`}><path d="M0 -17C13 -6 13 8 0 17C-13 8 -13 -6 0 -17Z" fill="#6d3f16" /><circle cy={-1} r={5.5} fill="#ffe6a4" opacity={0.55 + 0.45 * wave(t, 2, -i / 40)} /></g>)}
        <circle r={R + 12} fill="#5a3213" /><circle r={R} fill="url(#k390m)" />
        <g clipPath="url(#k390c)">
          {Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + t * 22.5})`} d="M-9 0L-34 -420H34L9 0Z" fill="#fffdf0" opacity={0.22} />)}
          {[120, 190, 262].map((q) => <circle key={q} r={q} fill="none" stroke="#fff6d2" strokeOpacity={0.35} strokeWidth={3} />)}
          <circle r={74} fill="#fffef4" /><circle r={104} fill="#fffbe0" opacity={0.5} />
          {spots.map((s, i) => { const since = Math.min(...s.hits.map((h) => (((t - h) % 1) + 1) % 1)), u = Math.max(0, Math.min(1, (since - 0.24) / 0.5)), o = s.o * u * u * (3 - 2 * u) * 1.35; return o < 0.01 ? null : <circle key={i} cx={s.x} cy={s.y} r={s.s * (0.7 + 0.3 * u)} fill={s.c > 0.5 ? 'url(#k390t)' : 'url(#k390u)'} opacity={o} />; })}
          <path d="M-250 -190A314 314 0 0 1 -60 -308" stroke="#fff" strokeOpacity={0.7} strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
        {/* kain penggilap */}
        <g transform={`translate(${kx} ${ky}) rotate(${rot})`}>
          <path d="M-96 -58Q-60 -104 0 -92Q70 -108 104 -52Q128 4 92 62Q46 110 -14 94Q-84 106 -108 44Q-126 -10 -96 -58Z" fill="#2a1208" opacity={0.38} transform="translate(12 18)" />
          <path d="M-96 -58Q-60 -104 0 -92Q70 -108 104 -52Q128 4 92 62Q46 110 -14 94Q-84 106 -108 44Q-126 -10 -96 -58Z" fill="url(#k390k)" />
          <path d="M-82 -44Q-20 -30 -2 10Q12 48 -8 86M4 -86Q18 -36 -2 10M96 -40Q44 -18 -2 10Q-52 22 -98 34M84 54Q38 40 -2 10" stroke="#a8926f" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
          <path d="M-70 -56Q-14 -46 10 -8M78 -44Q40 -34 16 -8" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d="M-88 -48Q-56 -92 0 -80Q66 -96 94 -46Q114 4 82 54Q42 98 -12 82Q-76 94 -98 38Q-112 -8 -88 -48Z" stroke="#b5473c" strokeWidth={5} strokeDasharray="14 10" fill="none" />
        </g>
        {motes.map(([a, b, c, k], i) => { const u = (t * k + b) % 1, q = 330 + u * 420, o = Math.sin(Math.PI * u) ** 2; return <path key={i} transform={`translate(${Math.cos(a + u * 0.5) * q} ${Math.sin(a + u * 0.5) * q}) scale(${0.5 + c})`} d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z" fill="#ffe2a0" opacity={o * 0.85} />; })}
      </g>
    </svg>
  );
};
