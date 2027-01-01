import React from 'react';
import {H, TAU, useT, W} from '../lib';
import {ease, mix, seq, Sv} from './P0601StartCorral';

const CO = 16, RO = 9, CW = W / CO, RH = 132;
/** Kerusi grandstand kosong melipat bergelombang, corak penuh. */
export const P0633GrandstandSeats: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#0e2a47">
      <defs><linearGradient id="st" x1="0" x2="0" y1="0" y2="1"><stop offset={0} stopColor="#dfe7ee" /><stop offset={1} stopColor="#a9b8c6" /></linearGradient></defs>
      {seq(RO, (j) => { const y = j * RH - 50; return (
        <g key={j}>
          <rect y={y} width={W} height={RH} fill={mix('#8499ac', '#c5d1dc', j / RO)} /><rect y={y + RH - 22} width={W} height={22} fill="#5d7387" /><rect y={y + RH - 24} width={W} height={4} fill="#eef4f9" />
          {seq(CO + 1, (i) => {
            const x = i * CW - (j % 2 ? CW / 2 : 0), d = Math.hypot(i - (j % 2 ? 0.5 : 0) - 7.5, (j - 4) * 1.15), k = ease(0.5 + 0.62 * Math.sin(TAU * (2 * t - d * 0.115))), a = (i + j * 3) % 7 === 0 ? '#ff8a2b' : (i * 2 + j) % 9 === 0 ? '#ffd35c' : '#1f6fbe', w = CW * 0.74, x0 = x + (CW - w) / 2, by = y + 14, sy = y + 74, sh = 8 + 34 * k;
            return (
              <g key={i}>
                <path d={`M${x0 - 4} ${sy + 46}V${sy - 8}M${x0 + w + 4} ${sy + 46}V${sy - 8}`} stroke="#33475a" strokeWidth={8} />
                <path d={`M${x0} ${sy}V${by + 16}Q${x0} ${by} ${x0 + 16} ${by}H${x0 + w - 16}Q${x0 + w} ${by} ${x0 + w} ${by + 16}V${sy}Z`} fill={a} /><path d={`M${x0 + 10} ${by + 9}H${x0 + w - 10}`} stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
                {seq(3, (q) => <path key={q} d={`M${x0 + w * (0.28 + q * 0.22)} ${by + 20}v26`} stroke={mix(a, '#07182c', 0.4)} strokeWidth={6} strokeLinecap="round" />)}
                {/* tapak kerusi: k=1 terbuka, k=0 berlipat naik */}
                <path d={`M${x0 + 2} ${sy - 30 * (1 - k)}H${x0 + w - 2}L${x0 + w + 5 * k} ${sy + sh * k}H${x0 - 5 * k}Z`} fill={mix(a, '#ffffff', 0.12 + 0.3 * k)} /><path d={`M${x0 - 5 * k} ${sy + sh * k}H${x0 + w + 5 * k}V${sy + sh * k + 11}H${x0 - 5 * k}Z`} fill={mix(a, '#07182c', 0.38)} />
                <path d={`M${x0 - 8} ${sy + sh * k + 12}H${x0 + w + 8}V${sy + 48}H${x0 - 8}Z`} fill="#0a2036" opacity={0.25 * k} />
                <path d={`M${x0 - 9} ${sy - 10}h10v8h-10ZM${x0 + w - 1} ${sy - 10}h10v8h-10Z`} fill="#22323f" />
              </g>);
          })}
        </g>); })}
      <rect width={W} height={H} fill="#0e2a47" opacity={0.05} />
    </Sv>
  );
};
