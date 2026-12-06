const CLOUDS = [
  { top: '8%', scale: 1.15, opacity: 0.75, duration: '42s', delay: '-5s' },
  { top: '22%', scale: 0.85, opacity: 0.6, duration: '58s', delay: '-22s' },
  { top: '42%', scale: 1.3, opacity: 0.55, duration: '65s', delay: '-38s' },
  { top: '65%', scale: 0.95, opacity: 0.5, duration: '50s', delay: '-14s' },
  { top: '82%', scale: 1.1, opacity: 0.65, duration: '46s', delay: '-30s' },
];

const STARS = [
  { top: '10%', left: '12%', size: 2, duration: '3.2s', delay: '0s' },
  { top: '18%', left: '28%', size: 3, duration: '4.1s', delay: '1.2s' },
  { top: '8%', left: '48%', size: 2, duration: '2.8s', delay: '0.5s' },
  { top: '25%', left: '68%', size: 2.5, duration: '3.7s', delay: '2s' },
  { top: '14%', left: '85%', size: 3, duration: '4.5s', delay: '0.8s' },
  { top: '38%', left: '18%', size: 2, duration: '3.5s', delay: '1.7s' },
  { top: '45%', left: '42%', size: 2.5, duration: '2.9s', delay: '0.3s' },
  { top: '52%', left: '78%', size: 2, duration: '4.2s', delay: '1.5s' },
  { top: '68%', left: '25%', size: 3, duration: '3.8s', delay: '0.9s' },
  { top: '75%', left: '60%', size: 2, duration: '3.1s', delay: '2.2s' },
  { top: '84%', left: '88%', size: 2.5, duration: '4.0s', delay: '1.1s' },
  { top: '62%', left: '8%', size: 2, duration: '3.4s', delay: '0.4s' },
];

const SHOOTING_STARS = [
  { top: '6%', left: '10%', width: 140, duration: '5.5s', delay: '0s' },
  { top: '18%', left: '45%', width: 180, duration: '7s', delay: '2.2s' },
  { top: '2%', left: '65%', width: 150, duration: '6.2s', delay: '4.1s' },
  { top: '35%', left: '5%', width: 160, duration: '8s', delay: '3s' },
  { top: '28%', left: '72%', width: 130, duration: '6.8s', delay: '1.3s' },
];

export default function SkyBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="block h-full w-full dark:hidden">
        {CLOUDS.map((cloud, index) => (
          <div
            key={index}
            className="animate-cloud absolute left-0"
            style={{
              top: cloud.top,
              opacity: cloud.opacity,
              animationDuration: cloud.duration,
              animationDelay: cloud.delay,
            }}
          >
            <svg
              width={220 * cloud.scale}
              height={90 * cloud.scale}
              viewBox="0 0 220 90"
              fill="none"
              className="drop-shadow-sm"
            >
              <path
                d="M45 72H178C194 72 206 60 206 45C206 31 195 20 181 19C176 8 164 1 150 1C138 1 127 7 121 16C116 12 109 10 101 10C85 10 72 22 70 37C67 36 64 35 60 35C44 35 31 48 31 64C31 67 32 70 33 72H45Z"
                fill="white"
                fillOpacity="0.85"
              />
            </svg>
          </div>
        ))}
      </div>

      <div className="hidden h-full w-full dark:block">
        {STARS.map((star, index) => (
          <span
            key={`star-${index}`}
            className="animate-twinkle absolute rounded-full bg-sky-100 shadow-[0_0_8px_rgba(186,230,253,0.9)]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}

        {SHOOTING_STARS.map((meteor, index) => (
          <span
            key={`meteor-${index}`}
            className="animate-shooting-star absolute h-[2px] rounded-full bg-gradient-to-l from-white via-sky-300 to-transparent opacity-0 shadow-[0_0_10px_rgba(56,189,248,0.85)]"
            style={{
              top: meteor.top,
              left: meteor.left,
              width: `${meteor.width}px`,
              animationDuration: meteor.duration,
              animationDelay: meteor.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}