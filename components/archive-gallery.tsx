"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Archive = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export function ArchiveGallery({ archives }: { archives: Archive[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const galleryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (galleryRef.current && !galleryRef.current.contains(event.target as Node)) {
        setActiveIndex(null);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  const select = (index: number) => setActiveIndex(current => current === index ? null : index);

  return (
    <section
      ref={galleryRef}
      className={`history-archives-gallery${activeIndex !== null ? " has-active" : ""}`}
      aria-label="Archives de la maison Au Parrain Généreux"
      onMouseLeave={() => setActiveIndex(null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setActiveIndex(null);
        if (event.key === "ArrowRight") setActiveIndex(current => current === null ? 0 : (current + 1) % archives.length);
        if (event.key === "ArrowLeft") setActiveIndex(current => current === null ? archives.length - 1 : (current - 1 + archives.length) % archives.length);
      }}
    >
      {archives.map((archive, index) => (
        <figure
          key={archive.src}
          className={`history-archive-panel${activeIndex === index ? " is-active" : ""}`}
          onMouseEnter={() => setActiveIndex(index)}
        >
          <button
            type="button"
            className="history-archive-trigger"
            aria-label={`${activeIndex === index ? "Refermer" : "Agrandir"} : ${archive.alt}`}
            aria-pressed={activeIndex === index}
            onClick={() => select(index)}
          >
            <Image
              src={archive.src}
              alt={archive.alt}
              fill
              sizes={activeIndex === index ? "(min-width: 768px) 70vw, 82vw" : "50vw"}
              className="history-archive-photo"
            />
          </button>
          <figcaption>{archive.caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}
