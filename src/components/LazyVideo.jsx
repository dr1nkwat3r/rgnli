import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

const LazyVideo = ({ src, type = 'video/mp4', style, className, ...rest }) => {
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setShouldLoad(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!prefersReducedMotion) {
            videoEl.play().catch(() => {});
          }
        } else {
          videoEl.pause();
        }
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !shouldLoad) return;
    videoEl.load();
    if (!prefersReducedMotion) {
      videoEl.play().catch(() => {});
    }
  }, [shouldLoad, prefersReducedMotion]);

  return (
    <video
      ref={videoRef}
      playsInline
      loop
      muted
      preload="none"
      controls={prefersReducedMotion}
      style={style}
      className={className}
      {...rest}
    >
      {shouldLoad && <source src={src} type={type} />}
      Your browser does not support the video tag.
    </video>
  );
};

export default LazyVideo;
