import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import StatCard from '../components/StatCard';
import LanguageChart from '../components/LanguageChart';
import StreakCalendar from '../components/StreakCalendar';
import StatsDashboard from '../components/StatsDashboard';
import WrappedSlide from '../components/WrappedSlide';
import ShareButton from '../components/ShareButton';
import { useWrapped } from '../hooks/useWrapped';

export default function Wrapped() {
  const { username } = useParams();
  const { data, loading, error } = useWrapped(username ?? '');
  const [index, setIndex] = useState(0);

  const slides = useMemo(() => {
    if (!data) return [];
    return [
      {
        title: `${data.displayName}'s year in review`,
        subtitle: `@${data.username}`,
        content: (
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard title="Commits" value={data.totalCommitsThisYear} subtitle="this year" />
            <StatCard title="Longest streak" value={data.longestStreak} subtitle="days" />
            <StatCard title="Busiest weekday" value={data.busiestWeekday} subtitle="for pushes" />
          </div>
        )
      },
      {
        title: 'Most-used language',
        subtitle: 'By repository size',
        content: <LanguageChart languages={data.repoLanguages} />
      },
      {
        title: 'Contribution streak',
        subtitle: 'A 52-week view of activity',
        content: <StreakCalendar activity={data.contributionActivity} />
      },
      {
        title: 'Wrap up',
        subtitle: 'Your most-starred repo and a shareable snapshot',
        content: (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <StatCard title="Most-starred repo" value={data.mostStarredRepo.name} subtitle={`${data.mostStarredRepo.stars} stars`} />
              <StatCard title="First commit" value={data.firstCommitAnniversary} subtitle="anniversary" />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <ShareButton targetId="wrapped-summary" label="Download PNG" />
              <p className="text-sm text-slate-400">A polished summary slide is ready to share.</p>
            </div>
          </div>
        )
      },
      {
        title: 'Dashboard',
        subtitle: 'Full metrics overview',
        content: <StatsDashboard data={data} />
      }
    ];
  }, [data]);

  useEffect(() => {
    if (!data) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 3000);
    return () => window.clearInterval(timer);
  }, [data, slides.length]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black px-6 py-16">
        <div className="mx-auto max-w-5xl space-y-4">
          {[...Array(3)].map((_, item) => (
            <div key={item} className="h-24 animate-pulse rounded-2xl bg-slate-900" />
          ))}
        </div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black px-6">
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
          <p className="text-2xl font-semibold text-white">{error ?? 'No data available'}</p>
          <p className="mt-2 text-slate-400">Try a different username or check the server logs.</p>
        </div>
      </main>
    );
  }

  const currentSlide = slides[index] ?? slides[0];

  return (
    <main id="wrapped-summary" className="min-h-screen bg-black px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <WrappedSlide title={currentSlide.title} subtitle={currentSlide.subtitle} active>
          {currentSlide.content}
        </WrappedSlide>
      </div>
    </main>
  );
}
