import { ActivityTimeline } from "@/components/ActivityTimeline";
import { InsightsPanel } from "@/components/InsightsPanel";
import { MetricCard } from "@/components/MetricCard";
import { NavigationSidebar } from "@/components/NavigationSidebar";
import { TopBar } from "@/components/TopBar";
import { keyMetrics, activityFeed, revenueTrend } from "@/data/metrics";
import { TrendChart } from "@/components/TrendChart";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <NavigationSidebar />
      <main className="flex flex-1 flex-col">
        <TopBar />
        <section className="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
          <header>
            <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
              Executive summary
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
              Northstar growth dashboard
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-400">
              Track revenue momentum, product activation, and downstream GTM
              impact in a single, opinionated control center.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {keyMetrics.map((metric) => (
              <MetricCard key={metric.id} metric={metric} />
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)]">
            <TrendChart
              title="Net new revenue"
              subtitle="Trailing six month blended MRR (in thousands)"
              points={revenueTrend}
              valuePrefix="$"
            />
            <InsightsPanel />
          </div>
          <ActivityTimeline events={activityFeed} />
        </section>
      </main>
    </div>
  );
}
