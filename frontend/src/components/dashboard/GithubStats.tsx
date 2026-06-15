"use client";

import { useEffect, useState } from "react";

interface Repo {
  id: number;
  name: string;
  html_url: string;
  stargazers_count: number;
}

export default function GithubStats() {
  const [user, setUser] = useState<any>(null);
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/Swastik-purohit-coder")
      .then((res) => res.json())
      .then((data) => setUser(data));

    fetch(
      "https://api.github.com/users/Swastik-purohit-coder/repos?sort=updated&per_page=6"
    )
      .then((res) => res.json())
      .then((data) => setRepos(data));
  }, []);

  if (!user) {
    return (
      <div className="text-zinc-400">
        Loading GitHub Dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* PROFILE CARD */}

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <div className="flex items-center gap-4">

          <img
            src={user.avatar_url}
            alt="GitHub Avatar"
            className="w-20 h-20 rounded-full"
          />

          <div>
            <h2 className="text-2xl font-bold text-cyan-400">
              {user.name}
            </h2>

            <p className="text-zinc-400">
              @{user.login}
            </p>

            <a
              href={user.html_url}
              target="_blank"
              className="text-cyan-400 text-sm"
            >
              View GitHub Profile
            </a>
          </div>

        </div>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="text-cyan-400">
            Repositories
          </h3>

          <p className="text-3xl font-bold">
            {user.public_repos}
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="text-cyan-400">
            Followers
          </h3>

          <p className="text-3xl font-bold">
            {user.followers}
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="text-cyan-400">
            Following
          </h3>

          <p className="text-3xl font-bold">
            {user.following}
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
          <h3 className="text-cyan-400">
            Profile Type
          </h3>

          <p className="text-lg font-bold">
            Developer
          </p>
        </div>

      </div>

      {/* RECENT REPOS */}

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <h2 className="text-2xl font-bold text-cyan-400 mb-6">
          Recent Repositories
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              className="bg-zinc-800 rounded-xl p-4 hover:border hover:border-cyan-400 transition"
            >

              <h3 className="font-semibold">
                {repo.name}
              </h3>

              <p className="text-zinc-400 text-sm mt-2">
                ⭐ {repo.stargazers_count}
              </p>

            </a>
          ))}

        </div>

      </div>

    </div>
  );
}