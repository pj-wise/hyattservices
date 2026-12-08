"use client";

import { useEffect, useRef } from "react";

/** Muted looping clip; stays paused on its poster for visitors who prefer reduced motion. */
export function WorkVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="size-full object-cover"
      src="/at-work.mp4"
      poster="/at-work-poster.jpg"
      muted
      loop
      playsInline
      preload="none"
      aria-label="Trenton scrubbing and squeegeeing a home's front window by hand"
    />
  );
}
