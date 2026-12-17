import React, { useState } from 'react';

export interface BarDatum {
  label: string;
  value: number;
  color?: string;
}

export function BarChart({
  data,
  height = 170,
  defaultColor = '#0F172A',
}: {
  data: BarDatum[];
  height?: number;
  defaultColor?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="w-full">
      <div className="flex items-end gap-2.5" style={{ height }}>
        {data.map((d, i) => {
          const pct = Math.max(4, Math.round((d.value / max) * 100));
          return (
            <div
              key={d.label}
              className="relative flex-1 flex flex-col items-center justify-end h-full group"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {hovered === i && (
                <div className="absolute -top-7 z-10 rounded bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white shadow whitespace-nowrap">
                  {d.label}: {d.value}
                </div>
              )}
              <div
                className="w-full max-w-[36px] rounded-t-md transition-all duration-200"
                style={{
                  height: `${pct}%`,
                  backgroundColor: d.color || defaultColor,
                  opacity: hovered === null || hovered === i ? 1 : 0.65,
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-2.5 border-t border-slate-100 pt-2">
        {data.map((d) => (
          <div key={d.label} className="flex-1 text-center text-[11px] font-medium text-slate-500 truncate">
            {d.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export interface DonutDatum {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({ data, size = 140 }: { data: DonutDatum[]; size?: number }) {
  const total = data.reduce((acc, d) => acc + d.value, 0) || 1;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
          {data.map((d) => {
            const dash = (d.value / total) * circumference;
            const el = (
              <circle
                key={d.label}
                cx="70"
                cy="70"
                r={radius}
                fill="transparent"
                stroke={d.color}
                strokeWidth="16"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-offset}
              />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-slate-900">{total}</span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Total</span>
        </div>
      </div>
      <div className="flex-1 space-y-2 w-full">
        {data.map((d) => (
          <div key={d.label} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
              <span className="text-slate-600">{d.label}</span>
            </div>
            <span className="font-semibold text-slate-900">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
