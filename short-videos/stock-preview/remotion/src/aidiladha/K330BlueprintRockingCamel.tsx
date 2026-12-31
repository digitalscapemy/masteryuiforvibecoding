import {H, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const L = {stroke: '#e8f4ff', strokeWidth: 5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const, D = {...L, strokeWidth: 2.5, strokeOpacity: 0.65} as const, C = {...L, stroke: '#8fc7ff', strokeWidth: 2.5, strokeDasharray: '26 8 4 8', strokeOpacity: 0.8} as const;
const CAMEL = 'M-250 -60C-262 -130 -220 -170 -160 -172C-140 -290 -40 -300 -14 -176C60 -170 130 -160 176 -170C214 -190 204 -270 214 -330C224 -392 262 -420 316 -414C360 -410 408 -392 412 -362C414 -336 370 -328 332 -330C306 -322 300 -250 288 -170C276 -90 236 -40 190 -34L200 130H132L112 -20H-140L-128 130H-196L-214 -20C-236 -26 -248 -40 -250 -60Z';
export const K330BlueprintRockingCamel: React.FC = () => {
  const t = useT(), R = 640, th = wave(t, 2) * 0.13, deg = (th * 360) / TAU, X = 720, G = 880, d = 0.5 - 0.5 * Math.cos(TAU * t), dr = S((0.5 - 0.5 * Math.cos(TAU * (t + 0.35)) - 0.1) / 0.7);
  const tick = (x: number, y: number, a = 45) => <path transform={`translate(${x} ${y}) rotate(${a})`} d="M-12 0H12" {...L} strokeWidth={4} />;
  const rocker = (r: number) => { const q = 0.6; return `M${-Math.sin(q) * r} ${R * -1 + Math.cos(q) * r + R - R}`; };
  void rocker;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k330b" cx="0.4" cy="0.45" r="0.9"><stop offset="0" stopColor="#1f63ad" /><stop offset="1" stopColor="#0d3a73" /></radialGradient><pattern id="k330g" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#9fd0ff" strokeOpacity={0.16} strokeWidth={1.5} /></pattern><pattern id="k330h" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#9fd0ff" strokeOpacity={0.3} strokeWidth={2} /></pattern><pattern id="k330k" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="#cfe8ff" strokeOpacity={0.4} strokeWidth={3} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k330b)" /><rect width={W} height={H} fill="url(#k330g)" /><rect width={W} height={H} fill="url(#k330h)" /><rect x={36} y={36} width={W - 72} height={H - 72} {...D} strokeWidth={4} />
      {/* garis tanah, paksi dan arka ayunan */}
      <path d={`M150 ${G}H1300`} {...L} /><path d={`M150 ${G + 6}H1300V${G + 34}H150Z`} fill="url(#k330k)" />
      <path d={`M${X} 120V${G + 60}`} {...C} /><path d={`M${X - 330} ${G - R + 80}A340 340 0 0 0 ${X + 330} ${G - R + 80}`} {...C} opacity={0.7} />
      {/* bayang kedudukan melampau */}
      {[-0.13, 0.13].map((q) => <g key={q} transform={`translate(${X + q * R} ${G - R}) rotate(${(q * 360) / TAU})`} opacity={0.22}><path d={CAMEL} transform={`translate(0 ${R - 220})`} {...L} strokeWidth={3} strokeDasharray="10 10" /></g>)}
      <g transform={`translate(${X + th * R} ${G - R}) rotate(${deg})`}>
        <g transform={`translate(0 ${R})`}>
          <path d={`M${-Math.sin(0.62) * R} ${-(R - Math.cos(0.62) * R)}A${R} ${R} 0 0 0 ${Math.sin(0.62) * R} ${-(R - Math.cos(0.62) * R)}`} {...L} strokeWidth={6} /><path d={`M${-Math.sin(0.62) * (R - 34)} ${-(R - Math.cos(0.62) * (R - 34))}A${R - 34} ${R - 34} 0 0 0 ${Math.sin(0.62) * (R - 34)} ${-(R - Math.cos(0.62) * (R - 34))}`} {...L} /><path d={`M${-Math.sin(0.62) * R} ${-(R - Math.cos(0.62) * R)}L${-Math.sin(0.62) * (R - 34)} ${-(R - Math.cos(0.62) * (R - 34))}M${Math.sin(0.62) * R} ${-(R - Math.cos(0.62) * R)}L${Math.sin(0.62) * (R - 34)} ${-(R - Math.cos(0.62) * (R - 34))}`} {...L} />
          {[-160, 166].map((x) => <g key={x}><path d={`M${x} -90V-24`} {...L} strokeWidth={16} strokeOpacity={0.3} /><circle cx={x} cy={-56} r={9} {...L} strokeWidth={4} /></g>)}
          <g transform="translate(0 -196)"><path d={CAMEL} fill="#bfe0ff" fillOpacity={0.14} /><path d={CAMEL} {...L} strokeWidth={7} />
            <path d="M-172 -172C-150 -120 20 -120 40 -172L62 -60Q-60 -26 -192 -60Z" fill="url(#k330k)" /><path d="M-172 -172C-150 -120 20 -120 40 -172L62 -60Q-60 -26 -192 -60Z" {...L} strokeWidth={4} />{[-160, -110, -60, -10, 34].map((x, i) => <path key={x} d={`M${x} ${-52 + (i === 2 ? 10 : i % 4 ? 6 : 0)}v28`} {...L} strokeWidth={4} />)}
            <circle cx={332} cy={-374} r={9} {...L} strokeWidth={4} /><path d="M264 -404Q250 -446 280 -450Q292 -424 288 -412" {...L} /><path d="M226 -340H300M218 -290L296 -282" {...D} /><circle cx={272} cy={-316} r={30} {...L} strokeWidth={4} /><circle cx={272} cy={-316} r={9} fill="#e8f4ff" /><path d="M200 -316H344" {...L} strokeWidth={12} /><path d="M-250 -80Q-300 -50 -286 20M-298 14L-286 44L-272 16" {...L} />
          </g>
        </g>
      </g>
      {/* garis ukur terlukis */}
      <g strokeDasharray="900" ><path d={`M${X - 390} ${G + 80}H${X + 390}`} {...D} strokeWidth={3.5} strokeDasharray={900} strokeDashoffset={900 * (1 - dr)} /></g>{dr > 0.96 && <>{tick(X - 390, G + 80)}{tick(X + 390, G + 80)}</>}<path d={`M${X - 390} ${G + 50}V${G + 100}M${X + 390} ${G + 50}V${G + 100}`} {...D} />
      <path d={`M190 ${G}V250`} {...D} strokeWidth={3.5} strokeDasharray={640} strokeDashoffset={640 * (1 - dr)} />{dr > 0.96 && <>{tick(190, G)}{tick(190, 250)}</>}<path d="M170 250H330" {...D} />
      {/* butiran: skru, pandangan atas, sudut */}
      <g transform="translate(1590 260)"><circle r={132} {...D} strokeWidth={3} /><g transform={`rotate(${t * 360})`}><path d={'M' + Array.from({length: 6}, (_, i) => `${Math.cos((i / 6) * TAU) * 78} ${Math.sin((i / 6) * TAU) * 78}`).join('L') + 'Z'} {...L} /><circle r={36} {...L} /></g><path d="M-160 0H160M0 -160V160" {...C} /></g>
      <path d={`M${X + 166 + th * 40} ${G - 54}Q1240 640 1462 300`} {...D} strokeDasharray="8 8" />
      <g transform="translate(1590 640)" opacity={0.95}><rect x={-170} y={-64} width={340} height={26} rx={13} {...L} strokeWidth={4} /><rect x={-170} y={38} width={340} height={26} rx={13} {...L} strokeWidth={4} />{[-100, 100].map((x) => <rect key={x} x={x - 13} y={-38} width={26} height={76} {...L} strokeWidth={4} />)}<path d="M-210 0H210" {...C} /><path d={`M-170 100H${-170 + 340 * dr}`} {...D} strokeWidth={3.5} />{dr > 0.96 && <>{tick(-170, 100)}{tick(170, 100)}</>}</g>
      <circle cx={-90} cy={-90} r={d} />
    </svg>
  );
};
