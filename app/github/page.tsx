import { GitHubRepos } from "@/components/GithubRepos";
import { getRepos } from "@/lib/github";

const GITHUB_USERNAME = "mailinh21042005-rgb";

export default async function GitHubPage() {
  let result:
    | { ok: true; repos: Awaited<ReturnType<typeof getRepos>> }
    | { ok: false };

  try {
    result = {
      ok: true,
      repos: await getRepos(GITHUB_USERNAME),
    };
  } catch {
    result = { ok: false };
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-sky-200/70 bg-white/75 shadow-xl shadow-sky-950/5 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/75 dark:shadow-black/20">
        {/* Background decoration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-500/10"
        />

        {/* Phần đầu: Eyebrow + Allura H1 + Mô tả */}
        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
            <span className="h-px w-8 bg-sky-500" />
            Kho mã nguồn mở
            <span className="font-mono tracking-normal text-slate-400 dark:text-slate-500">
              / 04
            </span>
          </p>

          <h1 className="mt-7 font-allura text-6xl font-normal leading-tight tracking-wide text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
            My GitHub.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            Nơi lưu trữ các repository thực hành, đồ án nghiên cứu
            mình xây dựng trong quá trình học tập và làm việc.
          </p>
        </div>

        {/* Nội dung chính ngăn cách bằng đường kẻ ngang */}
        <div className="relative z-10 border-t border-sky-100/80 px-6 py-8 sm:px-10 lg:px-16 dark:border-slate-700/80">
          {!result.ok ? (
            <p
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
            >
              Lỗi tải GitHub repositories. Vui lòng thử lại sau.
            </p>
          ) : (
            <GitHubRepos repos={result.repos} />
          )}
        </div>
      </section>
    </main>
  );
}