
import { GitHubRepos } from '@/components/GithubRepos';
import { getRepos } from '@/lib/github';

export default async function GitHubPage() {
  let result:
    | { ok: true; repos: Awaited<ReturnType<typeof getRepos>> }
    | { ok: false };

  try {
    result = {
      ok: true,
      repos: await getRepos('mailinh21042005-rgb'),
    };
  } catch {
    result = { ok: false };
  }

  if (!result.ok) {
    return <p role="alert">Lỗi tải GitHub repositories. Vui lòng thử lại sau.</p>;
  }

  return <GitHubRepos repos={result.repos} />;
}