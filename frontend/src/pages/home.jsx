
import HeroSlider from "../components/HeroSlider";
import PromoCards from "../components/PromoCards";
import CategorySection from "../components/CategorySection";
import ProductCarousel from "../components/ProductCarousel";
import OfferBanner from "../components/OfferBanner";

import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="bg-gray-50">

      <HeroSlider />

      <PromoCards />

      <CategorySection />

      <ProductCarousel
        title="Featured Products"
      />

      <OfferBanner />

      <ProductCarousel
        title="Trending Products"
      />

      <ProductCarousel
        title="New Arrivals"
      />

      

      <Footer />

    </div>
  );
};

export default Home;