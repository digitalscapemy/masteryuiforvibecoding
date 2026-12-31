import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mesin tunai di dinding jalan malam hujan: wang kosong ditarik balik, skrin amaran merah berdenyut. */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const RAIN = (() => { const r = mulberry32(5); return Array.from({length: 150}, () => ({x: r() * 2100, p: r(), k: 5 + Math.floor(r() * 5), l: 40 + r() * 80, o: 0.12 + r() * 0.3})); })();
const TILE = (() => { const r = mulberry32(6); return Array.from({length: 11 * 9}, (_, i) => ({x: (i % 11) * 190 + (Math.floor(i / 11) % 2 ? -95 : 0), y: Math.floor(i / 11) * 102, o: r() * 0.22})); })();
const SPL = (() => { const r = mulberry32(9); return Array.from({length: 40}, () => ({x: r() * W, y: 950 + r() * 120, p: r(), k: 3 + Math.floor(r() * 3)})); })();

export const W204AtmRain: React.FC = () => {
  const t = useT(), out = ss(0.08, 0.3, t) - ss(0.52, 0.68, t), jit = (t > 0.36 && t < 0.52 ? wave(t, 25) * 3 : 0), red = 0.55 + 0.45 * wave(t, 5);
  const L = 150 * out + jit;
  return (
    <AbsoluteFill style={{background: '#0e1230'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor="#2b2f63" /><stop offset="1" stopColor="#11152f" /></linearGradient>
          <linearGradient id="bd" x1="0" x2="1"><stop offset="0" stopColor="#8fa3c4" /><stop offset="0.12" stopColor="#4d5f8a" /><stop offset="0.85" stopColor="#2f3b66" /><stop offset="1" stopColor="#1b2244" /></linearGradient>
          <linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b0f2a" /><stop offset="1" stopColor="#250818" /></linearGradient>
          <linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b7f6e" /><stop offset="0.25" stopColor="#9fe0c2" /><stop offset="1" stopColor="#6cc3a2" /></linearGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#ff2f56" stopOpacity="0.55" /><stop offset="1" stopColor="#ff2f56" stopOpacity="0" /></radialGradient>
          <radialGradient id="cg"><stop offset="0" stopColor="#52e4ff" stopOpacity="0.5" /><stop offset="1" stopColor="#52e4ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2150" /><stop offset="1" stopColor="#080a1c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {TILE.map((b, i) => <rect key={i} x={b.x + 3} y={b.y + 3} width={184} height={96} rx={4} fill={i % 3 ? '#4149a0' : '#0a0d24'} opacity={b.o} />)}
        <rect y={918} width={W} height={162} fill="url(#fl)" /><path d="M0 918H1920" stroke="#5864b0" strokeWidth={5} opacity={0.5} />
        <ellipse cx={610} cy={980} rx={420} ry={90} fill="url(#rg)" opacity={red * 0.8} /><ellipse cx={600} cy={300} rx={760} ry={620} fill="url(#rg)" opacity={red * 0.6} /><ellipse cx={600} cy={90} rx={620} ry={260} fill="url(#cg)" opacity={0.6} />
        <rect x={262} y={72} width={704} height={866} rx={26} fill="#080a1c" opacity={0.6} />
        <rect x={250} y={60} width={690} height={870} rx={26} fill="url(#bd)" />
        <rect x={250} y={60} width={690} height={94} rx={26} fill="#1fd0ee" /><rect x={250} y={124} width={690} height={30} fill="#1595b8" />
        {[0, 1, 2].map((i) => <rect key={i} x={300 + i * 60} y={88} width={42} height={24} rx={6} fill="#e9fdff" opacity={0.9} />)}<rect x={760} y={92} width={140} height={14} rx={7} fill="#e9fdff" opacity={0.6 + 0.3 * wave(t, 3)} />
        <rect x={306} y={196} width={440} height={326} rx={18} fill="#141a38" /><rect x={326} y={216} width={400} height={286} rx={8} fill="url(#sc)" />
        <g transform="translate(526 342)" opacity={0.35 + 0.65 * red}><path d="M0 -92L98 74H-98Z" fill="none" stroke="#ff5470" strokeWidth={17} strokeLinejoin="round" /><rect x={-9} y={-34} width={18} height={56} rx={8} fill="#ff8a9b" /><circle cy={46} r={10} fill="#ff8a9b" /></g>
        {[0, 1, 2].map((i) => <rect key={i} x={366} y={446 + i * 15} width={320 - i * 70} height={7} rx={3} fill="#ff8a9b" opacity={0.5} />)}
        <path d={`M326 ${216 + ((t * 4) % 1) * 270}h400v16h-400z`} fill="#ff8a9b" opacity={0.12} /><path d="M340 230H560L420 488H340Z" fill="#fff" opacity={0.05} />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={266} y={236 + i * 66} width={28} height={36} rx={5} fill="#a7b6d4" /><rect x={758} y={236 + i * 66} width={28} height={36} rx={5} fill="#a7b6d4" /></g>)}
        <rect x={812} y={210} width={96} height={150} rx={10} fill="#1b2244" /><rect x={828} y={268} width={64} height={9} rx={4} fill="#05060f" /><rect x={828} y={226} width={64} height={12} rx={6} fill="#ff5470" opacity={red} />
        <rect x={812} y={392} width={96} height={130} rx={10} fill="#1b2244" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M828 ${416 + i * 26}h64`} stroke="#4d5f8a" strokeWidth={6} />)}
        <path d="M290 560H900L940 700H250Z" fill="#6c7fa8" /><path d="M290 560H900L904 574H286Z" fill="#c4d1ea" />
        {Array.from({length: 12}, (_, i) => { const c = i % 3, q = Math.floor(i / 3), y = 584 + q * 27; return <rect key={i} x={340 + c * 66 - q * 3} y={y} width={56} height={20} rx={5} fill={i === 9 ? '#ff5470' : i === 11 ? '#36c98e' : '#dfe7f6'} />; })}
        {[0, 1, 2].map((i) => <rect key={i} x={548} y={586 + i * 34} width={72} height={24} rx={5} fill={['#ff5470', '#ffc94d', '#36c98e'][i]} />)}
        <rect x={672} y={592} width={206} height={76} rx={10} fill="#46578a" /><path d="M690 612h170M690 630h170M690 648h110" stroke="#8fa3c4" strokeWidth={5} />
        <rect x={330} y={742} width={530} height={64} rx={14} fill="#10142e" /><rect x={356} y={764} width={478} height={16} rx={8} fill="#02030a" />
        <g><path d={`M386 772H804L${812} ${772 + L}H378Z`} fill="url(#nt)" />{L > 30 && <><path d={`M400 ${772 + L - 12}H790`} stroke="#2f7f66" strokeWidth={4} opacity={0.7} /><ellipse cx={595} cy={772 + L * 0.55} rx={62} ry={Math.max(0, L * 0.32)} fill="none" stroke="#2f7f66" strokeWidth={5} />{[430, 740].map((x) => <circle key={x} cx={x} cy={772 + L * 0.55} r={Math.min(13, L * 0.1)} fill="#2f7f66" />)}</>}</g>
        <rect x={340} y={744} width={510} height={24} rx={10} fill="#5a6b99" /><rect x={340} y={744} width={510} height={6} rx={3} fill="#a7b6d4" />
        <circle cx={880} cy={772} r={11} fill={out > 0.5 ? '#ff5470' : '#36c98e'} /><circle cx={880} cy={772} r={30} fill="url(#rg)" opacity={out} />
        {RAIN.map((d, i) => { const u = (d.p + t * d.k) % 1, y = -120 + u * 1280; return <path key={i} d={`M${d.x - u * 130} ${y}l${-d.l * 0.1} ${d.l}`} stroke="#a9c8ff" strokeWidth={2} opacity={d.o} strokeLinecap="round" />; })}
        {SPL.map((s, i) => { const u = (s.p + t * s.k) % 1; return <ellipse key={i} cx={s.x} cy={s.y} rx={4 + u * 30} ry={1 + u * 8} fill="none" stroke="#9fb6ff" strokeWidth={2} opacity={(1 - u) * 0.5} />; })}
      </svg>
      <AbsoluteFill style={{background: 'linear-gradient(90deg,rgba(5,7,20,0) 50%,rgba(5,7,20,.45) 100%)'}} />
    </AbsoluteFill>
  );
};
