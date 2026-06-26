"use client";

import useSWR from "swr";
import { ArrowUpRight, GitBranch, Star, Activity } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function GitHubPanel() {
  const { data: profile, error: profileError } = useSWR(
    "https://api.github.com/users/Abhilash-guvvala1",
    fetcher,
    { refreshInterval: 120000 }
  );
  const { data: repos } = useSWR(
    profile ? `https://api.github.com/users/${profile.login}/repos?sort=stars&per_page=4` : null,
    fetcher
  );

  const status = profileError ? "Unable to load live GitHub stats." : profile ? "Live GitHub telemetry" : "Connecting to GitHub...";

  return (
    <section className="glass-card border border-white/10 p-6 xl:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.38em] text-slate-400">Futuristic Developer Dashboard</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">GitHub Intelligence</h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300 ring-1 ring-white/10">
          <Activity size={16} /> {status}
        </span>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="glass-panel p-5">
            <p className="text-sm text-slate-400">Username</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{profile?.login ?? "Abhilash-guvvala1"}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">A live snapshot of code activity, repository depth, and language choices.</p>
          </div>
          <div className="glass-panel p-5">
            <p className="text-sm text-slate-400">Repositories</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{profile?.public_repos ?? "—"}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">Open-source commitment with evolving project releases.</p>
          </div>
          <div className="glass-panel p-5">
            <p className="text-sm text-slate-400">Followers</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{profile?.followers ?? "—"}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">Community reach and collaboration potential.</p>
          </div>
          <div className="glass-panel p-5">
            <p className="text-sm text-slate-400">Stars</p>
            <h3 className="mt-2 text-xl font-semibold text-white">
              {repos ? repos.reduce((sum: number, repo: any) => sum + repo.stargazers_count, 0) : "—"}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">Key repositories highlighted by community interest.</p>
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Contribution graph</p>
              <p className="mt-2 text-2xl font-semibold text-white">Live activity flow</p>
            </div>
            <ArrowUpRight size={18} className="text-slate-300" />
          </div>
          <div className="space-y-4">
            <img
              className="w-full rounded-3xl border border-white/10 bg-slate-950/40"
              src={`https://ghchart.rshah.org/Abhilash-guvvala1`}
              alt="GitHub contribution graph"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-300">
                <p className="text-slate-400">Top language</p>
                <p className="mt-2 text-lg font-semibold text-white">{repos?.[0]?.language ?? "JavaScript"}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-300">
                <p className="text-slate-400">Repositories featured</p>
                <p className="mt-2 text-lg font-semibold text-white">{repos?.length ?? 0}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
        {(repos ?? []).map((repo: any) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="glass-panel group block rounded-3xl border border-white/10 p-4 transition hover:-translate-y-1 hover:border-slate-200/10"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-white">{repo.name}</p>
              <Star size={16} className="text-slate-300" />
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-400 overflow-hidden">{repo.description ?? "Repository details not available."}</p>
            <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
              <span>{repo.language ?? "Code"}</span>
              <span className="inline-flex items-center gap-2">
                <GitBranch size={12} /> {repo.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
