import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const pop = (t: number, a: number, b: number, w = 0.05) => { const m = mod(t); return m < b ? back((m - a) / w) * (m > a ? 1 : 0) : 1 - es((m - b) / w); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const art = (t: number) => {
return <><defs><LG id="bg" c={['#0d0b2b', '#1d0f45', '#0a1a44']} x2={1} /><RG id="a" c={['rgba(60,120,255,.95)', 'rgba(60,100,255,0)']} /><RG id="b" c={['rgba(255,60,180,.9)', 'rgba(255,60,180,0)']} /><LG id="g" c={['rgba(255,255,255,.34)', 'rgba(255,255,255,.1)']} x2={1} /><LG id="g2" c={['rgba(140,170,255,.6)', 'rgba(255,90,200,.42)']} x2={1} /><LG id="e" c={['rgba(255,255,255,.9)', 'rgba(255,255,255,.1)', 'rgba(255,255,255,.5)']} x2={1} /><LG id="sw" x2={1} y2={0} c={['rgba(255,255,255,0)', 'rgba(255,255,255,.35)', 'rgba(255,255,255,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />
<circle cx={560 + 90 * wave(t, 1)} cy={720 + 60 * wave(t, 1, 0.25)} r={440} fill="url(#a)" /><circle cx={1360 + 90 * wave(t, 1, 0.4)} cy={520 + 70 * wave(t, 1, 0.1)} r={430} fill="url(#b)" />
{[0, 2, 1].map((i) => { const m = i === 1, l = pop(t, [0.02, 0.35, 0.68][i], [0.27, 0.6, 0.93][i], 0.06), w = m ? 440 : 390, h = m ? 680 : 590, x = 960 + (i - 1) * 470 - w / 2, y = (m ? 250 : 320) - 34 * l, sx = lerp(-300, w + 100, mod(t * 1 + i * 0.33 + 0.1) * 1.0 / 0.5); return <g key={i} transform={`translate(${x} ${y})`}><Sf x={0} y={0} w={w} h={h} r={40} d={50} dy={40} o={0.4} c="#050318" /><clipPath id={'c' + i}><rect width={w} height={h} rx={40} /></clipPath><B x={0} y={0} w={w} h={h} r={40} f={m ? 'url(#g2)' : 'url(#g)'} /><g clipPath={`url(#c${i})`}><path d={`M${sx} 0h120l-160 ${h}h-120Z`} fill="url(#sw)" /></g><B x={1.5} y={1.5} w={w - 3} h={h - 3} r={39} stroke="url(#e)" strokeWidth={3} />
{i === 0 && <circle cx={76} cy={84} r={32} fill="#9db7ff" />}{i === 1 && <path d={star(80, 86, 42, 20, 5)} fill="#fff" />}{i === 2 && <path d="M76 46L114 68V106L76 128L38 106V68Z" fill="#ff9be0" />}<B x={140} y={66} w={170} h={18} r={9} f="#fff" /><B x={140} y={98} w={110} h={11} r={5} f="#ffffff80" />
<g transform="translate(44 170)">{[1, 0.72, 0.86].slice(0, 3).map((q, j) => <B key={j} x={j * 74} y={0} w={60} h={74} r={14} f="#fff" opacity={j <= i ? 0.95 : 0.22} />)}</g>
<path d={`M44 282H${w - 44}`} stroke="#ffffff50" strokeWidth={2} />{Array.from({length: m ? 6 : 4}, (_, j) => { const on = j < 2 + i * 2 || m; return <g key={j} transform={`translate(60 ${322 + j * 42})`} opacity={on ? 1 : 0.35}><circle r={13} fill={on ? (m ? '#fff' : '#ffffff60') : '#ffffff30'} /><path d="M-6 0l4 5l8 -9" fill="none" stroke={m ? '#7a3cff' : '#fff'} strokeWidth={3.5} strokeLinecap="round" /><B x={30} y={-6} w={[220, 180, 250, 160, 210, 190][j]} h={11} r={5} f="#ffffffaa" /></g>; })}
<B x={44} y={h - 106} w={w - 88} h={66} r={33} f={m ? '#fff' : '#ffffff28'} /><B x={w / 2 - 60} y={h - 80} w={120} h={13} r={6} f={m ? '#7a3cff' : '#fff'} /></g>; })}</>;
};

export const U0212PricingTrio = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
