import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Gouache malam: rubah berjalan menyusur alur ladang dibajak, kabus rendah, bulan sabit tebal. */
export const G0119FoxFurrows: React.FC = () => {
  const t = useT(), k = 6, S = 120, sc = 1.45, tr = (S / 0.6) * k * sc, b = wave(t, k * 2) * 3, OR = '#e0702a', DK = '#a5431a';
  const ly = (sp: number, per: number, n: (Q: number, m: number) => React.ReactNode) => { const D = tr * sp, Q = D / Math.max(1, Math.round(D / per)); return <g transform={`translate(${-((t * D) % Q)} 0)`}>{Array.from({length: Math.ceil(W / Q) + 2}, (_, m) => <g key={m} transform={`translate(${(m - 0.3) * Q} 0)`}>{n(Q, m)}</g>)}</g>; };
  const leg = (X: number, p: number, h: boolean, c: string) => { const [dx, dy] = gait(t * k + p, S, 32, 0.6), fx = X + dx, fy = dy - 6, [kx, ky] = ik(X, -112 + b, fx, fy - 18, 58, 54, h ? 1 : -1); return <g key={X + p}><path d={tube([X, -112 + b, kx, ky, fx, fy - 14, fx + 6, fy], h ? [30, 14, 9, 9] : [22, 13, 9, 9])} fill={c} /><path d={tube([(kx * 2 + fx) / 3, (ky * 2 + fy) / 3, fx, fy - 14, fx + 6, fy], [11, 9.5, 9.5])} fill="#2a1a22" /></g>; };
  return (
    <AbsoluteFill style={{background: '#16244a'}}><Svg>
      <defs>{lg('s', [[0, '#0d1a40'], [0.6, '#2a4a86'], [1, '#6f8fc0']])}{rg('mg', [[0, '#fff3cf', 0.6], [1, '#fff3cf', 0]])}{rg('fg', [[0, '#b9cdee', 0.75], [1, '#b9cdee', 0]])}{lg('fd', [[0, '#3a3a66'], [1, '#1a1838']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {R(4, 90, (r, i) => <circle key={i} cx={r() * W} cy={r() * 480} r={1 + r() * 2.4} fill="#fff" opacity={0.45 + 0.45 * wave(t, 2, r())} />)}<circle cx={1420} cy={240} r={320} fill="url(#mg)" /><path d="M1420 130A110 110 0 1 0 1520 290A92 92 0 0 1 1420 130Z" fill="#fff0c0" />
      {ly(0.1, 900, (Q) => <path d={`M0 560C${Q * 0.2} 480 ${Q * 0.4} 500 ${Q * 0.5} 540S${Q * 0.85} 500 ${Q} 560V700H0Z`} fill="#223a70" />)}{ly(0.18, 420, (Q, m) => <g>{[0.1, 0.34, 0.6, 0.86].map((u, i) => <g key={u}><path d={`M${Q * u - 5} 640V560H${Q * u + 5}V640Z`} fill="#101c3f" /><ellipse cx={Q * u} cy={540} rx={34 + (i % 2) * 14} ry={54 + (i % 3) * 12} fill="#1a2c5a" /></g>)}{m < 0 ? null : null}</g>)}
      <path d="M0 620H1920V1080H0Z" fill="url(#fd)" />
      {[640, 668, 704, 750].map((y, i) => <path key={y} d={`M0 ${y}C400 ${y - 14} 900 ${y + 12} 1920 ${y - 8}V${y + 14 + i * 6}C900 ${y + 26 + i * 6} 400 ${y + i * 6} 0 ${y + 14 + i * 6}Z`} fill={i % 2 ? '#4a4878' : '#55558a'} opacity={0.75} />)}
      {[0, 1].map((i) => <ellipse key={i} cx={((i / 2 + t) % 1) * 3400 - 740} cy={690} rx={860} ry={70} fill="url(#fg)" opacity={0.8 * Math.sin(((i / 2 + t) % 1) * Math.PI)} />)}
      <path d="M0 800C500 776 1200 816 1920 790V1080H0Z" fill="#2b2650" />{ly(0.8, 240, (Q) => <g><path d={sm([0, 850, Q * 0.18, 816, Q * 0.34, 822, Q * 0.5, 846, Q * 0.7, 820, Q * 0.86, 826, Q, 850, Q, 890, 0, 890], true, 0.12)} fill="#3a3264" /><path d={`M${Q * 0.14} 822q${Q * 0.1} -10 ${Q * 0.2} 2M${Q * 0.64} 826q${Q * 0.1} -10 ${Q * 0.2} 2`} stroke="#8f86c0" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
      <g transform={`translate(880 952) scale(${sc})`}><ellipse cx={-20} cy={6} rx={200} ry={15} fill="#0c0a22" opacity={0.5} />{leg(96, 0.25, false, DK)}{leg(-96, 0, true, DK)}
        <g transform={`translate(0 ${b})`}><path d={tube([-120, -126, -190, -110 + wave(t, 3) * 8, -280, -90 + wave(t, 3, -0.1) * 14, -350, -96 + wave(t, 3, -0.2) * 20], [15, 36, 38, 6])} fill={OR} /><path d={tube([-290, -90 + wave(t, 3, -0.12) * 15, -350, -96 + wave(t, 3, -0.2) * 20], [35, 5])} fill="#fff3df" /><path d={sm([-132, -130, -90, -158, -10, -148, 60, -164, 112, -150, 120, -110, 80, -78, 10, -84, -60, -84, -124, -88])} fill={OR} /><path d={sm([-120, -88, -40, -82, 40, -84, 100, -84, 112, -110, 60, -98, -30, -98])} fill="#fff3df" opacity={0.9} /><path d="M-120 -146C-80 -160 -10 -152 60 -168" stroke="#ffb06a" strokeWidth={7} fill="none" strokeLinecap="round" />
          <g transform={`rotate(${wave(t, k, 0.1) * 2 + 4} 110 -150)`}><path d="M112 -210L100 -270L146 -224ZM142 -218L154 -272L176 -214Z" fill={OR} /><path d="M108 -250L102 -268L124 -244ZM150 -250L154 -270L164 -240Z" fill="#2a1a22" /><path d={sm([86, -150, 96, -200, 130, -226, 170, -216, 200, -190, 246, -166, 250, -156, 200, -146, 150, -130, 116, -110])} fill={OR} /><path d={sm([140, -164, 190, -170, 248, -160, 200, -144, 150, -130, 116, -112, 110, -130])} fill="#fff3df" /><circle cx={249} cy={-162} r={8} fill="#1a1018" /><path d="M164 -192l18 4" stroke="#1a1018" strokeWidth={9} strokeLinecap="round" /><circle cx={176} cy={-191} r={2.4} fill="#fff" /></g></g>
        {leg(112, 0.75, false, OR)}{leg(-112, 0.5, true, OR)}</g>
      <path d="M0 950C500 930 1200 970 1920 944V1080H0Z" fill="#1d1a3c" />{ly(1.15, 330, (Q) => <g><path d={sm([0, 1000, Q * 0.2, 956, Q * 0.36, 962, Q * 0.5, 994, Q * 0.72, 958, Q * 0.88, 966, Q, 1000, Q, 1090, 0, 1090], true, 0.12)} fill="#28234e" />{[0.3, 0.8].map((u) => <path key={u} d={`M${Q * u} 980q-10 -30 -24 -40m24 40q0 -34 6 -54m-6 54q10 -26 26 -34`} stroke="#5f6f9a" strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>)}
      {[0, 1].map((i) => <ellipse key={i} cx={(1 - ((i / 2 + t) % 1)) * 3400 - 740} cy={960} rx={800} ry={80} fill="url(#fg)" opacity={0.5 * Math.sin(((i / 2 + t) % 1) * Math.PI)} />)}
    </Svg></AbsoluteFill>
  );
};
