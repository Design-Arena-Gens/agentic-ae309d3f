import { TrendPoint } from "@/data/metrics";

type TrendChartProps = {
  title: string;
  subtitle: string;
  points: TrendPoint[];
  valuePrefix?: string;
};

export function TrendChart({
  title,
  subtitle,
  points,
  valuePrefix = "$"
}: TrendChartProps) {
  const maxValue = Math.max(...points.map((point) => point.value));
  const minValue = Math.min(...points.map((point) => point.value));
  const range = maxValue - minValue || 1;

  const pathData = points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * 100;
      const y = 100 - ((point.value - minValue) / range) * 100;
      return `${index === 0 ? "M" : "L"} ${x},${y}`;
    })
    .join(" ");

  const areaData = `${pathData} L 100,100 L 0,100 Z`;

  return (
    <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-950/80 p-6 shadow-lg shadow-slate-950/30">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>
      <div className="mt-6">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-48 w-full rounded-xl bg-slate-950 p-4"
        >
          <defs>
            <linearGradient
              id="chartGradient"
              x1="0"
              x2="0"
              y1="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d={areaData}
            fill="url(#chartGradient)"
            strokeWidth={0}
          />
          <path
            d={pathData}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map((point, index) => {
            const x = (index / (points.length - 1)) * 100;
            const y = 100 - ((point.value - minValue) / range) * 100;
            return (
              <circle
                key={point.label}
                cx={x}
                cy={y}
                r={1.4}
                fill="#38bdf8"
              />
            );
          })}
        </svg>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
        <span className="font-semibold text-slate-200">
          {valuePrefix}
          {(points[points.length - 1]?.value ?? 0).toLocaleString()}
        </span>
        <div className="flex gap-4">
          {points.map((point) => (
            <div key={point.label} className="flex flex-col items-center">
              <span className="font-semibold text-slate-200">
                {valuePrefix}
                {point.value.toLocaleString()}
              </span>
              <span>{point.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
