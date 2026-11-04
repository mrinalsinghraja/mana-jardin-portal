"use client";

import { useId, useState } from "react";
import { fmt } from "@/lib/stats";

/**
 * Monthly use as a row of glass tanks. Each month's water rises to its level, with a gently moving surface;
 * the optional line is a level mark across the tanks (median or recommended). Values are labelled on the latest
 * and the fullest month; tap or hover any tank for its exact figure.
 */
export function Bars({
  values,
  labels,
  line,
  lineLabel = "median",
  unit = "",
  decimals = 0,
}: {
  values: (number | null)[];
  labels: string[];
  line?: number[];
  lineLabel?: string;
  unit?: string;
  decimals?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState<number | null>(null);

  const W = 360;
  const H = 210;
  const top = 34;
  const bottom = 26;
  const n = values.length;
  const max = Math.max(1, ...values.map((v) => v ?? 0), ...(line ?? [0])) * 1.1;
  const slot = W / n;
  const tw = Math.min(30, slot * 0.64);
  const floorY = H - bottom;
  const y = (v: number) => top + (floorY - top) * (1 - v / max);
  const cx = (i: number) => slot * i + slot / 2;
  const last = n - 1;
  const peak = values.reduce<number>((best, v, i) => (v !== null && (values[best] === null || v > (values[best] ?? -1)) ? i : best), 0);
  const labelled = new Set([last, peak]);
  const desc = values.map((v, i) => `${labels[i]} ${v === null ? "no reading" : fmt(v, decimals) + unit}`).join(", ");

  // One wave, two crests wide, drawn twice the tank width so it can slide without showing an edge.
  const wave = (x: number, w: number, lvl: number) => {
    const a = 2.2;
    const q = w / 2;
    let d = `M${x - w} ${lvl}`;
    for (let k = 0; k < 4; k++) d += ` q${q / 2} ${k % 2 ? a : -a} ${q} 0`;
    return `${d} V${floorY} H${x - w} Z`;
  };

  const show = active !== null && values[active] !== null ? active : null;

  return (
    <div className="tanks" onPointerLeave={() => setActive(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={desc}>
        <defs>
          <linearGradient id={`w${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="w-top" />
            <stop offset="1" className="w-deep" />
          </linearGradient>
          {values.map((_, i) => (
            <clipPath key={i} id={`c${uid}-${i}`}>
              <rect x={cx(i) - tw / 2} y={top - 6} width={tw} height={floorY - top + 6} rx={7} />
            </clipPath>
          ))}
        </defs>

        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={0} x2={W} y1={top + (floorY - top) * f} y2={top + (floorY - top) * f} className="tank-grid" />
        ))}

        {values.map((v, i) => {
          const x = cx(i) - tw / 2;
          const on = show === i;
          return (
            <g key={i} className={`tank${i === last ? " tank-now" : ""}${on ? " tank-on" : ""}`}>
              <rect x={x} y={top - 6} width={tw} height={floorY - top + 6} rx={7} className="tank-glass" />
              {v !== null && (
                <g clipPath={`url(#c${uid}-${i})`}>
                  <g className="tank-rise" style={{ animationDelay: `${i * 70}ms` }}>
                    <path d={wave(x, tw, y(v))} fill={`url(#w${uid})`} className="tank-wave" style={{ animationDelay: `${-i * 400}ms`, ["--tw" as string]: `${tw}px` }} />
                    <line x1={x} x2={x + tw} y1={y(v) + 3} y2={y(v) + 3} className="tank-shine" />
                  </g>
                </g>
              )}
              <rect x={x} y={top - 6} width={tw} height={floorY - top + 6} rx={7} className="tank-rim" />
              {v !== null && labelled.has(i) && (
                <text x={cx(i)} y={top - 14} textAnchor="middle" className="val val-read">{fmt(v, decimals)}</text>
              )}
              {v === null && <text x={cx(i)} y={floorY - 8} textAnchor="middle" className="val">–</text>}
              <text x={cx(i)} y={H - 8} textAnchor="middle" className={i === last ? "lab lab-now" : "lab"}>{labels[i]}</text>
            </g>
          );
        })}

        {line && line.length === n && (
          <polyline points={line.map((v, i) => `${cx(i)},${y(v)}`).join(" ")} className="medline" />
        )}

        {values.map((v, i) => (
          <rect
            key={i}
            x={slot * i}
            y={0}
            width={slot}
            height={H}
            className="tank-hit"
            tabIndex={v === null ? -1 : 0}
            aria-hidden="true"
            onPointerEnter={() => setActive(i)}
            onPointerDown={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          />
        ))}
      </svg>

      {show !== null && (
        <div
          className={`tank-tip${cx(show) / W < 0.22 ? " tip-l" : cx(show) / W > 0.78 ? " tip-r" : ""}`}
          style={{ left: `${(cx(show) / W) * 100}%`, top: `${(y(values[show]!) / H) * 100}%` }}
          role="status"
        >
          <strong>{fmt(values[show], decimals)}{unit}</strong>
          <span>{labels[show]}{line ? ` · ${lineLabel} ${fmt(line[show], decimals)}${unit}` : ""}</span>
        </div>
      )}
    </div>
  );
}
