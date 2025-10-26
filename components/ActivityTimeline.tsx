import { ActivityEvent } from "@/data/metrics";
import { AlertTriangle, CheckCircle2, Circle } from "lucide-react";

type ActivityTimelineProps = {
  events: ActivityEvent[];
};

const statusIcon = {
  success: CheckCircle2,
  warning: AlertTriangle,
  neutral: Circle
};

const statusColor = {
  success: "text-emerald-300",
  warning: "text-amber-300",
  neutral: "text-slate-500"
};

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/30">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Operational feed</h2>
          <p className="text-sm text-slate-400">
            Real-time signal from your product surface and GTM pipeline.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700/80"
        >
          View history
        </button>
      </div>
      <div className="mt-6 space-y-5">
        {events.map((event, index) => {
          const Icon = statusIcon[event.status];
          const color = statusColor[event.status];
          return (
            <div
              key={event.id}
              className="relative pb-5 last:pb-0"
            >
              {index < events.length - 1 && (
                <span className="absolute left-[14px] top-5 h-[calc(100%-20px)] w-px bg-slate-800" />
              )}
              <div className="flex gap-4">
                <span className={`mt-1 rounded-full bg-slate-950/80 p-1 ${color}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      {event.title}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {event.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
