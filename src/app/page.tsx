import PortfolioSection from "@/components/home/AboutSection";
import AboutHomeSection from "@/components/home/AboutSection";
import HeroSection from "@/components/home/HeroSection";
import LatestWorkSection from "@/components/home/LatestWorkSection";
import ServiceSection from "@/components/home/ServiceSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServiceSection />
      <LatestWorkSection />
      <PortfolioSection />
    </>
  );
}
