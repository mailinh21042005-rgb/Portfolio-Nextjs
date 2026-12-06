export function RepoSkeleton() {
  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải repo"
      className="grid grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3"
    >
      {[1, 2, 3].map((n) => (
        <li
          key={n}
          aria-hidden="true"
          className="relative h-44 overflow-hidden rounded-3xl border border-sky-200/70 bg-white/60 shadow-lg shadow-sky-900/5 after:absolute after:inset-0 after:-translate-x-full after:animate-[skeletonShimmer_1.4s_ease-in-out_infinite] after:bg-[linear-gradient(90deg,transparent,rgba(186,230,253,0.55),transparent)] after:content-[''] motion-reduce:after:animate-none dark:border-slate-700 dark:bg-slate-800/70"
        />
      ))}
    </ul>
  );
}