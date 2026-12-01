import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Countdown from "../Components/Countdown";
import Lightbox from "../Components/LightBox";
import useNow from "../hooks/useNow";
import { formatTimeLeft, getActivePhotos, getNextExpiry } from "../utils/firstTimers.mjs";
import firstTimersData from "../data/firstTimers.json";
import "./PhotoGallery.css";

/* ------------------------------------------------------------
   FIRST TIMERS GALLERY PAGE  (route: "/first-timers")
   Every first-timer photo that is still live. Photos disappear one
   month after their `addedAt` date (see src/utils/firstTimers.mjs).

   Styles: photo-gallery.css (classes start with "ft-").
   ------------------------------------------------------------ */

const ALT = "A first-time visitor at Chapel Of Praise";

export default function FirstTimersGallery() {
  // Ticks every second: drives the countdown and removes photos the moment they expire
  const now = useNow(1000);
  const [openIndex, setOpenIndex] = useState(null);

  const photos = useMemo(() => getActivePhotos(firstTimersData, now), [now]);
  const nextExpiry = getNextExpiry(photos);

  // If the open photo expires while the viewer is open, close it
  useEffect(() => {
    if (openIndex !== null && !photos[openIndex]) setOpenIndex(null);
  }, [photos, openIndex]);

  return (
    <main className="ft">
      <header className="ft-hero">
        <Link to="/" className="ft-back">← Back home</Link>

        <p className="ft-kicker">Welcome to the family</p>

        {/* The page's one h1 */}
        <h1 className="ft-title">
          <span className="ft-title-small">Our</span>{" "}
          <span className="ft-title-giant">First timers</span>
        </h1>

        <p className="ft-intro">
          Every new face is part of our story. Here are the people who joined us recently.
        </p>

        {nextExpiry && (
          <div className="ft-notice">
            <p>
              Photos are removed automatically one month after they are added.
              The oldest photo leaves in
            </p>
            <Countdown to={nextExpiry} />
          </div>
        )}
      </header>

      <section className="ft-library" aria-label="First timer photos">
        {photos.length > 0 ? (
          <ul className="ft-grid">
            {photos.map((photo, i) => (
              <li key={`${photo.src}-${photo.addedAt}`}>
                <button
                  type="button"
                  className="ft-card"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open photo ${i + 1} of ${photos.length}`}
                >
                  <img src={photo.src} alt={photo.caption || ALT} loading="lazy" />
                  <span className="ft-chip">{formatTimeLeft(photo, now)}</span>
                  {photo.caption && <span className="ft-caption">{photo.caption}</span>}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ft-empty">No first-timer photos right now. Please check back soon.</p>
        )}
      </section>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          title="Our First timers"
          fallbackAlt={ALT}
          renderMeta={(photo) => <span className="ft-chip">{formatTimeLeft(photo, now)}</span>}
        />
      )}
    </main>
  );
}