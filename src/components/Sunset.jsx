import { useState } from "react";

// The README's animated art. The pause button satisfies WCAG 2.2.2 while keeping the loop.
const Sunset = () => {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      {/* One per theme; lazy loading skips the hidden one. */}
      {["light", "dark"].map((theme) => (
        <picture key={theme} className={`sunset-${theme}`}>
          <source media="(prefers-reduced-motion: reduce)" srcSet={`/sunset-${theme}-still.webp`} />
          <img src={`/sunset-${theme}${paused ? "-still" : ""}.webp`} alt="" width="660" height="370" loading="lazy" className="h-auto w-full [image-rendering:pixelated]" />
        </picture>
      ))}
      <button type="button" onClick={() => setPaused(!paused)} className="ml-auto block min-h-11 cursor-pointer text-sm text-muted motion-reduce:hidden">
        {paused ? "play" : "pause"} animation
      </button>
    </div>
  );
};

export default Sunset;
