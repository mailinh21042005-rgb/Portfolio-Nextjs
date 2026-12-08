
export default function SkyBackground() {
  return (
    <div className="sky-background" aria-hidden="true">
      {/* Dark mode */}
      <div className="night-sky">
        <div className="galaxy" />
        <div className="stars stars-one" />
        <div className="stars stars-two" />
        <div className="nebula" />
      </div>

      {/* Light mode */}
      <div className="day-sky">
        <div className="sun-glow" />
        <div className="sun-rays" />
        <div className="sun-sparkles" />
      </div>
    </div>
  );
}
