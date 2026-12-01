import PhotoGalleryHero from "../Components/PhotoGalleryHero";
import SundayVibes from "../Components/SundayVibes";
import "./PhotoGallery.css";

export default function PhotoGallery() {
  return (
    <div className="photo-gallery">
      <PhotoGalleryHero />
      <section className="pg-content" aria-labelledby="pg-intro-title">
        <header className="pg-intro">
          <p className="pg-kicker">Life together at Chapel Of Praise</p>
          <h2 id="pg-intro-title" className="pg-title">
            Moments Worth Remembering
          </h2>
          <p className="pg-description">
            Take a look through the moments, celebrations, worship experiences,
            and memories we&apos;ve shared as a church family.
          </p>
        </header>
        <SundayVibes />
      </section>
    </div>
  );
}
