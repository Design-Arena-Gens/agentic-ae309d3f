import { Metric } from "@/data/metrics";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

type MetricCardProps = {
  metric: Metric;
};

const trendIcon = {
  up: ArrowUpRight,
  down: ArrowDownRight
};

export function MetricCard({ metric }: MetricCardProps) {
  const Icon = trendIcon[metric.trend];
  const isPositive = metric.trend === "up";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/40">
      <p className="text-sm font-medium text-slate-400">{metric.label}</p>
      <div className="mt-3 flex items-baseline justify-between">
        <span className="text-3xl font-semibold tracking-tight">
          {metric.value}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
            isPositive
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-rose-500/15 text-rose-300"
          }`}
        >
          <Icon className="h-4 w-4" />
          {Math.abs(metric.change).toFixed(1)}%
        </span>
      </div>
    </div>
  );
}
