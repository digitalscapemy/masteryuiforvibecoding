import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Usungan berhenti relatif di tengah; koridor (jubin, lampu, pintu) mara ke arah penonton. */
export const D006StretcherCorridor: React.FC = () => {
  const t = useT(), vx = 960, vy = 430, z = (d: number) => 1 / d;
  const pr = (x: number, y: number, d: number): [number, number] => [vx + x * z(d), vy + y * z(d)];
  const F = 620, C = -520, S = 1050, n = 16, m = mod(t * 8);
  return (
    <Sv bg="#e7f3f0">
      <defs><R id="end" s="0 #fff, .5 #f2fffb .8, 1 #f2fffb 0" /><G id="fl" v s="0 #f4fbf9, 1 #b6d3cd" /><G id="wl" s="0 #a5cbc3, 1 #e4f3ef" /><G id="wr" s="0 #e4f3ef, 1 #9fc7bf" /><G id="cl" v s="0 #c9dfda, 1 #f7fcfb" /><G id="sheet" v s="0 #fff, 1 #cfe2e6" /><G id="mat" v s="0 #3bb08e, 1 #1d7a63" /><R id="sh" s="0 #35605a .55, 1 #35605a 0" /></defs>
      <path d={P([pr(-S, F, 0.55), pr(S, F, 0.55), pr(S, F, 9), pr(-S, F, 9)])} fill="url(#fl)" /><path d={P([pr(-S, C, 0.45), pr(S, C, 0.45), pr(S, C, 9), pr(-S, C, 9)])} fill="url(#cl)" />
      <path d={P([pr(-S, C, 0.45), pr(-S, F, 0.45), pr(-S, F, 9), pr(-S, C, 9)])} fill="url(#wl)" /><path d={P([pr(S, C, 0.45), pr(S, F, 0.45), pr(S, F, 9), pr(S, C, 9)])} fill="url(#wr)" />
      {[-0.66, -0.33, 0, 0.33, 0.66].map((u) => <path key={u} d={`M${pr(S * u, F, 0.45).join(' ')}L${pr(S * u, F, 9).join(' ')}`} stroke="#8fb8b0" strokeWidth={2} opacity={0.6} />)}
      {[1, -1].map((s) => <g key={s}><path d={P([pr(S * s, 80, 0.45), pr(S * s, 150, 0.45), pr(S * s, 150, 9), pr(S * s, 80, 9)])} fill="#2f9c80" /><path d={P([pr(S * s, 84, 0.45), pr(S * s, 100, 0.45), pr(S * s, 100, 9), pr(S * s, 84, 9)])} fill="#8fe0c8" /></g>)}
      {N(n).map((i) => { const d = 0.5 + ((n - 1 - i) + (1 - m)) * 0.55, o = Math.min(1, (9 - d) / 2.5); return d > 0 && o > 0 ? (
        <g key={i} opacity={o}>
          <path d={`M${pr(-S, F, d).join(' ')}L${pr(S, F, d).join(' ')}`} stroke="#8fb8b0" strokeWidth={3 / d} opacity={0.6} />
          <path d={P([pr(-210, C, d), pr(210, C, d), pr(210, C, d + 0.26), pr(-210, C, d + 0.26)])} fill="#fff" stroke="#bcd8d2" strokeWidth={3 / d} />
          <path d={P([pr(-190, F, d), pr(190, F, d), pr(190, F, d + 0.26), pr(-190, F, d + 0.26)])} fill="#fff" opacity={0.55} />
        </g>) : null; })}
      {N(6).map((i) => { const d = 0.5 + ((5 - i) + (1 - mod(t * 4))) * 1.1 * 1; return <g key={i} opacity={Math.min(1, Math.max(0, (7 - d) / 2))}>{[1, -1].map((s) => <g key={s}><path d={P([pr(S * s, -300, d), pr(S * s, F, d), pr(S * s, F, d + 0.42), pr(S * s, -300, d + 0.42)])} fill="#74aca0" /><path d={P([pr(S * s, -270, d + 0.03), pr(S * s, F, d + 0.03), pr(S * s, F, d + 0.39), pr(S * s, -270, d + 0.39)])} fill="#f0f8f5" /><path d={P([pr(S * s, -190, d + 0.12), pr(S * s, 40, d + 0.12), pr(S * s, 40, d + 0.26), pr(S * s, -190, d + 0.26)])} fill="#7fc3d4" /></g>)}</g>; })}
      <circle cx={vx} cy={vy} r={210} fill="url(#end)" />
      <g transform={`translate(960 ${640 + 3 * wave(t, 8)})`}>
        <ellipse cx={0} cy={392} rx={430} ry={52} fill="url(#sh)" />
        <path d="M-120 60L-230 372M120 60L230 372M-120 60L200 330M120 60L-200 330" stroke="#6d868c" strokeWidth={18} strokeLinecap="round" /><path d="M-120 60L-230 372M120 60L230 372" stroke="#dbe7e9" strokeWidth={6} strokeLinecap="round" />
        <path d="M-226 340H226" stroke="#8ea6ab" strokeWidth={14} />
        {[-236, 236].map((x) => <g key={x} transform={`translate(${x} 372)`}><path d="M-14 -30H14V6H-14Z" fill="#52676d" /><ellipse rx={17} ry={38} fill="#26363b" /><ellipse rx={7} ry={17} fill="#a9bcc0" /></g>)}
        <path d="M-92 -120H92L250 60H-250Z" fill="url(#mat)" /><path d="M-250 60H250V104Q250 120 232 120H-232Q-250 120 -250 104Z" fill="#17604e" /><path d="M-106 -104H106L236 46H-236Z" fill="url(#sheet)" />
        <path d="M-74 -108Q0 -132 74 -108L88 -76Q0 -56 -88 -76Z" fill="#fff" stroke="#c0d6da" strokeWidth={3} />
        <path d="M-128 -76L-176 -20M128 -76L176 -20" stroke="#dbe7e9" strokeWidth={0} /><path d="M-160 -34H160L170 -20H-170ZM-206 14H206L214 26H-214Z" fill="#f08a3c" /><rect x={-24} y={-38} width={48} height={22} rx={5} fill="#5b6f75" /><rect x={-28} y={8} width={56} height={24} rx={5} fill="#5b6f75" />
        <path d="M-262 70V-6Q-262 -26 -242 -26M262 70V-6Q262 -26 242 -26" stroke="#eef5f6" strokeWidth={14} fill="none" strokeLinecap="round" /><path d={plus(0, 90, 22)} fill="#fff" />
        <path d="M190 -20V-420" stroke="#9db3b8" strokeWidth={10} /><path d="M160 -420H220" stroke="#9db3b8" strokeWidth={9} strokeLinecap="round" />
        <g transform={`translate(162 -416) rotate(${5 * wave(t, 4)})`}><path d="M-34 14Q-36 6 -26 6H26Q36 6 34 14L30 110Q28 132 0 134Q-28 132 -30 110Z" fill="#e8fbff" opacity={0.9} stroke="#8fbcc7" strokeWidth={3} /><path d="M-32 50H32L30 110Q28 132 0 134Q-28 132 -30 110Z" fill="#8fd6ea" /><path d="M0 134C0 220 -70 260 -60 330" stroke="#8fd6ea" strokeWidth={5} fill="none" /></g>
      </g>
    </Sv>
  );
};
