import { Lightbulb, Target, TrendingUp } from "lucide-react";

const insights = [
  {
    id: "insight-1",
    icon: TrendingUp,
    title: "Expansion pipeline",
    detail: "Top 10 accounts are tracking 28% above forecast — consider accelerating champion enablement."
  },
  {
    id: "insight-2",
    icon: Lightbulb,
    title: "Activation spotlight",
    detail: "Onboarding completion rate jumped +12% after the new guided flows shipped last week."
  },
  {
    id: "insight-3",
    icon: Target,
    title: "Retention play",
    detail: "Usage drops for cohort Q3-23 within the first 14 days. Launch lifecycle playbook to reduce churn risk."
  }
];

export function InsightsPanel() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/30">
      <h2 className="text-lg font-semibold text-white">Focus insights</h2>
      <p className="text-sm text-slate-400">
        Align product signals with GTM motions so teams know where to act.
      </p>
      <div className="mt-6 space-y-4">
        {insights.map(({ id, icon: Icon, title, detail }) => (
          <article
            key={id}
            className="flex items-start gap-4 rounded-2xl border border-slate-800/60 bg-slate-950/50 p-4 transition hover:border-slate-700 hover:bg-slate-900/60"
          >
            <span className="rounded-xl bg-sky-500/15 p-2 text-sky-300">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-300">
                {detail}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
