'use client';

import { useEffect, useState } from 'react';

type ClockProps = {
  isVisible: boolean;
};

export function Clock({ isVisible }: ClockProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    updateTime();

    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  const timeStr = now
    ? `${String(now.getHours()).padStart(2, '0')} : ${String(now.getMinutes()).padStart(2, '0')} : ${String(now.getSeconds()).padStart(2, '0')}`
    : '-- : -- : --';
  const dateStr =
    now?.toLocaleDateString('vi-VN', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }) ?? '';

  return (
    <div className="relative w-full">
      <div id="clock-display" className={isVisible ? 'block' : 'hidden'}>
        <svg
          viewBox="0 0 640 190"
          className="h-auto w-full select-none overflow-visible"
          role="img"
          aria-label={
            now
              ? `Bây giờ là ${timeStr}, ${dateStr}`
              : 'Đồng hồ đang tải'
          }
        >
          <defs>
            <path
              id="timeWave"
              d="M 30,105 Q 180,35 320,95 T 610,85"
              fill="none"
            />
            <path
              id="dateWave"
              d="M 55,160 Q 200,100 340,152 T 595,142"
              fill="none"
            />

            <linearGradient id="timeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor="currentColor"
                className="text-sky-600 dark:text-sky-200"
              />
              <stop
                offset="50%"
                stopColor="currentColor"
                className="text-sky-500 dark:text-sky-400"
              />
              <stop
                offset="100%"
                stopColor="currentColor"
                className="text-indigo-500 dark:text-indigo-400"
              />
            </linearGradient>

            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>

            <filter id="clockGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <use
            href="#timeWave"
            stroke="url(#lineGrad)"
            strokeWidth="1.5"
            transform="translate(0, 14)"
          />
          <use
            href="#dateWave"
            stroke="url(#lineGrad)"
            strokeWidth="1"
            strokeDasharray="4 6"
            transform="translate(0, 12)"
          />

          <text
            fill="url(#timeGrad)"
            filter="url(#clockGlow)"
            className="font-mono text-[46px] font-bold tracking-wider sm:text-[52px]"
          >
            <textPath href="#timeWave" startOffset="50%" textAnchor="middle">
              {timeStr}
            </textPath>
          </text>

          <text className="fill-slate-600 text-[16px] font-medium capitalize tracking-wide dark:fill-slate-300 sm:text-[18px]">
            <textPath href="#dateWave" startOffset="50%" textAnchor="middle">
              ✦ {dateStr} ✦
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
