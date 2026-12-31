import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Infografik garis: carta organisasi kehilangan kotak dari peringkat bawah ke atas, jatuh menimbun, kemudian disusun semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(324), K = '#ff6f61', D = '#2b3350', G = '#c9cede';
type B = {x: number; y: number; w: number; p: number; lv: number; o: number; fx: number; fa: number; fy: number};
const BX: B[] = [];
BX.push({x: 1240, y: 150, w: 210, p: -1, lv: 0, o: 0, fx: 0, fa: 0, fy: 0});
[830, 1240, 1650].forEach((x) => BX.push({x, y: 370, w: 184, p: 0, lv: 1, o: r(), fx: (r() - 0.5) * 240, fa: (r() - 0.5) * 70, fy: 960 - r() * 90}));
[1, 2, 3].forEach((q) => [-134, 0, 134].forEach((d) => BX.push({x: BX[q].x + d, y: 600, w: 112, p: q, lv: 2, o: r(), fx: (r() - 0.5) * 160, fa: (r() - 0.5) * 120, fy: 1000 - r() * 60})));
export const W324OrgChart: React.FC = () => {
  const t = useT();
  const st = BX.map((b) => { if (!b.lv) return {f: 0, b: 1, y: b.y, x: b.x, a: 0}; const s = b.lv === 2 ? 0.07 + b.o * 0.26 : 0.36 + b.o * 0.14, q = Math.max(0, (t - s) / 0.1), e = Math.min(1, q), bounce = q > 1 ? Math.abs(Math.sin((q - 1) * 5)) * Math.exp(-(q - 1) * 3) * 50 : 0, k = ss((t - (b.lv === 1 ? 0.68 : 0.76) - b.o * 0.06) / 0.12); return {f: e, b: k, x: b.x + b.fx * e * (1 - k), y: b.y + ((b.fy - b.y) * e * e - bounce) * (1 - k), a: b.fa * e * (1 - k)}; });
  return (
    <AbsoluteFill style={{background: '#fbf8f3'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#fbf8f3" />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 50} 0V1080`} stroke="#ece6dc" strokeWidth={2} />)}{Array.from({length: 22}, (_, i) => <path key={i} d={`M0 ${i * 50}H1920`} stroke="#ece6dc" strokeWidth={2} />)}
      <path d="M560 1030H1920" stroke={D} strokeWidth={8} strokeLinecap="round" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${590 + i * 76} 1034l-26 30`} stroke={D} strokeWidth={4} opacity={0.4} />)}
      {/* garis penghubung */}
      {BX.map((b, i) => { if (b.p < 0) return null; const q = BX[b.p], on = 1 - (st[i].f > 0 ? 1 - ss((st[i].b - 0.8) / 0.2) : 0), po = 1 - (st[b.p].f > 0 ? 1 - ss((st[b.p].b - 0.8) / 0.2) : 0), y0 = q.y + 58, y1 = b.y - (b.lv === 1 ? 52 : 46), m = (y0 + y1) / 2, l = Math.abs(b.x - q.x) + y1 - y0; return <g key={i} fill="none" strokeLinejoin="round"><path d={`M${q.x} ${y0}V${m}H${b.x}V${y1}`} stroke={G} strokeWidth={4} strokeDasharray="8 10" /><path d={`M${q.x} ${y0}V${m}H${b.x}V${y1}`} stroke={on * po > 0.99 ? D : K} strokeWidth={6} strokeDasharray={`${l} ${l}`} strokeDashoffset={l * (1 - Math.min(on, po))} /></g>; })}
      {BX.map((b, i) => <rect key={i} x={b.x - b.w / 2} y={b.y - 46} width={b.w} height={92} rx={14} fill="none" stroke={G} strokeWidth={4} strokeDasharray="8 10" />)}
      {BX.map((b, i) => { const s = st[i], down = s.f > 0 && s.b < 0.95, h = b.lv === 0 ? 116 : b.lv === 1 ? 104 : 92, c = down ? K : D; return <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a + (b.lv ? 0 : 1.4 * wave(t, 3))})`}><rect x={-b.w / 2} y={-h / 2} width={b.w} height={h} rx={15} fill={down ? '#ffe3dd' : '#ffffff'} stroke={c} strokeWidth={6} />
        {b.lv === 2 ? <g><circle cy={-12} r={17} fill="none" stroke={c} strokeWidth={5} />{i % 3 === 0 ? <circle cy={-12} r={6} fill={c} /> : i % 3 === 1 ? <path d="M-7 -12H7M0 -19V-5" stroke={c} strokeWidth={5} /> : <path d="M0 -21V-12L7 -6" stroke={c} strokeWidth={5} fill="none" />}<path d="M-32 26H32" stroke={c} strokeWidth={6} strokeLinecap="round" opacity={0.6} /></g>
          : <g><rect x={-b.w / 2 + 20} y={-26} width={52} height={52} rx={b.lv ? 12 : 26} fill={b.lv ? 'none' : K} stroke={b.lv ? c : K} strokeWidth={5} />{b.lv === 1 && <path d={['M-54 12V0M-44 12V-10M-34 12V-4', 'M-58 0H-32M-44 -12V12', 'M-58 8L-46 -8L-34 8'][i - 1]} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />}{b.lv === 0 && <path d="M-72 0l9 10 16 -20" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}<path d={`M${-b.w / 2 + 90} -11H${b.w / 2 - 22}M${-b.w / 2 + 90} 13H${b.w / 2 - 46}`} stroke={c} strokeWidth={7} strokeLinecap="round" opacity={0.65} /></g>}</g>; })}
    </svg></AbsoluteFill>
  );
};
