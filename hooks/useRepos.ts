"use client";

import { useEffect, useState } from "react";

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
};

type ReposState = {
  username: string;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
};

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const repo = value as Record<string, unknown>;
  return (
    typeof repo.id === "number" &&
    typeof repo.name === "string" &&
    typeof repo.html_url === "string" &&
    (typeof repo.description === "string" || repo.description === null) &&
    (typeof repo.language === "string" || repo.language === null)
  );
}

export function useRepos(username: string): ReposState {
  const [state, setState] = useState<ReposState>(() => ({
    username,
    repos: [],
    loading: true,
    error: null,
  }));

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    if (!username.trim()) {
      return () => {
        active = false;
        controller.abort();
      };
    }

    const loadRepos = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
          {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`GitHub API request failed (${response.status}).`);
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isGitHubRepo)) {
          throw new Error("GitHub API returned an unexpected response.");
        }

        if (active) {
          setState({
            username,
            repos: data,
            loading: false,
            error: null,
          });
        }
      } catch (caught) {
        if (controller.signal.aborted) {
          return;
        }

        if (active) {
          setState({
            username,
            repos: [],
            loading: false,
            error:
              caught instanceof Error
                ? caught.message
                : "Unable to load GitHub repositories.",
          });
        }
      }
    };

    void loadRepos();

    return () => {
      active = false;
      controller.abort();
    };
  }, [username]);

  if (!username.trim()) {
    return {
      username,
      repos: [],
      loading: false,
      error: "GitHub username is required.",
    };
  }

  return state.username === username
    ? state
    : { username, repos: [], loading: true, error: null };
}
