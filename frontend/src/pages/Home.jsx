import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
// import FeaturedCollections from "../components/FeaturedCollections";
import CuratedCollections from "../components/CuratedCollections";
import ProductGrid from "../components/ProductGrid";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CuratedCollections />
      {/* <section className="section">
        <h2 className="section-title">Our Edit</h2> */}
      {/* </section> */}
        <ProductGrid />
    </>
  );
}