
import { GitHubRepos } from '@/components/GithubRepos';
import { getRepos } from '@/lib/github';

export default async function GitHubPage() {
  try {
    const repos = await getRepos('mailinh21042005-rgb');

    return (
      <GitHubRepos repos={repos} />
    );
  } catch {
    return (
      <p role="alert">
        Lỗi tải GitHub repositories. Vui lòng thử lại sau.
      </p>
    );
  }
}