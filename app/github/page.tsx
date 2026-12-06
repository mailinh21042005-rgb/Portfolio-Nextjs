import { GitHubRepos } from "@/components/GithubRepos";

export default function GitHubPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4">
      <section className="py-10 sm:py-14">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">
          GitHub
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Một số repository gần đây của mình.
        </p>
        <div className="mt-6">
          <GitHubRepos username="mailinh21042005-rgb" />
        </div>
      </section>
    </main>
  );
}
