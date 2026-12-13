import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer";
import QuickViewModal from "@/components/QuickViewModal";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="top">
        <Hero />
        <CategoryGrid />
        <ProductSection />
      </main>
      <Footer />

      {/* Global overlays */}
      <QuickViewModal />
      <CartDrawer />
    </>
  );
}
