import { useEffect, useRef, useState } from "react";

export function LazyAutoplayVideo({
  src,
  poster,
  className,
  ariaLabel,
}: {
  src: string;
  poster: string;
  className?: string;
  ariaLabel: string;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="h-full w-full">
      <video
        className={className}
        poster={poster}
        autoPlay={shouldLoad}
        loop
        muted
        playsInline
        preload={shouldLoad ? "metadata" : "none"}
        aria-label={ariaLabel}
      >
        {shouldLoad && <source src={src} type="video/mp4" />}
      </video>
    </div>
  );
}
