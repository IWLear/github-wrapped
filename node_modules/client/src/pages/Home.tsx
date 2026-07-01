import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    navigate(`/wrapped/${trimmed}`);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.2),_transparent_60%)] px-6">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-black/70 p-8 shadow-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">GitHub Wrapped</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Generate your year-in-review in seconds.</h1>
        <p className="mt-3 text-lg text-slate-400">
          Enter any GitHub username to build a shareable, animated recap of streaks, languages, stars, and more.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="flex-1 rounded-full border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none ring-0"
            placeholder="octocat"
          />
          <button className="rounded-full bg-slate-100 px-6 py-3 font-medium text-slate-950 transition hover:bg-slate-200">
            Reveal my wrap
          </button>
        </form>
      </div>
    </main>
  );
}
