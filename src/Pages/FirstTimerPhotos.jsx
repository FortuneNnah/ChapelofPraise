import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Countdown from "../Components/Countdown";
import Lightbox from "../Components/LightBox";
import useNow from "../hooks/useNow";
import {
  formatTimeLeft,
  getActivePhotos,
  getNextExpiry,
} from "../utils/firstTimers.mjs";
import firstTimersData from "../data/firstTimers.json";
import "./FirstTimerPhotos.css";
import "./PhotoGallery.css";

const PHOTO_ALT = "A first-time visitor at Chapel Of Praise";

export default function FirstTimerPhotos() {
  const now = useNow(1000);
  const [openIndex, setOpenIndex] = useState(null);
  const photos = useMemo(() => getActivePhotos(firstTimersData, now), [now]);
  const nextExpiry = getNextExpiry(photos);
  const activeOpenIndex = openIndex !== null && photos[openIndex] ? openIndex : null;

  return (
    <main className="ftp">
      <header className="ftp-header">
        <Link to="/gallery" className="ftp-back">← Back to photo gallery</Link>
        <p className="ftp-kicker">Welcome to the family</p>
        <h1 className="ftp-title">Our First Timers</h1>
        <p className="ftp-intro">
          Celebrating everyone who has taken their first step into our church
          family.
        </p>

        {nextExpiry && (
          <div className="ftp-expiry">
            <p>The next first-timer photos leave in</p>
            <Countdown to={nextExpiry} />
          </div>
        )}
      </header>

      <section className="ftp-gallery" aria-label="First-timer photographs">
        {photos.length > 0 ? (
          <ul className="ftp-grid">
            {photos.map((photo, index) => (
              <li key={`${photo.src}-${photo.uploadedAt || photo.addedAt}`}>
                <button
                  type="button"
                  className="ftp-photo"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open first-timer photo ${index + 1} of ${photos.length}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption || PHOTO_ALT}
                    loading="lazy"
                    decoding="async"
                  />
                  {photo.caption && <span className="ftp-caption">{photo.caption}</span>}
                  <span className="ftp-status">{formatTimeLeft(photo, now)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ftp-empty">No first-timer photographs are available right now.</p>
        )}
      </section>

      {activeOpenIndex !== null && (
        <Lightbox
          photos={photos}
          index={activeOpenIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          title="Our First Timers"
          fallbackAlt={PHOTO_ALT}
          renderMeta={(photo) => (
            <span className="ftp-lightbox-status">{formatTimeLeft(photo, now)}</span>
          )}
        />
      )}
    </main>
  );
}