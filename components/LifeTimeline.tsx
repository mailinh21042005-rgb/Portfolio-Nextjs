"use client";

import {
    GraduationCap,
    Trophy,
    Lightbulb,
    HeartHandshake,
    Award,
    BriefcaseBusiness,
    Star,
    School,
    Atom,
} from "pulsoicon-react";

const timeline = [
    {
        period: "02/12/2026 – Hiện tại",
        title: "Chính thức làm việc tại Bosch với vai trò Software Engineer",
        description:
            "Bắt đầu làm việc chính thức tại Bosch Global Software Technologies Vietnam sau chương trình thực tập 6 tháng.",
        icon: BriefcaseBusiness,
        category: "Career",
    },
    {
        period: "02/07/2026 – 02/12/2026",
        title: "AI Engineer Intern tại Bosch",
        description:
            "Hoàn thành chương trình thực tập kéo dài 6 tháng tại Bosch Global Software Technologies Vietnam.",
        icon: BriefcaseBusiness,
        category: "Experience",
    },
    {
        period: "2025 – 2026",
        title: "Thanh niên tiên tiến làm theo lời Bác",
        description:
            "Đạt danh hiệu Thanh niên tiên tiến làm theo lời Bác.",
        icon: Star,
        category: "Achievement",
    },
    {
        period: "2025 – 2026",
        title: "Sinh viên 5 tốt cấp trường",
        description:
            'Đạt danh hiệu "Sinh viên 5 tốt" cấp trường.',
        icon: Award,
        category: "Achievement",
    },
    {
        period: "2026",
        title: "Báo cáo tại Hội nghị Khoa học Trẻ",
        description:
            "Tham gia báo cáo công trình nghiên cứu tại Hội nghị Khoa học Trẻ năm 2026.",
        icon: Atom,
        category: "Research",
    },
    {
        period: "2026",
        title: "Học bổng Cử nhân tài năng",
        description: "Nhận học bổng Cử nhân tài năng.",
        icon: GraduationCap,
        category: "Scholarship",
    },
    {
        period: "2025",
        title: "Học bổng Cử nhân tài năng",
        description: "Nhận học bổng Cử nhân tài năng.",
        icon: GraduationCap,
        category: "Scholarship",
    },
    {
        period: "2025",
        title: "Giải For the Community – PHYS-TESLA",
        description:
            'Đạt giải "For the Community" tại cuộc thi PHYS-TESLA.',
        icon: HeartHandshake,
        category: "Competition",
    },
    {
        period: "2025",
        title: "Finalist – S-IDEAS",
        description:
            'Trở thành thí sinh vòng Chung kết cuộc thi "S-IDEAS Student Innovation and Startup Ideas".',
        icon: Lightbulb,
        category: "Competition",
    },
    {
        period: "2024 – 2025",
        title: "Học bổng Khuyến khích học tập",
        description:
            "Nhận học bổng Khuyến khích học tập học kỳ I năm học 2024–2025.",
        icon: GraduationCap,
        category: "Scholarship",
    },
    {
        period: "2023",
        title: "Bắt đầu hành trình",
        description:
            "Bắt đầu theo học ngành Vật lý Tin học tại Trường Đại học Khoa học Tự nhiên, Đại học Quốc gia TP. Hồ Chí Minh.",
        icon: School,
        category: "Education",
    },
];

export default function LifeTimeline() {
    return (
        <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:py-20">
            <div className="mb-12 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                    My Journey
                </p>

                <h2 className="font-[var(--font-playfair)] text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-white">
                    Hành trình của mình
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Những dấu mốc, trải nghiệm và thành tựu đáng nhớ
                    trong hành trình học tập và phát triển bản thân.
                </p>
            </div>

            <div className="relative">
                {/* Timeline axis */}
                <div className="absolute bottom-4 left-5 top-4 w-px bg-gradient-to-b from-sky-400 via-violet-400 to-sky-300 md:left-1/2 md:-translate-x-1/2" />

                <div className="space-y-8">
                    {timeline.map((item, index) => {
                        const Icon = item.icon;
                        const isRight = index % 2 === 0;

                        return (
                            <div
                                key={`${item.period}-${item.title}`}
                                className="relative grid grid-cols-[40px_minmax(0,1fr)] items-start md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)]"
                            >
                                {/* Timeline node */}
                                <div className="z-10 col-start-1 row-start-1 flex justify-center pt-5 md:col-start-2">
                                    <div className="flex size-6 items-center justify-center rounded-full border-4 border-white bg-sky-500 shadow-[0_0_16px_rgba(56,189,248,0.5)] dark:border-slate-950">
                                        <span className="size-1.5 rounded-full bg-white" />
                                    </div>
                                </div>

                                {/* Content card */}
                                <article
                                    className={`col-start-2 row-start-1 w-full rounded-2xl border border-sky-200/60 bg-white/65 p-5 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/70 dark:bg-slate-900/60 ${isRight
                                            ? "md:col-start-3"
                                            : "md:col-start-1 md:text-right"
                                        }`}
                                >
                                    <div
                                        className={`mb-3 flex items-center justify-between gap-3 ${!isRight ? "md:flex-row-reverse" : ""
                                            }`}
                                    >
                                        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                                            {item.period}
                                        </span>

                                        <Icon
                                            size={20}
                                            className="shrink-0 text-violet-500 dark:text-violet-400"
                                        />
                                    </div>

                                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                        {item.description}
                                    </p>

                                    <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-500 dark:text-violet-400">
                                        {item.category}
                                    </p>
                                </article>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
