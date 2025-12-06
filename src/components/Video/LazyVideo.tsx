import React, { useEffect, useRef, useState } from 'react';

type LazyVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  controls?: boolean;
  muted?: boolean;
  loop?: boolean;
};

export default function LazyVideo({ src, poster, className, controls = true, muted = false, loop = false }: LazyVideoProps) {
  const vidRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = vidRef.current;
    if (!el) return;

    // Use IntersectionObserver to only load video when visible
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={vidRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      className={className}
      controls={controls}
      muted={muted}
      loop={loop}
      playsInline
      preload={shouldLoad ? 'metadata' : 'none'}
      // Important for mobile performance: don't autoplay many videos
      // Developers can control autoplay externally when necessary
    />
  );
}
