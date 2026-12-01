import { Link } from "react-router-dom";
import "./PhotoGalleryHero.css";

const HERO_IMAGES = [
  { src: "/imgs/slide4.jpg", objectPosition: "50% 50%" },
  { src: "/imgs/praise1.jpg", objectPosition: "48% 50%" },
  { src: "/imgs/slide3.jpg", objectPosition: "52% 50%" },
];

export default function PhotoGalleryHero() {
  return (
    <section className="pgh" aria-labelledby="pgh-title">
      <div className="pgh-images" aria-hidden="true">
        {HERO_IMAGES.map(({ src, objectPosition }) => (
          <div className="pgh-image" key={src}>
            <img
              src={src}
              alt=""
              fetchPriority="high"
              style={{ objectPosition }}
            />
          </div>
        ))}
      </div>

      <div className="pgh-overlay" aria-hidden="true" />
      <div className="pgh-content">
        <h2 id="pgh-title" className="pgh-title">Our First Timers</h2>
        <p className="pgh-description">
          Celebrating the people who make our church community special. Every
          face represents a story, a journey, and a new beginning.
        </p>
        <Link to="/first-timers" className="pgh-cta">
          Explore First Timers&apos; Photos
        </Link>
      </div>
    </section>
  );
}
