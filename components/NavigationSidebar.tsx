import { Gauge, Layers, LineChart, Settings, Users } from "lucide-react";
import Link from "next/link";

const primaryLinks = [
  { href: "/dashboard", label: "Overview", icon: Gauge },
  { href: "/dashboard/accounts", label: "Accounts", icon: Users },
  { href: "/dashboard/pipeline", label: "Pipeline", icon: Layers },
  { href: "/dashboard/analytics", label: "Analytics", icon: LineChart }
];

export function NavigationSidebar() {
  return (
    <aside className="hidden w-64 flex-col border-r border-slate-900/80 bg-slate-950/80 p-6 lg:flex">
      <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
          IF
        </span>
        InsightFlow
      </Link>
      <nav className="mt-10 space-y-6 text-sm text-slate-400">
        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-slate-500">
            Workspace
          </p>
          <ul className="space-y-1">
            {primaryLinks.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 font-medium text-slate-300 transition hover:bg-slate-900/80 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-wider text-slate-500">
            Administration
          </p>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 font-medium text-slate-300 transition hover:bg-slate-900/80 hover:text-white"
          >
            <Settings className="h-4 w-4" />
            Settings
          </button>
        </div>
      </nav>
      <div className="mt-auto rounded-2xl border border-slate-900 bg-slate-900/80 p-4">
        <p className="text-xs uppercase tracking-wider text-slate-500">
          Usage
        </p>
        <div className="mt-2 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">API credits</span>
            <span className="text-slate-100">78%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800">
            <div className="h-full w-[78%] rounded-full bg-sky-500" />
          </div>
        </div>
      </div>
    </aside>
  );
}
