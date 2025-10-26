import { Bell, Search } from "lucide-react";
import Image from "next/image";

export function TopBar() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-900/80 bg-slate-950/60 px-6 py-5 backdrop-blur">
      <div className="relative hidden sm:flex sm:w-72">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          placeholder="Search metrics, teams, docs..."
          className="w-full rounded-xl border border-transparent bg-slate-900/80 py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
        />
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative rounded-full border border-slate-900/60 bg-slate-900/60 p-2 text-slate-400 transition hover:text-slate-100"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-emerald-400" />
        </button>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-100">Ava Collins</p>
          <p className="text-xs text-slate-500">Growth Strategy</p>
        </div>
        <Image
          src="https://avatars.githubusercontent.com/u/9919?s=64&v=4"
          alt="Profile avatar"
          width={40}
          height={40}
          className="rounded-full border border-slate-700"
        />
      </div>
    </header>
  );
}
