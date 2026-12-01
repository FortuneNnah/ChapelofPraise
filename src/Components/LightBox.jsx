import React, { useEffect, useRef } from "react";

/* ------------------------------------------------------------
   Full-screen photo viewer, shared by "Sunday Vibes" and the
   first-timers page.

   Props
   - photos      list of { src, caption }
   - index       which photo is open
   - onChange    state setter for the index (called with a function)
   - onClose     closes the viewer
   - title       used in the screen-reader label
   - fallbackAlt alt text for photos without a caption
   - renderMeta  optional (photo) => extra content under the photo

   Keys: Esc closes, left/right arrows move between photos.
   Styles: photo-gallery.css (classes start with "lb-").
   ------------------------------------------------------------ */
export default function Lightbox({
  photos,
  index,
  onChange,
  onClose,
  title,
  fallbackAlt,
  renderMeta,
}) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose; // always the latest, so the effect below can run once

  const count = photos.length;
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "ArrowRight") onChange((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") onChange((i) => (i - 1 + count) % count);
    };

    // Stop the page scrolling behind the viewer, and move focus into it
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [count, onChange]);

  if (!photo) return null;

  return (
    <div className="lb" onClick={onClose}>
      <div
        className="lb-body"
        role="dialog"
        aria-modal="true"
        aria-label={`${title}, photo ${index + 1} of ${count}`}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={photo.src} alt={photo.caption || fallbackAlt} />
        <p className="lb-caption">
          {photo.caption && <span>{photo.caption}</span>}
          {renderMeta && renderMeta(photo)}
          <span className="lb-count">{index + 1} / {count}</span>
        </p>
      </div>

      <button ref={closeRef} type="button" className="lb-close" onClick={onClose} aria-label="Close">
        ×
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            className="lb-nav lb-prev"
            onClick={(e) => { e.stopPropagation(); onChange((i) => (i - 1 + count) % count); }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <button
            type="button"
            className="lb-nav lb-next"
            onClick={(e) => { e.stopPropagation(); onChange((i) => (i + 1) % count); }}
            aria-label="Next photo"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}