"use client";

import * as stylex from "@stylexjs/stylex";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function ProjectVideo({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const nearby = useInView(ref, { margin: "600px 0px", once: true });
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => {
      preference.removeEventListener("change", update);
      video.pause();
    };
  }, []);

  useEffect(() => {
    const video = ref.current!;
    function update() {
      if (!nearby || !inView || document.hidden || paused) {
        video.pause();
      } else {
        // Browsers in power saving mode may require an explicit play gesture.
        video.play().catch(() => setPlaying(false));
      }
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [nearby, inView, paused]);

  function toggle() {
    const video = ref.current!;
    if (video.paused) {
      setPaused(false);
      video.play().catch(() => setPlaying(false));
    } else {
      setPaused(true);
      video.pause();
    }
  }

  return (
    <>
      <video
        {...stylex.props(styles.video)}
        ref={ref}
        src={nearby ? src : undefined}
        poster={nearby ? src.replace(/\.mp4$/, ".jpg") : undefined}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        {...stylex.props(styles.toggle, playing && styles.playing)}
        aria-label={`${playing ? "Pause" : "Play"} video — ${alt}`}
        type="button"
        onClick={toggle}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M3 2h4v12H3zm6 0h4v12H9z" : "M3 1v14l11-7z"} />
        </svg>
      </button>
    </>
  );
}

const styles = stylex.create({
  video: { display: "block", width: "100%", height: "100%", objectFit: "cover" },
  toggle: {
    position: "absolute",
    bottom: 12,
    left: 12,
    zIndex: 1,
    display: "grid",
    placeItems: "center",
    width: 40,
    height: 40,
    borderRadius: "50%",
    borderWidth: 0,
    backgroundColor: "rgba(0,0,0,.75)",
    cursor: "pointer",
    transition: "opacity 160ms ease",
  },
  playing: {
    "@media (hover: hover)": {
      opacity: { default: 0, ":focus-visible": 1, [stylex.when.ancestor(":hover")]: 1 },
    },
  },
});
