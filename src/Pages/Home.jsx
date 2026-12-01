import HomeHero from "../Components/HomeHero";
import Section2 from "../Components/Section2";
import Section3 from "../Components/Section3";
import Gallery from "../Components/Gallery";
import PhotoGallery from "./PhotoGallery";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Section2 />
      <Section3 />
      <Gallery />
    </>
  );
}
