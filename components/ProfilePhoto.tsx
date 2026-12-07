import Image from "next/image";

export default function ProfilePhoto() {
  return (
    <div className="relative shrink-0">
      <div className="pointer-events-none absolute -inset-5 z-0 rotate-6 rounded-[48px] bg-sky-400/20 blur-xl dark:bg-sky-400/10" />
      <div className="pointer-events-none absolute -inset-4 z-10 rotate-6 rounded-[48px] border-2 border-sky-400/70 bg-sky-400/10 dark:border-sky-300/40 dark:bg-sky-400/10" />
      <div className="pointer-events-none absolute -inset-2 z-20 -rotate-3 rounded-[44px] border-2 border-white/90 shadow-lg dark:border-slate-500/80" />
      <Image
        src="/avatar.jpg"
        alt="Ảnh chân dung Nguyễn Thị Mai Linh"
        width={288}
        height={288}
        priority
        sizes="(max-width: 640px) 240px, 288px"
        className="relative z-30 h-60 w-60 rounded-[38px] border-4 border-white/90 object-cover shadow-2xl shadow-sky-900/20 transition duration-500 hover:-translate-y-1 hover:rotate-1 dark:border-slate-700/90 dark:shadow-slate-950/40 sm:h-72 sm:w-72"
      />
    </div>
  );
}
