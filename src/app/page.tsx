import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ServiceCards from "@/components/sections/ServiceCards";
import AnnouncementTable from "@/components/sections/AnnouncementTable";
import PromoNotificationSection from "@/components/sections/PromoNotificationSection";
import NewsSection from "@/components/sections/NewsSection";
import FAQSection from "@/components/sections/FAQSection";
import RegulationSection from "@/components/sections/RegulationSection";
import PartnersSection from "@/components/sections/PartnersSection";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServiceCards />
      <AnnouncementTable />
      <PromoNotificationSection />
      <NewsSection />
      <FAQSection />
      <RegulationSection />
      <PartnersSection />
      <Footer />
    </main>
  );
}