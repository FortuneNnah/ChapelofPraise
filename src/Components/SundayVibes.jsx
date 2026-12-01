import React, { useMemo, useState } from "react";
import Lightbox from "./LightBox";
import dancePhoto from "../assets/Dance1.jpg";
import sundayData from "../data/sundayVibes.json";

/* ------------------------------------------------------------
   SUNDAY VIBES
   A component that lives inside <PhotoGallery />. It is not a page
   and has no link in the navbar: the photos are shown right here,
   and tapping one opens it full screen.

   To add a photo: put the file in public/imgs/ and add a line to
   src/data/sundayVibes.json. The newest date shows first.
   Styles: photo-gallery.css (classes start with "sv-").
   ------------------------------------------------------------ */

const FIRST_BATCH = 6; // how many photos show before "Show all"

export default function SundayVibes() {
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const photos = useMemo(
    () => [...sundayData]
      .map((photo) => (
        photo.src === "/imgs/Dance1.jpg" ? { ...photo, src: dancePhoto } : photo
      ))
      .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt)),
    []
  );

  const shown = showAll ? photos : photos.slice(0, FIRST_BATCH);

  return (
    <section className="sv" aria-labelledby="sv-title">
      <header className="sv-head">
        <div>
          <p className="sv-kicker">Moments from our Sunday services</p>
          {/* An h2 here so the home page keeps its single h1 */}
          <h2 id="sv-title" className="sv-title">
            Sunday <span className="sv-accent">Vibes</span>
          </h2>
        </div>
        {photos.length > 0 && (
          <p className="sv-count">{photos.length} {photos.length === 1 ? "photo" : "photos"}</p>
        )}
      </header>

      {shown.length > 0 ? (
        <ul className="sv-grid">
          {shown.map((photo, i) => (
            <li key={`${photo.src}-${photo.addedAt}`}>
              <button
                type="button"
                className="sv-item"
                onClick={() => setOpenIndex(i)}
                aria-label={`Open Sunday photo ${i + 1} of ${shown.length}`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption || "Worship during a Sunday service at Chapel Of Praise"}
                  loading="lazy"
                  decoding="async"
                />
                {photo.caption && <span className="sv-caption">{photo.caption}</span>}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="sv-empty">Sunday photos are coming soon.</p>
      )}

      {photos.length > FIRST_BATCH && (
        <button
          type="button"
          className="sv-more"
          onClick={() => setShowAll((value) => !value)}
          aria-expanded={showAll}
        >
          {showAll ? "Show fewer photos" : `Show all ${photos.length} photos`}
        </button>
      )}

      {openIndex !== null && (
        <Lightbox
          photos={shown}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          title="Sunday Vibes"
          fallbackAlt="Worship during a Sunday service at Chapel Of Praise"
        />
      )}
    </section>
  );
}