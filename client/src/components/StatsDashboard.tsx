import { WrappedData } from '../../../shared/types';

interface StatsDashboardProps {
  data: WrappedData;
}

export default function StatsDashboard({ data }: StatsDashboardProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-700 bg-slate-900/90 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total commits</p>
          <p className="mt-3 text-4xl font-semibold text-white">{data.totalCommitsThisYear}</p>
          <p className="mt-2 text-sm text-slate-500">Commits captured in the last 12 months</p>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-900/90 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total stars</p>
          <p className="mt-3 text-4xl font-semibold text-white">{data.totalStars}</p>
          <p className="mt-2 text-sm text-slate-500">Across all public repositories</p>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-900/90 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Repositories</p>
          <p className="mt-3 text-4xl font-semibold text-white">{data.totalRepos}</p>
          <p className="mt-2 text-sm text-slate-500">Public repositories owned</p>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-900/90 p-5">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Longest streak</p>
          <p className="mt-3 text-4xl font-semibold text-white">{data.longestStreak}d</p>
          <p className="mt-2 text-sm text-slate-500">Best continuous commit run</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-700 bg-slate-900/90 p-6">
        <h3 className="text-lg font-semibold text-white">Final overview</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Most-used language</p>
            <p className="mt-2 text-xl font-semibold text-white">{data.mostUsedLanguage}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Busiest weekday</p>
            <p className="mt-2 text-xl font-semibold text-white">{data.busiestWeekday}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">First commit anniversary</p>
            <p className="mt-2 text-xl font-semibold text-white">{data.firstCommitAnniversary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
