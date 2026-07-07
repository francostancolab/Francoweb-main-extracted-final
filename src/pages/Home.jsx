import Navbar from "../components/meme/Navbar";
import HeroSection from "../components/meme/HeroSection";
import TickerBanner from "../components/meme/TickerBanner";
import AboutSection from "../components/meme/AboutSection";
import TokenomicsSection from "../components/meme/TokenomicsSection";
import NftCollection from "../components/meme/NftCollection";
import HowToBuy from "../components/meme/HowToBuy";
import RoadmapSection from "../components/meme/RoadmapSection";
import CharitySection from "../components/meme/CharitySection";
import CommunitySection from "../components/meme/CommunitySection";
import FooterSection from "../components/meme/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TickerBanner />
      <AboutSection />
      <TokenomicsSection />
      <NftCollection />
      <HowToBuy />
      <RoadmapSection />
      <CharitySection />
      <CommunitySection />
      <FooterSection />
    </div>
  );
}