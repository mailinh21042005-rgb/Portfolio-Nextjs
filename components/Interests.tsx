'use client';
import {
  Brain,
  Eye,
  Cpu,
  Code,
} from 'pulsoicon-react';

const interests = [
  {
    title: 'Artificial Intelligence',
    description:
      'Tìm hiểu và phát triển các mô hình Machine Learning, Deep Learning để giải quyết các bài toán thực tế.',
    icon: Brain,
  },
  {
    title: 'Computer Vision',
    description:
      'Quan tâm đến xử lý ảnh, nhận diện và phân loại hình ảnh bằng các mô hình học sâu.',
    icon: Eye,
  },
  {
    title: 'Brain-Computer Interface',
    description:
      'Nghiên cứu tín hiệu EEG và ứng dụng trí tuệ nhân tạo trong giao tiếp não – máy tính.',
    icon: Cpu,
  },
  {
    title: 'Web Development',
    description:
      'Xây dựng giao diện và phát triển ứng dụng web với React, Next.js và TypeScript.',
    icon: Code,
  },
];

export default function Interests() {
  return (
    <section
      id="interests"
      className="scroll-mt-24 py-12"
    >
      <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
        Những lĩnh vực mình đang khám phá
      </h2>

      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Mình luôn mong muốn được tiếp tục tìm hiểu và nghiên cứu tiếp các mảng này.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {interests.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="mb-4 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Icon size={28} />
              </div>

              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
