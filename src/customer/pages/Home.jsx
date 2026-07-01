import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Category from "../../components/Category";
import BestSeller from "../../components/BestSeller";
import Catalog from "../../components/Catalog";
import About from "../../components/About";
import Gallery from "../../components/Gallery";
import Testimoni from "../../components/Testimonials";
import CTA from "../../components/CTA";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Category />
      <BestSeller />
      <Catalog />
      <About />
      <Gallery />
      <Testimoni />
      <CTA />
      <Footer />
    </>
  );
}