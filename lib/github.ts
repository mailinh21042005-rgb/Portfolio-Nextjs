
export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
}

export async function getRepos(username: string) {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error('Không thể tải GitHub repositories');
  }

  const repos: GitHubRepo[] = await response.json();

  return repos;
}
